import { fold, metadataText, sha256, searchInNote, titleAliases } from './note-sections.mjs';
import { registryWeight } from './source-registry.mjs';
const STOP = new Set('jak jakie jaki jaka jakich mam moje moja moj moich i w we z ze o na do dla sie czym gdzie oraz czy mi mnie to jest sa'.split(' '));
const tokens = query => [...new Set(fold(query).match(/[\p{L}\p{N}]+/gu) ?? [])].filter(t => t.length > 1 && !STOP.has(t)).slice(0, 32);
const quote = s => '"' + s.replaceAll('"', '""') + '"';
const expression = query => tokens(query).map(t => t.length > 5 ? `${quote(t)} OR ${quote(t.slice(0, -2))}*` : quote(t)).join(' OR ');
const compare = (a, b) => b.score - a.score || a.path.localeCompare(b.path, 'en');
export class HybridSearch {
  constructor(db, read, rank) {
    this.db = db; this.read = read; this.rank = rank;
    db.exec(`CREATE TABLE IF NOT EXISTS documents(path TEXT PRIMARY KEY,sha TEXT NOT NULL,title TEXT NOT NULL,headings TEXT NOT NULL,metadata TEXT NOT NULL);
      CREATE VIRTUAL TABLE IF NOT EXISTS lexical_fts USING fts5(path UNINDEXED,title,path_terms,headings,body,tokenize='unicode61 remove_diacritics 2');
      CREATE TABLE IF NOT EXISTS document_vectors(path TEXT PRIMARY KEY,sha TEXT NOT NULL,metadata_sha TEXT NOT NULL,vector BLOB NOT NULL);
      CREATE TABLE IF NOT EXISTS index_state(key TEXT PRIMARY KEY,value TEXT NOT NULL);`);
  }
  upsert(name, text, sha) {
    const meta = metadataText(name, text);
    this.db.exec('BEGIN IMMEDIATE');
    try {
      this.db.prepare('DELETE FROM lexical_fts WHERE rowid=(SELECT rowid FROM documents WHERE path=?)').run(name);
      this.db.prepare('INSERT INTO documents(path,sha,title,headings,metadata) VALUES (?,?,?,?,?) ON CONFLICT(path) DO UPDATE SET sha=excluded.sha,title=excluded.title,headings=excluded.headings,metadata=excluded.metadata').run(name, sha, meta.title, meta.headings, meta.metadata);
      const rowid = this.db.prepare('SELECT rowid FROM documents WHERE path=?').get(name).rowid;
      this.db.prepare('INSERT INTO lexical_fts(rowid,path,title,path_terms,headings,body) VALUES (?,?,?,?,?,?)').run(rowid, name, fold(meta.searchTitle), fold(name), fold(meta.headings), fold(text));
      this.db.exec('COMMIT');
    } catch (e) { this.db.exec('ROLLBACK'); throw e; }
    return meta;
  }
  async search(query, { limit = 8, context = '', source_paths = [], registry = [] } = {}) {
    if (typeof query !== 'string' || !query.trim() || query.length > 1000) throw Error('query must contain 1–1000 characters.');
    if (!Number.isInteger(limit) || limit < 1 || limit > 30) throw Error('limit must be an integer from 1 to 30.');
    if (typeof context !== 'string' || context.length > 1000) throw Error('context must be at most 1000 characters.');
    if (!Array.isArray(source_paths) || source_paths.length > 20 || source_paths.some(p => typeof p !== 'string' || p.length > 500 || !p || p.replaceAll('\\', '/').split('/').some(part => !part || part.startsWith('.') || /[:<>"|?*\x00-\x1f]/.test(part)))) throw Error('source_paths must contain up to 20 relative note paths.');
    const sources = new Set(source_paths.map(p => p.replaceAll('\\', '/'))), all = this.db.prepare('SELECT path,sha,title,headings FROM documents').all(), docs = new Map(all.map(d => [d.path, d]));
    const candidates = new Map(), terms = tokens(query), q = fold(query.trim()), qPath = fold(query.trim().replaceAll('\\', '/')), contextTerms = tokens(context);
    const get = name => { if (!candidates.has(name)) candidates.set(name, { path: name, score: 0, reasons: [], semantic_score: null }); return candidates.get(name); };
    const ranked = (rows, weight, reason) => rows.forEach((row, i) => { const doc = docs.get(row.path); if (!doc || (row.sha && row.sha !== doc.sha)) return; const r = get(row.path); r.score += weight * 60 / (60 + i + 1); r.reasons.push(reason); if (row.score !== undefined) r.semantic_score = Math.max(r.semantic_score ?? -1, row.score); });
    const expr = expression(query);
    if (expr) ranked(this.db.prepare('SELECT path FROM lexical_fts WHERE lexical_fts MATCH ? ORDER BY bm25(lexical_fts,0,6,2,4,1),path LIMIT 80').all(expr), 1, 'text');
    // Generate FTS exclusively from quoted tokens. Never execute raw query syntax.
    const phraseExpr = (fold(query).match(/[\p{L}\p{N}]+/gu) ?? []).join(' ');
    if (phraseExpr) ranked(this.db.prepare('SELECT path FROM lexical_fts WHERE lexical_fts MATCH ? ORDER BY bm25(lexical_fts),path LIMIT 80').all('body : ' + quote(phraseExpr)), .6, 'phrase_terms');
    let semanticAvailable = false;
    if (this.rank) {
      try {
        const ranks = await this.rank(query);
        ranked(ranks.body, .8, 'semantic');
        ranked(ranks.metadata, 1.3, 'metadata_semantic');
        semanticAvailable = true;
      } catch { /* Lexical results remain available. */ }
    }
    for (const source of registry) {
      if (!docs.has(source.path)) continue;
      const weight = registryWeight(source, terms);
      if (weight) { const r = get(source.path); r.score += weight; r.reasons.push('registered_source'); }
    }
    for (const doc of all) {
      const title = fold(doc.title), p = fold(doc.path), heading = fold(doc.headings);
      const exactPath = qPath === p, exactTitle = q === title || q.replace(/\.md$/, '') === title;
      const coverage = terms.length ? terms.filter(t => title.includes(t)).length / terms.length : 0;
      const aliases = fold(titleAliases(doc.title)), aliasCoverage = terms.length ? terms.filter(t => aliases.includes(t) || t.length > 5 && aliases.includes(t.slice(0, -2))).length / terms.length : 0;
      if (exactPath || exactTitle || coverage === 1 && terms.length || aliasCoverage >= .5) { const r = get(doc.path); if (exactPath) { r.score += 10; r.reasons.push('path_exact'); } if (exactTitle) { r.score += 7; r.reasons.push('title_exact'); } }
      if (!candidates.has(doc.path)) continue;
      const r = get(doc.path);
      if (aliasCoverage >= .5) { r.score += aliasCoverage * 1.2; r.reasons.push('title_alias'); }
      if (coverage) { r.score += coverage * .7; r.reasons.push('title_terms'); }
      const pathCoverage = terms.length ? terms.filter(t => p.includes(t)).length / terms.length : 0, headingCoverage = terms.length ? terms.filter(t => heading.includes(t)).length / terms.length : 0;
      r.score += pathCoverage * .25 + headingCoverage * .35;
      if (headingCoverage) r.reasons.push('heading_terms');
      if (context.trim()) { const fields = title + ' ' + p + ' ' + heading; const overlap = fields.includes(fold(context.trim())) ? 1 : contextTerms.length ? .4 * contextTerms.filter(t => fields.includes(t)).length / contextTerms.length : 0; if (overlap) { r.score += .5 * overlap; r.reasons.push('context'); } }
      if (sources.has(doc.path)) { r.score += .5; r.reasons.push('preferred_source'); }
    }
    const results = []; let stale = 0;
    for (const row of [...candidates.values()].sort(compare)) {
      let text; try { text = await this.read(row.path); } catch { stale++; continue; }
      const doc = docs.get(row.path); if (sha256(text) !== doc.sha) { stale++; continue; }
      let hit = searchInNote(row.path, text, { query: query.trim(), limit: 1, context_lines: 1, max_chars: 1000 }).matches[0];
      if (!hit) { for (const term of terms.slice(0, 5)) { hit = searchInNote(row.path, text, { query: term, limit: 1, context_lines: 1, max_chars: 1000 }).matches[0]; if (hit) break; } } else row.reasons.push('exact_phrase');
      results.push({ path: row.path, title: doc.title, sha256: doc.sha, score: Math.round(row.score * 1e6) / 1e6, semantic_score: row.semantic_score, reasons: [...new Set(row.reasons)], heading: hit?.heading ?? '', line: hit?.line ?? 1, excerpt: hit?.excerpt ?? text.slice(0, 900) });
      if (results.length >= limit) break;
    }
    const factors = semanticAvailable ? 'title, path, literal text, meaning, context and explicit sources' : 'title, path, literal text, context and explicit sources';
    return { matches: results, semantic_available: semanticAvailable, stale_candidates_excluded: stale, note: 'Ranks combine ' + factors + '. Scores are not probabilities. Modification time is not a ranking signal.' };
  }
}
