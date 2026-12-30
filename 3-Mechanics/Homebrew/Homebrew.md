---
obsidianUIMode: preview
tags:
  - ttrpg/homebrew
aliases:
  - Homebrew Mechanics
---

# Homebrew

Use the folders below to browse your homebrew. The lists update as you add notes.

## Quick Links

- [[3-Mechanics/Homebrew/items/items|Homebrew items]]
- [[5-Resources/Homebrew Templates/Homebrew Templates|Create homebrew from a template]]
- [[5-Resources/Reference Browsers/Character Sheet Condition Rules|Condition reference]]

```dataviewjs
const CURRENT = dv.current().file.path;
const ROOT = CURRENT.slice(0, CURRENT.lastIndexOf("/"));
const ASSET_FOLDERS = new Set(["img", "token"]);

function basename(file) {
  return file.basename ?? file.name.replace(/\.md$/, "");
}

function titleize(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map(part => {
      const lower = part.toLowerCase();
      const special = {
        cli: "CLI",
        dm: "DM",
        dmg: "DMG",
        phb: "PHB",
        xphb: "XPHB",
        xdmg: "XDMG",
        npc: "NPC"
      };
      if (special[lower]) return special[lower];
      if (["of", "the", "and", "in", "to", "a", "an", "from", "with"].includes(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

function aliasesOf(frontmatter) {
  const raw = frontmatter?.aliases;
  if (Array.isArray(raw)) return raw.map(String).filter(Boolean);
  if (typeof raw === "string" && raw.trim()) {
    return raw
      .replace(/^\[/, "")
      .replace(/\]$/, "")
      .split(",")
      .map(part => part.trim().replace(/^["']|["']$/g, ""))
      .filter(Boolean);
  }
  return [];
}

function labelFor(file) {
  const frontmatter = app.metadataCache.getFileCache(file)?.frontmatter ?? {};
  const aliases = aliasesOf(frontmatter);
  return aliases.length ? aliases[0] : titleize(basename(file));
}

function directRelative(file, root) {
  return file.path.slice(root.length + 1);
}

function isDirectMarkdownChild(file, root) {
  const rel = directRelative(file, root);
  return rel && !rel.includes("/");
}

const markdownFiles = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"));

const directNotes = markdownFiles
  .filter(file => file.path !== CURRENT)
  .filter(file => isDirectMarkdownChild(file, ROOT))
  .filter(file => basename(file) !== ROOT.split("/").pop())
  .sort((a, b) => labelFor(a).localeCompare(labelFor(b)));

const grouped = new Map();
for (const file of markdownFiles) {
  const rel = directRelative(file, ROOT);
  if (!rel.includes("/")) continue;
  const folder = rel.split("/")[0];
  if (ASSET_FOLDERS.has(folder.toLowerCase())) continue;
  if (!grouped.has(folder)) grouped.set(folder, []);
  grouped.get(folder).push(file);
}

const folderRows = [...grouped.entries()]
  .map(([folder, files]) => {
    const childRoot = `${ROOT}/${folder}`;
    const folderNote = files.find(file => file.path === `${childRoot}/${folder}.md`);
    const directChildNotes = files
      .filter(file => isDirectMarkdownChild(file, childRoot))
      .filter(file => basename(file) !== folder)
      .sort((a, b) => labelFor(a).localeCompare(labelFor(b)));
    const entry = folderNote ?? directChildNotes[0] ?? files.sort((a, b) => a.path.localeCompare(b.path))[0];
    const count = files
      .filter(file => !file.path.includes("/img/"))
      .filter(file => !file.path.includes("/token/"))
      .filter(file => basename(file) !== file.parent.name)
      .length;
    return { folder, entry, count };
  })
  .filter(row => row.entry)
  .sort((a, b) => titleize(a.folder).localeCompare(titleize(b.folder)));

if (folderRows.length) {
  dv.header(2, "Folders");
  dv.table(
    ["Folder", "Notes"],
    folderRows.map(row => [dv.fileLink(row.entry.path, false, titleize(row.folder)), row.count])
  );
}

if (directNotes.length) {
  dv.header(2, "Notes");
  dv.list(directNotes.map(file => dv.fileLink(file.path, false, labelFor(file))));
}

if (!folderRows.length && !directNotes.length) {
  dv.paragraph("_No notes found in this folder yet._");
}
```
