---
obsidianUIMode: preview
cssclasses: json5e-note
---
# Index of Spells

### Jump to Level

| Level | Jump |
| --- |
| [[#Cantrips]] |
| [[#1st Level]] |
| [[#2nd Level]] |
| [[#3rd Level]] |
| [[#4th Level]] |
| [[#5th Level]] |
| [[#6th Level]] |
| [[#7th Level]] |
| [[#8th Level]] |
| [[#9th Level]] |
| [[#Unknown Level]] |

## Cantrips
Back to [[#Index of Spells]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/spells";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "spells");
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
  .filter(entry => tagsOf(entry).includes("ttrpg-cli/spell/level/cantrip"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} spells*`);
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
}
```

## 1st Level
Back to [[#Index of Spells]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/spells";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "spells");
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
  .filter(entry => tagsOf(entry).includes("ttrpg-cli/spell/level/1st-level"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} spells*`);
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
}
```

## 2nd Level
Back to [[#Index of Spells]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/spells";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "spells");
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
  .filter(entry => tagsOf(entry).includes("ttrpg-cli/spell/level/2nd-level"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} spells*`);
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
}
```

## 3rd Level
Back to [[#Index of Spells]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/spells";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "spells");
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
  .filter(entry => tagsOf(entry).includes("ttrpg-cli/spell/level/3rd-level"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} spells*`);
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
}
```

## 4th Level
Back to [[#Index of Spells]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/spells";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "spells");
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
  .filter(entry => tagsOf(entry).includes("ttrpg-cli/spell/level/4th-level"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} spells*`);
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
}
```

## 5th Level
Back to [[#Index of Spells]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/spells";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "spells");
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
  .filter(entry => tagsOf(entry).includes("ttrpg-cli/spell/level/5th-level"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} spells*`);
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
}
```

## 6th Level
Back to [[#Index of Spells]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/spells";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "spells");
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
  .filter(entry => tagsOf(entry).includes("ttrpg-cli/spell/level/6th-level"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} spells*`);
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
}
```

## 7th Level
Back to [[#Index of Spells]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/spells";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "spells");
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
  .filter(entry => tagsOf(entry).includes("ttrpg-cli/spell/level/7th-level"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} spells*`);
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
}
```

## 8th Level
Back to [[#Index of Spells]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/spells";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "spells");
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
  .filter(entry => tagsOf(entry).includes("ttrpg-cli/spell/level/8th-level"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} spells*`);
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
}
```

## 9th Level
Back to [[#Index of Spells]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/spells";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "spells");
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
  .filter(entry => tagsOf(entry).includes("ttrpg-cli/spell/level/9th-level"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} spells*`);
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
}
```

## Unknown Level
Back to [[#Index of Spells]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/spells";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "spells");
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
const knownTags = ['ttrpg-cli/spell/level/cantrip', 'ttrpg-cli/spell/level/1st-level', 'ttrpg-cli/spell/level/2nd-level', 'ttrpg-cli/spell/level/3rd-level', 'ttrpg-cli/spell/level/4th-level', 'ttrpg-cli/spell/level/5th-level', 'ttrpg-cli/spell/level/6th-level', 'ttrpg-cli/spell/level/7th-level', 'ttrpg-cli/spell/level/8th-level', 'ttrpg-cli/spell/level/9th-level'];
const group = entries
  .filter(entry => !tagsOf(entry).some(tag => knownTags.includes(tag)))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} spells*`);
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
}
```