---
obsidianUIMode: preview
cssclasses:
- json5e-note
- json5e-index
---
# Blood Curse

[[3-Mechanics/Homebrew/lists/lists|Lists]]

```dataviewjs
const pages = dv.pages("#ttrpg-cli/optional-feature/bc")
  .where(page => page.file.path.startsWith("3-Mechanics/"))
  .sort(page => page.file.name, "asc");
dv.list(pages.map(page => dv.fileLink(page.file.path, false, dv.array(page.aliases ?? []).first() ?? page.file.name)));
```
