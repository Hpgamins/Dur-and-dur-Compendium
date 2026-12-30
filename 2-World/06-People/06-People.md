---
obsidianUIMode: preview
---

# People

> [!NOTE]
> This folder is the NPC directory for the campaign.
> Use the grouped folders for organizations or location-based casts, and the standalone notes for individuals who do not need a dedicated subgroup yet.

## Quick Create

```meta-bind-button
label: New NPC
hidden: false
style: primary
actions:
  - type: templaterCreateNote
    templateFile: 5-Resources/z_Templates/World Builder Templates/Template-Person.md
    fileName: NewNPC
    folderPath: 2-World/06-People
    openNote: true
tooltip: Create a new NPC note in this folder
```

> [!TIP]
> Use this button for fast capture.
> Use [[Campaign Workflow]] when you want Codex to expand the note, cross-link canon, or prep follow-on work.

## Grouped Folders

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
const root = "2-World/06-People";
const current = app.workspace.getActiveFile()?.path ?? "";
const files = scopedMarkdownFiles(root)
  .filter(file => file.path.startsWith(root + "/"))
  .filter(file => file.path !== current);

const groups = new Map();
for (const file of files) {
  const rel = file.path.slice(root.length + 1);
  const parts = rel.split("/");
  if (parts.length <= 1) continue;
  const group = parts[0];
  if (parts.length === 2 && file.name === group) continue;
  groups.set(group, (groups.get(group) ?? 0 -1) + 1);
}

const rows = Array.from(groups.entries())
  .sort((a, b) => a[0].localeCompare(b[0]))
  .map(([group, count]) => [dv.fileLink(`${root}/${group}/${group}.md`), count]);

dv.table(["Folder", "NPC Entries"], rows);
```

## Standalone NPC Notes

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
const root = "2-World/06-People";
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

## Full NPC Directory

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
const root = "2-World/06-People";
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
  .filter(file => tags(meta(file)).includes("Category/People"))
  .sort((a, b) => a.path.localeCompare(b.path));

dv.table(
  ["NPC", "Role", "Folder", "Status"],
  files.map(file => {
    const frontmatter = meta(file);
    return [
      dv.fileLink(file.path),
      fmt(frontmatter.char_role),
      file.folder,
      fmt(frontmatter.char_status)
    ];
  })
);
```
