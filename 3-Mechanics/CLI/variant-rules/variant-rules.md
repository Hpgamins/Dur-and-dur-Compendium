---
obsidianUIMode: preview
cssclasses: json5e-note
---
# Index of Variant Rules

This folder mixes rule variants, optional subsystems, glossary-style rules entries, and adventure-specific add-ons. To keep it usable, this index starts with the most common DM-facing variants, then lets you browse the full folder by **source book**.

## Commonly Used Variants
- [Rest Variants](./rest-variants.md)
- [Flanking](./flanking.md)
- [Facing](./facing.md)
- [Hero Points](./hero-points.md)
- [Plot Points](./plot-points.md)
- [Spell Points](./spell-points.md)
- [Proficiency Dice](./proficiency-dice.md)
- [Massive Damage](./massive-damage.md)
- [Injuries](./injuries.md)
- [Madness](./madness.md)
- [Fear and Horror](./fear-and-horror.md)
- [Morale](./morale.md)
- [Loyalty](./loyalty.md)
- [Renown](./renown.md)
- [Milestones](./milestones.md)
- [Downtime Revisited](./downtime-revisited-xge.md)
- [Optional Class Features](./optional-class-features-tce.md)
- [Sidekicks](./sidekicks-tce.md)

## Browse by Source
- [Player's Handbook](#players-handbook)
- [Player's Handbook (2024)](#players-handbook-2024)
- [Dungeon Master's Guide](#dungeon-masters-guide)
- [Dungeon Master's Guide (2024)](#dungeon-masters-guide-2024)
- [Xanathar's Guide to Everything](#xanathars-guide-to-everything)
- [Tasha's Cauldron of Everything](#tashas-cauldron-of-everything)
- [Acquisitions Incorporated](#acquisitions-incorporated)
- [Astral Adventurer's Guide](#astral-adventurers-guide)
- [Ghosts of Saltmarsh](#ghosts-of-saltmarsh)
- [Tal'Dorei Campaign Setting Reborn](#taldorei-campaign-setting-reborn)
- [Monster Manual](#monster-manual)
- [Van Richten's Guide to Ravenloft](#van-richtens-guide-to-ravenloft)
- [Essentials Kit Rulebook](#essentials-kit-rulebook)
- [Curse of Strahd](#curse-of-strahd)
- [Sword Coast Adventurer's Guide](#sword-coast-adventurers-guide)
- [Dungeon Master's Screen (2024)](#dungeon-masters-screen-2024)
- [Volo's Guide to Monsters](#volos-guide-to-monsters)

## Player's Handbook
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/phb";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/xphb";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/dmg";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/xdmg";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/xge";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/tce";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/ai";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/aag";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/gos";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/tdcsr";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/mm";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/vrgr";
const SELF = "variant-rules";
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

## Essentials Kit Rulebook
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/esk";
const SELF = "variant-rules";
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

## Curse of Strahd
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/cos";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/scag";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/xscreen";
const SELF = "variant-rules";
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
Back to [[#Index of Variant Rules]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/variant-rules";
const SOURCE_TAG = "ttrpg-cli/compendium/src/5e/vgm";
const SELF = "variant-rules";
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
