# Reference Browsers

This folder contains faster browse notes built on top of the CLI content so you can navigate large mechanics collections more comfortably.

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
const root = "5-Resources/Reference Browsers";
const current = dv.currentFilePath ?? app.workspace.getActiveFile()?.path ?? "";

const files = scopedMarkdownFiles(root)
  .filter(file => file.path.startsWith(root + "/"))
  .filter(file => file.path !== current)
  .sort((a, b) => a.name.localeCompare(b.name));

dv.table(["Browser"], files.map(file => [dv.fileLink(file.path)]));
```