---
obsidianUIMode: preview
cssclasses: json5e-note
---
# Index of Lists

Use this note to jump to the generated list notes in `3-Mechanics/CLI/lists`.
The sections below group the existing list files by family and auto-update as new list notes are added.

### Jump to Section

| Section | Jump |
| --- |
| [[#Spell Lists by Class]] |
| [[#Spell Lists by Background]] |
| [[#Spell Lists by Feat]] |
| [[#Spell Lists by Optional Feature]] |
| [[#Spell Lists by Race]] |
| [[#Spell Lists by Reward]] |
| [[#Spell Lists by School]] |
| [[#Optional Feature Types]] |
| [[#Other Lists]] |

## Spell Lists by Class
Back to [[#Index of Lists]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/lists";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "lists");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("list-spells-classes-"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} lists*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Spell Lists by Background
Back to [[#Index of Lists]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/lists";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "lists");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("list-spells-backgrounds-"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} lists*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Spell Lists by Feat
Back to [[#Index of Lists]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/lists";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "lists");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("list-spells-feats-"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} lists*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Spell Lists by Optional Feature
Back to [[#Index of Lists]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/lists";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "lists");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("list-spells-optional-features-"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} lists*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Spell Lists by Race
Back to [[#Index of Lists]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/lists";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "lists");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("list-spells-races-"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} lists*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Spell Lists by Reward
Back to [[#Index of Lists]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/lists";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "lists");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("list-spells-rewards-"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} lists*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Spell Lists by School
Back to [[#Index of Lists]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/lists";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "lists");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("list-spells-school-"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} lists*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Optional Feature Types
Back to [[#Index of Lists]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/lists";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "lists");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("list-optfeaturetype-"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} lists*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Other Lists
Back to [[#Index of Lists]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/lists";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "lists");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const knownPrefixes = ["list-spells-classes-", "list-spells-backgrounds-", "list-spells-feats-", "list-spells-optional-features-", "list-spells-races-", "list-spells-rewards-", "list-spells-school-", "list-optfeaturetype-"];
const group = entries
  .filter(entry => !knownPrefixes.some(prefix => basename(entry).startsWith(prefix)))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} lists*`);
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
} else {
  dv.paragraph("*No uncategorized list notes found.*");
}
```