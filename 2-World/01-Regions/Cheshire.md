---
template_version: 2
obsidianUIMode: preview
tags:
  - Category/Region
aliases: []
MyContainer: "[[2-World/01-Regions/Brassmarch|Brassmarch]]"
MyCategory: Region
player_visible: false
discord_post_needed: false
foundry_prep_needed: false
source_sessions: []
climate: Forest
dominant_cultures: []
travel_theme: Wet, Lots of Trees, Vegetation, Mysterious
map_image:
reference_image:
RegionCardinal: East Brassmarch
---

# Cheshire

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
> [!infobox|right]+
> Cheshire
> ###### Details
> | | |
> |---|---|
> |**Planet**| Ferrum Minor|
> | **Type** | Forest|
> | **Region** | [[East Brassmarch]] |
> | **Government** | To be determined |
```zoommap
imageBases:
  - path: 5-Resources/Images assets/Cheshire Image.png
markers: 5-Resources/Images assets/Cheshire Image.markers.json
markerLayers:
  - Default
minZoom: 0.25
maxZoom: 8
wrap: false
responsive: false
width: 100%
height: 480px
resizable: false
resizeHandle: native
render: dom
imageRendering: auto
id: map-my5tjl2q
```
## Player-Facing Summary

A Sentient land, where nothing is as it seems.

The land craves a good story, a sincere window into the hearts of its travellers. Lie to it, harm it, or worse, bore it?

I implore you, dear explorers, be wary. She is neither cruel nor Kind

Side note:

Whispers have it the first integrater hailed from these very woods, and the 5th of his highly coveted journals can be found deep in her bosom.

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
  const raw = meta?.MyContainer ?? meta?.mycontainer;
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
    new Date(file.stat.mtime).toLocaleString()
  ]);

dv.table(["Hub", "Type", "Updated"], rows);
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

#Region #Nanzi #WorldLore #Map 

