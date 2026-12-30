const scopedMarkdownFiles = (...paths) => {
  const files = [];
  const visit = folder => {
    for (const entry of folder?.children ?? []) {
      if (entry.children) visit(entry);
      else if (entry.extension === "md") files.push(entry);
    }
  };
  for (const folder of paths) visit(app.vault.getAbstractFileByPath(folder.replace(/\/+$/, "")));
  return files;
};
const root = input?.root ?? "0-Scratch Notes/Campaign Workflow";
const kind = input?.kind ?? "workflow";
const terminal = new Set(["done", "complete", "completed", "archived", "cancelled"]);
const ownPath = dv.currentFilePath;
const meta = file => app.metadataCache.getFileCache(file)?.frontmatter ?? {};
const value = raw => {
  if (Array.isArray(raw)) return raw.map(value);
  if (raw == null || raw === "") return "-";
  if (typeof raw === "boolean") return raw ? "Yes" : "No";
  const match = String(raw).match(/^\[\[([^|\]]+)(?:\|([^\]]+))?\]\]$/);
  return match ? dv.fileLink(match[1], false, match[2]) : raw;
};
const files = scopedMarkdownFiles(root)
  .filter(file => file.path.startsWith(root + "/") && file.path !== ownPath)
  .filter(file => file.basename !== file.parent?.name);
let rows = files.map(file => ({file, fm: meta(file)}));
rows = rows.filter(({fm}) => input?.examples === "only" ? fm.example_content === true : fm.example_content !== true);
rows.sort((a, b) => Number(b.fm.session_number ?? b.fm.sessionNumber ?? 0) - Number(a.fm.session_number ?? a.fm.sessionNumber ?? 0) || b.file.stat.mtime - a.file.stat.mtime || a.file.path.localeCompare(b.file.path));
const table = (headers, data, empty) => data.length ? dv.table(headers, data) : dv.paragraph(empty);
if (kind === "party") {
  rows = rows.filter(({fm}) => String(fm.Role ?? fm.role).toLowerCase() === "player" && !["retired", "inactive"].includes(String(fm.Status ?? "").toLowerCase()));
  table(["Character", "Player", "Class", "Level", "Status"], rows.map(({file,fm}) => [dv.fileLink(file.path), value(fm.Player), value(fm.char_class), value(fm.level), value(fm.char_status)]), "No active player notes yet. Use New Player on the workflow board.");
} else if (kind === "journals") {
  rows = rows.filter(({fm}) => fm.type === "Session Journal" || fm.tags?.includes?.("Category/Journal"));
  table(["Journal", "Session", "Date", "Canon Applied"], rows.slice(0, 10).map(({file,fm}) => [dv.fileLink(file.path), value(fm.sessionNumber), value(fm.sessionDate), value(fm.canon_updates_complete)]), "No final journals yet. Review a debrief and canon queue before finalising your first journal.");
} else if (kind === "review") {
  rows = rows.filter(({fm}) => ["session-transcript", "live-session"].includes(fm.workflow_type));
  table(["Source", "Session", "Debrief", "Canon Queue", "Draft", "Final Journal"], rows.slice(0, 5).map(({file,fm}) => [dv.fileLink(file.path),value(fm.session_number),value(fm.processed_debrief),value(fm.processed_canon_queue),value(fm.processed_journal_draft),value(fm.processed_session_journal)]), "No captured sessions yet. Use a Live Session note or Session Transcript.");
} else if (kind === "canon") {
  rows = rows.filter(({fm}) => fm.workflow_type === "canon-update" && !terminal.has(String(fm.workflow_status).toLowerCase()) && (fm.canon_update_needed === true || fm.workflow_status === "ready"));
  table(["Queue", "Session", "Status", "Targets"], rows.map(({file,fm}) => [dv.fileLink(file.path),value(fm.session_number),value(fm.workflow_status),value(fm.target_notes)]), "No canon queues need applying. Use the workflow board after reviewing your session debrief.");
} else {
  rows = rows.filter(({fm}) => fm.workflow_type);
  if (input?.type) rows = rows.filter(({fm}) => fm.workflow_type === input.type);
  if (input?.active !== false) rows = rows.filter(({file,fm}) => !file.path.includes("/08 - Archive/") && !terminal.has(String(fm.workflow_status).toLowerCase()));
  table(["Note", "Type", "Status", "Output / Target"], rows.slice(0, 30).map(({file,fm}) => [dv.fileLink(file.path),value(fm.codex_request_type ?? fm.workflow_type),value(fm.workflow_status),value(fm.output_note ?? fm.target_folder_or_note)]), "Nothing waiting here. Use the workflow board to start a new task.");
}
