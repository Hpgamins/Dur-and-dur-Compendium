---
obsidianUIMode: preview
---

# Quests

> [!NOTE]
> This folder is for campaign quest notes, hooks, and active problem threads.

## Quick Create

```meta-bind-button
label: New Quest
hidden: false
style: primary
actions:
  - type: templaterCreateNote
    templateFile: 5-Resources/z_Templates/World Builder Templates/Template-Quest.md
    fileName: NewQuest
    folderPath: 2-World/07-Quests
    openNote: true
tooltip: Create a new quest note in this folder
```

> [!TIP]
> Use this button for fast capture.
> Use [[Campaign Workflow]] when you want Codex to expand the note, cross-link canon, or prep follow-on work.

## Current Quest Notes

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
const root = "2-World/07-Quests";
const current = app.workspace.getActiveFile()?.path ?? "";
const meta = file => app.metadataCache.getFileCache(file)?.frontmatter ?? {};
const fmt = value => Array.isArray(value) ? value.join(", ") : (value ?? "-");

const files = scopedMarkdownFiles(root)
  .filter(file => file.path.startsWith(root + "/"))
  .filter(file => file.path !== current)
  .filter(file => file.basename !== file.parent?.name)
  .sort((a, b) => a.path.localeCompare(b.path));

dv.table(
  ["Quest", "Status", "Quest Giver", "Region or Hub"],
  files.map(file => {
    const frontmatter = meta(file);
    return [
      dv.fileLink(file.path),
      fmt(frontmatter.quest_status),
      fmt(frontmatter.quest_giver),
      fmt(frontmatter.MyContainer)
    ];
  })
);
```
