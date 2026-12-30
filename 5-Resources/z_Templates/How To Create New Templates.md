---
obsidianUIMode: preview
---
# How To Create New Templates

Start by duplicating the nearest existing template under `5-Resources/z_Templates`. Keep metadata keys consistent with the folder's index, then adjust the title, fields and sections for your new note type.

## Connect A Button

This example uses the existing person template. Change `templateFile`, `fileName` and `folderPath` together when adding another type.

```meta-bind-button
label: New NPC
hidden: false
style: default
actions:
  - type: templaterCreateNote
    templateFile: 5-Resources/z_Templates/World Builder Templates/Template-Person.md
    fileName: NewNPC
    folderPath: 2-World/06-People
    openNote: true
```

The template's naming prompt runs when its expected default filename is used. New NPC notes are created in the People folder and inherit the template's infobox and sections.

## Check The Result

Create one disposable note through the button, give it a name, fill its metadata and confirm it appears in the correct folder index. Check images, links and map paths before using the template widely. Keep map blocks at `wrap: false`.

Both Templater and core Templates should use `5-Resources/z_Templates` as their template folder. Authoring templates are separate from CLI conversion templates. Shared JavaScript views live under `DataviewViews` and should read the source note's Obsidian metadata.
