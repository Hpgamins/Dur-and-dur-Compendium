---
obsidianUIMode: preview
cssclasses: json5e-note
---
# Index of Bestiary

Use this note to jump to the creature-type indexes in `3-Mechanics/CLI/bestiary`.
The tables below link to each type index and show how many creature notes are currently in that bucket.

### Jump to Section

| Section | Jump |
| --- |
| [[#Creature Types]] |
| [[#Special Indexes]] |

## Creature Types
Back to [[#Index of Bestiary]]

```dataviewjs
const rows = [
  { label: "Aberration", folder: "3-Mechanics/CLI/bestiary/aberration", note: "aberration" },
  { label: "Beast", folder: "3-Mechanics/CLI/bestiary/beast", note: "beast" },
  { label: "Celestial", folder: "3-Mechanics/CLI/bestiary/celestial", note: "celestial" },
  { label: "Construct", folder: "3-Mechanics/CLI/bestiary/construct", note: "construct" },
  { label: "Dragon", folder: "3-Mechanics/CLI/bestiary/dragon", note: "dragon" },
  { label: "Elemental", folder: "3-Mechanics/CLI/bestiary/elemental", note: "elemental" },
  { label: "Fey", folder: "3-Mechanics/CLI/bestiary/fey", note: "fey" },
  { label: "Fiend", folder: "3-Mechanics/CLI/bestiary/fiend", note: "fiend" },
  { label: "Giant", folder: "3-Mechanics/CLI/bestiary/giant", note: "giant" },
  { label: "Humanoid", folder: "3-Mechanics/CLI/bestiary/humanoid", note: "humanoid" },
  { label: "Monstrosity", folder: "3-Mechanics/CLI/bestiary/monstrosity", note: "monstrosity" },
  { label: "Ooze", folder: "3-Mechanics/CLI/bestiary/ooze", note: "ooze" },
  { label: "Plant", folder: "3-Mechanics/CLI/bestiary/plant", note: "plant" },
  { label: "Undead", folder: "3-Mechanics/CLI/bestiary/undead", note: "undead" }
];

const files = app.vault.getMarkdownFiles();
const countIn = row => files.filter(file => file.path.startsWith(row.folder + "/") && (file.basename ?? file.name.replace(/\.md$/, "")) !== row.note).length;

dv.table(
  ["Type", "Index", "Count"],
  rows.map(row => [row.label, dv.fileLink(`${row.folder}/${row.note}.md`, false, `Index of ${row.label}`), countIn(row)])
);
```

## Special Indexes
Back to [[#Index of Bestiary]]

```dataviewjs
const rows = [
  { label: "NPC", folder: "3-Mechanics/CLI/bestiary/npc", note: "npc" },
  { label: "Legendary Groups", folder: "3-Mechanics/CLI/bestiary/legendary-group", note: "legendary-group" },
  { label: "Miscellaneous", folder: "3-Mechanics/CLI/bestiary/miscellaneous", note: "miscellaneous" }
];

const files = app.vault.getMarkdownFiles();
const countIn = row => files.filter(file => file.path.startsWith(row.folder + "/") && (file.basename ?? file.name.replace(/\.md$/, "")) !== row.note).length;

dv.table(
  ["Type", "Index", "Count"],
  rows.map(row => [row.label, dv.fileLink(`${row.folder}/${row.note}.md`, false, `Index of ${row.label}`), countIn(row)])
);
```