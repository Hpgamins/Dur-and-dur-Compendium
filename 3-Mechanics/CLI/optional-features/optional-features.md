---
obsidianUIMode: preview
cssclasses: json5e-note
---
# Index of Optional Features

Optional features are grouped here by **feature family**, so you can jump straight to the kind of rules option you want instead of digging through one long alphabetical list.

- [Artificer Infusions](#artificer-infusions)
- [Arcane Shot Options](#arcane-shot-options)
- [Battle Master Maneuvers](#battle-master-maneuvers)
- [Elemental Disciplines](#elemental-disciplines)
- [Eldritch Invocations](#eldritch-invocations)
- [Fighting Styles](#fighting-styles)
- [Metamagic Options](#metamagic-options)
- [Pact Boons](#pact-boons)
- [Rune Options](#rune-options)
- [Other](#other)

## Artificer Infusions
Back to [[#Index of Optional Features]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/optional-features";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "optional-features");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const tagsOf = entry => {
  const raw = entry.frontmatter.tags;
  if (Array.isArray(raw)) return raw.map(String);
  if (raw === undefined || raw === null || raw === "") return [];
  return [String(raw)];
};
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : (entry.file.basename ?? entry.file.name.replace(/\.md$/, ""));
const group = entries
  .filter(entry => tagsOf(entry).some(tag => ['ttrpg-cli/optional-feature/ai'].includes(tag)))
  .sort((a, b) => label(a).localeCompare(label(b)));
if (group.length) {
  dv.paragraph(`*${group.length} entries*`);
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
} else {
  dv.paragraph('_No entries found._');
}
```

## Arcane Shot Options
Back to [[#Index of Optional Features]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/optional-features";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "optional-features");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const tagsOf = entry => {
  const raw = entry.frontmatter.tags;
  if (Array.isArray(raw)) return raw.map(String);
  if (raw === undefined || raw === null || raw === "") return [];
  return [String(raw)];
};
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : (entry.file.basename ?? entry.file.name.replace(/\.md$/, ""));
const group = entries
  .filter(entry => tagsOf(entry).some(tag => ['ttrpg-cli/optional-feature/as'].includes(tag)))
  .sort((a, b) => label(a).localeCompare(label(b)));
if (group.length) {
  dv.paragraph(`*${group.length} entries*`);
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
} else {
  dv.paragraph('_No entries found._');
}
```

## Battle Master Maneuvers
Back to [[#Index of Optional Features]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/optional-features";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "optional-features");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const tagsOf = entry => {
  const raw = entry.frontmatter.tags;
  if (Array.isArray(raw)) return raw.map(String);
  if (raw === undefined || raw === null || raw === "") return [];
  return [String(raw)];
};
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : (entry.file.basename ?? entry.file.name.replace(/\.md$/, ""));
const group = entries
  .filter(entry => tagsOf(entry).some(tag => ['ttrpg-cli/optional-feature/mv-b'].includes(tag)))
  .sort((a, b) => label(a).localeCompare(label(b)));
if (group.length) {
  dv.paragraph(`*${group.length} entries*`);
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
} else {
  dv.paragraph('_No entries found._');
}
```

## Elemental Disciplines
Back to [[#Index of Optional Features]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/optional-features";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "optional-features");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const tagsOf = entry => {
  const raw = entry.frontmatter.tags;
  if (Array.isArray(raw)) return raw.map(String);
  if (raw === undefined || raw === null || raw === "") return [];
  return [String(raw)];
};
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : (entry.file.basename ?? entry.file.name.replace(/\.md$/, ""));
const group = entries
  .filter(entry => tagsOf(entry).some(tag => ['ttrpg-cli/optional-feature/ed'].includes(tag)))
  .sort((a, b) => label(a).localeCompare(label(b)));
if (group.length) {
  dv.paragraph(`*${group.length} entries*`);
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
} else {
  dv.paragraph('_No entries found._');
}
```

## Eldritch Invocations
Back to [[#Index of Optional Features]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/optional-features";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "optional-features");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const tagsOf = entry => {
  const raw = entry.frontmatter.tags;
  if (Array.isArray(raw)) return raw.map(String);
  if (raw === undefined || raw === null || raw === "") return [];
  return [String(raw)];
};
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : (entry.file.basename ?? entry.file.name.replace(/\.md$/, ""));
const group = entries
  .filter(entry => tagsOf(entry).some(tag => ['ttrpg-cli/optional-feature/ei'].includes(tag)))
  .sort((a, b) => label(a).localeCompare(label(b)));
if (group.length) {
  dv.paragraph(`*${group.length} entries*`);
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
} else {
  dv.paragraph('_No entries found._');
}
```

## Fighting Styles
Back to [[#Index of Optional Features]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/optional-features";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "optional-features");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const tagsOf = entry => {
  const raw = entry.frontmatter.tags;
  if (Array.isArray(raw)) return raw.map(String);
  if (raw === undefined || raw === null || raw === "") return [];
  return [String(raw)];
};
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : (entry.file.basename ?? entry.file.name.replace(/\.md$/, ""));
const group = entries
  .filter(entry => tagsOf(entry).some(tag => ['ttrpg-cli/optional-feature/fs-b', 'ttrpg-cli/optional-feature/fs-f', 'ttrpg-cli/optional-feature/fs-p', 'ttrpg-cli/optional-feature/fs-r'].includes(tag)))
  .sort((a, b) => label(a).localeCompare(label(b)));
if (group.length) {
  dv.paragraph(`*${group.length} entries*`);
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
} else {
  dv.paragraph('_No entries found._');
}
```

## Metamagic Options
Back to [[#Index of Optional Features]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/optional-features";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "optional-features");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const tagsOf = entry => {
  const raw = entry.frontmatter.tags;
  if (Array.isArray(raw)) return raw.map(String);
  if (raw === undefined || raw === null || raw === "") return [];
  return [String(raw)];
};
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : (entry.file.basename ?? entry.file.name.replace(/\.md$/, ""));
const group = entries
  .filter(entry => tagsOf(entry).some(tag => ['ttrpg-cli/optional-feature/mm'].includes(tag)))
  .sort((a, b) => label(a).localeCompare(label(b)));
if (group.length) {
  dv.paragraph(`*${group.length} entries*`);
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
} else {
  dv.paragraph('_No entries found._');
}
```

## Pact Boons
Back to [[#Index of Optional Features]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/optional-features";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "optional-features");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const tagsOf = entry => {
  const raw = entry.frontmatter.tags;
  if (Array.isArray(raw)) return raw.map(String);
  if (raw === undefined || raw === null || raw === "") return [];
  return [String(raw)];
};
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : (entry.file.basename ?? entry.file.name.replace(/\.md$/, ""));
const group = entries
  .filter(entry => tagsOf(entry).some(tag => ['ttrpg-cli/optional-feature/pb'].includes(tag)))
  .sort((a, b) => label(a).localeCompare(label(b)));
if (group.length) {
  dv.paragraph(`*${group.length} entries*`);
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
} else {
  dv.paragraph('_No entries found._');
}
```

## Rune Options
Back to [[#Index of Optional Features]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/optional-features";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "optional-features");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const tagsOf = entry => {
  const raw = entry.frontmatter.tags;
  if (Array.isArray(raw)) return raw.map(String);
  if (raw === undefined || raw === null || raw === "") return [];
  return [String(raw)];
};
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : (entry.file.basename ?? entry.file.name.replace(/\.md$/, ""));
const group = entries
  .filter(entry => tagsOf(entry).some(tag => ['ttrpg-cli/optional-feature/rn'].includes(tag)))
  .sort((a, b) => label(a).localeCompare(label(b)));
if (group.length) {
  dv.paragraph(`*${group.length} entries*`);
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
} else {
  dv.paragraph('_No entries found._');
}
```

## Other
Back to [[#Index of Optional Features]]
```dataviewjs
const ROOT = "3-Mechanics/CLI/optional-features";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "optional-features");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const tagsOf = entry => {
  const raw = entry.frontmatter.tags;
  if (Array.isArray(raw)) return raw.map(String);
  if (raw === undefined || raw === null || raw === "") return [];
  return [String(raw)];
};
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : (entry.file.basename ?? entry.file.name.replace(/\.md$/, ""));
const knownTags = ['ttrpg-cli/optional-feature/ai', 'ttrpg-cli/optional-feature/as', 'ttrpg-cli/optional-feature/mv-b', 'ttrpg-cli/optional-feature/ed', 'ttrpg-cli/optional-feature/ei', 'ttrpg-cli/optional-feature/fs-b', 'ttrpg-cli/optional-feature/fs-f', 'ttrpg-cli/optional-feature/fs-p', 'ttrpg-cli/optional-feature/fs-r', 'ttrpg-cli/optional-feature/mm', 'ttrpg-cli/optional-feature/pb', 'ttrpg-cli/optional-feature/rn'];
const group = entries
  .filter(entry => !tagsOf(entry).some(tag => knownTags.includes(tag)))
  .sort((a, b) => label(a).localeCompare(label(b)));
if (group.length) {
  dv.paragraph(`*${group.length} entries*`);
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
} else {
  dv.paragraph('_No uncategorized entries._');
}
```