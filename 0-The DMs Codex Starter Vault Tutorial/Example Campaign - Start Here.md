---
example_content: true
obsidianUIMode: "preview"
---

# Example Campaign - Start Here

> [!example] A small campaign you can inspect
> Two completed fictional sessions and a prepared third session demonstrate the system. Existing setting notes are references; the ledger plot and its session events are original examples.

## The Story So Far

Bram and Lyra recovered a missing market ledger for Ysolde. A copied delivery seal remains unexplained. The next session follows that clue to a weighhouse.

## Example Dashboard

These tables show only the labelled demonstration records. Your own Home and Campaign State dashboards use your campaign notes.

### Next Example Session

```dataviewjs
await dv.view("5-Resources/z_Templates/DataviewViews/starter-browser", {type:"session-prep",examples:"only"});
```

### Example Party

```dataviewjs
await dv.view("5-Resources/z_Templates/DataviewViews/starter-browser", {root:"1-Party",kind:"party",examples:"only"});
```

### Completed Example Journals

```dataviewjs
await dv.view("5-Resources/z_Templates/DataviewViews/starter-browser", {root:"2-Session Journals",kind:"journals",examples:"only"});
```

## Session 1 - Manual Notes

| Step | Example |
| --- | --- |
| Prep before play | [[0-Scratch Notes/Campaign Workflow/01 - Session Prep/Example Session 01 - Prep|Example Session 01 - Prep]] |
| Manual capture during play | [[0-Scratch Notes/Campaign Workflow/02 - Live Session/Example Session 01 - Live Notes|Example Session 01 - Live Notes]] |
| Cleaned facts, recap and journal draft | [[0-Scratch Notes/Campaign Workflow/04 - Debriefs/Example Session 01 - Debrief|Example Session 01 - Debrief]] |
| Approved exact updates | [[0-Scratch Notes/Campaign Workflow/05 - Canon Updates/Example Session 01 - Canon Queue|Example Session 01 - Canon Queue]] |
| Apply request and completion report | [[0-Scratch Notes/Campaign Workflow/07 - Ad Hoc Requests/Example Session 01 - Apply Request|Example Session 01 - Apply Request]] |
| Final player-safe record | [[2-Session Journals/Example Session 01 - A Missing Ledger|Example Session 01 - A Missing Ledger]] |

## Session 2 - Transcript

| Step | Example |
| --- | --- |
| Prep | [[0-Scratch Notes/Campaign Workflow/01 - Session Prep/Example Session 02 - Prep|Example Session 02 - Prep]] |
| Raw fictional transcript | [[0-Scratch Notes/Campaign Workflow/03 - Transcripts/Example Session 02 - Transcript|Example Session 02 - Transcript]] |
| Debrief with private aside and uncertain name handled separately | [[0-Scratch Notes/Campaign Workflow/04 - Debriefs/Example Session 02 - Debrief|Example Session 02 - Debrief]] |
| Approved queue | [[0-Scratch Notes/Campaign Workflow/05 - Canon Updates/Example Session 02 - Canon Queue|Example Session 02 - Canon Queue]] |
| Apply record | [[0-Scratch Notes/Campaign Workflow/07 - Ad Hoc Requests/Example Session 02 - Apply Request|Example Session 02 - Apply Request]] |
| Final journal | [[2-Session Journals/Example Session 02 - The Second Seal|Example Session 02 - The Second Seal]] |

Read the Public Recap Draft beside the transcript. The uncertain name is not turned into a new NPC, the joke is not canon, and the private aside is absent from the journal.

## Session 3 - Next To Run

- Brief: [[0-Scratch Notes/Campaign Workflow/07 - Ad Hoc Requests/Example Request - Session Prep|Example Request - Session Prep]].
- Prep: [[0-Scratch Notes/Campaign Workflow/01 - Session Prep/Example Session 03 - Prep|Example Session 03 - Prep]].
- Encounter request: [[0-Scratch Notes/Campaign Workflow/07 - Ad Hoc Requests/Example Request - Encounter|Example Request - Encounter]].
- Encounter output: [[0-Scratch Notes/Campaign Workflow/01 - Session Prep/Example Session 03 - Weighhouse Encounter|Example Session 03 - Weighhouse Encounter]].

This session has not happened. There is deliberately no completed transcript, journal or applied queue for it.

## Inspect The Resulting World

- [[The Sword Coast|The Sword Coast]]
- [[2-World/02-Hubs/Baldur's Gate|Baldur's Gate]]
- [[The Wide|The Wide]]
- [[5-Resources/Content from Original Vault/Baldur's Gate 1/Elfsong Tavern|Elfsong Tavern]]
- [[5-Resources/Content from Original Vault/Baldur's Gate 2/Harbreeze Bakery|Harbreeze Bakery]]
- [[Wide Stallholders' Compact|Wide Stallholders' Compact]]
- [[Iven Marr|Iven Marr]]
- [[Ysolde Harbreeze|Ysolde Harbreeze]]
- [[Nerise Vael|Nerise Vael]]
- [[The Missing Stall Ledger|The Missing Stall Ledger]]
- [[Who Copied the Seal|Who Copied the Seal]]
- [[Blue Wax Delivery Seal|Blue Wax Delivery Seal]]
- [[Recovered Stall Ledger|Recovered Stall Ledger]]
- [[Weighhouse Seventeen|Weighhouse Seventeen]]

Party: [[1-Party/DM style Sheets/Bram Ironford|Bram Ironford]], [[1-Party/DM style Sheets/Lyra Thistledown|Lyra Thistledown]].

## Try Every Template

Use [[Worked Request Examples|Worked Request Examples]] for the filled assisted briefs and their outputs. Use [[1-DM Toolkit/Campaign Workflow|the workflow board]] for matching manual buttons.

## Replace The Example With Your Own Adventure

Back up first. Keep template and workflow folder notes. The records in this story carry `example_content: true`; inspect that field and the links before removing the example set. Do not bulk-delete the reference wiki or maps that you still want. [[Build Your Own System|Build Your Own System]] provides the next steps.

When adapting an example for your own campaign, set its **example_content** property to **false**, replace the names and sources, and review its status. It will then appear in your own campaign dashboards. The matching New note button starts without the example flag.
