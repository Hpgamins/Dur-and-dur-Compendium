---
obsidianUIMode: preview
cssclasses: json5e-note
---
# Index of Tables

The tables folder is broad, so this index groups notes by **source book**. That keeps treasure tables, encounter tables, names, complications, and setting tables easy to browse without one giant alphabetical wall.

## Core Rules and Reference
- [Player's Handbook](#player-s-handbook)
- [Player's Handbook (2024)](#player-s-handbook-2024)
- [Dungeon Master's Guide](#dungeon-master-s-guide)
- [Dungeon Master's Guide (2024)](#dungeon-master-s-guide-2024)
- [Monster Manual](#monster-manual)
- [Monster Manual (2024)](#monster-manual-2024)
- [Xanathar's Guide to Everything](#xanathar-s-guide-to-everything)
- [Tasha's Cauldron of Everything](#tasha-s-cauldron-of-everything)
- [Dungeon Master's Screen](#dungeon-master-s-screen)
- [Dungeon Master's Screen (2024)](#dungeon-master-s-screen-2024)

## Sourcebooks and Settings
- [Astral Adventurer's Guide](#astral-adventurer-s-guide)
- [Acquisitions Incorporated](#acquisitions-incorporated)
- [Bigby Presents: Glory of the Giants](#bigby-presents-glory-of-the-giants)
- [The Book of Many Things](#the-book-of-many-things)
- [Explorer's Guide to Wildemount](#explorer-s-guide-to-wildemount)
- [Eberron: Rising from the Last War](#eberron-rising-from-the-last-war)
- [Fizban's Treasury of Dragons](#fizban-s-treasury-of-dragons)
- [Guildmasters' Guide to Ravnica](#guildmasters-guide-to-ravnica)
- [Mythic Odysseys of Theros](#mythic-odysseys-of-theros)
- [Mordenkainen's Tome of Foes](#mordenkainen-s-tome-of-foes)
- [Strixhaven: A Curriculum of Chaos](#strixhaven-a-curriculum-of-chaos)
- [Sword Coast Adventurer's Guide](#sword-coast-adventurer-s-guide)
- [Tal'Dorei Campaign Setting Reborn](#tal-dorei-campaign-setting-reborn)
- [Volo's Guide to Monsters](#volo-s-guide-to-monsters)
- [Van Richten's Guide to Ravenloft](#van-richten-s-guide-to-ravenloft)

## Adventures and Miscellaneous Releases
- [AATM](#aatm)
- [ABH](#abh)
- [AITFR-AVT](#aitfr-avt)
- [Adventurers League](#adventurers-league)
- [Adventures with Muk](#adventures-with-muk)
- [Chains of Asmodeus](#chains-of-asmodeus)
- [DMTCRG](#dmtcrg)
- [Ghosts of Saltmarsh](#ghosts-of-saltmarsh)
- [Lost Laboratory of Kwalish](#lost-laboratory-of-kwalish)
- [MCV4EC](#mcv4ec)
- [Sage Advice Compendium](#sage-advice-compendium)
- [Storm King's Thunder](#storm-king-s-thunder)
- [Tomb of Annihilation](#tomb-of-annihilation)
- [Tome of Beasts 1 (2023)](#tome-of-beasts-1-2023)
- [The Tortle Package](#the-tortle-package)
- [The Wild Beyond the Witchlight](#the-wild-beyond-the-witchlight)

## Player's Handbook
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/phb";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Player's Handbook (2024)
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/xphb";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Dungeon Master's Guide
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/dmg";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Dungeon Master's Guide (2024)
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/xdmg";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Monster Manual
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/mm";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Monster Manual (2024)
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/xmm";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Xanathar's Guide to Everything
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/xge";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Tasha's Cauldron of Everything
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/tce";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Dungeon Master's Screen
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/screen";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Dungeon Master's Screen (2024)
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/xscreen";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Astral Adventurer's Guide
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/aag";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Acquisitions Incorporated
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/ai";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Bigby Presents: Glory of the Giants
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/bgg";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## The Book of Many Things
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/bmt";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Explorer's Guide to Wildemount
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/egw";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Eberron: Rising from the Last War
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/erlw";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Fizban's Treasury of Dragons
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/ftd";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Guildmasters' Guide to Ravnica
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/ggr";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Mythic Odysseys of Theros
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/mot";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Mordenkainen's Tome of Foes
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/mtf";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Strixhaven: A Curriculum of Chaos
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/scc";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Sword Coast Adventurer's Guide
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/scag";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Tal'Dorei Campaign Setting Reborn
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/tdcsr";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Volo's Guide to Monsters
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/vgm";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Van Richten's Guide to Ravenloft
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/vrgr";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## AATM
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/aatm";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## ABH
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/abh";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## AITFR-AVT
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/aitfr-avt";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Adventurers League
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/al";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Adventures with Muk
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/awm";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Chains of Asmodeus
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/coa";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## DMTCRG
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/dmtcrg";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Ghosts of Saltmarsh
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/gos";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Lost Laboratory of Kwalish
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/llk";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## MCV4EC
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/mcv4ec";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Sage Advice Compendium
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/sac";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Storm King's Thunder
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/skt";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Tomb of Annihilation
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/toa";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## Tome of Beasts 1 (2023)
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/tob1-2023";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## The Tortle Package
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/ttp";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

## The Wild Beyond the Witchlight
Back to [[#Index of Tables]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/tables";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/wbtw";
const SELF = "tables";
const basename = file => file.basename ?? file.name.replace(/\.md$/, "");
const tagsOf = file => {
  const cache = app.metadataCache.getFileCache(file);
  const frontmatterTags = cache?.frontmatter?.tags;
  const frontmatter = Array.isArray(frontmatterTags) ? frontmatterTags.map(String) : (frontmatterTags ? [String(frontmatterTags)] : []);
  const inline = Array.isArray(cache?.tags) ? cache.tags.map(tag => String(tag.tag ?? tag)) : [];
  return [...new Set([...frontmatter, ...inline].map(tag => tag.replace(/^#/, "")))];
};

const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => basename(file) !== SELF)
  .filter(file => tagsOf(file).includes(SOURCE_TAG))
  .sort((a, b) => basename(a).localeCompare(basename(b)));

dv.list(files.map(file => dv.fileLink(file.path)));
```

