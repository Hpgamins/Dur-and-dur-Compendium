---
template_version: 2
obsidianUIMode: preview
tags:
  - Category/Group
aliases: []
MyContainer:
MyCategory: Race
player_visible: false
discord_post_needed: false
foundry_prep_needed: false
source_sessions: []
group_status: Active
leader:
primary_contact:
supports_faction_standing: false
benefits: []
sigil_image:
Connected_Quests: []
---

# Elves

> [!NOTE]
> Use group notes for factions, guilds, cults, houses, military units, and recurring organizations.
> Keep outward-facing reputation in `Player-Facing Summary` and the real agenda in `DM Notes`.

## Snapshot

- Parent region or hub: `INPUT[suggester(optionQuery(#Category/Region),optionQuery(#Category/Hub),optionQuery(#Category/Place)):MyContainer]`
- Group type: `INPUT[inlineSelect(option(Faction), option(Guild), option(Cult), option(Noble House), option(Mercenary Company), option(Religious Order), option(Scholarly Order), option(Criminal Syndicate), option(Adventuring Company), option(Government Body)):MyCategory]`
- Status: `INPUT[inlineSelect(option(Active), option(Shaken), option(Fragmented), option(Defeated), option(Hidden)):group_status]`
- Leader: `INPUT[suggester(optionQuery(#Category/People),optionQuery(#Category/Player)):leader]`
- Primary contact: `INPUT[suggester(optionQuery(#Category/People),optionQuery(#Category/Player)):primary_contact]`

## Sigil Or Reference Image

- Sigil or banner file: `INPUT[text:sigil_image]`

```dataviewjs
const starterCurrent = () => {
  const sourcePath = dv.currentFilePath ?? app.workspace.getActiveFile()?.path ?? "";
  const file = app.vault.getAbstractFileByPath(sourcePath);
  return { ...(file ? app.metadataCache.getFileCache(file)?.frontmatter : {}), file: { path: sourcePath, name: file?.basename ?? "", folder: file?.parent?.path ?? "" } };
};
const raw = starterCurrent().sigil_image;
if (raw) {
  const target = String(raw).replace(/^\[\[/, "").replace(/\]\]$/, "").split("|")[0].trim();
  const file = app.metadataCache.getFirstLinkpathDest(target, (starterCurrent()?.file?.path ?? app.workspace.getActiveFile()?.path ?? ""));
  if (file) {
    const img = dv.container.createEl("img", { attr: { src: app.vault.getResourcePath(file), alt: target } });
    img.style.maxWidth = "100%";
    img.style.height = "auto";
    img.style.borderRadius = "8px";
  } else {
    dv.container.createEl("p", { text: `Image not found: ${target}` });
  }
} else {
  dv.container.createEl("p", { text: "Add a local vault path or wiki link to sigil_image to show a faction symbol or reference image here." });
}
```

## Player-Facing Summary

**Elves** are graceful, long-lived Medium humanoids (typically under 5 to over 6 feet tall, 100–145 pounds, living up to about 750 years) known for their pointed ears, keen senses, magic, and ties to other dimensions and worlds

Overview 

- **Vibe & Culture:** Elves often value art, song, poetry, lore, and martial grace, though their long lifespans can make them feel detached, patient, or occasionally aloof to shorter-lived folk. 
- **Aging & Rest:** Rather than sleeping like humans, elves enter a 4-hour **Trance** meditation for a Long Rest.

Common Subraces & Lineages

- **High Elves:** Arcane-leaning scholars and nobles with wizard cantrips/magic and extra languages or utility.
- **Wood Elves:** Forest scouts and defenders with a 35-foot speed and nature-focused stealth or druidcraft traits.
- **Drow (Dark Elves):** Underdark or shadow-touched kin with extended (120-foot) Darkvision and innate darkness/faerie magic.
- **Planar & Niche Variants:** Eladrin (Feywild/seasonal teleportation), Shadar-kai (Shadowfell), sea elves, and astral elves.

*Elves within [[Brassmarch]]*

Elves are seen by the [[Khazad Imperium]] as a scourge, and often target them for slavery or execution, mandating a genocide amongst all Elven kind.
Because of this Elves are in hiding throughout the lands of Brassmarch, seeking refuge from anywhere they can find it, and often living in the farthest and most dangerous regions

## Public Face

- What outsiders call them:
- What they publicly want:
- How they exert influence:
- Why the party might work with or against them:

## Hidden Structure

- Real agenda:
- Internal fracture:
- Resource or leverage:
- What would make them desperate:

## Standing And Benefits

- Supports player standing tracking: `INPUT[toggle:supports_faction_standing]`

If you want Player notes to auto-calculate unlocked benefits, keep the `benefits` list in frontmatter up to date.

| Standing | Reward |
| --- | --- |
| 1 |  |
| 2 |  |
| 3 |  |

## Related Quests

Quests: `INPUT[inlineListSuggester(optionQuery(#Category/Quest)):Connected_Quests]`

## People In This Group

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
const matchesGroup = meta => {
  const raw = meta?.Connected_Groups ?? meta?.connected_groups;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  return values.map(String).some(value => value.includes(currentName) || value.includes(pathWithoutExt));
};

const rows = scopedMarkdownFiles("2-World/06-People")
  .filter(file => file.path.startsWith("2-World/06-People/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "06-People")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => matchesGroup(meta))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [
    dv.fileLink(file.path),
    meta.char_role ?? meta["char-role"] ?? "-",
    meta.char_status ?? meta["char-status"] ?? "-"
  ]);

dv.table(["Person", "Role", "Status"], rows);
```

## Workflow Hooks

- Player visible: `INPUT[toggle:player_visible]`
- Discord post needed: `INPUT[toggle:discord_post_needed]`
- Foundry prep needed: `INPUT[toggle:foundry_prep_needed]`
- Source sessions: `INPUT[inlineListSuggester(optionQuery(#Category/Journal)):source_sessions]`

Use [[Campaign Workflow]] when you want Codex to turn this group into a stronger faction brief, Discord rumor post, or campaign fallout note.

## DM Notes

- Hidden members or assets:
- Best scenes for this group:
- Foundry handoff:
- Consequences if the party sides with them:



