---
MyCategory: Nation
Parent: "[[2-World/01-Regions/Khazad-dûm.md|Khazad-dûm]]"
MyContainer: Ended
tags:
  - Category/History
---
> [!infobox]
> # Khazad-dûm Kingdom
> ######
> Type | Status |
> ---|---|
> Parent | `=this.Parent`
> Category | `VIEW[{MyCategory}]`
> Status | `=this.MyContainer`

## Snapshot

- Location: `INPUT[suggester(optionQuery(#Category/Region),optionQuery(#Category/World),optionQuery(#Category/Planet),optionQuery(#Category/Continent)):Parent]`
- Status: `INPUT[inlineSelect(option(Ongoing), option(Ended), option(Lore not finished)):MyContainer]`   or   `INPUT[text:MyContainer]`
- Category: `INPUT[inlineSelect(option(History), option(Culture), option(Event), option(Law), option(Society), option(Politics)):MyCategory]`   or    `INPUT[text:MyCategory]`

## Player-Facing Summary

The Kingdom of the Dwarves, primarily occupying the most northern region of [[2-World/01-Regions/Brassmarch|Brassmarch]] named [[2-World/01-Regions/Khazad-dûm|Khazad-dûm]], The Khazad Kingdom was then later converted into the [[World Lore/Culture/Khazad Imperium]] by the then Dwarven King [[Náin|Náin]] now Emperor Náin

## Historical Figures from here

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
const starterCurrent = () => {
  const sourcePath = dv.currentFilePath ?? app.workspace.getActiveFile()?.path ?? "";
  const file = app.vault.getAbstractFileByPath(sourcePath);
  return { ...(file ? app.metadataCache.getFileCache(file)?.frontmatter : {}), file: { path: sourcePath, name: file?.basename ?? "", folder: file?.parent?.path ?? "" } };
};
const currentPath = starterCurrent()?.file?.path ?? app.workspace.getActiveFile()?.path ?? "";
const currentName = currentPath.split("/").pop().replace(/\.md$/, "");
const pathWithoutExt = currentPath.replace(/\.md$/, "");
const normalize = value => {
  if (!value) return [];
  const arr = Array.isArray(value) ? value : [value];
  return arr.map(String);
};
const rows = scopedMarkdownFiles("2-World/06-People")
  .filter(file => file.path.startsWith("2-World/06-People/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "06-People")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => normalize(meta?.MyRegion ?? meta?.myregion).some(value => "Khazad-dûm" || value.includes(pathWithoutExt)))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [dv.fileLink(file.path), meta.char_role ?? meta["char-role"] ?? "-"]);
dv.table(["Person", "Role"], rows);
```






#History #Keenan #Dwarf #Location #WorldLore
