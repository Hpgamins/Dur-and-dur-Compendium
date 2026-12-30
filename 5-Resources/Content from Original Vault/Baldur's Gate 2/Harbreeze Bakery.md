---
template_version: 2
obsidianUIMode: preview
tags:
aliases: []
MyContainer:
  - "[[The Wide|The Wide]]"
MyCategory: Point of Interest
player_visible: true
discord_post_needed: false
foundry_prep_needed: false
source_sessions: []
foundry_scene: Baldur's Gate - The Wide
site_status: Occupied
map_image: "[[BaldursGate.webp|BaldursGate.webp]]"
reference_image: "[[the_wide-baldurs_gate.webp]]"
Connected_Quests: []
Connected_Groups: []
reference_example: true
---

# Harbreeze Bakery

> [!infobox]
> # Harbreeze Bakery
> ###### Basic Information
> Type | Stat |
> ---|---|
> Parent | `=this.MyContainer`
> Category | `VIEW[{MyCategory}]`
> Status | `VIEW[{site_status}]`
> Foundry Scene | `VIEW[{foundry_scene}]`
> ###### DM Read
> Type | Stat |
> ---|---|
> Best Use | Encounter site, hidden objective, exploration node, or landmark |
> Core Pressure | The danger, reveal, or instability that makes the site matter |


> [!NOTE]
> Use this as an example of a named market-side POI that doubles as a rumor stop, meeting place, and social softening scene.

## Snapshot

- Parent region, hub, or place: [[The Wide|The Wide]]
- Site type: Point of Interest
- Site status: Occupied
- Foundry scene or folder: Baldur's Gate - The Wide

## Visual Reference

- Reference image path or wiki link:

```dataviewjs
const starterCurrent = () => {
  const sourcePath = dv.currentFilePath ?? app.workspace.getActiveFile()?.path ?? "";
  const file = app.vault.getAbstractFileByPath(sourcePath);
  return { ...(file ? app.metadataCache.getFileCache(file)?.frontmatter : {}), file: { path: sourcePath, name: file?.basename ?? "", folder: file?.parent?.path ?? "" } };
};
const raw = starterCurrent()?.reference_image;
const currentPath = starterCurrent()?.file?.path ?? app.workspace.getActiveFile()?.path ?? "";

function normalizeTarget(value) {
  if (!value) return null;

  let target = String(value).trim();
  const wiki = target.match(/^\[\[(.*?)\]\]$/);
  if (wiki) target = wiki[1];

  target = target.split("|")[0].trim();

  if (target.startsWith("obsidian://open?")) {
    try {
      const url = new URL(target);
      const fileParam = url.searchParams.get("file");
      if (fileParam) target = decodeURIComponent(fileParam);
    } catch (error) {
      console.warn("Could not parse obsidian URL for reference_image", error);
    }
  }

  target = target.replace(/^\/+/, "");
  return target || null;
}

const target = normalizeTarget(raw);

if (target) {
  let file = app.metadataCache.getFirstLinkpathDest(target, currentPath);
  if (!file) {
    const byPath = app.vault.getAbstractFileByPath(target);
    if (byPath && byPath.path && byPath.extension !== undefined) {
      file = byPath;
    }
  }

  if (file) {
    const img = dv.container.createEl("img", { attr: { src: app.vault.getResourcePath(file), alt: target } });
    img.style.maxWidth = "100%";
    img.style.height = "auto";
    img.style.borderRadius = "8px";
  } else {
    dv.container.createEl("p", { text: `Image not found: ${target}` });
  }
} else {
  dv.container.createEl("p", { text: "Add a local vault path or wiki link to reference_image for player-facing art." });
}
```

## Player-Facing Summary

Harbreeze Bakery sits on one of the cleaner lanes of the Wide, close enough to wealth that it can charge for comfort and close enough to traffic that everyone stops there at least once. It smells like warm butter, orange peel, and expensive flour, and its benches are one of the few places in the district where merchants, messengers, and buyers all slow down long enough to talk.

## Approach And First Impression

- What the party sees before entering: Polished wood, trays cooling in the window, and a queue that moves faster for well-dressed customers.
- What warns them away or draws them in: The smell is irresistible, but the prices signal that this is still Upper City trade.
- What local rumor surrounds the site: "If you want market gossip before noon, buy sweet buns before someone richer takes the table."

## Exploration Beats

- Entry or approach challenge: Getting a private word with the owner without insulting waiting customers.
- Signature feature: A narrow upstairs balcony where regulars can watch the market traffic below.
- Obvious reward: Soft bread, hot tea, and overheard names.
- Obvious danger: Anyone talking too loudly in here is remembered.

## Encounters And Hazards

- Creatures or factions present: Merchant runners, hired porters, and the stallholders who quietly set district tone.
- Environmental danger: Crowding at the counter can turn a quiet talk into public theater.
- Puzzle, lock, or obstacle: The truth is available, but only to people who do not push too hard too early.
- Escape route or fallback: The back ovens open into a staff alley that feeds back into the market lanes.

## Connected Work



## People Tied To This Site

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
const normalize = value => {
  if (!value) return [];
  const arr = Array.isArray(value) ? value : [value];
  return arr.map(String);
};
const rows = scopedMarkdownFiles("2-World/06-People")
  .filter(file => file.path.startsWith("2-World/06-People/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "06-People")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => normalize(meta?.MyContainer ?? meta?.mycontainer).some(value => value.includes(currentName) || value.includes(pathWithoutExt)))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [dv.fileLink(file.path), meta.char_role ?? meta["char-role"] ?? "-"]);
dv.table(["Person", "Role"], rows);
```

## Workflow Hooks

- Player visible: `INPUT[toggle:player_visible]`
- Discord post needed: `INPUT[toggle:discord_post_needed]`
- Foundry prep needed: `INPUT[toggle:foundry_prep_needed]`
- Source sessions: `INPUT[inlineListSuggester(optionQuery(#Category/Journal)):source_sessions]`

Use [[1-DM Toolkit/Campaign Workflow|Campaign Workflow]] when you want Codex to turn this into a fuller market scene, merchant contact, or clue drop.

## DM Notes

- How the site changes after play: Friendly parties gain easy seating and better rumors; disruptive parties find the room suddenly too full.
- Foundry setup notes: One counter, one balcony, and a back alley is enough.
- Good recap language: "The bakery felt friendly right up until it became obvious everyone inside was listening."

## Example Campaign State

> [!example]
> The following events belong to the fictional starter adventure, not the reference wiki.

Two sessions have established the ledger recovery and a new investigation; the weighhouse visit remains a future plan.

- Completed: [[Example Session 01 - A Missing Ledger|Example Session 01 - A Missing Ledger]], [[Example Session 02 - The Second Seal|Example Session 02 - The Second Seal]].
- Current quest: [[Who Copied the Seal|Who Copied the Seal]].
- Next prep: [[0-Scratch Notes/Campaign Workflow/01 - Session Prep/Example Session 03 - Prep|Example Session 03 - Prep]].
