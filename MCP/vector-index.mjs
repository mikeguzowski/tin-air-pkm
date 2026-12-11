import { pipeline, env } from '@huggingface/transformers';
import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HybridSearch } from './hybrid-search.mjs';
import { sha256, metadataText } from './note-sections.mjs';
const root = path.dirname(fileURLToPath(import.meta.url));
env.cacheDir = process.env.MCP_MODEL_DIR || path.join(root, 'models');
const lexicalOnly = process.env.MCP_SEARCH_MODE === 'lexical';
env.allowRemoteModels = !lexicalOnly && process.env.MCP_DOWNLOAD_MODEL === '1';
env.allowLocalModels = true;
env.localModelPath = env.cacheDir + path.sep;
env.backends.onnx.wasm.numThreads = 2;
const MODEL = 'Xenova/paraphrase-multilingual-MiniLM-L12-v2';
let modelPromise;
const model = () => modelPromise ||= pipeline('feature-extraction', MODEL, { dtype: 'q8', device: 'cpu', session_options: { intraOpNumThreads: 2, interOpNumThreads: 1 } });
const blob = v => Buffer.from(new Float32Array(v).buffer);
function dot(q, bytes) { const v = new Float32Array(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)); if (v.length !== q.length) throw Error('Invalid vector dimensions.'); let score = 0; for (let i = 0; i < q.length; i++) score += q[i] * v[i]; return score; }
export async function prepareModel() { await model(); return { model: MODEL, offline: !env.allowRemoteModels }; }
export class VectorIndex {
  constructor(vault, list, read, options = {}) {
    this.vault = vault; this.list = list; this.read = read; this.refreshing = null; this.refreshAgain = false; this.getModel = options.model || model;
    const suffix = sha256('core-default-search-v1:' + vault.toLowerCase()).slice(0, 12);
    this.db = new DatabaseSync(options.database || path.join(process.env.MCP_DATA_DIR || root, `vectors-${suffix}.sqlite`));
    this.db.exec('PRAGMA busy_timeout=30000; PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS notes(path TEXT PRIMARY KEY, sha TEXT NOT NULL); CREATE TABLE IF NOT EXISTS chunks(path TEXT NOT NULL, n INTEGER NOT NULL, text TEXT NOT NULL, vector BLOB NOT NULL, PRIMARY KEY(path,n));');
    this.hybrid = new HybridSearch(this.db, read, lexicalOnly ? null : q => this.hybridRanks(q));
    this.lastRefresh = null; this.lastError = null;
    const state = this.db.prepare('SELECT value FROM index_state WHERE key=?').get('last_reconcile'); this.lastReconcile = state ? JSON.parse(state.value) : null;
  }
  status() { return { search_mode: lexicalOnly ? 'lexical' : 'hybrid', model: lexicalOnly ? null : MODEL, notes: this.db.prepare('SELECT count(*) AS n FROM notes').get().n, chunks: this.db.prepare('SELECT count(*) AS n FROM chunks').get().n, indexing: !!this.refreshing, last_refresh: this.lastRefresh, last_error: this.lastError, database: 'SQLite, local normalized 384-dimensional vectors; exact cosine search', lexical_notes: this.db.prepare('SELECT count(*) AS n FROM documents').get().n, metadata_vectors: this.db.prepare('SELECT count(*) AS n FROM document_vectors').get().n, last_reconcile: this.lastReconcile, index_version: 2 }; }
  refresh() {
    if (this.refreshing) { this.refreshAgain = true; return this.refreshing; }
    this.refreshing = (async () => { do { this.refreshAgain = false; await this.update(); } while (this.refreshAgain); return { ...this.status(), indexing: false }; })().catch(e => { this.lastError = e.message; throw e; }).finally(() => { this.refreshing = null; });
    return this.refreshing;
  }
  async update() {
    const paths = await this.list(), present = new Set(paths);
    let deleted = 0, changed = 0, skipped = 0; const pending = [], metadataPending = [];
    const indexed = this.db.prepare('SELECT path FROM notes UNION SELECT path FROM documents UNION SELECT path FROM document_vectors').all();
    for (const row of indexed) if (!present.has(row.path)) { this.remove(row.path); deleted++; }
    for (const name of paths) {
      let text; try { text = await this.read(name); } catch { this.remove(name); skipped++; continue; }
      const sha = sha256(text), doc = this.db.prepare('SELECT sha,metadata FROM documents WHERE path=?').get(name);
      const computed = metadataText(name, text), unchanged = doc?.sha === sha && doc.metadata === computed.metadata;
      const meta = unchanged ? computed : this.hybrid.upsert(name, text, sha);
      if (!unchanged) changed++;
      if (lexicalOnly) continue;
      if (this.db.prepare('SELECT sha FROM notes WHERE path=?').get(name)?.sha !== sha) pending.push({ name, text, sha });
      const signature = sha256('metadata-v1\n' + meta.metadata), previous = this.db.prepare('SELECT sha,metadata_sha FROM document_vectors WHERE path=?').get(name);
      if (previous?.sha !== sha || previous.metadata_sha !== signature) metadataPending.push({ name, sha, signature, text: meta.metadata });
    }
    this.lastReconcile = { at: new Date().toISOString(), markdown_files: paths.length, lexical_updated: changed, removed: deleted, skipped, pending_vectors: pending.length, pending_metadata_vectors: metadataPending.length };
    this.db.prepare('INSERT OR REPLACE INTO index_state(key,value) VALUES (?,?)').run('last_reconcile', JSON.stringify(this.lastReconcile));
    if (lexicalOnly) { this.lastRefresh = new Date().toISOString(); this.lastError = null; return; }
    let pipe; try { pipe = await this.getModel(); } catch { this.lastError = 'Semantic model unavailable; lexical search remains available.'; return; }
    for (const { name, text, sha } of pending) {
      const ids = pipe.tokenizer.encode(text, { add_special_tokens: false }), pieces = [], vectors = [];
      for (let i = 0; i < ids.length; i += 90) pieces.push(pipe.tokenizer.decode(ids.slice(i, i + 110), { skip_special_tokens: true }));
      for (let i = 0; i < pieces.length; i += 8) { const output = await pipe(pieces.slice(i, i + 8), { pooling: 'mean', normalize: true, truncation: true, max_length: 128 }); for (const v of output.tolist()) vectors.push(blob(v)); await new Promise(resolve => setImmediate(resolve)); }
      try { if (sha256(await this.read(name)) !== sha) continue; } catch { continue; }
      this.db.exec('BEGIN IMMEDIATE');
      try {
        this.db.prepare('DELETE FROM chunks WHERE path=?').run(name);
        this.db.prepare('INSERT OR REPLACE INTO notes(path,sha) VALUES (?,?)').run(name, sha);
        const insert = this.db.prepare('INSERT INTO chunks(path,n,text,vector) VALUES (?,?,?,?)');
        for (let n = 0; n < pieces.length; n++) insert.run(name, n, pieces[n], vectors[n]);
        this.db.exec('COMMIT');
      } catch (e) { this.db.exec('ROLLBACK'); throw e; }
    }
    for (let i = 0; i < metadataPending.length; i += 8) {
      const batch = metadataPending.slice(i, i + 8), output = await pipe(batch.map(b => b.text), { pooling: 'mean', normalize: true, truncation: true, max_length: 128 }), vectors = output.tolist();
      for (let j = 0; j < batch.length; j++) { const item = batch[j]; try { if (sha256(await this.read(item.name)) !== item.sha) continue; } catch { continue; } this.db.prepare('INSERT OR REPLACE INTO document_vectors(path,sha,metadata_sha,vector) VALUES (?,?,?,?)').run(item.name, item.sha, item.signature, blob(vectors[j])); }
      await new Promise(resolve => setImmediate(resolve));
    }
    this.lastRefresh = new Date().toISOString(); this.lastError = null;
  }
  remove(name) {
    this.db.exec('BEGIN IMMEDIATE');
    try { this.db.prepare('DELETE FROM lexical_fts WHERE rowid=(SELECT rowid FROM documents WHERE path=?)').run(name); for (const table of ['chunks','notes','documents','document_vectors']) this.db.prepare(`DELETE FROM ${table} WHERE path=?`).run(name); this.db.exec('COMMIT'); } catch (e) { this.db.exec('ROLLBACK'); throw e; }
  }
  async queryVector(query) { const pipe = await this.getModel(); return (await pipe(query, { pooling: 'mean', normalize: true, truncation: true, max_length: 128 })).data; }
  rankBody(q, limit) {
    const best = new Map();
    for (const row of this.db.prepare('SELECT c.path,c.n,c.text,c.vector,n.sha FROM chunks c JOIN notes n ON n.path=c.path').iterate()) { const score = dot(q, row.vector), previous = best.get(row.path); if (!previous || score > previous.score) best.set(row.path, { path: row.path, chunk: row.n, excerpt: row.text, sha: row.sha, score }); }
    return [...best.values()].sort((a, b) => b.score - a.score || a.path.localeCompare(b.path, 'en')).slice(0, limit);
  }
  async hybridRanks(query) {
    const q = await this.queryVector(query), body = this.rankBody(q, 80).filter(r => r.score >= .25), metadata = [];
    for (const row of this.db.prepare('SELECT path,sha,vector FROM document_vectors').iterate()) { const score = dot(q, row.vector); if (score >= .25) metadata.push({ path: row.path, sha: row.sha, score }); }
    return { body, metadata: metadata.sort((a, b) => b.score - a.score || a.path.localeCompare(b.path, 'en')).slice(0, 80) };
  }
  async search(query, limit = 8) {
    const scores = this.rankBody(await this.queryVector(query), Infinity), results = [];
    for (const row of scores) { let text; try { text = await this.read(row.path); } catch { continue; } if (row.sha !== sha256(text)) continue; const { sha, ...result } = row; results.push(result); if (results.length >= limit) break; }
    return { matches: results, ...this.status(), note: 'Similarity scores are rankings, not probabilities. Changed or deleted notes are excluded until reindexed.' };
  }
}
