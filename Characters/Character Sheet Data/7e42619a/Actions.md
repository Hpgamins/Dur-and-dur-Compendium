---
cssclasses:
  - dnd-sheet
actions_list:
  - name: Bite
    type: Action
    range: "Touch "
    hit: 1d20 + Str + Prof
    damage: 1d8 + STR
    damage_type: Pierce
    max: 0
    used: 0
    rest: Long
    description: ""
    source: feature
    source_id: bite
  - name: Unarmed Strike
    type: Action
    range: ""
    hit: "+4"
    damage: "2"
    damage_type: Bludgeoning
    description: |-
      You make a melee attack that involves using your body to deal one of the following effects:
      Damage. You make an attack roll against the creature, and on a hit, you deal 2 Bludgeoning damage (1 + Str.).
      Grapple. The target must succeed on a Strength or Dexterity saving throw (it chooses which) against DC 12 (8 + Prof. Bonus + Str.), or it has the Grappled condition.
      Shove. The target must succeed on a Strength or Dexterity saving throw (it chooses which) against DC 12 (8 + Prof. Bonus + Str.), or you either push it 5 feet away or give it the Prone condition.
    source: unarmed
    source_id: unarmed-strike
    max: 0
    used: 0
    rest: Short
  - name: Rage
    type: Bonus Action
    range: ""
    hit: ""
    damage: ""
    damage_type: ""
    description: As a bonus action, you enter a rage lasting up to a minute that gives you resistance to bludgeoning, piercing, and slashing damage, a bonus to melee damage with Strength, and advantage on Strength checks and saves.
    max: 3
    used: 1
    rest: Long
    pool: false
    source: feature-linked
    source_id: rage
---
