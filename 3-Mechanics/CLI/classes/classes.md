---
obsidianUIMode: preview
cssclasses: json5e-note
---
# Index of Classes

Use this note to browse the generated class and subclass notes in 3-Mechanics/CLI/classes by main class.
Each section includes the base class note plus all linked subclasses and variant versions that share that class family.

### Jump to Class

| Class | Jump |
| --- |
| [[#Artificer]] |
| [[#Barbarian]] |
| [[#Bard]] |
| [[#Cleric]] |
| [[#Druid]] |
| [[#Fighter]] |
| [[#Monk]] |
| [[#Paladin]] |
| [[#Ranger]] |
| [[#Rogue]] |
| [[#Sorcerer]] |
| [[#Warlock]] |
| [[#Wizard]] |
| [[#Sidekicks]] |
| [[#Other]] |

## Artificer
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("artificer"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Barbarian
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("barbarian"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Bard
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("bard"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Cleric
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("cleric"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Druid
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("druid"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Fighter
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("fighter"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Monk
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("monk"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Paladin
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("paladin"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Ranger
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("ranger"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Rogue
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("rogue"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Sorcerer
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("sorcerer"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Warlock
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("warlock"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Wizard
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).startsWith("wizard"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Sidekicks
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => basename(entry).includes("sidekick"))
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
```

## Other
Back to [[#Index of Classes]]

```dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const group = entries
  .filter(entry => {
  const prefixes = ["artificer","barbarian","bard","cleric","druid","fighter","monk","paladin","ranger","rogue","sorcerer","warlock","wizard"];
  const base = basename(entry);
  return !base.includes("sidekick") && !prefixes.some(prefix => base.startsWith(prefix));
})
  .sort((a, b) => label(a).localeCompare(label(b)));
dv.paragraph(`*${group.length} entries*`);
dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
``````dataviewjs
const ROOT = "3-Mechanics/CLI/classes";
const files = app.vault.getMarkdownFiles()
  .filter(file => file.path.startsWith(ROOT + "/"))
  .filter(file => (file.basename ?? file.name.replace(/\.md$/, "")) !== "classes");
const entries = files.map(file => ({
  file,
  frontmatter: app.metadataCache.getFileCache(file)?.frontmatter ?? {}
}));
const basename = entry => entry.file.basename ?? entry.file.name.replace(/\.md$/, "");
const label = entry => Array.isArray(entry.frontmatter.aliases) && entry.frontmatter.aliases.length
  ? String(entry.frontmatter.aliases[0])
  : basename(entry);
const prefixes = ["artificer","barbarian","bard","cleric","druid","fighter","monk","paladin","ranger","rogue","sorcerer","warlock","wizard"];
const group = entries
  .filter(entry => {
    const base = basename(entry);
    return !base.includes("sidekick") && !prefixes.some(prefix => base.startsWith(prefix));
  })
  .sort((a, b) => label(a).localeCompare(label(b)));
if (group.length) {
  dv.list(group.map(entry => dv.fileLink(entry.file.path, false, label(entry))));
} else {
  dv.paragraph("*No uncategorized class notes found.*");
}
```