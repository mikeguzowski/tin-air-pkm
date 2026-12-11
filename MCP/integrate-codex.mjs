import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { createInterface } from 'node:readline/promises';
import { pathToFileURL } from 'node:url';

const start = '<!-- BEGIN TAP CODEX ROUTING -->';
const end = '<!-- END TAP CODEX ROUTING -->';
const block = [
  start,
  '## Tin AIr PKM (TAP)',
  '',
  'When working on a Tin AIr request in a TAP checkout, follow that checkout\'s project instructions and Core Router. ' +
    'The coordinator must launch the selected registered agent or read and apply the selected procedure. ' +
    'Wait for explicit approval before replacing or skipping a required agent or procedure. Use this guidance only in TAP projects.',
  end
].join('\n');

async function readFile(file) {
  try {
    const stat = await fs.lstat(file);
    if (!stat.isFile()) throw new Error('Expected a regular instruction file. Review this path manually: ' + file);
    const bytes = await fs.readFile(file);
    // Keep an existing BOM and reject invalid UTF-8 before proposing any edit.
    const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
    return { file, bytes, text, mode: stat.mode & 0o777 };
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return { file, bytes: null, text: '', mode: 0o600 };
  }
}

async function activeInstructions(directory) {
  const override = await readFile(path.join(directory, 'AGENTS.override.md'));
  return override.text.trim() ? override : readFile(path.join(directory, 'AGENTS.md'));
}

function managedInstructions(text) {
  const newline = text.match(/\r?\n/)?.[0] ?? '\n';
  const lines = block.replaceAll('\n', newline);
  const beginning = text.indexOf(start);
  const ending = text.indexOf(end);
  if (beginning === -1 && ending === -1) {
    const separator = !text || text === '\uFEFF' ? '' : text.endsWith(newline) ? newline : newline.repeat(2);
    return text + separator + lines + newline;
  }
  const wholeLine = (index, marker) => {
    const previous = text[index - 1];
    const next = text.slice(index + marker.length);
    return (index === 0 || previous === '\n' || (index === 1 && previous === '\uFEFF')) &&
      (next === '' || /^\r?\n/.test(next));
  };
  if (beginning < 0 || ending <= beginning ||
      text.indexOf(start, beginning + start.length) !== -1 ||
      text.indexOf(end, ending + end.length) !== -1 ||
      !wholeLine(beginning, start) || !wholeLine(ending, end)) {
    throw new Error('TAP markers are incomplete, duplicated or misplaced. Review this file manually before integrating.');
  }
  return text.slice(0, beginning) + lines + text.slice(ending + end.length);
}

function showDiff(output, target, proposed) {
  const { file, bytes, text } = target;
  const before = text.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  const after = proposed.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  let first = 0;
  let last = 0;
  while (first < before.length && before[first] === after[first]) first++;
  while (last < before.length - first && last < after.length - first &&
         before.at(-1 - last) === after.at(-1 - last)) last++;
  const removed = before.slice(first, before.length - last);
  const added = after.slice(first, after.length - last);
  output.write('--- ' + (bytes ? file : '/dev/null') + '\n+++ ' + file + '\n');
  output.write('@@ -' + (first + Number(removed.length > 0)) + ',' + removed.length +
    ' +' + (first + Number(added.length > 0)) + ',' + added.length + ' @@\n');
  for (const [prefix, lines] of [['-', removed], ['+', added]]) {
    for (const line of lines) {
      // Preserve exact whitespace in the diff and prevent terminal control sequences.
      const display = line.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f]/g, c =>
        '\\x' + c.charCodeAt(0).toString(16).padStart(2, '0'));
      output.write(prefix + display + (line.endsWith('\n') ? '' : '\n\\ No newline at end of file\n'));
    }
  }
}

async function writeApprovedChange(directory, target, proposed) {
  await fs.mkdir(directory, { recursive: true });
  const lockPath = path.join(directory, '.tap-codex-integration.lock');
  const lock = await fs.open(lockPath, 'wx', 0o600);
  const temporary = target.file + '.tap-' + randomUUID() + '.tmp';
  try {
    const current = await activeInstructions(directory);
    if (current.file !== target.file || Boolean(current.bytes) !== Boolean(target.bytes) ||
        (current.bytes && !current.bytes.equals(target.bytes)) || current.mode !== target.mode) {
      throw new Error('The active instructions changed after preview. Run the integration again to review the new diff.');
    }
    let backup;
    if (target.bytes) {
      backup = target.file + '.tap-backup-' + randomUUID();
      await fs.writeFile(backup, target.bytes, { flag: 'wx', mode: 0o600 });
    }
    await fs.writeFile(temporary, proposed, { flag: 'wx', mode: target.mode });
    await fs.rename(temporary, target.file);
    return backup;
  } finally {
    await Promise.allSettled([fs.unlink(temporary), lock.close()]);
    await fs.unlink(lockPath);
  }
}

export async function integrateCodex({
  directory = process.env.CODEX_HOME
    ? path.resolve(process.env.CODEX_HOME)
    : path.join(os.homedir(), '.codex'),
  input = process.stdin,
  output = process.stdout,
  preview = false
} = {}) {
  const target = await activeInstructions(directory);
  output.write('Global Codex instructions: ' + target.file + '\n');
  const proposed = managedInstructions(target.text);
  if (proposed === target.text) {
    output.write('The TAP block is already current.\n');
    return 'unchanged';
  }
  showDiff(output, target, proposed);
  if (preview || !input.isTTY || !output.isTTY) {
    output.write('Skipped global integration. Run interactively to review and approve the change.\n');
    return 'skipped';
  }
  const prompt = createInterface({ input, output, terminal: false });
  const interrupted = new AbortController();
  prompt.once('close', () => interrupted.abort());
  let answer;
  try {
    answer = await prompt.question('Apply this global change? Type yes to approve, or press Enter to skip: ',
      { signal: interrupted.signal });
  } catch (error) {
    if (error.name !== 'AbortError' && error.code !== 'ERR_USE_AFTER_CLOSE') throw error;
  } finally {
    prompt.close();
  }
  if (answer?.trim().toLowerCase() !== 'yes') {
    output.write('Skipped global integration.\n');
    return 'declined';
  }
  const backup = await writeApprovedChange(directory, target, proposed);
  if (backup) output.write('Backup: ' + backup + '\n');
  output.write('Updated ' + target.file + '\n');
  return 'updated';
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const args = process.argv.slice(2);
    if (args.length && (args.length !== 1 || args[0] !== '--preview')) {
      throw new Error('Usage: node MCP/integrate-codex.mjs [--preview]');
    }
    await integrateCodex({ preview: args[0] === '--preview' });
  } catch (error) {
    process.stderr.write('Codex integration: ' + error.message + '\n');
    process.exitCode = 1;
  }
}

