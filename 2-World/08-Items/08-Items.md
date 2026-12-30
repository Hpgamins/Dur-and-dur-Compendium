---
obsidianUIMode: preview
---

# Items

> [!NOTE]
> This folder is for campaign-facing item notes, not raw rules text.
> Use it for named treasures, story objects, and items that matter to the world.

## Quick Create

```meta-bind-button
label: New Item
hidden: false
style: primary
actions:
  - type: templaterCreateNote
    templateFile: 5-Resources/z_Templates/World Builder Templates/Template-Items.md
    fileName: NewItem
    folderPath: 2-World/08-Items
    openNote: true
tooltip: Create a new item note in this folder
```

> [!TIP]
> Use this button for fast capture.
> Use [[Campaign Workflow]] when you want Codex to expand the note, cross-link canon, or prep follow-on work.

## All Item Notes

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
const root = "2-World/08-Items";
const current = app.workspace.getActiveFile()?.path ?? "";
const meta = file => app.metadataCache.getFileCache(file)?.frontmatter ?? {};
const tags = frontmatter => {
  const raw = frontmatter.tags;
  if (Array.isArray(raw)) return raw.map(String);
  if (raw === undefined || raw === null || raw === "") return [];
  return [String(raw)];
};
const fmt = value => Array.isArray(value) ? value.join(", ") : (value ?? "-");

const files = scopedMarkdownFiles(root)
  .filter(file => file.path.startsWith(root + "/"))
  .filter(file => file.path !== current)
  .filter(file => tags(meta(file)).includes("Category/Item"))
  .sort((a, b) => a.path.localeCompare(b.path));

dv.table(
  ["Item", "Category", "Rarity"],
  files.map(file => {
    const frontmatter = meta(file);
    return [
      dv.fileLink(file.path),
      fmt(frontmatter.MyCategory),
      fmt(frontmatter.rarity),
    ];
  })
);
```
