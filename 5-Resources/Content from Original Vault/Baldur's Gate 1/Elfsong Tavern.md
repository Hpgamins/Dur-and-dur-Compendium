---
obsidianUIMode: preview
tags:
aliases:
  - The Elfsong
MyContainer:
  - "[[2-World/02-Hubs/Baldur's Gate|Baldur's Gate]]"
MyCategory: Hospitality
NoteStatus: Complete
foundry_scene: Baldur's Gate - Elfsong Tavern
map_image: "[[the-elfsong-tavern.webp]]"
place_status: Open
reference_image: "[[Elfsong_Tavern_Overview.jpg]]"
Connected_Quests: []
Connected_Groups: []
source_sessions: []
reference_example: true
---

> [!infobox]
> # Elfsong Tavern
>![[Elfsong_Tavern_Overview.jpg]]
> ###### Basic Information
> Type | Stat |
> ---|---|
> Parent | [[2-World/02-Hubs/Baldur's Gate]]
> Category | Hospitality
> Status | Open
> Foundry Scene | Baldur's Gate - Elfsong Tavern
> ###### DM Read
> Type | Stat |
> ---|---|
> Best Use | Rumor scene, uneasy lodging, faction contact, or haunted downtime |
> Public Face | The tavern itself, its staff, and whoever seems too comfortable with its ghostly reputation |

# General

> [!NOTE]
> **Role:** A famous tavern where songs, rumors, and old grief all linger longer than they should.
> **First Read:** Warm lamplight, tired laughter, good food, and the sense that everyone here is listening for something.
> **What It Does:** Gives the party a believable place to gather rumors, rest, meet contacts, and feel Baldur's Gate's haunted underside.
> **Pressure Point:** The tavern's reputation attracts opportunists, frightened patrons, and anyone trying to use its ghostly legend for cover.
> **Best Use:** A social anchor where information, mood, and supernatural unease can sit in the same scene.

The Elfsong Tavern is one of Baldur's Gate's best-known inns: a place where travelers, locals, mercenaries, and schemers all pass through the same doors. It is useful because it feels safe enough to meet in, public enough to hide in, and strange enough that almost any rumor sounds half-plausible once the singing starts.

## Map

Use the Zoom-map block below for a zoomable local map. Replace the placeholder image with a closer scene map if you want an interior later; for now this uses the city map and your existing markers.

```zoommap
image: 5-Resources/z_Assets/Maps/the-elfsong-tavern.webp
markers: 5-Resources/z_Assets/Maps/the-elfsong-tavern.webp.markers.json

minZoom: 0.25
maxZoom: 8

height: 800px
width: 100%
resizable: true
resizeHandle: native
render: dom

responsive: false

align: right
wrap: false
```

>[!tip]
> **What characters come here for:** Lodging, rumors, meetings, overheard trouble, and a neutral-looking place that never really feels neutral.
>
> **Notable sensory detail:** The room goes subtly still when the old song begins, even if nobody wants to admit they noticed.
>
> **Owner, steward, or public face:** The staff keep the place running smoothly, but regulars act like the tavern belongs to its reputation.
>
> **What the place can offer:** Beds, food, low-profile meetings, rumor traffic, and a believable supernatural thread.
>
> **What makes it easy to run:** One public room, one whispered rumor, one suspicious patron, and one moment where the haunting changes the table mood.
>
> **Trigger that makes things go wrong:** A private meeting becomes public, someone uses the tavern's legend to scare the room, or a contact vanishes mid-conversation.
>
> **Best reveal or twist:** The haunting is real, but the people exploiting it are often more dangerous than the ghost.

## Services Or Resources

| Offer | Cost | Notes |
| --- | --- | --- |
| Food and drink | Standard inn rates | Reliable, busy, and good for casual questioning |
| Rooms for the night | Variable | Useful when the party needs to stay in the city without drawing too much attention |
| Rumor traffic | Social cost | Better questions get better answers, but the wrong ears are always nearby |
| Quiet meetings | Reputational | Private enough for planning, never private enough for certainty |

## People Here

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
const matchesContainer = meta => {
  const raw = meta?.MyContainer ?? meta?.mycontainer;
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  return values.map(String).some(value => value.includes(currentName) || value.includes(pathWithoutExt));
};

const rows = scopedMarkdownFiles("2-World/06-People")
  .filter(file => file.path.startsWith("2-World/06-People/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "06-People")
  .map(file => ({ file, meta: app.metadataCache.getFileCache(file)?.frontmatter ?? {} }))
  .filter(({ meta }) => matchesContainer(meta))
  .sort((a, b) => a.file.path.localeCompare(b.file.path))
  .map(({ file, meta }) => [
    dv.fileLink(file.path),
    meta.char_role ?? meta["char-role"] ?? "-",
    meta.char_status ?? meta["char-status"] ?? "-"
  ]);

dv.table(["Person", "Role", "Status"], rows);
```

## Connections

- Groups: None linked yet, but this is a good home for informants, mercenaries, tavern regulars, or city factions using public space as cover.
- Parent hub or region: [[2-World/02-Hubs/Baldur's Gate|Baldur's Gate]] in [[The Sword Coast|The Sword Coast]].

## DM Notes

- **Hidden truth:** The tavern's legend gives cover to real intrigue; people say too much here because they assume the strange atmosphere explains their nerves.
- **What can go wrong here:** A contact is followed, a deal is overheard, or the haunting turns a normal social scene into a panic.
- **Good scene uses:** Introductions, rumor trading, downtime tension, low-key faction contact, or a supernatural scene that doesn't need a dungeon.
- **Foundry handoff:** One main common room, one upstairs lodging area, and one rumor table is enough to run most scenes here.

## Example Campaign State

> [!example]
> The following events belong to the fictional starter adventure, not the reference wiki.

Two sessions have established the ledger recovery and a new investigation; the weighhouse visit remains a future plan.

- Completed: [[Example Session 01 - A Missing Ledger|Example Session 01 - A Missing Ledger]], [[Example Session 02 - The Second Seal|Example Session 02 - The Second Seal]].
- Current quest: [[Who Copied the Seal|Who Copied the Seal]].
- Next prep: [[0-Scratch Notes/Campaign Workflow/01 - Session Prep/Example Session 03 - Prep|Example Session 03 - Prep]].
