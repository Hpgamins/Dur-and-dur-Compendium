---
obsidianUIMode: preview
tags:
aliases:
  - Upper City Market
MyContainer:
  - "[[2-World/02-Hubs/Baldur's Gate|Baldur's Gate]]"
MyCategory: Commerce
NoteStatus: Complete
foundry_scene: Baldur's Gate - The Wide
map_image: "[[BaldursGate.webp|BaldursGate.webp]]"
place_status: Open
reference_image: "[[the_wide-baldurs_gate.webp]]"
Connected_Quests: []
Connected_Groups: []
source_sessions: []
reference_example: true
---

> [!infobox]
> # The Wide
> ![[BaldursGate-regions.jpg]]
> ###### Basic Information
> Type | Stat |
> ---|---|
> Parent | [[2-World/02-Hubs/Baldur's Gate]]
> Category | Commerce
> Status | Open
> Foundry Scene | Baldur's Gate - The Wide
> ###### DM Read
> Type | Stat |
> ---|---|
> Best Use | Market crawl, clue scene, status pressure, or social friction |
> Public Face | The market itself, its merchant reputations, and the Watch presence |

# General

> [!NOTE]
> **Role:** The Upper City's grand marketplace and one of the clearest examples of wealth shaping public space in Baldur's Gate.
> **First Read:** Crowded, polished, expensive, and quietly hostile to anyone who does not look like they belong.
> **What It Does:** Gives the party access to legal trade, rare goods, rumors, and public-facing corruption.
> **Pressure Point:** Stall placement, access, and safety all bend around bribes, status, and reputation.
> **Best Use:** A place to buy, ask, follow leads, and feel the social hierarchy of the city in motion.

The Wide is the great marketplace of Baldur's Gate's Upper City, where magical streetlights, luxurious boutiques, and expensive food frame a district that feels refined until someone without money or status needs something from it. Almost anything legal can be found here, but every useful conversation comes with a visible price and an invisible one.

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

> [!tip]
> **What characters come here for:** Legal trade, rare goods, named merchants, overheard rumors, and crowded questioning scenes.
>
> **Notable sensory detail:** Perfume, spice, hot food, damp stone, and the tension of rich shoppers pretending not to notice poorer people.
>
> **Owner, steward, or public face:** No single owner, but merchant reputation, Watch tolerance, and Upper City custom shape everything.
>
> **What the place can offer:** Access to legal markets, expensive specialists, public rumors, and a place to notice who is connected to whom.
>
> **What makes it easy to run:** Put one visible stall, one useful rumor, and one status-based complication in front of the party.
>
> **Trigger that makes things go wrong:** A public accusation, a stalled deal, a bribe refused too loudly, or the Watch deciding the party looks out of place.
>
> **Best reveal or twist:** The market looks lawful because the corruption is organized well enough to feel official.

## At The Table

- First impression: Fine clothes, bright awnings, and the kind of order that only exists where money enforces it.
- What characters come here for: Shopping, clue-following, introductions, and testing whether coin or charm opens more doors.
- What outsiders immediately notice: This is a market, but it is also a social sorting machine.
- What the district teaches the party about Baldur's Gate: Respectability and exploitation are comfortable neighbors here.

## Services Or Resources

| Offer | Cost | Notes |
| --- | --- | --- |
| Legal market trade | Variable | Most legal goods can be sourced here if the party can pay Upper City prices |
| Rare-item leads | Social and financial | Hard to buy directly, but easy to hear about if the party looks wealthy or connected |
| Public questioning | Reputational | The more openly the party asks, the more likely the wrong ears hear them |
| Merchant introductions | Bribes or favors | Reputation matters as much as coin when dealing with established sellers |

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

- Local points of interest: [[5-Resources/Content from Original Vault/Baldur's Gate 2/Harbreeze Bakery|Harbreeze Bakery]].
- Parent hub or region: [[2-World/02-Hubs/Baldur's Gate|Baldur's Gate]] in [[The Sword Coast|The Sword Coast]].

## DM Notes

- **Hidden truth:** The Wide is lawful in the way expensive districts often are: rules exist, but influence decides how they land.
- **What can go wrong here:** The party attracts Watch scrutiny, gets priced out on purpose, or follows a lead into a conversation meant to size them up.
- **Good scene uses:** Rare-book shopping, social friction, clue passing, merchant bargaining, and showing that Baldur's Gate rewards confidence and punishes weakness.
- **Foundry handoff:** One crowded lane, three named stalls, and one elevated merchant contact are enough to run the place well.

## Example Campaign State

> [!example]
> The following events belong to the fictional starter adventure, not the reference wiki.

Two sessions have established the ledger recovery and a new investigation; the weighhouse visit remains a future plan.

- Completed: [[Example Session 01 - A Missing Ledger|Example Session 01 - A Missing Ledger]], [[Example Session 02 - The Second Seal|Example Session 02 - The Second Seal]].
- Current quest: [[Who Copied the Seal|Who Copied the Seal]].
- Next prep: [[0-Scratch Notes/Campaign Workflow/01 - Session Prep/Example Session 03 - Prep|Example Session 03 - Prep]].
