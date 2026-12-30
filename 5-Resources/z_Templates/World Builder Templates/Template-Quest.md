---
template_version: 2
obsidianUIMode: preview
tags:
  - Category/Quest
aliases: []
MyContainer:
MyCategory: Quest
player_visible: false
discord_post_needed: false
foundry_prep_needed: false
source_sessions: []
quest_status: Not Started
quest_giver:
quest_reward:
session_introduced:
session_completed:
handout_image:
Connected_Groups: []
---

<%*
if (tp.file.title.startsWith("NewQuest")) {
  const title = await tp.system.prompt("Enter quest name");
  if (title) await tp.file.rename(title);
}
_%>

# <% tp.file.title %>

> [!NOTE]
> Use quest notes for active jobs, investigation threads, faction missions, and personal hooks.
> Keep the offered version in `Player-Facing Hook` and the real truth in `GM Truth`.

## Snapshot

- Parent region, hub, place, or site: `INPUT[suggester(optionQuery(#Category/Region),optionQuery(#Category/Hub),optionQuery(#Category/Place),optionQuery(#Category/PointofInterest)):MyContainer]`
- Quest type: `INPUT[inlineSelect(option(Quest), option(Investigation), option(Retrieval), option(Escort), option(Exploration), option(Social), option(Faction), option(Personal)):MyCategory]`
- Status: `INPUT[inlineSelect(option(Not Started), option(In Progress), option(Blocked), option(Completed), option(Failed)):quest_status]`
- Quest giver: `INPUT[suggester(optionQuery(#Category/People),optionQuery(#Category/Player)):quest_giver]`
- Reward or promise: `INPUT[text:quest_reward]`
- Session introduced: `INPUT[suggester(optionQuery(#Category/Journal)):session_introduced]`
- Session completed: `INPUT[suggester(optionQuery(#Category/Journal)):session_completed]`

## Handout Or Reference Image

- Handout image file: `INPUT[text:handout_image]`

```dataviewjs
const starterCurrent = () => {
  const sourcePath = dv.currentFilePath ?? app.workspace.getActiveFile()?.path ?? "";
  const file = app.vault.getAbstractFileByPath(sourcePath);
  return { ...(file ? app.metadataCache.getFileCache(file)?.frontmatter : {}), file: { path: sourcePath, name: file?.basename ?? "", folder: file?.parent?.path ?? "" } };
};
const raw = starterCurrent().handout_image;
if (raw) {
  const target = String(raw).replace(/^\[\[/, "").replace(/\]\]$/, "").split("|")[0].trim();
  const file = app.metadataCache.getFirstLinkpathDest(target, (starterCurrent()?.file?.path ?? app.workspace.getActiveFile()?.path ?? ""));
  if (file) {
    const img = dv.container.createEl("img", { attr: { src: app.vault.getResourcePath(file), alt: target } });
    img.style.maxWidth = "100%";
    img.style.height = "auto";
    img.style.borderRadius = "8px";
  } else {
    dv.container.createEl("p", { text: `Image not found: ${target}` });
  }
} else {
  dv.container.createEl("p", { text: "Add a local vault path or wiki link to handout_image for quest notices, letters, or scene art." });
}
```

## Player-Facing Hook

Write the version you can safely give the players.

## What The Players Know

- The ask:
- The risk:
- The likely reward:
- Why it matters now:

## GM Truth

- What is really happening:
- Hidden complication:
- Who benefits if the party fails:
- What changes if the party delays:

## Objectives

- [ ] Objective 1
- [ ] Objective 2
- [ ] Objective 3

## Complications

- Time pressure:
- Rival force:
- Moral cost:
- Escalation trigger:

## Related Groups

Groups: `INPUT[inlineListSuggester(optionQuery(#Category/Group)):Connected_Groups]`

## People Tied To This Quest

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
const matchesQuest = meta => {
  const raw = meta?.Connected_Quests ?? meta?.connected_quests;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  return values.map(String).some(value => value.includes(currentName) || value.includes(pathWithoutExt));
};

const rows = scopedMarkdownFiles("2-World/06-People")
  .filter(file => file.path.startsWith("2-World/06-People/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "06-People")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => matchesQuest(meta))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [
    dv.fileLink(file.path),
    meta.char_role ?? meta["char-role"] ?? "-"
  ]);

dv.table(["Person", "Role"], rows);
```

## Workflow Hooks

- Player visible: `INPUT[toggle:player_visible]`
- Discord post needed: `INPUT[toggle:discord_post_needed]`
- Foundry prep needed: `INPUT[toggle:foundry_prep_needed]`
- Source sessions: `INPUT[inlineListSuggester(optionQuery(#Category/Journal)):source_sessions]`

Use [[Campaign Workflow]] when you want Codex to turn this quest into prep, recap text, or canon update work.

## DM Notes

- Best opening scene:
- Best failure state:
- Best escalation:
- Foundry handoff:



