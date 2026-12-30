---
template_version: 2
obsidianUIMode: preview
NoteIcon: journal
type: Session Journal
tags:
  - journal
  - Category/Journal
sessionDate:
sessionNumber:
sessionstatus: Occurred
player_visible: true
discord_post_needed: false
canon_updates_complete: false
foundry_followup_needed: false
sessionRoster: []
sessionAbsent: []
one_liner:
source_prep:
source_debrief:
---

<%*
if (tp.file.title.startsWith("NewJournal")) {
  const title = await tp.system.prompt("Enter journal title");
  if (title) await tp.file.rename(title);
}
_%>

# `= this.file.name`

> [!NOTE]
> Use this note for the clean canon record after the workflow notes are done.
> Keep a player-safe recap here and let raw capture live in `0-Scratch Notes/Campaign Workflow`.

## Session Snapshot

- Session number: `INPUT[number:sessionNumber]`
- Session date: `INPUT[datePicker:sessionDate]`
- Status: `INPUT[inlineSelect(option(Occurred), option(Skipped), option(Cancelled)):sessionstatus]`
- One-line summary: `INPUT[text:one_liner]`
- Source prep note: `INPUT[text:source_prep]`
- Source debrief note: `INPUT[text:source_debrief]`

## Attendance

Present: `INPUT[inlineListSuggester(optionQuery(#Category/Player)):sessionRoster]`

Absent: `INPUT[inlineListSuggester(optionQuery(#Category/Player)):sessionAbsent]`

## Player-Facing Recap

Write the version you can share to Discord or hand to the players.

## Canon Summary

- Major events:
- NPC changes:
- Place changes:
- Quest changes:
- Item changes:

## Open Threads

- Thread 1:
- Thread 2:
- Thread 3:

## Workflow Follow-Up

- Discord post needed: `INPUT[toggle:discord_post_needed]`
- Canon updates complete: `INPUT[toggle:canon_updates_complete]`
- Foundry follow-up needed: `INPUT[toggle:foundry_followup_needed]`

Use [[Campaign Workflow]] if you need Codex to turn this journal into canon updates, player recap text, or next-session prep.

## Private Review Notes

Keep secrets, speculation and DM reflections in the linked private debrief. Do not include them in this player-safe journal. `player_visible` is a label, not a permission control; share the recap section or a checked export.
