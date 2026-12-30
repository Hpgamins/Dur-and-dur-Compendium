---
cssclasses:
- json5e-monster
statblock: false
statblock-link: "#^statblock"
tags:
- ttrpg-cli/compendium/src/5e/homebrew-2024
- ttrpg-cli/monster/type/[creature type in lower case]
---
# [Creature name]
*Source: [Your name or book name] (2024)*

<!-- Make a copy before editing. Replace the bracketed words and change the starting numbers below. Keep the labels and spaces at the start of each line. Delete any optional sections you do not need. When your copy is ready, change statblock: false at the top to statblock: inline, then delete this reminder. -->

```statblock
name: "[Creature name]"
size: "[Size, e.g. Medium]"
type: "[Creature type, e.g. beast]"
alignment: "[Alignment, or Unaligned]"
ac: 10
hp: 10
hit_dice: "2d8 + 1"
speed: "30 ft."
stats:
  - 10 # Strength
  - 10 # Dexterity
  - 10 # Constitution
  - 10 # Intelligence
  - 10 # Wisdom
  - 10 # Charisma

# Optional: saving throw bonuses. Add more lines or delete this section.
saves:
  - constitution: 0

# Optional: skill bonuses. Add more lines or delete this section.
skillsaves:
  - perception: 0

# Optional: fill these in, or leave the empty quotes.
damage_vulnerabilities: ""
damage_resistances: ""
damage_immunities: ""
condition_immunities: ""
senses: "passive Perception 10"
languages: "[Languages, or None]"
cr: "1"

# Optional: copy the name and desc lines for each trait, or delete this section.
traits:
  - name: "[Trait name]"
    desc: "[Describe what this trait does and when it applies.]"

# Copy the name and desc lines for each attack or action.
actions:
  - name: "[Attack or action name]"
    desc: "[Describe the action. For an attack, include its attack bonus, reach or range, targets, damage dice and damage type. For a save, include the ability, DC and the result on a success or failure.]"

# Optional: delete this section if the creature has no Bonus Actions.
bonus_actions:
  - name: "[Bonus Action name]"
    desc: "[Describe the Bonus Action, including any limits or recharge.]"

# Optional: delete this section if the creature has no Reactions.
reactions:
  - name: "[Reaction name]"
    desc: "[Describe what triggers the Reaction and what happens.]"

# Optional: delete both legendary sections if the creature has none.
legendary_description: "[State how many Legendary Actions the creature has, when it can use them and when they return.]"
legendary_actions:
  - name: "[Legendary Action name and cost]"
    desc: "[Describe the Legendary Action.]"
```
^statblock

## Description
[Optional: describe the creature's appearance, habits, home and behaviour. This does not add abilities to the stat block.]

## Notes
[Optional: add roleplaying ideas, tactics or information for the DM.]
