const fs = require('node:fs');
const path = require('node:path');
const { createHash, randomUUID } = require('node:crypto');
const sha = text => createHash('sha256').update(text).digest('hex');
module.exports = async function editNote(app, requestPath) {
  const request = JSON.parse(fs.readFileSync(requestPath, 'utf8'));
  const root = fs.realpathSync(app.vault.adapter.getBasePath());
  if (root.toLowerCase() !== fs.realpathSync(request.vault).toLowerCase()) throw Error('Wrong Obsidian vault.');
  const parts = request.path.replaceAll('\\', '/').split('/');
  if (parts.some(p => !p || p.startsWith('.') || /[:<>"|?*\x00-\x1f]/.test(p))) throw Error('Invalid note path.');
  let target = root;
  for (const part of parts) { target = path.join(target, part); if (fs.lstatSync(target).isSymbolicLink()) throw Error('Linked paths are not allowed.'); }
  const file = app.vault.getAbstractFileByPath(parts.join('/'));
  if (!file || file.extension !== 'md') throw Error('Existing Markdown note not found in Obsidian.');
  const backupDir = path.join(root, '.mcp-backups');
  try { fs.mkdirSync(backupDir); } catch (e) { if (e.code !== 'EEXIST') throw e; }
  if (!fs.lstatSync(backupDir).isDirectory() || fs.lstatSync(backupDir).isSymbolicLink() || fs.realpathSync(backupDir).toLowerCase() !== backupDir.toLowerCase()) throw Error('Invalid backup directory.');
  let result;
  await app.vault.process(file, current => {
    if (sha(current) !== request.expected_sha256) throw Error('Note changed since read_note. Read it again; no edit was applied.');
    for (const leaf of app.workspace.getLeavesOfType('markdown')) {
      if (leaf.view.file?.path === file.path && leaf.view.editor && leaf.view.editor.getValue().replace(/\r\n/g, '\n') !== current.replace(/\r\n/g, '\n')) throw Error('Unsaved editor changes detected. Save the note and read it again.');
    }
    const position = current.indexOf(request.old_text);
    if (position < 0) throw Error('Exact old_text not found; no edit was applied.');
    if (current.indexOf(request.old_text, position + 1) >= 0) throw Error('old_text occurs more than once. Include more surrounding text.');
    const updated = current.slice(0, position) + request.new_text + current.slice(position + request.old_text.length);
    if (!updated.trim()) throw Error('Refusing to empty the entire note. Use trash_file if you want to remove it.');
    if (Buffer.byteLength(updated, 'utf8') > 1024 * 1024) throw Error('Edited note exceeds 1 MiB.');
    const backupName = `${Date.now()}-${randomUUID()}.md`;
    fs.writeFileSync(path.join(backupDir, backupName), current, { flag: 'wx', encoding: 'utf8' });
    fs.writeFileSync(path.join(backupDir, backupName + '.json'), JSON.stringify({ original_path: file.path, sha256: sha(current), created: new Date().toISOString() }), { flag: 'wx', encoding: 'utf8' });
    result = { edited: file.path, sha256: sha(updated), backup_path: `.mcp-backups/${backupName}`, replacements: 1 };
    return updated;
  });
  return result;
};
