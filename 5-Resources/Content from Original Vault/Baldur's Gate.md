---
template_version: 2
obsidianUIMode: preview
tags:
aliases: []
MyContainer: "[[2-World/01-Regions/The Sword Coast|The Sword Coast]]"
MyCategory: City
player_visible: false
discord_post_needed: false
foundry_prep_needed: false
source_sessions: []
foundry_scene: Baldur's Gate
current_tension: Competing trade interests and disputed paperwork create pressure for discreet help.
entry_requirements: None for the city itself, but the Upper City is tightly controlled and curfewed after nightfall.
map_image: "[[BaldursGate.webp]]"
reference_image: "[[Baldurs Gate.webp]]"
reference_example: true
Connected_Quests: []
---

# Baldur's Gate

> [!NOTE]
> Baldur's Gate is opportunity wrapped in hostility.
> Use it when you want wealth, pressure, corruption, and practical danger all in one scene.

## Snapshot

- Parent region: [[2-World/01-Regions/The Sword Coast|The Sword Coast]]
- Settlement type: City
- Foundry scene or folder: Baldur's Gate
- Entry requirements or obvious restrictions: Anyone can enter the city, but wealth and status determine where outsiders are tolerated.

## Map

Use the Zoom-map block below for a zoomable local map. Replace the placeholder image with the real map asset and adjust the view settings if needed.

```zoommap
image: 5-Resources/z_Assets/Maps/BaldursGate.webp
# markers is optional; defaults to <image>.markers.json
markers: 5-Resources/z_Assets/Maps/BaldursGate.jpg.markers.json

minZoom: 0.25
maxZoom: 8

height: 800px
width: 100%
resizable: true
resizeHandle: native
render: dom

responsive: false

align: right
wrap: false
```
## Visual Reference
- Reference image path or wiki link:

```dataviewjs
const starterCurrent = () => {
  const sourcePath = dv.currentFilePath ?? app.workspace.getActiveFile()?.path ?? "";
  const file = app.vault.getAbstractFileByPath(sourcePath);
  return { ...(file ? app.metadataCache.getFileCache(file)?.frontmatter : {}), file: { path: sourcePath, name: file?.basename ?? "", folder: file?.parent?.path ?? "" } };
};
const raw = starterCurrent()?.reference_image;
const currentPath = starterCurrent()?.file?.path ?? app.workspace.getActiveFile()?.path ?? "";

function normalizeTarget(value) {
  if (!value) return null;

  let target = String(value).trim();
  const wiki = target.match(/^\[\[(.*?)\]\]$/);
  if (wiki) target = wiki[1];

  target = target.split("|")[0].trim();

  if (target.startsWith("obsidian://open?")) {
    try {
      const url = new URL(target);
      const fileParam = url.searchParams.get("file");
      if (fileParam) target = decodeURIComponent(fileParam);
    } catch (error) {
      console.warn("Could not parse obsidian URL for reference_image", error);
    }
  }

  target = target.replace(/^\/+/, "");
  return target || null;
}

const target = normalizeTarget(raw);

if (target) {
  let file = app.metadataCache.getFirstLinkpathDest(target, currentPath);
  if (!file) {
    const byPath = app.vault.getAbstractFileByPath(target);
    if (byPath && byPath.path && byPath.extension !== undefined) {
      file = byPath;
    }
  }

  if (file) {
    const img = dv.container.createEl("img", { attr: { src: app.vault.getResourcePath(file), alt: target } });
    img.style.maxWidth = "100%";
    img.style.height = "auto";
    img.style.borderRadius = "8px";
  } else {
    dv.container.createEl("p", { text: `Image not found: ${target}` });
  }
} else {
  dv.container.createEl("p", { text: "Add a local vault path or wiki link to reference_image for player-facing art." });
}
```

## Player-Facing Summary

Baldur's Gate is a loud, crowded port city where money, influence, and survival all seem to be competing in public. The wealthy treat the city like a stage, the poor treat it like a grindstone, and anyone dealing in rare goods quickly learns that every district has a price.

## At The Table

- First impression: Smoke, shouting, guarded coin purses, and too many opportunities happening at once.
- Sights, sounds, and smells: Pressed crowds, market cries, damp stone, animal stink, street food, and the smell of the harbor never fully leaving the air.
- What characters can easily do here: Buy, sell, ask questions, get lost, get noticed, and walk into trouble.
- What outsiders immediately notice: Status matters, the Upper City polices image as much as crime, and poorer districts are forced to solve problems themselves.

## Current Situation

- Who is in charge: Baldur's Gate runs on visible law, invisible pressure, and the willingness of local power to look the other way.
- What the locals want: Safety, profit, leverage, or a chance to keep what little they already have.
- What is unstable: Bribery, predation, and any scheme built on selling dangerous goods to the wrong buyer.
- Why the party might come back: Investigation, markets, underworld leads, recurring enemies, and big-city fallout all live here comfortably.

## People Here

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
const matchesContainer = meta => {
  const values = normalize(meta?.MyContainer ?? meta?.mycontainer);
  return values.some(value => value.includes(currentName) || value.includes(pathWithoutExt));
};

const placePaths = scopedMarkdownFiles("2-World/03-Places")
  .filter(file => file.path.startsWith("2-World/03-Places/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "03-Places")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => matchesContainer(meta))
  .map(({ file }) => file.path.replace(/\.md$/, ""));

const rows = scopedMarkdownFiles("2-World/06-People")
  .filter(file => file.path.startsWith("2-World/06-People/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "06-People")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => {
    const values = normalize(meta?.MyContainer ?? meta?.mycontainer);
    return values.some(value =>
      value.includes(currentName) ||
      value.includes(pathWithoutExt) ||
      placePaths.some(place => value.includes(place))
    );
  })
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [
    dv.fileLink(file.path),
    meta.char_role ?? meta["char-role"] ?? "-",
    meta.char_status ?? meta["char-status"] ?? "-"
  ]);

dv.table(["Person", "Role", "Status"], rows);
```

## Places Here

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
const matchesContainer = meta => {
  const raw = meta?.MyContainer ?? meta?.mycontainer;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  return values.map(String).some(value => value.includes(currentName) || value.includes(pathWithoutExt));
};

const rows = scopedMarkdownFiles("2-World/03-Places")
  .filter(file => file.path.startsWith("2-World/03-Places/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "03-Places")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => matchesContainer(meta))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [
    dv.fileLink(file.path),
    meta.MyCategory ?? meta.mycategory ?? "-",
    new Date(file.stat.mtime).toLocaleString()
  ]);

dv.table(["Place", "Category", "Updated"], rows);
```

## Groups And Quests Here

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
const matchesContainer = meta => {
  const raw = meta?.MyContainer ?? meta?.mycontainer;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  return values.map(String).some(value => value.includes(currentName) || value.includes(pathWithoutExt));
};

const rows = scopedMarkdownFiles("2-World/05-Groups")
  .filter(file => file.path.startsWith("2-World/05-Groups/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "05-Groups")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => matchesContainer(meta))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [
    dv.fileLink(file.path),
    meta.MyCategory ?? meta.mycategory ?? "-"
  ]);

dv.table(["Group", "Type"], rows);
```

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
const matchesContainer = meta => {
  const raw = meta?.MyContainer ?? meta?.mycontainer;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  return values.map(String).some(value => value.includes(currentName) || value.includes(pathWithoutExt));
};

const rows = scopedMarkdownFiles("2-World/07-Quests")
  .filter(file => file.path.startsWith("2-World/07-Quests/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "07-Quests")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => matchesContainer(meta))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [
    dv.fileLink(file.path),
    meta.quest_status ?? meta["quest-status"] ?? "-"
  ]);

dv.table(["Quest", "Status"], rows);
```

## District Focus

- [[2-World/03-Places/Baldur's Gate/The Wide|The Wide]]: Upper City wealth, legal trade, and rare-goods hunting under watchful eyes.
- [[2-World/03-Places/Baldur's Gate/Elfsong Tavern|Elfsong Tavern]]: a quiet meeting point and recurring contact.

## Workflow Hooks

- Player visible: `INPUT[toggle:player_visible]`
- Discord post needed: `INPUT[toggle:discord_post_needed]`
- Foundry prep needed: `INPUT[toggle:foundry_prep_needed]`
- Source sessions: `INPUT[inlineListSuggester(optionQuery(#Category/Journal)):source_sessions]`

Use [[1-DM Toolkit/Campaign Workflow|Campaign Workflow]] when you want Codex to turn Baldur's Gate into a travel stop, investigation hub, or dangerous market crawl.

## DM Notes

- Hidden power structure: Watch patrols, bribes, district pride, and local reputation do as much work here as written law.
- Good recurring scenes here: Market questioning, curfew pressure, hidden-trail investigations, and enemies vanishing into crowds.
- Foundry setup notes: One market scene, one rough district street, and one hideout interior cover most of the useful play here.

## Example Campaign State

> [!example]
> The following events belong to the fictional starter adventure, not the reference wiki.

Two sessions have established the ledger recovery and a new investigation; the weighhouse visit remains a future plan.

- Completed: [[Example Session 01 - A Missing Ledger|Example Session 01 - A Missing Ledger]], [[Example Session 02 - The Second Seal|Example Session 02 - The Second Seal]].
- Current quest: [[Who Copied the Seal|Who Copied the Seal]].
- Next prep: [[0-Scratch Notes/Campaign Workflow/01 - Session Prep/Example Session 03 - Prep|Example Session 03 - Prep]].
