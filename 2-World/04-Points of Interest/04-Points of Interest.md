---
obsidianUIMode: preview
---

# Points of Interest

> [!NOTE]
> This folder is for ruins, hideouts, dungeons, travel sites, and memorable landmarks.

## Quick Create

```meta-bind-button
label: New Point of Interest
hidden: false
style: primary
actions:
  - type: templaterCreateNote
    templateFile: 5-Resources/z_Templates/World Builder Templates/Template-PointofInterest.md
    fileName: NewPointofInterest
    folderPath: 2-World/04-Points of Interest
    openNote: true
tooltip: Create a new point-of-interest note in this folder
```

> [!TIP]
> Use this button for fast capture.
> Use [[Campaign Workflow]] when you want Codex to expand the note, cross-link canon, or prep follow-on work.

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
const root = "2-World/04-Points of Interest";
const current = app.workspace.getActiveFile()?.path ?? "";
const meta = file => app.metadataCache.getFileCache(file)?.frontmatter ?? {};
const fmt = value => Array.isArray(value) ? value.join(", ") : (value ?? "-");

const files = scopedMarkdownFiles(root)
  .filter(file => file.path.startsWith(root + "/"))
  .filter(file => file.path !== current)
  .filter(file => file.basename !== file.parent?.name)
  .sort((a, b) => a.path.localeCompare(b.path));

dv.table(
  ["Site", "Type", "Location", "Status"],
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
