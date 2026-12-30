---
obsidianUIMode: preview
tag: Category/Region
---

# [[Khazad-dûm]]

> [!NOTE]
> All characters here reside in [[2-World/01-Regions/Khazad-dûm|Khazad-dûm]]

## Quick Create

```meta-bind-button
label: New NPC
hidden: false
style: primary
actions:
  - type: templaterCreateNote
    templateFile: 5-Resources/z_Templates/World Builder Templates/Template-Person.md
    fileName: NewNPC
    folderPath: 2-World/06-People/Baldur's Gate
    openNote: true
tooltip: Create a new NPC note in this folder
```

## Current NPC Notes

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
const root = "2-World/06-People/Khazad-dûm";
const current = app.workspace.getActiveFile()?.path ?? "";
const meta = file => app.metadataCache.getFileCache(file)?.frontmatter ?? {};
const fmt = value => Array.isArray(value) ? value.join(", ") : (value ?? "-");

const files = scopedMarkdownFiles(root)
  .filter(file => file.parent?.path === root)
  .filter(file => file.path !== current)
  .sort((a, b) => a.name.localeCompare(b.name));

dv.table(
  ["NPC", "Role", "Location", "Status"],
  files.map(file => {
    const frontmatter = meta(file);
    return [
      dv.fileLink(file.path),
      fmt(frontmatter.char_role),
      fmt(frontmatter.MyContainer),
      fmt(frontmatter.char_status)
    ];
  })
);
```