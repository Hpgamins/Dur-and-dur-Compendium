---
Test: Nation
---
# History

## Create New Historical Event
```meta-bind-button
label: New History Log
hidden: false
style: primary
actions:
  - type: templaterCreateNote
    templateFile: 5-Resources/z_Templates/World Builder Templates/Template-HistoryLog.md
    fileName: NewHistory
    folderPath: 2-World/10-History
    openNote: true
``` 

# All Historic Events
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
const root = "2-World/10-History";
const current = app.workspace.getActiveFile()?.path ?? "";
const meta = file => app.metadataCache.getFileCache(file)?.frontmatter ?? {};
const fmt = value => Array.isArray(value) ? value.join(", ") : (value ?? "-");

const files = scopedMarkdownFiles(root)
  .filter(file => file.path.startsWith(root + "/"))
  .filter(file => file.path !== current)
  .filter(file => file.parent?.path === root)
  .sort((a, b) => a.name.localeCompare(b.name));

dv.table(
  ["Event", "Type", "Location", "Status"],
  files.map(file => {
    const frontmatter = meta(file);
    return [
      dv.fileLink(file.path),
      fmt(frontmatter.MyCategory),
      fmt(frontmatter.Parent),
      fmt(frontmatter.MyContainer)
      
    ];
  })
);
```
## Choose Specific Type

`INPUT[inlineSelect(option(History), option(Culture), option(Society), option(Nation), option(Law)):Test]`
```dataviewjs
	const root = "2-World/10-History";
	const current = dv.currentFilePath;
	const meta = file => app.metadataCache.getFileCache(file)?.frontmatter ?? {};
	const fmt = value => Array.isArray(value) ? value.join(", ") : (value ?? "-");
	const wanted = String(meta(app.vault.getAbstractFileByPath(current)).Test ?? "History").trim().toLowerCase();
	
	const hasCategory = (value, wanted) =>
	  [value ?? []]
	    .flat(Infinity)
	    .some(v => String(v)
	      .replace(/\[\[|\]\]/g, "")
	      .split("|")[0]
	      .split("/").pop()
	      .replace(/^#/, "")
	      .trim()
	      .toLowerCase() === wanted);
	
	const files = (app.vault.getAbstractFileByPath(root)?.children ?? [])
	  .filter(file => file.extension === "md" && file.path !== current)
	  .filter(file => hasCategory(meta(file).MyCategory, wanted))
	  .sort((a, b) => a.name.localeCompare(b.name));
	
	dv.table(
	  ["Event", "Type", "Location", "Status"],
	  files.map(file => {
	    const fm = meta(file);
	    return [
	      dv.fileLink(file.path),
	      fmt(fm.MyCategory),
	      fmt(fm.Parent),
	      fmt(fm.MyContainer)
	    ];
	  })
	);
```
