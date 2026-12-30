---
obsidianUIMode: preview
tags:
  - Workflow/Campaign
  - Workflow/Codex
workflow_status: draft
workflow_type: codex-request
codex_request_type: encounter
target_folder_or_note: "0-Scratch Notes/Campaign Workflow/07 - Ad Hoc Requests"
foundry_prep_needed: true
discord_post_needed: false
canon_update_needed: false
---

<%*
if (tp.file.title.startsWith("New Codex Encounter Request")) {
  const suggestedTitle = "Encounter Request - " + tp.date.now("YYYY-MM-DD");
  const title = await tp.system.prompt("Name this request", suggestedTitle);
  if (title) await tp.file.rename(title);
}
%>

# Codex Encounter Request

## Brief

Describe the encounter, scene challenge, social conflict, or travel complication you need prepared.

## Must Keep

- Party level or difficulty:
- Location:
- Theme:
- Existing canon:
- Links to related notes:

## Desired Output

- Target folder or note: `0-Scratch Notes/Campaign Workflow/07 - Ad Hoc Requests`
- Optional subfolder or exact target note:
- Need Foundry-ready checklist:
- Need initiative / creature formatting:
- Need treasure or consequences:

## Prompt For Codex

Create this encounter content so it is easy to drop into play and easy to move into Foundry. Use 3-Mechanics only as reference, keep output aligned with vault canon, and leave final canon changes for the DM to approve.
