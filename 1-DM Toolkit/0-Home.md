---
obsidianUIMode: preview
tags: [Category/Home]
---

# Home

> [!todo] Start here — set up your campaign
> [[00 - START HERE|Open the starter guide]]. Add your campaign details, party and first session prep, then return here during play.

> [!example] Learn with the worked example campaign
> Follow **Bram and Lyra’s market-ledger investigation** through two completed sessions and a prepared third session. [[0-The DMs Codex Starter Vault Tutorial/Example Campaign - Start Here|Open the examples and their dashboard]] · [[0-The DMs Codex Starter Vault Tutorial/Worked Request Examples|Browse the filled requests]].
>
> The demonstration notes are labelled as examples. The campaign tables below are for your own notes.

## Next Session

```dataviewjs
await dv.view("5-Resources/z_Templates/DataviewViews/starter-browser", {type:"session-prep"});
```

## Party

```dataviewjs
await dv.view("5-Resources/z_Templates/DataviewViews/starter-browser", {root:"1-Party",kind:"party"});
```

## Recent Session Journals

```dataviewjs
await dv.view("5-Resources/z_Templates/DataviewViews/starter-browser", {root:"2-Session Journals",kind:"journals"});
```

## Campaign Work

```dataviewjs
await dv.view("5-Resources/z_Templates/DataviewViews/starter-browser", {});
```

[[1-DM Toolkit/Campaign State|Campaign State]] · [[1-DM Toolkit/Campaign Workflow|Campaign Workflow and all creation buttons]]

## Quick Create

```meta-bind-button
label: "New Session Prep"
style: default
hidden: false
actions:
  - type: templaterCreateNote
    templateFile: "5-Resources/z_Templates/Codex Workflow/Template-Campaign Session Prep.md"
    fileName: "New Campaign Session Prep"
    folderPath: "0-Scratch Notes/Campaign Workflow/01 - Session Prep"
    openNote: true
```

```meta-bind-button
label: "New NPC"
style: default
hidden: false
actions:
  - type: templaterCreateNote
    templateFile: "5-Resources/z_Templates/World Builder Templates/Template-Person.md"
    fileName: "NewNPC"
    folderPath: "2-World/06-People"
    openNote: true
```

## At the Table

- **2014:** [[1-DM Toolkit/DnD5e-DM Screen-2014|DM Screen]] · [[1-DM Toolkit/DnD5e-SideScreen-2014|Side Screen]].
- **2024:** [[1-DM Toolkit/DnD5e-DM Screen-2024|DM Screen]] · [[1-DM Toolkit/DnD5e-SideScreen-2024|Side Screen]].
- [[1-DM Toolkit/Travel Calculator|Travel Calculator]] · [[1-DM Toolkit/Interactive Mapping|Interactive Mapping]] · [[1-DM Toolkit/Foundry VTT|Foundry VTT]].

## Maps and Reference

- [[The Sword Coast|The Sword Coast]] · [[2-World/02-Hubs/Baldur's Gate|Baldur’s Gate]].
- [[5-Resources/Reference Browsers/Reference Browsers|Reference Browsers]] · [[3-Mechanics/CLI/CLI|CLI library]].
- [[_SRD 5.1 Index|SRD 5.1]] · [[SRD 5.2.1 - 2024/_SRD 5.2.1 Index|SRD 5.2.1]] · [[4-FR Wiki/4-FR Wiki|FR Wiki]].

## Learn the Vault

[[0-The DMs Codex Starter Vault Tutorial/First Setup Checklist|First Setup Checklist]] · [[0-The DMs Codex Starter Vault Tutorial/Campaign Workflow - Step by Step|Workflow guide]] · [[0-The DMs Codex Starter Vault Tutorial/Build Your Own System|Build Your Own System]]
