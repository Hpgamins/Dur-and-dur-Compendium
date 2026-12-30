---
template_version: 2
obsidianUIMode: preview
tags:
  - Category/Group
aliases: []
MyContainer:
  - "[[The Wide|The Wide]]"
MyCategory: Guild
player_visible: false
discord_post_needed: false
foundry_prep_needed: false
source_sessions:
  - "[[Example Session 01 - A Missing Ledger|Example Session 01 - A Missing Ledger]]"
  - "[[Example Session 02 - The Second Seal|Example Session 02 - The Second Seal]]"
group_status: Active
leader: "[[Ysolde Harbreeze|Ysolde Harbreeze]]"
primary_contact: "[[Ysolde Harbreeze|Ysolde Harbreeze]]"
supports_faction_standing: true
benefits:
  - standing: 1
    reward: Introductions to cooperating market traders
sigil_image:
Connected_Quests:
  - "[[The Missing Stall Ledger|The Missing Stall Ledger]]"
  - "[[Who Copied the Seal|Who Copied the Seal]]"
example_content: true
---

# Wide Stallholders' Compact

> [!NOTE]
> Use this as an example of a merchant-facing group that looks civic and cooperative but still behaves like a pressure machine.

## Snapshot

- Parent region or hub: [[The Wide|The Wide]]
- Group type: Guild
- Status: Active
- Leader: [[Ysolde Harbreeze|Ysolde Harbreeze]]
- Primary contact: [[Ysolde Harbreeze|Ysolde Harbreeze]]

## Player-Facing Summary

The Wide Stallholders' Compact is the loose alliance that keeps the market looking orderly. It arranges deliveries, smooths disputes, and quietly decides which merchants are worth protecting when trade gets ugly.

## Public Face

- What outsiders call them: The market's respectable merchant circle.
- What they publicly want: Stability, fair trade, and calm business.
- How they exert influence: Shared purchasing, whispered introductions, and deciding who is welcome at the better stalls.
- Why the party might work with or against them: They can open doors to trade, but they also decide when curiosity becomes bad for business.

## Hidden Structure

- Real agenda: Keep the market profitable by making pressure feel voluntary.
- Internal fracture: Some members want protection from corruption; others want to profit from it.
- Resource or leverage: Stall placement, supplier access, and rumor discipline.
- What would make them desperate: Public chaos that scares off wealthy buyers.

## Related Quests

Quests: [[The Missing Stall Ledger|The Missing Stall Ledger]], [[Who Copied the Seal|Who Copied the Seal]].

## People In This Group

```dataviewjs
const scopedMarkdownFiles = (...paths) => {
  const files = [];
  const visit = folder => {
    for (const entry of folder?.children ?? []) {
      if (entry.children) visit(entry);
      else if (entry.extension === "md") files.push(entry);
    }
  };
  for (const folder of paths) visit(app.vault.getAbstractFileByPath(folder.replace(/\/+$/, "")));
  return files;
};
const starterCurrent = () => {
  const sourcePath = dv.currentFilePath ?? app.workspace.getActiveFile()?.path ?? "";
  const file = app.vault.getAbstractFileByPath(sourcePath);
  return { ...(file ? app.metadataCache.getFileCache(file)?.frontmatter : {}), file: { path: sourcePath, name: file?.basename ?? "", folder: file?.parent?.path ?? "" } };
};
const currentPath = starterCurrent()?.file?.path ?? app.workspace.getActiveFile()?.path ?? "";
const currentName = currentPath.split("/").pop().replace(/\.md$/, "");
const pathWithoutExt = currentPath.replace(/\.md$/, "");
const matchesGroup = meta => {
  const raw = meta?.Connected_Groups ?? meta?.connected_groups;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  return values.map(String).some(value => value.includes(currentName) || value.includes(pathWithoutExt));
};

const rows = scopedMarkdownFiles("2-World/06-People")
  .filter(file => file.path.startsWith("2-World/06-People/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "06-People")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => matchesGroup(meta))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [
    dv.fileLink(file.path),
    meta.char_role ?? meta["char-role"] ?? "-",
    meta.char_status ?? meta["char-status"] ?? "-"
  ]);

dv.table(["Person", "Role", "Status"], rows);
```

## Workflow Hooks

- Player visible: `INPUT[toggle:player_visible]`
- Discord post needed: `INPUT[toggle:discord_post_needed]`
- Foundry prep needed: `INPUT[toggle:foundry_prep_needed]`
- Source sessions: `INPUT[inlineListSuggester(optionQuery(#Category/Journal)):source_sessions]`

Use [[1-DM Toolkit/Campaign Workflow|Campaign Workflow]] when you want Codex to turn this into a full faction brief or merchant-pressure subplot.

## DM Notes

- Hidden members or assets: Runners, ledger-keepers, and favored stall guards.
- Best scenes for this group: Negotiation, price pressure, and who-gets-an-introduction scenes.
- Foundry handoff: A market lane and one back-room meeting spot.
- Consequences if the party sides with them: Better market access, but more visibility.
## Example Campaign State

> [!example]
> The following events belong to the fictional starter adventure, not the reference wiki.

The party earned a cooperative introduction after returning the ledger. This is a social benefit, not a rules bonus.

- Completed: [[Example Session 01 - A Missing Ledger|Example Session 01 - A Missing Ledger]], [[Example Session 02 - The Second Seal|Example Session 02 - The Second Seal]].
- Current quest: [[Who Copied the Seal|Who Copied the Seal]].
- Next prep: [[0-Scratch Notes/Campaign Workflow/01 - Session Prep/Example Session 03 - Prep|Example Session 03 - Prep]].
