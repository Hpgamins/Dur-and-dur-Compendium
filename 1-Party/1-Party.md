---
obsidianUIMode: "preview"
---

# Party Directory

Campaign-facing PC context and consequences. Your chosen character tool or VTT handles changing combat state.

## Active PCs

```dataviewjs
await dv.view("5-Resources/z_Templates/DataviewViews/starter-browser", {"root":"1-Party","kind":"party"});
```
## Player Sheets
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
const root = "1-Party/Character Sheets/";
const sheets = scopedMarkdownFiles(root)
  .filter(file => file.path.startsWith(root))
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => meta.character_sheet === "dnd5e-v2")
  .sort((a, b) => a.file.basename.localeCompare(b.file.basename));
if (sheets.length) {
  dv.table(["Character", "Edition"], sheets.map(({file, meta}) => [dv.fileLink(file.path), meta.character_edition ?? "Not set"]));
} else {
  dv.paragraph("No V2 sheet notes yet. Use the create command above to start a character sheet.");
}
```
```meta-bind-button
label: Make a new Character Here
icon: ""
style: primary
class: ""
cssStyle: ""
backgroundImage: ""
tooltip: ""
id: ""
hidden: false
actions:
  - type: command
    command: automated-dnd-character-sheet:create-v2-character

```

## Character Context

[[1-Party/DM style Sheets/DM style Sheets|DM style Sheets]].

[[1-DM Toolkit/Campaign Workflow|Create a new player note from the workflow board]].

## Character Sheets

Full mechanical sheets: [[1-Party/Character Sheets/Character Sheets|Character Sheets]]. Their supporting data is stored in [[Character Sheet Data|Resources / Character Sheet Data]]. Use DM-style summaries for your own party’s campaign context.
