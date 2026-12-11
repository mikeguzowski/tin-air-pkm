import { createHash } from 'node:crypto';
export const sha256 = text => createHash('sha256').update(text).digest('hex');
export const fold = text => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replaceAll('ł', 'l');
export function linesOf(text) {
  const starts = [0]; for (let i = 0; i < text.length; i++) if (text[i] === '\n') starts.push(i + 1);
  return starts.map((start, i) => ({ start, end: starts[i + 1] ?? text.length, text: text.slice(start, starts[i + 1] ?? text.length).replace(/\r?\n$/, '') }));
}
export function headingsOf(text) {
  const lines = linesOf(text), headings = [], stack = []; let fence = null, frontmatter = lines[0]?.text.trim() === '---';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].text;
    if (frontmatter) { if (i > 0 && /^(---|\.\.\.)\s*$/.test(line)) frontmatter = false; continue; }
    const f = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (f) { if (!fence) fence = f[1]; else if (f[1][0] === fence[0] && f[1].length >= fence.length && !f[2].trim()) fence = null; continue; }
    if (fence) continue;
    const h = /^ {0,3}(#{1,6})[ \t]+(.+?)\s*$/.exec(line);
    if (!h) continue;
    const level = h[1].length, title = h[2].replace(/[ \t]+#+[ \t]*$/, '').trim();
    while (stack.length && stack.at(-1).level >= level) stack.pop();
    const item = { title, level, line: i + 1, start: lines[i].start, path: [...stack.map(s => s.title), title].join(' > ') };
    headings.push(item); stack.push(item);
  }
  return headings;
}
export const titleAliases = title => /\b(cv|resume|curriculum vitae)\b/.test(fold(title)) ? 'Curriculum vitae. Professional experience. Career history. Qualifications. Doświadczenie zawodowe. Kariera zawodowa. Kompetencje.' : '';
export function metadataText(name, text) {
  const hs = headingsOf(text); const title = name.split('/').at(-1).replace(/\.md$/i, '');
  // Expand standard document terminology, never a personal path or source registry.
  const aliases = titleAliases(title);
  const ordered = [...hs.filter(h => h.level === 1), ...hs.filter(h => h.level === 2), ...hs.filter(h => h.level > 2)];
  return { title, searchTitle: [title, aliases].filter(Boolean).join(' '), headings: hs.map(h => h.path).join('\n'), metadata: (aliases ? [title, aliases] : [title, name.replace(/\.md$/i, '').replaceAll('/', ' '), ...ordered.map(h => h.title)]).join('\n').slice(0, 2000) };
}
function integer(value, fallback, min, max, name) { if (value === undefined) return fallback; if (!Number.isInteger(value) || value < min || value > max) throw Error(`${name} must be an integer from ${min} to ${max}.`); return value; }
function checkVersion(text, args) { const sha = sha256(text); if (args.expected_sha256 !== undefined && args.expected_sha256 !== sha) throw Error('Note changed; read it again before continuing.'); return sha; }
function lineAt(lines, offset) { let low = 0, high = lines.length - 1; while (low < high) { const middle = Math.ceil((low + high) / 2); if (lines[middle].start <= offset) low = middle; else high = middle - 1; } return low; }
function safeEnd(text, start, count) { let end = Math.min(text.length, start + count); if (end < text.length && end > start && /[\uD800-\uDBFF]/.test(text[end - 1]) && /[\uDC00-\uDFFF]/.test(text[end])) end--; return end; }
export function searchInNote(name, text, args) {
  const sha = checkVersion(text, args);
  if (typeof args.query !== 'string' || !args.query.trim() || args.query.length > 1000) throw Error('query must contain 1–1000 characters.');
  if (args.case_sensitive !== undefined && typeof args.case_sensitive !== 'boolean') throw Error('case_sensitive must be boolean.');
  const limit = integer(args.limit, 20, 1, 100, 'limit'), context = integer(args.context_lines, 1, 0, 5, 'context_lines'), maxChars = integer(args.max_chars, 12000, 100, 20000, 'max_chars');
  const offset = integer(args.start_offset, 0, 0, text.length, 'start_offset'), lines = linesOf(text), hs = headingsOf(text);
  const escaped = args.query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(escaped, args.case_sensitive ? 'gu' : 'giu'); re.lastIndex = offset;
  const matches = []; let used = 0, next = null, match;
  while ((match = re.exec(text))) {
    const line = lineAt(lines, match.index), last = lineAt(lines, match.index + match[0].length - 1);
    const startLine = Math.max(0, line - context), endLine = Math.min(lines.length - 1, last + context);
    const budget = Math.min(1600, maxChars - used);
    if (matches.length >= limit || budget < 100) { next = match.index; break; }
    const start = Math.max(lines[startLine].start, match.index - Math.floor(budget / 3));
    const end = Math.min(lines[endLine].end, safeEnd(text, start, budget));
    const heading = hs.filter(h => h.start <= match.index).at(-1)?.path ?? '';
    const excerpt = text.slice(start, end); used += excerpt.length;
    matches.push({ line: line + 1, column: match.index - lines[line].start + 1, start_offset: match.index, end_offset: match.index + match[0].length, heading, excerpt, excerpt_start_offset: start, excerpt_truncated: start > lines[startLine].start || end < lines[endLine].end });
  }
  return { path: name, sha256: sha, total_lines: lines.length, matches, truncated: next !== null, next_offset: next };
}
export function readNoteSection(name, text, args) {
  const sha = checkVersion(text, args), lines = linesOf(text), hs = headingsOf(text);
  const maxChars = integer(args.max_chars, 12000, 100, 20000, 'max_chars');
  let start = 0, end = text.length, section = '';
  if (args.heading !== undefined) {
    if (typeof args.heading !== 'string' || !args.heading.trim() || args.heading.length > 500 || args.start_line !== undefined || args.end_line !== undefined) throw Error('Use a heading OR a line range.');
    const wanted = args.heading.trim().toLowerCase(); const options = hs.filter(h => h.title.toLowerCase() === wanted || h.path.toLowerCase() === wanted);
    if (!options.length) throw Error('Heading not found.');
    if (options.length > 1 && args.occurrence === undefined) throw Error('Ambiguous heading. Provide occurrence (1-based) or a full heading path: ' + options.slice(0, 10).map(h => `${h.path} [line ${h.line}]`).join('; '));
    const occurrence = integer(args.occurrence, 1, 1, options.length, 'occurrence'), selected = options[occurrence - 1];
    start = selected.start; end = hs.find(h => h.start > start && h.level <= selected.level)?.start ?? text.length; section = selected.path;
  } else {
    if (args.occurrence !== undefined || args.start_line === undefined) throw Error('Provide heading or start_line.');
    const first = integer(args.start_line, 1, 1, lines.length, 'start_line'), last = integer(args.end_line, lines.length, first, lines.length, 'end_line');
    start = lines[first - 1].start; end = lines[last - 1].end;
  }
  const offset = integer(args.offset, start, start, end, 'offset'), stop = Math.min(end, safeEnd(text, offset, maxChars));
  return { path: name, sha256: sha, heading: section, start_line: lineAt(lines, offset) + 1, end_line: lineAt(lines, Math.max(offset, stop - 1)) + 1, total_lines: lines.length, start_offset: offset, end_offset: stop, content: text.slice(offset, stop), truncated: stop < end, next_offset: stop < end ? stop : null };
}
