---
obsidianUIMode: preview
tags:
  - Workflow/Campaign
  - Workflow/Codex
workflow_status: draft
workflow_type: codex-request
codex_request_type: point-of-interest
target_folder_or_note: "2-World/04-Points of Interest"
foundry_prep_needed: true
discord_post_needed: false
canon_update_needed: true
---

<%*
if (tp.file.title.startsWith("New Codex Point of Interest Request")) {
  const suggestedTitle = "Point of Interest Request - " + tp.date.now("YYYY-MM-DD");
  const title = await tp.system.prompt("Name this request", suggestedTitle);
  if (title) await tp.file.rename(title);
}
%>

# Codex Point of Interest Request

## Brief

Describe the landmark, room, scene site, shop, dungeon room, or specific point of interest you want created or expanded.

## Must Keep

- Parent place or hub:
- Scene purpose:
- Visible details:
- Hidden or DM-only truth:
- Links to related notes:

## Desired Output

- Target folder or note: `2-World/04-Points of Interest`
- Optional subfolder or exact target note:
- Need map / marker support:
- Need NPCs or loot:
- Need player-facing description:

## Prompt For Codex

Create or expand this point of interest so it is easy to run at the table. Link it to its parent place or hub, keep secrets clearly marked for the DM, and do not edit 3-Mechanics.
