import { createHash } from 'node:crypto';
import path from 'node:path';

const root = '2 Resources/_System/Agenci';
const shared = root + '/_Wspolne';
const routerPath = shared + '/Router.md';
const normal = value => value.toLowerCase().replaceAll('ł', 'l')
  .normalize('NFD').replace(/\p{M}/gu, '');
const words = value => normal(value).match(/[a-z0-9]+/g) ?? [];
const alias = value => words(value).join(' ');
const includePrefix = (token, pattern) => pattern.endsWith('*')
  ? token.startsWith(pattern.slice(0, -1)) : token === pattern;

function routerRows(content) {
  const rows = [];
  for (const line of content.split(/\r?\n/)) {
    const row = line.match(/^\|\s*([^|]+?)\s*\|\s*\[([^\]]+)\]\((\.\.\/[\w-]+\/AGENT\.md|skills\/[\w-]+\/SKILL\.md)(?: "([\w-]+)")?\)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|(?:\s*([^|]*?)\s*\|)?\s*$/);
    if (!row) continue;
    const [, , name, target, runtimeId, context, signals, aliases = ''] = row;
    const instructionPath = path.posix.join(shared, target);
    const id = path.posix.basename(path.posix.dirname(instructionPath));
    rows.push({ name, id, runtimeId, instructionPath, context,
      aliases: [name, id, runtimeId, ...aliases.split(';')].filter(Boolean).map(alias),
      signals: signals.split(';').map(signal => signal.trim()).filter(Boolean) });
  }
  if (!rows.length) throw Error('Canonical routing table or its intent signals are missing.');
  return rows;
}

// These percentages are relative evidence shares, not calibrated probabilities.
function rankedCandidates(matches) {
  const total = matches.reduce((sum, match) => sum + match.weight, 0);
  const ranked = matches.map(({ row, weight, signals }) => ({
    id: row.id, name: row.name, signals,
    confidence_percent: Math.floor(weight * 100 / total),
    remainder: weight * 100 % total, weight
  })).sort((a, b) => b.remainder - a.remainder || b.weight - a.weight);
  const pointsLeft = 100 - ranked.reduce((sum, item) => sum + item.confidence_percent, 0);
  for (const item of ranked.slice(0, pointsLeft)) item.confidence_percent++;
  return ranked.sort((a, b) => b.weight - a.weight)
    .map(({ remainder, weight, ...candidate }) => candidate);
}

function actionableIntent(intent) {
  return intent.replace(/^\s*>.*$/gm, ' ')
    .replace(/^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm, ' ')
    .replace(/„[^”]+”|“[^”]+”|«[^»]+»|\x22[^\x22]+\x22|(?<!\p{L})'[^'\n]+'(?!\p{L})|`[^`\n]+`/gu, ' ');
}

function choose(rows, intent, agentName) {
  if (agentName !== undefined) {
    const matching = rows.filter(row => row.aliases.includes(alias(agentName)));
    if (matching.length === 1) return { status: 'resolved', row: matching[0], reason: 'agent_name' };
    return matching.length ? { status: 'ambiguous', candidates: rankedCandidates(matching.map(row => ({ row, weight: 1, signals: [] }))) } : { status: 'unknown_agent' };
  }
  const actionable = actionableIntent(intent);
  const addressedTo = actionable.match(/^\s*([^,!:]{2,80})[,!:]/)?.[1];
  const delegation = alias(actionable).match(/^(?:please )?(?:use|ask|delegate(?: this| the task)? to|uzyj|popros|przekaz(?: zadanie)?(?: do)?) (?:the )?(.+)$/)?.[1];
  const explicit = rows.filter(row => row.aliases.some(name => name && (
    (addressedTo && alias(addressedTo) === name) ||
    delegation === name || delegation?.startsWith(name + ' ')
  )));
  if (explicit.length === 1) return { status: 'resolved', row: explicit[0], reason: 'addressed_role' };
  if (explicit.length > 1) return { status: 'ambiguous',
    candidates: rankedCandidates(explicit.map(row => ({ row, weight: 1, signals: [] }))) };
  const tokens = words(actionable);
  const scored = rows.map(row => {
    const coverage = new Set();
    const matches = row.signals.flatMap(signal => {
      const pattern = normal(signal).match(/[a-z0-9]+\*?/g) ?? [];
      const index = pattern.length ? tokens.findIndex((_, start) =>
        pattern.every((part, offset) => includePrefix(tokens[start + offset] ?? '', part))) : -1;
      if (index < 0) return [];
      // Overlapping signals should not count the same evidence twice.
      for (let offset = 0; offset < pattern.length; offset++) coverage.add(index + offset);
      return [{ signal, length: pattern.length }];
    });
    const specificity = Math.max(0, ...matches.map(match => match.length));
    return { row, matches, specificity, weight: 2 * specificity + coverage.size };
  });
  const best = Math.max(...scored.map(candidate => candidate.specificity));
  if (best === 0) return { status: 'no_match' };
  const matching = scored.filter(candidate => candidate.specificity === best);
  if (matching.length !== 1) return {
    status: 'ambiguous',
    candidates: rankedCandidates(matching.map(({ row, weight, matches }) => ({
      row, weight, signals: matches.map(match => match.signal)
    })))
  };
  const [{ row, matches }] = matching;
  return { status: 'resolved', row, reason: 'intent', signals: matches.map(match => match.signal) };
}

const digest = value => createHash('sha256').update(value).digest('hex');
function document(path, content) {
  const version = content.match(/^\s*(?:\*\*)?(?:Version|Wersja)\s+(?:procedury\s+)?v?(\d+\.\d+(?:\.\d+)?)(?!\.\d)/im)?.[1] ?? null;
  return { path, sha256: digest(content), version, content };
}

export async function resolveAgent(readNote, args) {
  const { intent, agent_name: agentName } = args;
  if (typeof intent !== 'string' || !intent.trim() || intent.length > 2000 ||
      (agentName !== undefined && (typeof agentName !== 'string' || !agentName.trim() || agentName.length > 150))) {
    throw Error('Provide an intent of 1–2000 characters and optionally an agent_name of 1–150 characters.');
  }
  let router;
  try { router = await readNote(routerPath); }
  catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return { status: 'missing_source', routing: { path: routerPath, sha256: null }, candidates: [], missing: [routerPath] };
  }
  const routing = { path: routerPath, sha256: digest(router) };
  const { status, row, reason, candidates = [], signals = [] } = choose(routerRows(router), intent, agentName);
  if (status !== 'resolved') return { status, routing, candidates };

  const role = { id: row.id, name: row.name, kind: row.instructionPath.endsWith('/AGENT.md') ? 'agent' : 'procedure' };
  if (row.runtimeId) role.runtime_id = row.runtimeId;
  let instruction;
  try { instruction = document(row.instructionPath, await readNote(row.instructionPath)); }
  catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return { status: 'missing_source', routing, candidates, role, missing: [row.instructionPath] };
  }
  const supportingPaths = [shared + '/Standard.md', shared + '/Memory.md'];
  if (role.kind === 'agent') supportingPaths.push(path.posix.join(path.posix.dirname(row.instructionPath), 'Memory.md'));
  const supporting = await Promise.all(supportingPaths.map(async file => {
    try { return { document: document(file, await readNote(file)) }; }
    catch (error) {
      if (error.code !== 'ENOENT') throw error;
      return { missing: file };
    }
  }));
  return {
    status, routing, candidates, reason, signals, role, instruction,
    context: {
      hint: row.context,
      documents: supporting.map(item => item.document).filter(Boolean),
      missing: supporting.map(item => item.missing).filter(Boolean),
      other_sources: ['README.md']
    }
  };
}
