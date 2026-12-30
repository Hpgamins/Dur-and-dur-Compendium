---
template_version: 2
obsidianUIMode: preview
tags:
  - Category/Hub
aliases: []
MyContainer:
MyCategory: Town
player_visible: false
discord_post_needed: false
foundry_prep_needed: false
source_sessions: []
foundry_scene:
current_tension:
entry_requirements:
map_image:
reference_image:
---

<%*
if (tp.file.title.startsWith("NewHub")) {
  const title = await tp.system.prompt("Enter hub name");
  if (title) await tp.file.rename(title);
}
_%>

# <% tp.file.title %>

> [!NOTE]
> Use hub notes for towns, keeps, villages, and other population centers.
> Keep one clear `Player-Facing Summary`, then separate the hidden pressures in `DM Notes`.

## Snapshot

- Parent region: `INPUT[suggester(optionQuery(#Category/Region)):MyContainer]`
- Settlement type: `INPUT[inlineSelect(option(City), option(Town), option(Village), option(Hamlet), option(Encampment), option(Keep), option(Fortress), option(Stronghold), option(Port), option(Crossroads)):MyCategory]`
- Foundry scene or folder: `INPUT[text:foundry_scene]`
- Entry requirements or obvious restrictions: `INPUT[text:entry_requirements]`
- Current tension: `INPUT[text:current_tension]`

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
  dv.container.createEl("p", { text: "Add a local vault path or wiki link to reference_image for skyline, mood, or player-facing art." });
}
```
## Player-Facing Summary

Write the short version the party can hear on arrival or read in a recap.

## At The Table

- First impression:
- Sights, sounds, and smells:
- What characters can easily do here:
- What outsiders immediately notice:

## Current Situation

- Who is in charge:
- What the locals want:
- What is unstable:
- Why the party might come back:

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

## Civic Breakdown

### Commerce

Describe trade, markets, inns, or craft economy here.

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
  .filter(({ meta }) => (meta.MyCategory ?? meta.mycategory ?? "") === "Commerce")
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file }) => [dv.fileLink(file.path)]);

dv.table(["Place"], rows);
```

### Agriculture

Describe food production, supply, or land use here.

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
  .filter(({ meta }) => (meta.MyCategory ?? meta.mycategory ?? "") === "Agriculture")
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file }) => [dv.fileLink(file.path)]);

dv.table(["Place"], rows);
```

### Military

Describe guards, walls, militias, or martial power here.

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
  .filter(({ meta }) => (meta.MyCategory ?? meta.mycategory ?? "") === "Military")
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file }) => [dv.fileLink(file.path)]);

dv.table(["Place"], rows);
```

### Philosophy

Describe religion, scholarship, archives, or cultural memory here.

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
  .filter(({ meta }) => (meta.MyCategory ?? meta.mycategory ?? "") === "Philosophy")
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file }) => [dv.fileLink(file.path)]);

dv.table(["Place"], rows);
```

### Industrial

Describe smithies, workshops, mills, or material processing here.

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
  .filter(({ meta }) => (meta.MyCategory ?? meta.mycategory ?? "") === "Industrial")
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file }) => [dv.fileLink(file.path)]);

dv.table(["Place"], rows);
```

### Nesting

Describe housing, neighborhoods, or places of rest here.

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
  .filter(({ meta }) => (meta.MyCategory ?? meta.mycategory ?? "") === "Nesting")
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file }) => [dv.fileLink(file.path)]);

dv.table(["Place"], rows);
```

### Government

Describe law, custom, administration, and judgment here.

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
  .filter(({ meta }) => (meta.MyCategory ?? meta.mycategory ?? "") === "Government")
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file }) => [dv.fileLink(file.path)]);

dv.table(["Place"], rows);
```

## Workflow Hooks

- Player visible: `INPUT[toggle:player_visible]`
- Discord post needed: `INPUT[toggle:discord_post_needed]`
- Foundry prep needed: `INPUT[toggle:foundry_prep_needed]`
- Source sessions: `INPUT[inlineListSuggester(optionQuery(#Category/Journal)):source_sessions]`

Use [[Campaign Workflow]] when you want Codex to generate district notes, rumor posts, or session fallout from this hub.

## DM Notes

- Hidden power structure:
- Good recurring scenes here:
- Foundry setup notes:
- Player-safe handout angle:



