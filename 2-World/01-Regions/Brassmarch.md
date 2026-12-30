---
template_version: 2
obsidianUIMode: preview
tags:
  - Category/Continent
aliases: []
MyContainer:
MyCategory: Continent
player_visible: false
discord_post_needed: false
foundry_prep_needed: false
source_sessions: []
climate: Various
dominant_cultures:
  - "[[2-World/05-Groups/Dwarves.md|Dwarves]]"
travel_theme: Continental shelf, with Desert, Forest, Marsh and Snowy Mountains
map_image:
reference_image:
---

# Brassmarch

> [!NOTE]
> Use this note as the DM source of truth for a large campaign area.
> Keep public-facing description in `Player-Facing Summary` and keep hidden truth in `DM Notes`.

## Snapshot

- Parent world or region: `INPUT[suggester(optionQuery(#Category/Region),optionQuery(#Category/World)):MyContainer]`
- Region type: `INPUT[inlineSelect(option(Region), option(Kingdom), option(Province), option(Coast), option(Island), option(Wilderness), option(City-State), option(Underworld), option(Sea)):MyCategory]`
- Climate: `INPUT[text:climate]`
- Dominant cultures or peoples: `INPUT[inlineListSuggester(optionQuery(#Category/People),optionQuery(#Category/Group)):dominant_cultures]`
- Travel theme: `INPUT[text:travel_theme]`

## Map

Use the Zoom-map block below for a zoomable regional map. Replace the placeholder image with the real map asset and adjust the display settings to taste.

```zoommap
image: Maps/World map/Previous Versions/Brassmarch Map v0.2 Without Names.png
# markers is optional; defaults to <image>.markers.json
# markers: 5-Resources/z_Assets/Placeholder Images/MapPlaceholder.png.markers.json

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
## Summary

One of the continents on the planet [[Ferrum Minor]] as it is known by the inhabitants of Brassmarch this continent is under rule of the [[World Lore/Culture/Khazad Imperium]] with a leadership primarily made of [[World Lore/Races/Dwarves/Dwarves|dwarves]] under their [[Náin|Emperor Náin]]
## At The Table

- First impression:
- What makes this region feel different:
- What travelers worry about:
- What draws adventurers here:

## Current Situation

- Main tension:
- Active threat:
- Useful ally or safe haven:
- What is changing right now:
## Regions in Continent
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
const matchesContainer = meta => {
  const raw = meta?.MyContainer ?? meta?.mycontainer;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  const pathWithoutExt = currentPath.replace(/\.md$/, "");
  return values.map(String).some(value => value.includes(currentName) || value.includes(pathWithoutExt));
};

const rows = scopedMarkdownFiles("2-World/01-Regions")
  .filter(file => file.path.startsWith("2-World/01-Regions/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "01-Regions")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => matchesContainer(meta))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [
    dv.fileLink(file.path),
    meta.MyCategory ?? meta.mycategory ?? "-",
    meta.RegionCardinal ?? meta.regioncardinal ?? "-"
  ]);

dv.table(["Hub", "Type", "Located"], rows);
```
## Major Hubs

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
const matchesContainer = meta => {
  const raw = meta?.Continent ?? meta?.Continent;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  const pathWithoutExt = currentPath.replace(/\.md$/, "");
  return values.map(String).some(value => value.includes(currentName) || value.includes(pathWithoutExt));
};

const rows = scopedMarkdownFiles("2-World/02-Hubs")
  .filter(file => file.path.startsWith("2-World/02-Hubs/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "02-Hubs")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => matchesContainer(meta))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [
    dv.fileLink(file.path),
    meta.MyCategory ?? meta.mycategory ?? "-",
    meta.MyContainer ?? meta.MyContainer ?? "-"
  ]);

dv.table(["Hub", "Type", "Region"], rows);
```

## Places And Points Of Interest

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
const matchesContainer = meta => {
  const raw = meta?.MyContainer ?? meta?.mycontainer;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  const pathWithoutExt = currentPath.replace(/\.md$/, "");
  return values.map(String).some(value => value.includes(currentName) || value.includes(pathWithoutExt));
};

const rows = scopedMarkdownFiles("2-World/03-Places", "2-World/04-Points of Interest")
  .filter(file => file.path.startsWith("2-World/03-Places/") || file.path.startsWith("2-World/04-Points of Interest/"))
  .filter(file => {
    const base = file.basename ?? file.name.replace(/\.md$/, "");
    return base !== "03-Places" && base !== "04-Points of Interest";
  })
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => matchesContainer(meta))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [
    dv.fileLink(file.path),
    meta.MyCategory ?? meta.mycategory ?? "-",
    file.folder
  ]);

dv.table(["Place", "Category", "Folder"], rows);
```

## Groups Operating Here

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
const matchesContainer = meta => {
  const raw = meta?.MyContainer ?? meta?.mycontainer;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  const pathWithoutExt = currentPath.replace(/\.md$/, "");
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
    meta.MyCategory ?? meta.mycategory ?? "-",
    meta.leader ?? "-"
  ]);

dv.table(["Group", "Type", "Leader"], rows);
```

## Quests In This Region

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
const matchesContainer = meta => {
  const raw = meta?.MyContainer ?? meta?.mycontainer;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  const pathWithoutExt = currentPath.replace(/\.md$/, "");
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
    meta.quest_status ?? meta["quest-status"] ?? "-",
    meta.quest_giver ?? meta["quest-giver"] ?? "-"
  ]);

dv.table(["Quest", "Status", "Quest Giver"], rows);
```

## Workflow Hooks

- Player visible: `INPUT[toggle:player_visible]`
- Discord post needed: `INPUT[toggle:discord_post_needed]`
- Foundry prep needed: `INPUT[toggle:foundry_prep_needed]`
- Source sessions: `INPUT[inlineListSuggester(optionQuery(#Category/Journal)):source_sessions]`

Use [[Campaign Workflow]] when you want Codex to expand this region, update canon from a session, or draft player-safe text.

## DM Notes

- Secrets:
- Long-term arc potential:
- Foundry handoff notes:
- Discord handout or recap angle:

#Keenan #Location #Continent #WorldLore