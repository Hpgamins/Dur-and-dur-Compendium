---
obsidianUIMode: preview
---
# Character Sheets

Full character-sheet notes created by the **Automated D&D Character Sheet** plugin belong in this folder.

## Create A Sheet

1. Open Obsidian's command palette.
2. Choose **Automated D&D Character Sheet: Create new V2 character**.
3. Enter the character details. The plugin creates the sheet note here and its supporting JSON in `5-Resources/Character Sheet Data/V2`.

Each sheet's `character_id` links it to the saved JSON in Resources. Moving or deleting the supporting data can make a sheet appear empty or unavailable; back up both before reorganising them. The **New Player** workflow button creates a campaign-context note, rather than a V2 mechanical sheet.

## Sheets In This Folder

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

## Campaign Context

Your campaign summaries belong in [[1-Party/DM style Sheets/DM style Sheets|DM style Sheets]]. Use [[1-Party/1-Party|Party Directory]] for campaign-facing character context and [[1-DM Toolkit/Campaign Workflow|Campaign Workflow]] for session consequences.

## Supporting Data

Stats, spells, inventory and progress are saved separately in [[Character Sheet Data|Character Sheet Data under Resources]]. That guide explains why the supporting folders may look empty and lists the saved characters. Sheet notes stay here in Party.
