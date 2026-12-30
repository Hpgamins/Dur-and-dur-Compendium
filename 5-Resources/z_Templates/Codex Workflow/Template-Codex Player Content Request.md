---
obsidianUIMode: preview
tags:
  - Workflow/Campaign
  - Workflow/Codex
workflow_status: draft
workflow_type: codex-request
codex_request_type: player-content
target_folder_or_note: "0-Scratch Notes/Campaign Workflow/07 - Ad Hoc Requests"
foundry_prep_needed: false
discord_post_needed: true
canon_update_needed: false
---

<%*
if (tp.file.title.startsWith("New Codex Player Content Request")) {
  const suggestedTitle = "Player Content Request - " + tp.date.now("YYYY-MM-DD");
  const title = await tp.system.prompt("Name this request", suggestedTitle);
  if (title) await tp.file.rename(title);
}
%>

# Codex Player Content Request

## Brief

Describe what the players should receive and why.

## Must Keep

- What the players already know:
- What must remain hidden:
- Tone / voice:
- Related notes:

## Desired Output

- Target folder or note: `0-Scratch Notes/Campaign Workflow/07 - Ad Hoc Requests`
- Optional subfolder or exact target note:
- Discord-safe or handout-safe:
- Short or detailed:
- Need follow-up prompt:

## Prompt For Codex

Create player-facing content that stays consistent with campaign canon and only reveals what players should know. Keep it ready to paste into Discord or use as a handout, and do not edit 3-Mechanics.
