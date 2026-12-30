---
cssclasses:
- json5e-monster
statblock: inline
statblock-link: "#^statblock"
tags:
- ttrpg-cli/compendium/src/5e/srd-5-2-1
- ttrpg-cli/monster/type/monstrosity
---

# Behir
*Source: System Reference Document 5.2.1 (2024)*

```statblock
name: "Behir"
size: "Huge"
type: "monstrosity"
alignment: "neutral evil"
ac: 17
hp: 168
hit_dice: "16d12 + 64"
speed: "50 ft., Climb 50 ft."
stats:
  - 23
  - 16
  - 18
  - 7
  - 14
  - 12
saves: []
skillsaves:
  - perception: 6
  - stealth: 7
damage_vulnerabilities: ""
damage_resistances: ""
damage_immunities: "Lightning"
condition_immunities: ""
senses: "Darkvision 90 ft.; Passive Perception 16"
languages: "Draconic"
cr: "11"
actions:
  - name: "Multiattack"
    desc: "The behir makes one Bite attack and uses Constrict."
  - name: "Bite"
    desc: "_Melee Attack Roll:_ +10, reach 10 ft. _Hit:_ 19 (2d12 + 6) Piercing damage plus 11 (2d10) Lightning damage."
  - name: "Constrict"
    desc: "_Strength Saving Throw:_ DC 18, one Large or smaller creature the behir can see within 5 feet. _Failure:_ 28 (5d8 + 6) Bludgeoning damage. The target has the Grappled condition (escape DC 16), and it has the Restrained condition until the grapple ends."
  - name: "Lightning Breath (Recharge 5-6)"
    desc: "_Dexterity Saving Throw:_ DC 16, each creature in a 90-foot-long, 5-footwide Line. _Failure:_ 66 (12d10) Lightning damage. _Success:_ Half damage."
bonus_actions:
  - name: "Swallow"
    desc: "_Dexterity Saving Throw:_ DC 18, one Large or smaller creature Grappled by the behir (the behir can have only one creature swallowed at a time). _Failure:_ The behir swallows the target, which is no longer Grappled. While swallowed, a creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the behir, and takes 21 (6d6) Acid damage at the start of each of the behir's turns.\n\nIf the behir takes 30 damage or more on a single turn from the swallowed creature, the behir must succeed on a DC 14 Constitution saving throw at the end of that turn or regurgitate the creature, which falls in a space within 10 feet of the behir and has the Prone condition. If the behir dies, a swallowed creature is no longer Restrained and can escape from the corpse by using 15 feet of movement, exiting Prone."
```
^statblock

## Printed stat block

_Huge Monstrosity, Neutral Evil_

- **AC** 17
- **Initiative** +3 (13)
- **HP** 168 (16d12 + 64)
- **Speed** 50 ft., Climb 50 ft.

|                  |   Str. |   Dex. |   Con. |   Int. |   Wis. |   Cha. |
|------------------|--------|--------|--------|--------|--------|--------|
| **Score**        |     23 |     16 |     18 |      7 |     14 |     12 |
| **Modifier**     |     +6 |     +3 |     +4 |     -2 |     +2 |     +1 |
| **Saving Throw** |     +6 |     +3 |     +4 |     -2 |     +2 |     +1 |

- **Skills** Perception +6, Stealth +7
- **Immunities** Lightning
- **Senses** Darkvision 90 ft.; Passive Perception 16
- **Languages** Draconic
- **CR** 11 (XP 7,200; PB +4)

### Actions

_**Multiattack.**_ The behir makes one Bite attack and uses Constrict.

_**Bite.**_ _Melee Attack Roll:_ +10, reach 10 ft. _Hit:_ 19 (2d12 + 6) Piercing damage plus 11 (2d10) Lightning damage.

_**Constrict.**_ _Strength Saving Throw:_ DC 18, one Large or smaller creature the behir can see within 5 feet. _Failure:_ 28 (5d8 + 6) Bludgeoning damage. The target has the Grappled condition (escape DC 16), and it has the Restrained condition until the grapple ends.

_**Lightning Breath (Recharge 5-6).**_ _Dexterity Saving Throw:_ DC 16, each creature in a 90-foot-long, 5-footwide Line. _Failure:_ 66 (12d10) Lightning damage. _Success:_ Half damage.

### Bonus Actions

_**Swallow.**_ _Dexterity Saving Throw:_ DC 18, one Large or smaller creature Grappled by the behir (the behir can have only one creature swallowed at a time). _Failure:_ The behir swallows the target, which is no longer Grappled. While swallowed, a creature has the Blinded and Restrained conditions, has Total Cover against attacks and other effects outside the behir, and takes 21 (6d6) Acid damage at the start of each of the behir's turns.

If the behir takes 30 damage or more on a single turn from the swallowed creature, the behir must succeed on a DC 14 Constitution saving throw at the end of that turn or regurgitate the creature, which falls in a space within 10 feet of the behir and has the Prone condition. If the behir dies, a swallowed creature is no longer Restrained and can escape from the corpse by using 15 feet of movement, exiting Prone.
