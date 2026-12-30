---
obsidianUIMode: preview
tags:
  - Workflow/Campaign
  - Workflow/Codex
workflow_status: draft
workflow_type: codex-request
codex_request_type: region
target_folder_or_note: "2-World/01-Regions"
foundry_prep_needed: false
discord_post_needed: false
canon_update_needed: true
---

<%*
if (tp.file.title.startsWith("New Codex Region Request")) {
  const suggestedTitle = "Region Request - " + tp.date.now("YYYY-MM-DD");
  const title = await tp.system.prompt("Name this request", suggestedTitle);
  if (title) await tp.file.rename(title);
}
%>

# Codex Region Request

## Brief

Describe the broad region you want created or expanded.

## Must Keep

- Parent world or coast:
- Climate / terrain:
- Tone:
- Existing canon:
- Links to related notes:

## Desired Output

- Target folder or note: `2-World/01-Regions`
- Optional subfolder or exact target note:
- Need travel themes:
- Need major hubs:
- Need player-facing overview:

## Prompt For Codex

Create or expand this region so it fits the vault's style and campaign canon. Cross-link related notes, keep details gameable, and treat 3-Mechanics as reference-only.
