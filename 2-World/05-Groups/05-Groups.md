---
obsidianUIMode: preview
---

# Groups

> [!NOTE]
> This folder is for factions, organizations, cults, guilds, and other power structures.

## Quick Create

```meta-bind-button
label: New Group
hidden: false
style: primary
actions:
  - type: templaterCreateNote
    templateFile: 5-Resources/z_Templates/World Builder Templates/Template-Group.md
    fileName: NewGroup
    folderPath: 2-World/05-Groups
    openNote: true
tooltip: Create a new group or faction note in this folder
```

> [!TIP]
> Use this button for fast capture.
> Use [[Campaign Workflow]] when you want Codex to expand the note, cross-link canon, or prep follow-on work.

## Current Group Notes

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
const root = "2-World/05-Groups";
const current = app.workspace.getActiveFile()?.path ?? "";
const meta = file => app.metadataCache.getFileCache(file)?.frontmatter ?? {};
const fmt = value => Array.isArray(value) ? value.join(", ") : (value ?? "-");

const files = scopedMarkdownFiles(root)
  .filter(file => file.path.startsWith(root + "/"))
  .filter(file => file.path !== current)
  .filter(file => file.parent?.path === root)
  .sort((a, b) => a.name.localeCompare(b.name));

dv.table(
  ["Group", "Type", "Region or Hub"],
  files.map(file => {
    const frontmatter = meta(file);
    return [
      dv.fileLink(file.path),
      fmt(frontmatter.MyCategory),
      fmt(frontmatter.MyContainer)
    ];
  })
);
```
