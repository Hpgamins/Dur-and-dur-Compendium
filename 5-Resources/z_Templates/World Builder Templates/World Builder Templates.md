# World Builder Templates

These templates are the starting point for campaign-facing world, place, NPC, quest, and player notes.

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
const sourceRoot = "5-Resources/z_Templates/World Builder Templates/";
const rows = scopedMarkdownFiles(sourceRoot)
  .filter(file => file.path.startsWith(sourceRoot))
  .filter(file => file.path !== currentPath)
  .sort((a, b) => a.path.localeCompare(b.path))
  .map(file => [dv.fileLink(file.path)]);
dv.table(["Template"], rows);
```
