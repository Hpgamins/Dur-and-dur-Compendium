---
obsidianUIMode: preview
tags:
  - Category/People
aliases: []
MyContainer:
MyCategory:
NoteStatus: Draft
char_role:
char_status: Alive
char_race:
char_gender:
char_age:
class:
alignment:
Connected_Quests: []
Connected_Groups: []
source_sessions: []
condition: Healthy
rules_languages:
rules_vision:
passive_perception: 10
passive_insight: 10
rules_traits:
rules_reference:
source_reference:
---

<%*
if (tp.file.title.startsWith("NewNPC")) {
  const title = await tp.system.prompt("Enter NPC name");
  if (title) await tp.file.rename(title);
}
_%>

>[!npc]

> [!infobox]
> # `=this.file.name`
> ###### Basic Information
> Type | Stat |
> ---|---|
> Home | `= this.MyContainer`
> Group | `= this.Connected_Groups`
> Character Role | `=this.char_role` |
> Class | `=this.class` |
> Race | `= this.char_race` |
> Sex | `=this.char_gender` |
> Age | `= this.char_age` |
> Alignment | `=this.alignment` |
> Condition | `=this.condition` |
> ###### Rules Info
> Type | Stat |
> ---|---|
> Languages | `=this.rules_languages` |
> Vision | `=this.rules_vision` |
> Passive-perception | `=this.passive_perception` |
> Passive Insight | `=this.passive_insight` |
> Key Traits | `=this.rules_traits` |

> [!note]- Portrait
> If useful, add a portrait directly under the infobox:
> `![[your-image.webp|cover hsmall]]`
> `[[your-image.webp|Show To Players]]`

# General

> [!NOTE]
> **Role:** Short job description.
> **First Read:** The one-sentence immediate vibe at the table.
> **What They Want:** What they are trying to get out of the current situation.
> **Pressure Point:** What rattles them, angers them, or gives leverage.
> **Best Use:** Why this NPC is useful in play.

One short paragraph on how they present in play and what makes them memorable.

>[!tip]
> **Voice:** How they sound.
>
> **Mannerism:** What they do physically or conversationally.
>
> **Attitude to Party:** Default posture toward the PCs.
>
> **What They Can Offer:** Information, access, aid, leverage, or trouble.
>
> **What They Want from Party:** What they hope to get from the PCs specifically.
>
> **Trigger that makes them helpful:** What moves them toward cooperation.
>
> **Trigger that shuts them down:** What makes them close off, escalate, or turn hostile.

# GM Notes

- **Module canon:** What the source material says, if relevant.
- **Current canon:** What is already true in your campaign.
- **Default tactic:** How they usually handle pressure.
- **Best use in play:** Scene types they are strong in.
- **Useful tension:** What makes them interesting instead of flat.
- **Escalation limit:** How far they go before they back off, bargain, flee, or fight.
- **Source priority:** If a named module NPC differs from the generic statblock, keep the module-specific version here and record the base creature in `rules_reference`.

# Connections

- Home base:
- Usually found:
- Group:
- Session canon:
- Base statblock: `=this.rules_reference`
- Source adventure or book: `=this.source_reference`

# Statblock

```statblock
monster: Commoner
```

