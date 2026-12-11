import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { integrateCodex } from '../integrate-codex.mjs';

const script = fileURLToPath(new URL('../integrate-codex.mjs', import.meta.url));
const marker = '<!-- BEGIN TAP CODEX ROUTING -->';
const end = '<!-- END TAP CODEX ROUTING -->';

async function codexHome(context) {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'tap-codex-test-'));
  context.after(() => fs.rm(temp, { recursive: true, force: true }));
  return temp;
}

async function run(directory, answer, onPrompt) {
  const input = new PassThrough();
  const output = new PassThrough();
  input.isTTY = output.isTTY = true;
  let transcript = '';
  output.on('data', chunk => {
    transcript += chunk;
    if (chunk.toString().startsWith('Apply this global change?')) {
      setImmediate(async () => {
        await onPrompt?.();
        input.end(answer);
      });
    }
  });
  const result = await integrateCodex({ directory, input, output });
  return { result, transcript };
}

async function backups(directory, file) {
  return (await fs.readdir(directory)).filter(entry => entry.startsWith(file + '.tap-backup-'));
}

test('clean installation shows the exact patch and adds one block; reinstall is a no-op', async context => {
  const directory = await codexHome(context);
  const target = path.join(directory, 'AGENTS.md');
  const first = await run(directory, 'yes\n');
  assert.equal(first.result, 'updated');
  assert.ok(first.transcript.includes('+++ ' + target));
  assert.ok(first.transcript.indexOf('+' + marker) < first.transcript.indexOf('Apply this global change?'));
  const original = await fs.readFile(target, 'utf8');
  assert.equal(original.split(marker).length, 2);
  assert.deepEqual(await backups(directory, 'AGENTS.md'), []);
  assert.equal((await run(directory)).result, 'unchanged');
  assert.equal(await fs.readFile(target, 'utf8'), original);
});

test('updates only the managed block and saves the original bytes', async context => {
  const directory = await codexHome(context);
  const file = 'AGENTS.md';
  const target = path.join(directory, file);
  const prior = '\uFEFF# My instructions\r\nKeep this.\r\n';
  const following = '\r\n# My other instructions\r\nNo final newline';
  const old = prior + marker + '\r\nOld TAP guidance\r\n' + end + following;
  await fs.writeFile(target, old);
  const result = await run(directory, 'yes\n');
  assert.equal(result.result, 'updated');
  assert.match(result.transcript, /-Old TAP guidance\r?\n/);
  assert.doesNotMatch(result.transcript, /My other instructions|Keep this/);
  const updated = await fs.readFile(target, 'utf8');
  assert.ok(updated.startsWith(prior + marker + '\r\n'));
  assert.ok(updated.endsWith(end + following));
  assert.equal(updated.split(marker).length, 2);
  const [backup, ...other] = await backups(directory, file);
  assert.deepEqual(other, []);
  assert.deepEqual(await fs.readFile(path.join(directory, backup)), Buffer.from(old));
  assert.equal((await run(directory)).result, 'unchanged');
  assert.deepEqual(await backups(directory, file), [backup]);
});

test('prefers a non-empty override and leaves the base intact', async context => {
  const directory = await codexHome(context);
  const regular = path.join(directory, 'AGENTS.md');
  const override = path.join(directory, 'AGENTS.override.md');
  await fs.writeFile(regular, 'Base instructions\n');
  await fs.writeFile(override, 'Override instructions');
  const result = await run(directory, 'yes\n');
  assert.equal(result.result, 'updated');
  assert.ok(result.transcript.includes('+++ ' + override));
  assert.match(result.transcript, /\\ No newline at end of file/);
  assert.equal(await fs.readFile(regular, 'utf8'), 'Base instructions\n');
  assert.ok((await fs.readFile(override, 'utf8')).startsWith('Override instructions\n\n' + marker));
  const [backup] = await backups(directory, 'AGENTS.override.md');
  assert.equal(await fs.readFile(path.join(directory, backup), 'utf8'), 'Override instructions');
});

test('an empty override is skipped in favor of the base', async context => {
  const directory = await codexHome(context);
  const override = path.join(directory, 'AGENTS.override.md');
  await fs.writeFile(override, ' \r\n');
  const regular = path.join(directory, 'AGENTS.md');
  await fs.writeFile(regular, 'Base instructions\n');
  const result = await run(directory, 'yes\n');
  assert.ok(result.transcript.includes('+++ ' + regular));
  assert.equal(await fs.readFile(override, 'utf8'), ' \r\n');
  assert.ok((await fs.readFile(regular, 'utf8')).includes(marker));
});

test('declining or reaching EOF leaves the existing file unchanged', async context => {
  const directory = await codexHome(context);
  const target = path.join(directory, 'AGENTS.md');
  await fs.writeFile(target, 'Personal guidance');
  assert.equal((await run(directory, 'no\n')).result, 'declined');
  assert.equal((await run(directory)).result, 'declined');
  assert.equal(await fs.readFile(target, 'utf8'), 'Personal guidance');
  assert.deepEqual(await fs.readdir(directory), ['AGENTS.md']);
});

test('non-interactive CLI cannot approve via stdin or create CODEX_HOME', async context => {
  const temp = await codexHome(context);
  const directory = path.join(temp, 'fresh codex');
  for (const args of [[], ['--preview']]) {
    const child = spawnSync(process.execPath, [script, ...args], {
      env: { ...process.env, CODEX_HOME: directory }, input: 'yes\n', encoding: 'utf8'
    });
    assert.equal(child.status, 0, child.stderr);
    assert.ok(child.stdout.includes(path.join(directory, 'AGENTS.md')));
    assert.match(child.stdout, /Skipped global integration/);
    await assert.rejects(fs.stat(directory), { code: 'ENOENT' });
  }
});

test('requires a new review if instructions change between preview and consent', async context => {
  const directory = await codexHome(context);
  const target = path.join(directory, 'AGENTS.md');
  await fs.writeFile(target, 'Original');
  await assert.rejects(run(directory, 'yes\n', () => fs.writeFile(target, 'Concurrent edit')),
    /changed after preview/);
  assert.equal(await fs.readFile(target, 'utf8'), 'Concurrent edit');
  assert.deepEqual(await fs.readdir(directory), ['AGENTS.md']);
});

test('does not rewrite malformed managed markers', async context => {
  const directory = await codexHome(context);
  const target = path.join(directory, 'AGENTS.md');
  await fs.writeFile(target, marker + '\nOnly a start marker\n');
  await assert.rejects(run(directory, 'yes\n'), /incomplete, duplicated or misplaced/);
  assert.deepEqual(await fs.readdir(directory), ['AGENTS.md']);
});

