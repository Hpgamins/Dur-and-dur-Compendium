---
obsidianUIMode: preview
tags:
  - Workflow/Campaign
  - Workflow/Codex
workflow_status: draft
workflow_type: codex-request
codex_request_type: group
target_folder_or_note: "2-World/05-Groups"
foundry_prep_needed: false
discord_post_needed: false
canon_update_needed: true
---

<%*
if (tp.file.title.startsWith("New Codex Group Request")) {
  const suggestedTitle = "Group Request - " + tp.date.now("YYYY-MM-DD");
  const title = await tp.system.prompt("Name this request", suggestedTitle);
  if (title) await tp.file.rename(title);
}
%>

# Codex Group Request

## Brief

Describe the faction, guild, cult, family, patron group, or organization you want created or expanded.

## Must Keep

- Who is involved:
- What they want:
- Public face:
- Private truth:
- Links to related notes:

## Desired Output

- Target folder or note: `2-World/05-Groups`
- Optional subfolder or exact target note:
- Need primary contact:
- Need faction standing support:
- Need player-facing summary:

## Prompt For Codex

Create or expand this group so its goals, pressure points, members, and campaign use are clear. Preserve existing canon, link related people and quests, and keep 3-Mechanics read-only.
