---
obsidianUIMode: preview
tags:
  - Workflow/Campaign
  - Workflow/Codex
workflow_status: draft
workflow_type: codex-request
workflow_lane: post-session
codex_request_type: apply-canon-updates
target_folder_or_note: "2-World"
foundry_prep_needed: false
discord_post_needed: false
canon_update_needed: true
---

# Post Session Apply Canon Updates Request

> [!IMPORTANT]
> Use this only after the debrief and canon update queue have been reviewed.
> This is the push step that applies approved campaign truth into the vault, especially `2-World`, `1-Party`, and `2-Session Journals`.
> If the source fields below are blank, Codex may inspect only `0-Scratch Notes/Campaign Workflow/05 - Canon Updates` to choose the latest non-completed queue explicitly marked `workflow_status: ready`.
> Do not recursively scan the vault, `.obsidian`, plugins, attachments, or unrelated notes while resolving this request.
> Never edit `3-Mechanics`.

## Latest Ready Queue

```dataviewjs
await dv.view("5-Resources/z_Templates/DataviewViews/starter-browser", {"kind":"canon"});
```

## Source Queue

- Canon update note: Paste the reviewed queue link when possible; if blank, resolve only from `0-Scratch Notes/Campaign Workflow/05 - Canon Updates`.
- Source debrief: Optional; Codex can read this from the queue/source transcript links.
- Source transcript or live note: Optional; Codex can read this from the queue/source transcript links.
- Source session journal draft: Optional; Codex can read this from the transcript frontmatter or queue target list.

## Apply Scope

- Create missing `2-World` notes listed in the canon queue: yes
- Update existing `2-World` notes listed in the canon queue: yes
- Update `1-Party` notes, if relevant: yes
- Update or finalise `2-Session Journals`, if relevant: yes
- Update folder indexes or hub links, if relevant: yes

## Execution Guardrails

- Read this request, the selected canon queue, and only the source or target Markdown notes required by that queue.
- Never use a recursive vault-wide search; exclude `.obsidian`, plugin bundles, attachments, media, resources, and unrelated archives.
- Apply a large queue in bounded batches and retain backups before overwriting notes.
- When a helper script is needed, create one versioned script and validate it before running; do not repeatedly revise a rendered helper script during the same apply run.
- When resuming a partial apply, verify already-updated targets and apply only remaining changes.

## Safety Rules

- Player-facing notes must not reveal anything marked DM-only in the queue.
- DM-only facts stay restricted.
- Preserve uncertainty and "needs DM approval" items.
- `3-Mechanics` is reference-only and must not be edited.

## Desired Output

- Need direct note edits: Yes
- Need missing notes created: Yes
- Need canon update note marked applied/done after edits: Yes
- Need session journal `canon_updates_complete` updated: Yes
- Need Discord recap touched: No; Discord draft lives inside the session debrief.
- Need Foundry prep checklist updated: No, unless the queue says otherwise.

## Prompt For Codex

Apply the selected canon update queue into the appropriate vault notes. If the Canon update note field is blank, identify the latest ready queue only inside `0-Scratch Notes/Campaign Workflow/05 - Canon Updates`. Read only Markdown notes explicitly linked by the queue or needed for its listed targets; do not recursively scan the vault, `.obsidian`, plugins, attachments, or `3-Mechanics`. Create missing `2-World` notes, update existing people/place/group/quest/hub/session notes, preserve uncertainty, and keep DM-only facts out of player-visible notes. Apply in bounded batches with backups, safely resume already-applied targets, and report exactly which notes changed and what still needs DM approval.
## Final Journal

The reviewed draft lives inside the source debrief. Create or finalise one player-safe session journal only after applying approved facts. Update `processed_session_journal` on the capture source. Never reapply a queue marked `done`, `complete`, `completed` or `archived`. If no explicitly ready queue exists, report that no approved queue is available.
