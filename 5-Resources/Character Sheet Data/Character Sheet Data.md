---
obsidianUIMode: preview
---
# Character Sheet Data

> [!important] Supporting Data - Keep With The Vault
> This folder stores the saved character data used by the **D&D 5e Character Sheet V2** plugin. Character-sheet notes stay in [[1-Party/Character Sheets/Character Sheets|1-Party / Character Sheets]].

## What Is Stored Here?

The JSON files hold character identity, ability scores, hit points, class choices, features, spells, inventory and progress. The visible sheet note contains a character ID that connects it to the matching saved data.

Obsidian normally hides JSON files in its file explorer. **This folder can look empty even when it contains a saved character.** Open [[V2|Saved Characters]] to see the data files identified by the plugin's storage format.

## Folder Layout

| Location | What It Contains |
| --- | --- |
| `1-Party/Character Sheets` | Visible character-sheet notes and the guide for creating a sheet |
| `5-Resources/Character Sheet Data/V2` | Supporting JSON for Character Sheet V2 |

`V2` identifies the character-sheet plugin's data family. It is not a second campaign or a folder you need to fill manually.

## How To Use It

Create and edit characters through the character-sheet plugin. It creates and updates these files automatically. You do not need to maintain this folder by hand.

When backing up or moving the vault, include both the sheet notes and this data folder. Do not delete or rename a character's JSON file just to tidy the explorer: its sheet depends on the matching ID. If you deliberately reorganise storage, move the data safely and update the plugin's `dataFolder` setting together.

Removing the data for a character removes the plugin's saved character state. The ordinary DM-style summaries use their note properties instead and are separate from these mechanical sheets.

## Related

- [[1-Party/Character Sheets/Character Sheets|Open Character Sheets]]
- [[V2|View Saved Characters]]
- [[5-Resources|Resources]]
