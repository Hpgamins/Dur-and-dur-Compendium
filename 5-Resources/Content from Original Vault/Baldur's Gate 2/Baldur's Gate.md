---
obsidianUIMode: preview
---

# Baldur's Gate

> [!NOTE]
> This subgroup holds Baldur's Gate points of interest. Use it for named interiors, landmarks, and encounter sites linked to city districts.

## Quick Create

```meta-bind-button
label: New Point of Interest
hidden: false
style: primary
actions:
  - type: templaterCreateNote
    templateFile: 5-Resources/z_Templates/World Builder Templates/Template-PointofInterest.md
    fileName: NewPointofInterest
    folderPath: 2-World/04-Points of Interest/Baldur's Gate
    openNote: true
tooltip: Create a new point-of-interest note in this folder
```

## Current Point-of-Interest Notes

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
const root = "2-World/04-Points of Interest/Baldur's Gate";
const current = app.workspace.getActiveFile()?.path ?? "";
const meta = file => app.metadataCache.getFileCache(file)?.frontmatter ?? {};
const fmt = value => Array.isArray(value) ? value.join(", ") : (value ?? "-");

const files = scopedMarkdownFiles(root)
  .filter(file => file.parent?.path === root)
  .filter(file => file.path !== current)
  .sort((a, b) => a.name.localeCompare(b.name));

dv.table(
  ["Site", "Type", "Parent", "Status"],
  files.map(file => {
    const frontmatter = meta(file);
    return [
      dv.fileLink(file.path),
      fmt(frontmatter.MyCategory),
      fmt(frontmatter.MyContainer),
      fmt(frontmatter.site_status)
    ];
  })
);
```