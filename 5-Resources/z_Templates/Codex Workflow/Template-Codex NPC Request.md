---
obsidianUIMode: preview
tags:
  - Workflow/Campaign
  - Workflow/Codex
workflow_status: draft
workflow_type: codex-request
codex_request_type: npc
target_folder_or_note: "2-World/06-People"
foundry_prep_needed: true
discord_post_needed: false
canon_update_needed: true
---

<%*
if (tp.file.title.startsWith("New Codex NPC Request")) {
  const suggestedTitle = "NPC Request - " + tp.date.now("YYYY-MM-DD");
  const title = await tp.system.prompt("Name this request", suggestedTitle);
  if (title) await tp.file.rename(title);
}
%>

# Codex NPC Request

## Brief

Who is this NPC and why do you need them?

## Must Keep

- Campaign or location:
- Role in story:
- Tone:
- Existing canon:
- Links to related notes:

## Desired Output

- Target folder or note: `2-World/06-People`
- Optional subfolder or exact target note:
- Short or detailed:
- Need statblock:
- Need Foundry-facing notes:
- Need player-safe handout text:

## Prompt For Codex

Create or expand this NPC so they fit the vault's existing canon and are immediately usable at the table. Reuse existing links where possible, keep 3-Mechanics read-only, and write the output into the target note or folder.
