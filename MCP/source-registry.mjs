import { fold, sha256 } from './note-sections.mjs';

export const REGISTRY_PATH = '2 Resources/_System/Source Registry.md';
const relativeNote = p => typeof p === 'string' && p.length <= 500 && p.endsWith('.md') && p !== REGISTRY_PATH && !p.includes('\\') && !p.split('/').some(s => !s || s.startsWith('.') || /[:<>"|?*\x00-\x1f]/.test(s) || /[. ]$/.test(s));
const labels = value => Array.isArray(value) && value.length <= 12 && value.every(s => typeof s === 'string' && s.trim() && s.length <= 120);

// Only this bounded JSON block is configuration. The surrounding Markdown is data.
export function parseRegistry(text) {
  if (typeof text !== 'string' || Buffer.byteLength(text) > 65536) throw Error('Registry exceeds 64 KiB.');
  const blocks = [...text.matchAll(/^```source-registry\r?\n([\s\S]*?)^```[ \t]*\r?$/gm)];
  if (blocks.length !== 1) throw Error('Expected one source-registry block.');
  const data = JSON.parse(blocks[0][1]);
  if (!data || data.version !== 1 || Object.keys(data).some(k => !['version', 'sources'].includes(k)) || !Array.isArray(data.sources) || data.sources.length > 30) throw Error('Invalid registry.');
  const seen = new Set();
  for (const s of data.sources) {
    if (!s || Object.keys(s).some(k => !['path', 'role', 'topics', 'aliases', 'scope'].includes(k)) || !relativeNote(s.path) || seen.has(s.path) || !['primary', 'supporting'].includes(s.role) || !labels(s.topics) || !s.topics.length || !labels(s.aliases) || typeof s.scope !== 'string' || !s.scope.trim() || s.scope.length > 600) throw Error('Invalid registry source.');
    seen.add(s.path);
  }
  return data.sources;
}

export async function loadRegistry(read) {
  try {
    const text = await read(REGISTRY_PATH), sources = parseRegistry(text);
    return { sources, status: { path: REGISTRY_PATH, state: 'loaded', sha256: sha256(text), sources: sources.length } };
  } catch (error) {
    return { sources: [], status: { path: REGISTRY_PATH, state: error.code === 'ENOENT' ? 'missing' : 'invalid_or_unreadable', sources: 0 } };
  }
}

export function registryWeight(source, terms) {
  if (!terms.length) return 0;
  const coverage = Math.max(...[...source.topics, ...source.aliases].map(label => {
    const words = fold(label).match(/[\p{L}\p{N}]+/gu) ?? [];
    return terms.filter(t => words.some(w => t === w || t.length > 5 && w.length > 5 && t.slice(0, -2) === w.slice(0, -2))).length / terms.length;
  }));
  return coverage >= .6 ? coverage * (source.role === 'primary' ? 1 : .35) : 0;
}
