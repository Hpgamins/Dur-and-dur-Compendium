---
template_version: 2
obsidianUIMode: preview
tags:
  - Category/History
aliases: []
MyContainer: Ongoing
MyCategory: Politics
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
Parent: "[[Khazad Imperium]]"
---

# Vassal States

> [!infobox]
> # Vassal States
> Type | Status |
> ---|---|
> Parent | `=this.Parent`
> Category | `VIEW[{MyCategory}]`
> Status | `=this.MyContainer`


## Snapshot

- Location: `INPUT[suggester(optionQuery(#Category/Region),optionQuery(#Category/World),optionQuery(#Category/Planet),optionQuery(#Category/Continent)):Parent]`
- Status: `INPUT[inlineSelect(option(Ongoing), option(Ended), option(Lore not finished)):MyContainer]`   or   `INPUT[text:MyContainer]`
- Category: `INPUT[inlineSelect(option(History), option(Culture), option(Event), option(Law), option(Society), option(Politics)):MyCategory]`   or    `INPUT[text:MyCategory]`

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

After [[The Great March]] each of the various factions that were conquered by the [[Khazad Imperium]] were allowed to retain autonomy as Vassal states, were they kept their Government structure and Societal structure, while adding the new Imperial Laws and Policies while the empire keeps an eye on each faction with use of their [[Administration]]

And in exchange the each faction pays a tax to the Imperium with resources, including manpower which are often collected by the use of [[Blackships]] 

The Vassal states that make up the Empire are the following:
(Insert when created)

## Connected Work

Quests: `INPUT[inlineListSuggester(optionQuery(#Category/Quest)):Connected_Quests]`

Groups: `INPUT[inlineListSuggester(optionQuery(#Category/Group)):Connected_Groups]`

## People Tied To This Event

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

#Keenan #Society #Politics #History #Government #WorldLore  #NotFinished


