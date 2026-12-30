---
obsidianUIMode: preview
tags:
  - Workflow/Campaign
  - Workflow/Codex
workflow_status: draft
workflow_type: codex-request
codex_request_type: note-rewrite
target_folder_or_note: "Existing note path"
foundry_prep_needed: false
discord_post_needed: false
canon_update_needed: true
---

<%*
if (tp.file.title.startsWith("New Codex Note Rewrite Request")) {
  const suggestedTitle = "Note Rewrite Request - " + tp.date.now("YYYY-MM-DD");
  const title = await tp.system.prompt("Name this request", suggestedTitle);
  if (title) await tp.file.rename(title);
}
%>

# Codex Note Rewrite Request

## Brief

Name the note you want cleaned up, summarized, reorganized, or brought into the current vault style.

## Must Keep

- What must stay exactly as-is:
- What can be simplified:
- Frontmatter fields to preserve:
- Related notes to check:

## Desired Output

- Target folder or note: `Existing note path`
- Optional subfolder or exact target note:
- Need frontmatter cleanup:
- Need Dataview / button repair:
- Need links normalized:

## Prompt For Codex

Read the target note and make it clearer, more structured, or more usable without changing canon. Preserve important facts, improve links and readability where appropriate, and do not edit 3-Mechanics.
