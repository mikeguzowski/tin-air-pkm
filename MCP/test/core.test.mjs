import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { TaskNotesAdapter } from '../tasknotes.mjs';

const mcp = fileURLToPath(new URL('../', import.meta.url));
const template = path.resolve(mcp, '../TAP Second Brain');
const systemPath = '2 Resources/_System/Agenci';

test('Core resolves all roles on a fresh synthetic vault', async context => {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'tin-air-core-'));
  context.after(() => fs.rm(temp, { recursive: true, force: true }));
  const vault = path.join(temp, 'Clean TAP');
  const data = path.join(temp, 'index');
  await fs.mkdir(vault);
  await fs.mkdir(data);
  await fs.copyFile(path.join(template, 'README.md'), path.join(vault, 'README.md'));
  await fs.cp(path.join(template, systemPath), path.join(vault, systemPath), { recursive: true });
  const privateFolders = [
    '1 Initiatives/Personal', '3 Notes', '5 Archive',
    '1 Inicjatywy/Osobiste', '3 Notatki', '5 Archiwum'
  ];
  for (const relative of ['0 Inbox/sample.md', ...privateFolders.map(folder => folder + '/sample.md')]) {
    const file = path.join(vault, relative);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, '# Synthetic fixture\n');
  }

  const calls = [
    ['tools/list', {}],
    ...['organize my inbox', 'plan my week', 'audit Tin AIr architecture', 'park this task',
      'audit my React app architecture', 'plan my week and organize my inbox'].map(intent => [
      'tools/call', { name: 'resolve_agent', arguments: { intent } }
    ]),
    ['tools/call', { name: 'resolve_agent', arguments: { intent: 'Review scope', agent_name: 'Architect' } }],
    ['tools/call', { name: 'list_notes', arguments: {} }],
    ['tools/call', { name: 'read_note', arguments: { path: systemPath + '/_Wspolne/START.md' } }],
    ['initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'TAP smoke test', version: '1.0.0' } }]
  ];
  const runServer = (requests, settings) => spawnSync(process.execPath, [path.join(mcp, 'server.mjs')], {
    cwd: temp,
    encoding: 'utf8',
    env: { ...process.env, OBSIDIAN_VAULT: vault, MCP_DATA_DIR: data, MCP_DISABLE_BACKGROUND_INDEX: '1', ...settings },
    input: requests.map(([method, params], id) => JSON.stringify({ jsonrpc: '2.0', id, method, params })).join('\n') + '\n',
    timeout: 30000
  });
  const child = runServer(calls, { MCP_SEARCH_MODE: 'hybrid', MCP_ENABLE_TASKNOTES: '1' });
  assert.equal(child.status, 0, child.stderr || String(child.error));
  const results = child.stdout.trim().split('\n').map(line => JSON.parse(line).result);
  assert.equal(results.length, calls.length);
  const toolNames = new Set(results[0].tools.map(tool => tool.name));
  for (const name of ['resolve_agent', 'read_note', 'hybrid_search', 'tasknotes_health', 'tasknotes_query_tasks']) {
    assert.ok(toolNames.has(name), name + ' should be available on a clean Core');
  }
  assert.ok(!toolNames.has('read_image'));
  assert.equal(results[10].serverInfo.version, '2.6.0-tap.1');
  const [archivist, planner, architect, park, unrelated, ambiguous, explicit] =
    results.slice(1, 8).map(result => result.structuredContent);
  assert.deepEqual([archivist, planner, architect, park].map(result => result.role.name), ['Archivist', 'Planner', 'Architect', 'tin-park']);
  for (const result of [archivist, planner, architect]) {
    assert.equal(result.status, 'resolved');
    assert.match(result.instruction.version, /^\d+\.\d+\.\d+$/);
    assert.deepEqual(result.context.missing, []);
  }
  assert.equal(unrelated.status, 'no_match');
  assert.equal(ambiguous.status, 'ambiguous');
  assert.equal(ambiguous.instruction, undefined);
  assert.equal(explicit.reason, 'agent_name');
  assert.equal(explicit.role.runtime_id, 'tin-air-architect');
  assert.equal(planner.role.kind, 'agent');
  assert.equal(park.role.kind, 'procedure');
  assert.equal(park.role.runtime_id, undefined);
  assert.match(park.instruction.path, /tin-park\/SKILL\.md$/);
  const listing = JSON.parse(results[8].content[0].text).paths;
  assert.ok(listing.includes('0 Inbox/sample.md'));
  for (const folder of privateFolders) assert.ok(!listing.includes(folder + '/sample.md'));
  const entry = JSON.parse(results[9].content[0].text);
  assert.match(entry.content, /Core entry point/);

  const moreCalls = [
    { intent: 'Przekaż zadanie Architektowi: plan my week' },
    { intent: 'Planisto, organize my inbox' },
    { intent: 'Organize my inbox', agent_name: 'Planner' },
    { intent: 'Explain the example „plan my week”' },
    { intent: 'Organize my inbox. Example: “plan my week”' },
    { intent: 'Review a sample', agent_name: 'Unknown fixture role' },
    { intent: 'Zaplanuj mój tydzień' },
    { intent: 'Apply approved Tin AIr change' }
  ].map(args => ['tools/call', { name: 'resolve_agent', arguments: args }]);
  const more = runServer(moreCalls, { MCP_SEARCH_MODE: 'lexical' });
  assert.equal(more.status, 0, more.stderr || String(more.error));
  const [inflected, addressed, override, quote, mixed, missing, polishPlan, change] = more.stdout.trim().split('\n')
    .map(line => JSON.parse(line).result.structuredContent);
  assert.equal(inflected.role.runtime_id, 'tin-air-architect');
  assert.equal(addressed.role.runtime_id, 'tin-air-planner');
  assert.equal(override.role.runtime_id, 'tin-air-planner');
  assert.equal(quote.status, 'no_match');
  assert.equal(mixed.role.runtime_id, 'tin-air-archivist');
  assert.equal(missing.status, 'unknown_agent');
  assert.equal(polishPlan.role.runtime_id, 'tin-air-planner');
  assert.equal(polishPlan.reason, 'intent');
  assert.equal(change.status, 'resolved');
  assert.equal(change.role.kind, 'procedure');
  assert.equal(change.instruction.path, systemPath + '/_Wspolne/skills/tin-instruction-change/SKILL.md');

  const lexical = runServer([
    ['tools/list', {}],
    ['tools/call', { name: 'hybrid_search', arguments: { query: 'Synthetic fixture' } }],
    ['tools/call', { name: 'tasknotes_health', arguments: {} }]
  ], {
    MCP_SEARCH_MODE: 'lexical',
    MCP_ENABLE_TASKNOTES: '0',
    MCP_DOWNLOAD_MODEL: '1',
    MCP_DISABLE_BACKGROUND_INDEX: '0'
  });
  assert.equal(lexical.status, 0, lexical.stderr || String(lexical.error));
  const [capabilities, search, taskCall] = lexical.stdout.trim().split('\n').map(line => JSON.parse(line).result);
  assert.ok(!capabilities.tools.some(tool => tool.name === 'semantic_search' || tool.name.startsWith('tasknotes_')));
  const match = search.structuredContent;
  assert.equal(match.semantic_available, false);
  assert.equal(match.index.search_mode, 'lexical');
  assert.equal(match.index.model, null);
  assert.equal(match.index.notes, 0);
  assert.deepEqual(match.matches.map(note => note.path), ['0 Inbox/sample.md']);
  assert.equal(taskCall.isError, true);
});

test('TaskNotes rejects a configured vault different from MCP before requesting the API', async context => {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'tin-air-tasknotes-'));
  context.after(() => fs.rm(temp, { recursive: true, force: true }));
  const configuredVault = path.join(temp, 'configured');
  await fs.mkdir(configuredVault);
  const configPath = path.join(temp, 'settings.json');
  await fs.writeFile(configPath, JSON.stringify({ vaultPath: configuredVault, port: 8080 }));
  const adapter = new TaskNotesAdapter({
    configPath,
    expectedVaultPath: path.join(temp, 'different'),
    fetch: () => assert.fail('API request must not be sent')
  });
  await assert.rejects(() => adapter.configuration(), /different vault/);
});

test('TaskNotes accepts a local API token and keeps support for older plugin settings', async context => {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'tin-air-tasknotes-token-'));
  context.after(() => fs.rm(temp, { recursive: true, force: true }));
  const vaultPath = await fs.realpath(temp);
  const plugin = path.join(vaultPath, '.obsidian/plugins/tasknotes');
  await fs.mkdir(plugin, { recursive: true });
  const settings = path.join(plugin, 'data.json');
  const configPath = path.join(vaultPath, 'settings.json');
  const port = 49152;
  const adapter = new TaskNotesAdapter({ configPath, expectedVaultPath: vaultPath });

  await fs.writeFile(settings, JSON.stringify({ enableAPI: true, apiPort: port }));
  await fs.writeFile(configPath, JSON.stringify({ vaultPath, port, apiToken: ' test-file-token ' }));
  assert.equal((await adapter.configuration()).token, 'test-file-token');

  await fs.writeFile(configPath, JSON.stringify({ vaultPath, port }));
  await assert.rejects(() => adapter.configuration(), /TaskNotes token unavailable/);
  await fs.writeFile(settings, JSON.stringify({ enableAPI: true, apiPort: port, apiAuthToken: 'test-legacy-token' }));
  assert.equal((await adapter.configuration()).token, 'test-legacy-token');
});

