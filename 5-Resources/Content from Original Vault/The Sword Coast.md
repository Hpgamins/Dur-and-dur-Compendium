---
template_version: 2
obsidianUIMode: preview
tags:
aliases: []
MyContainer:
MyCategory: Coast
player_visible: false
discord_post_needed: false
foundry_prep_needed: false
source_sessions: []
climate: Temperate coast, sea wind, rain, and varied inland weather depending on the road.
dominant_cultures: []
travel_theme: Long roads, famous cities, dangerous wild stretches, and the constant mix of civilization and frontier.
map_image: "[[Sword-Coast-Map_HighRes.jpg]]"
reference_image:
reference_example: true
Connected_Quests: []
---

# The Sword Coast

> [!NOTE]
> Use this note as the DM source of truth for the campaign's broader operating region.
> Keep public-facing travel flavor in the early sections and reserve hidden arc structure for DM Notes.

## Snapshot

- Parent world or region:
- Region type: Coast
- Climate: Temperate coast with sea winds, rain, and varied inland terrain
- Dominant cultures or peoples:
- Travel theme: Long roads, famous hubs, and danger hidden between civilized stops

## Map

```zoommap
minZoom: 0.15
maxZoom: 8
height: 899px
width: 100%
resizable: true
resizeHandle: native
render: dom
responsive: false
align: right
wrap: false
imageBases:
  - path: 5-Resources/z_Assets/Maps/HighRes (with Saltmarsh).jpg
markers: 5-Resources/z_Assets/Maps/Sword-Coast-Map_HighRes.jpg.markers.json
markerLayers:
  - Default
id: map-36
```


## Player-Facing Summary

The Sword Coast is a broad sweep of roads, ports, keeps, ruins, and contested wilderness where danger and civilization live uncomfortably close together. It is a place where adventurers can move between celebrated centers of power and lonely stretches of road that still feel one bad decision away from disaster.

## At The Table

- First impression: A campaign corridor where every road seems to point toward either opportunity or trouble.
- What makes this region feel different: Strongholds of learning and trade sit beside haunted ruins, rough frontiers, and old powers that never fully stayed buried.
- What travelers worry about: Distance, monsters, politics, weather, and the risk that a safe road is only safe until nightfall.
- What draws adventurers here: Famous settlements, access to lore, mercantile opportunity, and mysteries tucked between well-known destinations.

## Current Situation

- Main tension: Powerful institutions promise order, but the wider coast is full of unstable magic, old secrets, and local conflicts.
- Useful ally or safe haven: [[2-World/02-Hubs/Baldur's Gate|Baldur's Gate]].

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

Use [[1-DM Toolkit/Campaign Workflow|Campaign Workflow]] when you want Codex to expand the region, build travel hooks, or update canon from a session.

## DM Notes

- Secrets: The coast should always feel larger than the party's current understanding, with deeper power structures waiting beyond the immediate arc.
- Long-term arc potential: Moving from local crisis into regional mystery works especially well here.
- Foundry handoff notes: Keep region travel, a few named safe hubs, and one or two danger nodes ready so movement can stay legible.
- Discord handout or recap angle: "The Sword Coast is the great corridor between civilization, ancient secrets, and the next bad road."

## Example Campaign State

> [!example]
> The following events belong to the fictional starter adventure, not the reference wiki.

Two sessions have established the ledger recovery and a new investigation; the weighhouse visit remains a future plan.

- Completed: [[Example Session 01 - A Missing Ledger|Example Session 01 - A Missing Ledger]], [[Example Session 02 - The Second Seal|Example Session 02 - The Second Seal]].
- Current quest: [[Who Copied the Seal|Who Copied the Seal]].
- Next prep: [[0-Scratch Notes/Campaign Workflow/01 - Session Prep/Example Session 03 - Prep|Example Session 03 - Prep]].
