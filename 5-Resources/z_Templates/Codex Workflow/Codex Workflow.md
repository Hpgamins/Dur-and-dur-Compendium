---
obsidianUIMode: preview
tags:
  - Workflow/Campaign
---

# Codex Workflow Templates

These templates support the four campaign workflow lanes:

- Session Prep: prep notes and prep requests before play.
- Live Session: manual play capture during the session.
- Post Session: transcript intake, debriefs, recaps, canon queues, and apply-canon requests after play.
- Ad Hoc Requests: one-off builds, rewrites, player-facing text, and vault tasks.

```dataviewjs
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
const starterCurrent = () => {
  const sourcePath = dv.currentFilePath ?? app.workspace.getActiveFile()?.path ?? "";
  const file = app.vault.getAbstractFileByPath(sourcePath);
  return { ...(file ? app.metadataCache.getFileCache(file)?.frontmatter : {}), file: { path: sourcePath, name: file?.basename ?? "", folder: file?.parent?.path ?? "" } };
};
const currentPath = starterCurrent()?.file?.path ?? app.workspace.getActiveFile()?.path ?? "";
const sourceRoot = "5-Resources/z_Templates/Codex Workflow/";
const rows = scopedMarkdownFiles(sourceRoot)
  .filter(file => file.path.startsWith(sourceRoot))
  .filter(file => file.path !== currentPath)
  .sort((a, b) => a.path.localeCompare(b.path))
  .map(file => [dv.fileLink(file.path)]);
dv.table(["Template"], rows);
```