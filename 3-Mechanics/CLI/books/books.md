---
obsidianUIMode: preview
cssclasses: json5e-note
---
# Index of Books

This is a simple hub for the CLI books folder. Each link opens the first markdown file inside that books folder. 

Only Elements within the BASIC Rules are present within the PHB currently in this vault.

```dataviewjs
const ROOT = "3-Mechanics/CLI/books";

function titleize(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map(part => /^\d+$/.test(part) ? part : part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
    .replace(/\bDm\b/g, "DM")
    .replace(/\bDmg\b/g, "DMG")
    .replace(/\bPhb\b/g, "PHB")
    .replace(/\bXdmg\b/g, "XDMG")
    .replace(/\bXphb\b/g, "XPHB")
    .replace(/\bOf The\b/g, "of the")
    .replace(/\bOf A\b/g, "of a")
    .replace(/\bOf An\b/g, "of an")
    .replace(/\bAnd\b/g, "and")
    .replace(/\bInto\b/g, "into")
    .replace(/\bThe\b/g, "the");
}

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => file.path !== `${ROOT}/${ROOT.split("/").pop()}.md`);

const groups = new Map();
for (const file of files) {
  const relativePath = file.path.slice(ROOT.length + 1);
  const folder = relativePath.split("/")[0];
  if (!folder) continue;
  if (!groups.has(folder)) groups.set(folder, []);
  groups.get(folder).push(file);
}

const links = [...groups.entries()]
  .sort((a, b) => titleize(a[0]).localeCompare(titleize(b[0])))
  .map(([folder, entries]) => {
    const entry = [...entries].sort((a, b) => a.path.localeCompare(b.path))[0];
    return dv.fileLink(entry.path, false, titleize(folder));
  });

dv.list(links);
```