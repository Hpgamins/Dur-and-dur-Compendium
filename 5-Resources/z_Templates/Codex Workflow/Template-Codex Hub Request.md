---
obsidianUIMode: preview
tags:
  - Workflow/Campaign
  - Workflow/Codex
workflow_status: draft
workflow_type: codex-request
codex_request_type: hub
target_folder_or_note: "2-World/02-Hubs"
foundry_prep_needed: true
discord_post_needed: false
canon_update_needed: true
---

<%*
if (tp.file.title.startsWith("New Codex Hub Request")) {
  const suggestedTitle = "Hub Request - " + tp.date.now("YYYY-MM-DD");
  const title = await tp.system.prompt("Name this request", suggestedTitle);
  if (title) await tp.file.rename(title);
}
%>

# Codex Hub Request

## Brief

Describe the city, settlement, base, or social hub you want created or expanded.

## Must Keep

- Parent region:
- Current tension:
- Entry requirements:
- Known places or factions:
- Links to related notes:

## Desired Output

- Target folder or note: `2-World/02-Hubs`
- Optional subfolder or exact target note:
- Need map or marker notes:
- Need places / NPCs / groups:
- Need player-facing summary:

## Prompt For Codex

Create or expand this hub so it works as a campaign navigation point. Cross-link related places, people, groups, and quests. Keep 3-Mechanics read-only.
