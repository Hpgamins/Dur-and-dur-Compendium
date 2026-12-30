---
template_version: 2
obsidianUIMode: preview
tags:
  - Category/Item
aliases: []
MyContainer:
MyCategory: Item
player_visible: false
discord_post_needed: false
foundry_prep_needed: false
source_sessions: []
mechanics_source: Foundry VTT
rules_reference:
foundry_item:
rarity: Various
item_image: 5-Resources/Images assets/Armoury.webp
Connected_Quests: []
Connected_Groups: []
---

# `= this.file.name`

> [!NOTE]
> Use item notes for campaign-relevant items, treasures, documents, relics, and story objects.
> Keep the clean description in `Player-Facing Description` and the real significance in `DM Notes`.

## Snapshot

- Current holder or location: `INPUT[suggester(optionQuery(#Category/Quest),optionQuery(#Category/People),optionQuery(#Category/Player),optionQuery(#Category/Group),optionQuery(#Category/Place),optionQuery(#Category/PointofInterest),optionQuery(#Category/Hub)):MyContainer]`
- Item type: `INPUT[inlineSelect(option(Item), option(Weapon), option(Armor), option(Wondrous Item), option(Consumable), option(Document), option(Quest Item), option(Treasure), option(Tool), option(Relic)):MyCategory]`
- Rarity: `INPUT[text:rarity]`
- Mechanics source: `INPUT[text:mechanics_source]`
- Foundry item: `INPUT[text:foundry_item]`
- Rules reference: `INPUT[text:rules_reference]`

## Item Art

- Item image file: `INPUT[text:item_image]`

```dataviewjs
const starterCurrent = () => {
  const sourcePath = dv.currentFilePath ?? app.workspace.getActiveFile()?.path ?? "";
  const file = app.vault.getAbstractFileByPath(sourcePath);
  return { ...(file ? app.metadataCache.getFileCache(file)?.frontmatter : {}), file: { path: sourcePath, name: file?.basename ?? "", folder: file?.parent?.path ?? "" } };
};
const raw = starterCurrent().item_image;
if (raw) {
  const target = String(raw).replace(/^\[\[/, "").replace(/\]\]$/, "").split("|")[0].trim();
  const file = app.metadataCache.getFirstLinkpathDest(target, starterCurrent().file.path);
  if (file) {
    const img = dv.container.createEl("img", { attr: { src: app.vault.getResourcePath(file), alt: target } });
    img.style.maxWidth = "100%";
    img.style.height = "auto";
    img.style.borderRadius = "8px";
  } else {
    dv.container.createEl("p", { text: `Image not found: ${target}` });
  }
} else {
  dv.container.createEl("p", { text: "Add a local vault path or wiki link to item_image to show item art here." });
}
```

## Player-Facing Description

Dwarven War weapons refer to the collection of Weapons, [[Automatons]], [[Cannons]] and [[Skyships]] used by the [[Khazad Imperium]] during [[The Great March]] during the conquest of [[Brassmarch]] 

## Rules Summary

- What it does at the table:
- Attunement or usage:
- Limits or charges:
- If mechanics live in Foundry, note only the quick summary here:

## Story Significance

- Why this item matters:
- Who wants it:
- What it can unlock:
- What goes wrong if it is lost:

## Connections

Quests: `INPUT[inlineListSuggester(optionQuery(#Category/Quest)):Connected_Quests]`

Groups: `INPUT[inlineListSuggester(optionQuery(#Category/Group)):Connected_Groups]`

## Workflow Hooks

- Player visible: `INPUT[toggle:player_visible]`
- Discord post needed: `INPUT[toggle:discord_post_needed]`
- Foundry prep needed: `INPUT[toggle:foundry_prep_needed]`
- Source sessions: `INPUT[inlineListSuggester(optionQuery(#Category/Journal)):source_sessions]`

Use [[Campaign Workflow]] when you want Codex to write handout text, reveal copy, or session fallout around this item.

## DM Notes

- Hidden property:
- Reveal trigger:
- Best owner or bearer:
- Foundry handoff:
