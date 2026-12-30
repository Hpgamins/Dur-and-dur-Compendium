---
obsidianUIMode: preview
---
# Campaign Workflow - Step By Step

Start at [[1-DM Toolkit/Campaign Workflow|Campaign Workflow]]. Every button creates a structured note; a request button does not run Codex automatically. Fill the note, then ask Codex to read its exact vault path. You can also complete the same process manually.

## Before Play

| Action | New note location | What happens next |
| --- | --- | --- |
| `New Session Prep` | `0-Scratch Notes/Campaign Workflow/01 - Session Prep` | You fill scenes, NPCs, clues, Foundry tasks and a player message yourself. |
| `Session Prep Request` | `0-Scratch Notes/Campaign Workflow/07 - Ad Hoc Requests` | Fill the brief and target prep path, then ask Codex to create that prep note. |
| `Encounter Request` | `0-Scratch Notes/Campaign Workflow/07 - Ad Hoc Requests` | Request a separate encounter note or an encounter section in the named prep. |

1. Set the session number and rename the new note clearly.
2. Link the party, current quest and places. Say what remains uncertain.
3. For assisted work, use a prompt such as: `Read [the full vault path of this request] and carry out its brief. Keep 3-Mechanics read-only.`
4. Review the produced prep, then perform its Foundry tasks yourself. The notes do not automatically change Foundry or post to Discord.

## During Play: Choose A Capture Method

**Manual:** Press `New Live Session`. It creates a note in `0-Scratch Notes/Campaign Workflow/02 - Live Session`. Record decisions, outcomes, names and consequences. You can later ask Codex to process this note without a transcript.

**Recorded:** Record with your group's agreement, then follow [[Session Transcription Guide|Session Transcription Guide]]. Press `New Session Transcript`; paste the raw export into the note in `0-Scratch Notes/Campaign Workflow/03 - Transcripts`. Fill reliability and spoiler fields.

A live note may supplement a recording. If both exist, name the primary source and describe how to resolve differences; do not process them as two separate sessions.

## After Play: Understand And Review

1. Open the completed live note or transcript and ask Codex to process that exact note. For fully manual use, press `New Session Debrief` and write it yourself.
2. Create the debrief in `0-Scratch Notes/Campaign Workflow/04 - Debriefs`. It contains the cleaned account, uncertain details, a **Public Recap Draft**, Foundry follow-up and a **Final Journal Draft**.
3. Create a canon queue in `0-Scratch Notes/Campaign Workflow/05 - Canon Updates`. List exact facts, target notes, evidence, exclusions and unresolved approval items.
4. Link those outputs back into the source's `processed_debrief`, `processed_canon_queue` and `processed_journal_draft` fields. The draft points to the debrief heading.
5. Open [[06 - Post Session|Post Session]]. Its review table accepts both live notes and transcripts.
6. Read the journal draft and queue. Correct mistakes, preserve uncertain names and remove spoilers from public text. Mark the queue `ready` only when the listed changes are approved.

## Apply The Approved Changes

1. Press `Apply Canon Updates`. The request appears in `0-Scratch Notes/Campaign Workflow/07 - Ad Hoc Requests`.
2. Paste the exact approved queue link. The fallback, when blank, is a ready queue directly under `05 - Canon Updates`; completed example queues must not be selected again.
3. Ask Codex to apply that request. It reads only that queue's required sources and targets, updates the named world/party notes and creates or finalises the player-safe journal in `2-Session Journals`.
4. It sets the source's `processed_session_journal` to the final journal, marks applied queues `done`, and sets `canon_update_needed: false`.
5. Check the changed-note report. Deferred or DM-only material remains where the queue specifies; unresolved facts are not silently invented.
6. Copy only **Public Recap Draft** to Discord when ready, and perform the Foundry follow-up yourself.

The draft remains in the debrief as the review record. You do not have to create an extra journal-draft file.

## New Builds And Other Requests

Use a direct `New Region`, `New Hub`, `New Place`, `New Point of Interest`, `New Group`, `New NPC`, `New Quest`, `New Item` or `New Player` button to start filling a structured note yourself. World folder notes also provide the matching button.

Use the matching assisted request when you want a developed draft. Requests go to `07 - Ad Hoc Requests`, with their output folder already filled in. Add the optional subfolder or exact filename before asking Codex to work. Use [[1-DM Toolkit/Campaign Workflow|Campaign Workflow]] to create a fresh request.

## Archive And Start Fresh

Mark completed work `done`. Dashboards hide completed work from action queues; the records remain in their workflow folders. If you move your own completed records into `08 - Archive`, use Obsidian so links can update. Keep raw sources for as long as you need to verify the final records.

## Worked Examples

[[0-The DMs Codex Starter Vault Tutorial/Example Campaign - Start Here|Follow the worked example campaign]] · [[0-The DMs Codex Starter Vault Tutorial/Worked Request Examples|Compare filled requests with their outputs]].
