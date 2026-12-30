---
obsidianUIMode: preview
---

# Regions

> [!NOTE]
> This folder is for large campaign areas, coastlines, kingdoms, wilderness zones, and other macro-level locations.

## Quick Create

```meta-bind-button
label: New Region
hidden: false
style: primary
actions:
  - type: templaterCreateNote
    templateFile: 5-Resources/z_Templates/World Builder Templates/Template-Region.md
    fileName: NewRegion
    folderPath: 2-World/01-Regions
    openNote: true
tooltip: Create a new region note in this folder
```

> [!TIP]
> Use this button for fast capture.
> Use [[Campaign Workflow]] when you want Codex to expand the note, cross-link canon, or prep follow-on work.

## Current Region Notes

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
const root = "2-World/01-Regions";
const current = app.workspace.getActiveFile()?.path ?? "";
const meta = file => app.metadataCache.getFileCache(file)?.frontmatter ?? {};
const fmt = value => Array.isArray(value) ? value.join(", ") : (value ?? "-");

const files = scopedMarkdownFiles(root)
  .filter(file => file.path.startsWith(root + "/"))
  .filter(file => file.path !== current)
  .filter(file => file.parent?.path === root)
  .sort((a, b) => a.name.localeCompare(b.name));

dv.table(
  ["Region", "Type", "Climate", "Travel Theme"],
  files.map(file => {
    const frontmatter = meta(file);
    return [
      dv.fileLink(file.path),
      fmt(frontmatter.MyCategory),
      fmt(frontmatter.climate),
      fmt(frontmatter.travel_theme)
    ];
  })
);
```
