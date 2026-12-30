---
template_version: 2
obsidianUIMode: preview
NoteIcon: player
tags:
  - Category/Player
aliases: []
Player: Example Player Two
Role: Player
Status: Active
player_visible: true
discord_post_needed: false
foundry_prep_needed: false
source_sessions:
  - "[[Example Session 01 - A Missing Ledger|Example Session 01 - A Missing Ledger]]"
  - "[[Example Session 02 - The Second Seal|Example Session 02 - The Second Seal]]"
level: 3
ac: 18
modifier: 1
speed_walking: 25
pasperc: 11
background: Soldier
alignment: Lawful Good
mechanics_source: Foundry VTT
foundry_actor:
portrait_image:
char_race: Hill Dwarf
char_class: Fighter
char_gender: Male
char_status: Alive
char_size: Medium
PlayerKnownLanguages:
  - Common
  - Dwarvish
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

# Bram Ironford

> [!example] Example player character
> Bram Ironford belongs to the fictional starter campaign. Use this note as a reference when creating your own player notes.

> [!NOTE]
> Mechanics, inventory, HP, spells, and combat state live in Foundry VTT.
> This note is for player-safe campaign context, quick table reference, and current story state.

> [!infobox]
> # Bram Ironford
> ![[-phb-hill-dwarf.webp]]
> ###### Snapshot
> Type | Stat |
> ---|---|
> Player | Example Player Two |
> Race | Hill Dwarf |
> Class | Fighter |
> Background | Soldier |
> Alignment | Lawful Good |
> Status | Alive |
> ###### Quick Reference
> Type | Stat |
> ---|---|
> Level | 3 |
> AC | 18 |
> Initiative | 1 |
> Walking Speed | 25 ft. |
> Languages | Common, Dwarvish |
> Passive Perception | 11 |
> Foundry Actor |  |

Portrait image file:

## Snapshot

- Character concept: A dependable front-line veteran who believes most problems get easier once someone stands their ground.

## Player-Facing Update

Bram carries himself like someone used to being the shield between danger and everyone else. He is practical, steady under pressure, and far more comfortable with clear duties than hidden agendas.

## Discord-Safe Summary

> Bram Ironford is a level 3 Hill Dwarf Fighter with a soldier background: resilient, disciplined, and built to hold the line when things turn ugly.

## Signature Capabilities

- What this character is especially good at: Taking pressure, holding space, and protecting allies.
- What they reliably contribute in a scene: Stability, common sense, and the willingness to act first when danger is obvious.
- What kind of problem they usually solve: Threats that need to be faced directly and plans that need someone reliable behind them.

## Campaign Hooks

- Personal goal: Earn enough trust and standing to build something lasting instead of just surviving contract to contract.
- Fear, flaw, or pressure point: He struggles when the right thing to do is unclear or morally compromised.
- Unresolved thread: An old command failure he still measures himself against.
- What would make them care deeply about the current arc: Innocent people being exploited by cowards with power.

## Current Campaign State

- Last seen: After returning the ledger at the end of example session two.
- Current objective: Protect the party and witnesses while following the copied-seal lead.
- Current party role: Front-line defender and steady hand.
- Important recent consequence: Helped recover the ledger without a fight.
- Notes for future sessions: Good example PC for combat consequences, leadership pressure, and loyalty arcs.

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
