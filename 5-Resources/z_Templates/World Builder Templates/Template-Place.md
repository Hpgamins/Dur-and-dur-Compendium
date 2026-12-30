---
obsidianUIMode: preview
tags:
  - Category/Place
aliases: []
MyContainer:
MyCategory:
NoteStatus: Draft
foundry_scene:
map_image: "[[MapPlaceholder.png]]"
place_status: Open
reference_image:
Connected_Quests: []
Connected_Groups: []
source_sessions: []
---

<%*
if (tp.file.title.startsWith("NewPlace")) {
  const title = await tp.system.prompt("Enter place name");
  if (title) await tp.file.rename(title);
}
_%>

> [!infobox]
> # <% tp.file.title %>
> ###### Basic Information
> Type | Stat |
> ---|---|
> Parent | `=this.MyContainer`
> Category | `VIEW[{MyCategory}]`
> Status | `VIEW[{place_status}]`
> Foundry Scene | `VIEW[{foundry_scene}]`
> ###### DM Read
> Type | Stat |
> ---|---|
> Best Use | Social scene, travel node, problem point, or tactical space |
> Public Face | Whoever visibly runs or represents the place |

# General

> [!NOTE]
> **Role:** What this place is for in the world.
> **First Read:** The immediate impression at the table.
> **What It Does:** Why characters come here and what problems or opportunities it creates.
> **Pressure Point:** What makes this place tense, unstable, or useful.
> **Best Use:** What kind of scene this place is strongest for.

One short paragraph on how the place feels in play and why it matters.

## Map

Use the Zoom-map block below for a zoomable local map. Replace the placeholder image with the real map asset and adjust the display settings if needed.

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
  dv.container.createEl("p", { text: "Add a local vault path or wiki link to reference_image for shop art, interiors, or scene mood." });
}
```

>[!tip]
> **What characters come here for:** Why the party uses this place.
>
> **Notable sensory detail:** The one smell, sound, or visual cue that sells it fast.
>
> **Owner, steward, or public face:** Who the party deals with first.
>
> **What the place can offer:** Goods, access, shelter, clues, pressure, or conflict.
>
> **What makes it easy to run:** The core interaction pattern of the place.
>
> **Trigger that makes things go wrong:** What escalates the scene.
>
> **Best reveal or twist:** The hidden angle, if any.

## Services Or Resources

| Offer | Cost | Notes |
| --- | --- | --- |
|  |  |  |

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
const matchesContainer = meta => {
  const raw = meta?.MyContainer ?? meta?.mycontainer;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  return values.map(String).some(value => value.includes(currentName) || value.includes(pathWithoutExt));
};

const rows = scopedMarkdownFiles("2-World/06-People")
  .filter(file => file.path.startsWith("2-World/06-People/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "06-People")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => matchesContainer(meta))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [
    dv.fileLink(file.path),
    meta.char_role ?? meta["char-role"] ?? "-",
    meta.char_status ?? meta["char-status"] ?? "-"
  ]);

dv.table(["Person", "Role", "Status"], rows);
```

## Connections

- Quests:
- Groups:
- Session canon:
- Parent hub or region:

## DM Notes

- **Hidden truth:** What is not obvious at a glance.
- **What can go wrong here:** The quickest path to tension or collapse.
- **Good scene uses:** What this location is best at doing in play.
- **Foundry handoff:** What you actually need prepped.





