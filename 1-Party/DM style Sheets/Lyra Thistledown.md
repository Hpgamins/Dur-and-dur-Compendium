---
template_version: 2
obsidianUIMode: preview
NoteIcon: player
tags:
  - Category/Player
aliases: []
Player: Example Player One
Role: Player
Status: Active
player_visible: true
discord_post_needed: false
foundry_prep_needed: false
source_sessions:
  - "[[Example Session 01 - A Missing Ledger|Example Session 01 - A Missing Ledger]]"
  - "[[Example Session 02 - The Second Seal|Example Session 02 - The Second Seal]]"
level: 3
ac: 12
modifier: 2
speed_walking: 30
pasperc: 13
background: Sage
alignment: Neutral Good
mechanics_source: Foundry VTT
foundry_actor:
portrait_image:
char_race: High Elf
char_class: Wizard
char_gender: Female
char_status: Alive
char_size: Medium
PlayerKnownLanguages:
  - Common
  - Elvish
  - Draconic
Connected_Quests:
  - "[[The Missing Stall Ledger|The Missing Stall Ledger]]"
  - "[[Who Copied the Seal|Who Copied the Seal]]"
Connected_Groups:
  - "[[Wide Stallholders' Compact|Wide Stallholders' Compact]]"
parents: []
partner: []
children: []
allies: []
enemies: []
siblings: []
faction_standing:
  Wide Stallholders' Compact: 1
example_content: true
---

# Lyra Thistledown

> [!example] Example player character
> Lyra Thistledown belongs to the fictional starter campaign. Use this note as a reference when creating your own player notes.

> [!NOTE]
> Mechanics, inventory, HP, spells, and combat state live in Foundry VTT.
> This note is for player-safe campaign context, quick table reference, and current story state.

> [!infobox]
> # Lyra Thistledown
> ![[3-Mechanics/CLI/races/img/elf.webp]]
> ###### Snapshot
> Type | Stat |
> ---|---|
> Player | Example Player One |
> Race | High Elf |
> Class | Wizard |
> Background | Sage |
> Alignment | Neutral Good |
> Status | Alive |
> ###### Quick Reference
> Type | Stat |
> ---|---|
> Level | 3 |
> AC | 12 |
> Initiative | 2 |
> Walking Speed | 30 ft. |
> Languages | Common, Elvish, Draconic |
> Passive Perception | 13 |
> Foundry Actor |  |

Portrait image file:

## Snapshot

- Character concept: A thoughtful young arcanist who would rather solve danger with preparation and good questions than force.

## Player-Facing Update

Lyra is the sort of wizard who notices patterns before she notices people watching her. She keeps careful notes, asks pointed questions, and tends to treat every new place like it might be hiding a forgotten truth.

## Discord-Safe Summary

> Lyra Thistledown is a level 3 High Elf Wizard with a sage background: clever, observant, and always trying to understand what is really going on beneath the obvious story.

## Signature Capabilities

- What this character is especially good at: Research, magical problem-solving, and picking apart mysteries.
- What they reliably contribute in a scene: Calm analysis, useful questions, and magical utility.
- What kind of problem they usually solve: Hidden information, arcane complications, and puzzles with a pattern behind them.

## Campaign Hooks

- Personal goal: Recover a piece of lost magical theory that would prove her old mentor was right.
- Fear, flaw, or pressure point: She hesitates when reckless improvisation feels safer than careful planning.
- Unresolved thread: A half-decoded notebook she refuses to leave behind.
- What would make them care deeply about the current arc: Any sign that forbidden or forgotten magic is being mishandled.

## Current Campaign State

- Last seen: After returning the ledger at the end of example session two.
- Current objective: Investigate the copied seal and Weighhouse Seventeen.
- Current party role: Arcane support and investigator.
- Important recent consequence: Helped recover the ledger without a fight.
- Notes for future sessions: Good example PC for mysteries, lore scenes, and magical side routes.

## Connections

Quests:

Groups:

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

- Player visible: true
- Discord post needed: false
- Foundry prep needed: false
- Source sessions:

Use [[1-DM Toolkit/Campaign Workflow|Campaign Workflow]] when you want Codex to turn a transcript or debrief into player-facing consequences for this character.

## Note Use

- Track campaign consequences here, not changing combat mechanics.
- If something changes often in play, keep it in Foundry instead of duplicating it here.

## Example Session History

- [[Example Session 01 - A Missing Ledger|Example Session 01 - A Missing Ledger]]: accepted the ledger job and found the delivery seal.
- [[Example Session 02 - The Second Seal|Example Session 02 - The Second Seal]]: recovered the ledger and established a copied mark.
- Next: [[0-Scratch Notes/Campaign Workflow/01 - Session Prep/Example Session 03 - Prep|Example Session 03 - Prep]]; no weighhouse outcome has happened.
