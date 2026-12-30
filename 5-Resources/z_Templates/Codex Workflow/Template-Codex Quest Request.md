---
obsidianUIMode: preview
tags:
  - Workflow/Campaign
  - Workflow/Codex
workflow_status: draft
workflow_type: codex-request
codex_request_type: quest
target_folder_or_note: "2-World/07-Quests"
foundry_prep_needed: true
discord_post_needed: true
canon_update_needed: true
---

<%*
if (tp.file.title.startsWith("New Codex Quest Request")) {
  const suggestedTitle = "Quest Request - " + tp.date.now("YYYY-MM-DD");
  const title = await tp.system.prompt("Name this request", suggestedTitle);
  if (title) await tp.file.rename(title);
}
%>

# Codex Quest Request

## Brief

Describe the quest, objective, mystery, or campaign thread you want created or expanded.

## Must Keep

- Who is involved:
- Stakes:
- Current status:
- Existing canon:
- Links to related notes:

## Desired Output

- Target folder or note: `2-World/07-Quests`
- Optional subfolder or exact target note:
- Need quest stages / clocks:
- Need NPC tie-ins:
- Need player-facing summary:

## Prompt For Codex

Create or expand this quest so it is easy to track in the vault and easy to run at the table. Preserve canon, make the moving parts clear, and keep 3-Mechanics read-only.
