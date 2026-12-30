---
obsidianUIMode: preview
tags:
  - Workflow/Campaign
  - Workflow/Codex
workflow_status: draft
workflow_type: codex-request
codex_request_type: place
target_folder_or_note: "2-World/03-Places"
foundry_prep_needed: true
discord_post_needed: false
canon_update_needed: true
---

<%*
if (tp.file.title.startsWith("New Codex Place Request")) {
  const suggestedTitle = "Place Request - " + tp.date.now("YYYY-MM-DD");
  const title = await tp.system.prompt("Name this request", suggestedTitle);
  if (title) await tp.file.rename(title);
}
%>

# Codex Place Request

## Brief

Describe the place, district, travel stop, building, or local area you want created or expanded.

## Must Keep

- Parent location:
- Tone / atmosphere:
- Function in campaign:
- Non-negotiable facts:
- Links to related notes:

## Desired Output

- Target folder or note: `2-World/03-Places`
- Optional subfolder or exact target note:
- Need travel / scene utility:
- Need encounter hooks:
- Need player-facing description:

## Prompt For Codex

Create or expand this place so it fits the vault's style and campaign canon. Cross-link related notes, keep details gameable, and treat 3-Mechanics as reference-only.
