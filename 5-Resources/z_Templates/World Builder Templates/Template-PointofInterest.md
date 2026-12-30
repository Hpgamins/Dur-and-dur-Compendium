---
template_version: 2
obsidianUIMode: preview
tags:
  - Category/PointofInterest
aliases: []
MyContainer:
MyCategory: Point of Interest
player_visible: false
discord_post_needed: false
foundry_prep_needed: false
source_sessions: []
foundry_scene:
site_status: Unknown
map_image:
reference_image:
Connected_Quests: []
Connected_Groups: []
---

<%*
if (tp.file.title.startsWith("NewPointofInterest")) {
  const title = await tp.system.prompt("Enter point of interest name");
  if (title) await tp.file.rename(title);
}
_%>

# <% tp.file.title %>

> [!infobox]
> # <% tp.file.title %>
> ###### Basic Information
> Type | Stat |
> ---|---|
> Parent | `=this.MyContainer`
> Category | `VIEW[{MyCategory}]`
> Status | `VIEW[{site_status}]`
> Foundry Scene | `VIEW[{foundry_scene}]`
> ###### DM Read
> Type | Stat |
> ---|---|
> Best Use | Encounter site, hidden objective, exploration node, or landmark |
> Core Pressure | The danger, reveal, or instability that makes the site matter |


> [!NOTE]
> Use point-of-interest notes for ruins, dungeons, landmarks, travel sites, and danger locations.
> Keep exploration-facing information separate from hidden structure.

## Snapshot

- Parent region, hub, or place: `INPUT[suggester(optionQuery(#Category/Region),optionQuery(#Category/Hub),optionQuery(#Category/Place)):MyContainer]`
- Site type: `INPUT[inlineSelect(option(Point of Interest), option(Dungeon), option(Ruin), option(Landmark), option(Hideout), option(Wilderness Site), option(Travel Hazard), option(Encounter Site)):MyCategory]`
- Site status: `INPUT[inlineSelect(option(Unknown), option(Discovered), option(Cleared), option(Occupied), option(Ruined), option(Sealed)):site_status]`
- Foundry scene or folder: `INPUT[text:foundry_scene]`

## Map

Use the Zoom-map block below for a zoomable dungeon, ruin, or site map. Replace the placeholder image with the real map asset and adjust the display settings if needed.

```zoommap
image: 5-Resources/z_Assets/Placeholder Images/MapPlaceholder.png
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
## Visual Reference

- Reference image path or wiki link: `INPUT[text:reference_image]`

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

Write the version you can describe on approach or share between sessions.

## Approach And First Impression

- What the party sees before entering:
- What warns them away or draws them in:
- What local rumor surrounds the site:

## Exploration Beats

- Entry or approach challenge:
- Signature feature:
- Obvious reward:
- Obvious danger:

## Encounters And Hazards

- Creatures or factions present:
- Environmental danger:
- Puzzle, lock, or obstacle:
- Escape route or fallback:

## Connected Work

Quests: `INPUT[inlineListSuggester(optionQuery(#Category/Quest)):Connected_Quests]`

Groups: `INPUT[inlineListSuggester(optionQuery(#Category/Group)):Connected_Groups]`

## People Tied To This Site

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
  .filter(({ meta }) => normalize(meta?.MyContainer ?? meta?.mycontainer).some(value => value.includes(currentName) || value.includes(pathWithoutExt)))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [dv.fileLink(file.path), meta.char_role ?? meta["char-role"] ?? "-"]);
dv.table(["Person", "Role"], rows);
```

## Workflow Hooks

- Player visible: `INPUT[toggle:player_visible]`
- Discord post needed: `INPUT[toggle:discord_post_needed]`
- Foundry prep needed: `INPUT[toggle:foundry_prep_needed]`
- Source sessions: `INPUT[inlineListSuggester(optionQuery(#Category/Journal)):source_sessions]`

Use [[Campaign Workflow]] when you want Codex to turn this into a stronger encounter site, scene brief, or player-safe rumor post.

## DM Notes

- Hidden truth:
- How the site changes after play:
- Foundry setup notes:
- Good recap language:




