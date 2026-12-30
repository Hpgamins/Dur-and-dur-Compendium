---
template_version: 2
obsidianUIMode: preview
tags:
  - Category/History
aliases: []
MyContainer: Ongoing
MyCategory: Culture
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
Parent: "[[2-World/01-Regions/Brassmarch.md|Brassmarch]]"
---

# Slavery

> [!infobox]
> # Slavery
> ######
> Type | Status |
> ---|---|
> Parent | `=this.Parent`
> Category | `VIEW[{MyCategory}]`
> Status | `=this.MyContainer`

## Snapshot

- Location: `INPUT[suggester(optionQuery(#Category/Region),optionQuery(#Category/World),optionQuery(#Category/Planet),optionQuery(#Category/Continent)):Parent]`
- Status: `INPUT[inlineSelect(option(Ongoing), option(Ended), option(Lore not finished)):MyContainer]`   or   `INPUT[text:MyContainer]`
- Category: `INPUT[inlineSelect(option(History), option(Culture), option(Event), option(Law), option(Society), option(Politics)):MyCategory]`   or    `INPUT[text:MyCategory]`

## Player-Facing Summary

This is the primary method used by the [[Khazad Imperium]] to exploit the natural resources found in [[Brassmarch]], a majority the slaves that the Empire keeps can be found in the [[World Lore/Races/Dwarves/Dwarves|dwarven]] homeland of [[2-World/01-Regions/Khazad-dûm|Khazad-dûm]] working in the [[Dwarven Mines]] that scatter that landscape, however the [[Administration]] also commonly use slaves throughout the various [[World Lore/Politics/Vassal States]] to conduct menial tasks or extract resources from perticularly valuable locations that they do not want the local government involved in

It important to note their is a hierarchy of slaves, and depending on a slaves rank in the chain, they will be treated better or worse. The lowest of the class often having a very short life expectency 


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


#Keenan #History #culture #Society #WorldLore 

