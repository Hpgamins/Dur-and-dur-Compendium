---
template_version: 2
obsidianUIMode: preview
NoteIcon: player
tags:
  - Category/Player
aliases: []
Player:
Role: Player
Status: Active
player_visible: true
discord_post_needed: false
foundry_prep_needed: false
source_sessions: []
level: 1
ac: 10
modifier: 0
pasperc: 10
background:
alignment:
mechanics_source: Foundry VTT
foundry_actor:
portrait_image:
char_race:
char_class:
char_gender:
char_status: Alive
char_size: Medium
PlayerKnownLanguages:
  - Common
Connected_Quests: []
Connected_Groups: []
parents: []
partner: []
children: []
allies: []
enemies: []
siblings: []
faction_standing: {}
speed_walking: 30
---

<%*
if (tp.file.title.startsWith("NewPlayer")) {
  const title = await tp.system.prompt("Enter character name");
  if (title) await tp.file.rename(title);
}
_%>

# <% tp.file.title %>

> [!NOTE]
> Mechanics, inventory, HP, spells, and combat state live in Foundry VTT.
> This note is for player-safe campaign context, quick table reference, and current story state.

> [!infobox]
> # <% tp.file.title %>
> ###### Snapshot
> Type | Stat |
> ---|---|
> Player | `INPUT[text:Player]` |
> Race | `INPUT[text:char_race]` |
> Class | `INPUT[text:char_class]` |
> Background | `INPUT[text:background]` |
> Alignment | `INPUT[text:alignment]` |
> Status | `INPUT[inlineSelect(option(Alive), option(Dead), option(Missing), option(Retired)):char_status]` |
> ###### Quick Reference
> Type | Stat |
> ---|---|
> Level | `INPUT[number:level]` |
> AC | `INPUT[number:ac]` |
> Initiative | `INPUT[number:modifier]` |
> Walking Speed | `INPUT[number:speed_walking]` ft. |
> Languages | `INPUT[inlineListSuggester(option(Common),option(Abyssal),option(Auran),option(Celestial),option(Draconic),option(Dwarvish),option(Elvish),option(Giant),option(Gnomish),option(Goblin),option(Halfling),option(Infernal),option(Orc),option(Primordial),option(Sylvan),option(Undercommon)):PlayerKnownLanguages]` |
> Passive Perception | `INPUT[number:pasperc]` |
> Foundry Actor | `INPUT[text:foundry_actor]` |

Portrait image file: `INPUT[text:portrait_image]`

```dataviewjs
const starterCurrent = () => {
  const sourcePath = dv.currentFilePath ?? app.workspace.getActiveFile()?.path ?? "";
  const file = app.vault.getAbstractFileByPath(sourcePath);
  return { ...(file ? app.metadataCache.getFileCache(file)?.frontmatter : {}), file: { path: sourcePath, name: file?.basename ?? "", folder: file?.parent?.path ?? "" } };
};
const raw = starterCurrent().portrait_image;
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
  dv.container.createEl("p", { text: "Add a local vault path or wiki link to portrait_image to show character art here." });
}
```

## Snapshot

- Character concept:

## Player-Facing Update

Describe what this character has actually experienced in the campaign so far, using only facts they would know.

## Discord-Safe Summary

> Write a short player-facing summary that could be pasted into Discord without exposing GM-only knowledge.

## Signature Capabilities

- What this character is especially good at:
- What they reliably contribute in a scene:
- What kind of problem they usually solve:

## Campaign Hooks

- Personal goal:
- Fear, flaw, or pressure point:
- Unresolved thread:
- What would make them care deeply about the current arc:

## Current Campaign State

- Last seen:
- Current objective:
- Current party role:
- Important recent consequence:
- Notes for future sessions:

## Connections

Quests: `INPUT[inlineListSuggester(optionQuery(#Category/Quest)):Connected_Quests]`

Groups: `INPUT[inlineListSuggester(optionQuery(#Category/Group)):Connected_Groups]`

## Relationships

```dataviewjs
const starterCurrent = () => {
  const sourcePath = dv.currentFilePath ?? app.workspace.getActiveFile()?.path ?? "";
  const file = app.vault.getAbstractFileByPath(sourcePath);
  return { ...(file ? app.metadataCache.getFileCache(file)?.frontmatter : {}), file: { path: sourcePath, name: file?.basename ?? "", folder: file?.parent?.path ?? "" } };
};
const current = starterCurrent().file.name;
const parents = starterCurrent().parents ?? [];
const partner = starterCurrent().partner ?? [];
const children = starterCurrent().children ?? [];
const siblings = starterCurrent().siblings ?? [];
const allies = starterCurrent().allies ?? [];
const enemies = starterCurrent().enemies ?? [];

dv.paragraph(
  "```mermaid\nflowchart LR\n" +
  parents.map((p, i) => `P${i}[${p}] --> Current\n`).join("") +
  `Current[${current}]\n` +
  partner.map((p, i) => `Current --> PT${i}[${p}]\n`).join("") +
  children.map((p, i) => `Current --> C${i}[${p}]\n`).join("") +
  siblings.map((p, i) => `Current --- S${i}[${p}]\n`).join("") +
  allies.map((p, i) => `Current --> A${i}[${p}]\n`).join("") +
  enemies.map((p, i) => `Current --> E${i}[${p}]\n`).join("") +
  "```"
);
```

> [!NOTE]- Relationship Config
> Use existing People or Player notes where possible.
>
> | Parents | Partner | Children |
> | --- | --- | --- |
> | `INPUT[inlineListSuggester(optionQuery(#Category/People),optionQuery(#Category/Player)):parents]` | `INPUT[inlineListSuggester(optionQuery(#Category/People),optionQuery(#Category/Player)):partner]` | `INPUT[inlineListSuggester(optionQuery(#Category/People),optionQuery(#Category/Player)):children]` |
>
> | Siblings | Allies | Enemies |
> | --- | --- | --- |
> | `INPUT[inlineListSuggester(optionQuery(#Category/People),optionQuery(#Category/Player)):siblings]` | `INPUT[inlineListSuggester(optionQuery(#Category/People),optionQuery(#Category/Player)):allies]` | `INPUT[inlineListSuggester(optionQuery(#Category/People),optionQuery(#Category/Player)):enemies]` |

## Faction Standing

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
const player = starterCurrent();
const standings = player.faction_standing ?? {};
const rows = scopedMarkdownFiles("2-World/05-Groups")
  .filter(file => file.path.startsWith("2-World/05-Groups/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "05-Groups")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => meta.supports_faction_standing === true)
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => {
    const key = file.basename ?? file.name.replace(/\.md$/, "");
    const standing = standings[key] ?? 0;
    const benefits = Array.isArray(meta.benefits) ? meta.benefits : [];
    const unlocked = benefits
      .filter(b => typeof b?.standing === "number" && standing >= b.standing)
      .map(b => b.reward)
      .filter(Boolean)
      .join(", ");

    return [
      dv.fileLink(file.path),
      standing,
      unlocked || "-",
      meta.primary_contact ?? "-"
    ];
  });

dv.table(["Group", "Standing", "Unlocked Benefits", "Primary Contact"], rows);
```

## Workflow Hooks

- Player visible: `INPUT[toggle:player_visible]`
- Discord post needed: `INPUT[toggle:discord_post_needed]`
- Foundry prep needed: `INPUT[toggle:foundry_prep_needed]`
- Source sessions: `INPUT[inlineListSuggester(optionQuery(#Category/Journal)):source_sessions]`

Use [[Campaign Workflow]] when you want Codex to turn a transcript or debrief into player-facing consequences for this character.

## Note Use

- Track campaign consequences here, not changing combat mechanics.
- If something changes often in play, keep it in Foundry instead of duplicating it here.


