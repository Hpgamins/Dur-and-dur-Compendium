---
cssclasses:
  - dnd-sheet
limited_uses:
  - name: Draconic Ancestry
    description: "Choose a dragon type; it sets the damage type of your Breath Weapon and the type you have resistance to (see your book). Chosen: Black."
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Species Trait
  - name: Breath Weapon
    description: As an action, exhale destructive energy in a 15-foot cone or 30-foot line (your choice fixed by your ancestry); each creature in the area makes a save or takes damage. Usable a number of times equal to your Proficiency Bonus per Long Rest.
    max: 3
    used: 0
    rest: Long
    pool: false
    max_formula: pb
    category: Species Trait
  - name: Damage Resistance
    description: You have resistance to the damage type associated with your Draconic Ancestry.
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Species Trait
  - name: Darkvision
    description: You can see in dim light within 60 feet as if it were bright light, and in darkness as if it were dim light.
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Species Trait
  - name: Magic Initiate
    description: |-
      Pick a class — Cleric, Druid, or Wizard. You learn two cantrips of your choice from that class's spell list, plus one 1st-level spell from the same list. You can cast the chosen 1st-level spell once without expending a spell slot, regaining that use after a long rest, and you can also cast it normally using any spell slots you have. Your spellcasting ability for these spells is tied to the class you picked (Wisdom for Cleric or Druid, Intelligence for Wizard). This feat can be taken more than once, choosing a different class's list each time.

      *Paraphrased mechanical summary, written from general knowledge of the SRD rules — treat it as a helpful draft, not a verbatim rules quote.*
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Feat
  - name: "Tool Proficiency: Calligrapher's Supplies"
    description: Granted by the Acolyte background.
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Other
  - name: Rage
    description: As a bonus action, you enter a rage lasting up to a minute that gives you resistance to bludgeoning, piercing, and slashing damage, a bonus to melee damage with Strength, and advantage on Strength checks and saves.
    max: 3
    used: 1
    rest: Long
    pool: false
    max_formula: table:Barbarian:1=2,3=3,6=4,12=5,17=6
    category: Class Feature
  - name: Unarmored Defense
    description: While not wearing armor, your AC equals 10 + your Dexterity modifier + your Constitution modifier (you can still use a shield).
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Class Feature
  - name: Weapon Mastery
    description: You gain access to the mastery property of a number of weapons you're proficient with.
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Class Feature
  - name: Reckless Attack
    description: You can attack recklessly, giving yourself advantage on melee weapon attack rolls using Strength this turn, but attack rolls against you have advantage until your next turn.
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Class Feature
  - name: Danger Sense
    description: You have advantage on Dexterity saving throws against effects you can see, such as traps and spells, as long as you aren't blinded, deafened, or incapacitated.
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Class Feature
  - name: Primal Knowledge
    description: You gain proficiency in one skill from a list tied to your instincts, and while raging you can add your rage damage bonus to certain relevant ability checks.
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Class Feature
  - name: Form of the Beast
    description: |-
      When you enter your rage, you can transform, revealing the bestial power within you. Until the rage ends, you manifest a natural weapon. It counts as a simple melee weapon for you, and you add your Strength modifier to the attack and damage rolls when you attack with it, as normal.

      You choose the weapon's form each time you rage:

      Bite. Your mouth transforms into a bestial muzzle or great mandibles (your choice). It deals 1d8 piercing damage on a hit. Once on each of your turns when you damage a creature with this bite, you regain a number of hit points equal to your proficiency bonus, provided you have less than half your hit points when you hit.

      Claws. Each of your hands transforms into a claw, which you can use as a weapon if it's empty. It deals 1d6 slashing damage on a hit. Once on each of your turns when you attack with a claw using the Attack action, you can make one additional claw attack as part of the same action.

      Tail. You grow a lashing, spiny tail, which deals 1d8 piercing damage on a hit and has the reach property. If a creature you can see within 10 feet of you hits you with an attack roll, you can use your reaction to swipe your tail and roll a d8, applying a bonus to your AC equal to the number rolled, potentially causing the attack to miss you.
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Class Feature
  - name: Bite
    description: ""
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Class Feature
  - name: Extra Attack
    description: You can attack twice, instead of once, whenever you take the Attack action on your turn.
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Class Feature
  - name: Fast Movement
    description: Your speed increases by 10 feet while you aren't wearing heavy armor.
    max: 0
    used: 0
    rest: Long
    pool: false
    category: Class Feature
---
