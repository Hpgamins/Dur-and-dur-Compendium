# Homebrew Templates

Want to make a new spell, magic item, creature or character option? Start with one of these templates. The headings, blanks and tables are already there—you just fill them in.

## 1. Choose what you want to make

| What are you making? | Templates |
| --- | --- |
| A character option | [Class](5-Resources/Homebrew%20Templates%201/Template%20-%20Class.md) · [Subclass](5-Resources/Homebrew%20Templates%201/Template%20-%20Subclass.md) · [Species](5-Resources/Homebrew%20Templates%201/Template%20-%20Species.md) · [Background](5-Resources/Homebrew%20Templates%201/Template%20-%20Background.md) · [Feat](5-Resources/Homebrew%20Templates%201/Template%20-%20Feat.md) |
| A class option | [Eldritch Invocation](5-Resources/Homebrew%20Templates%201/Template%20-%20Eldritch%20Invocation.md) · [Fighting Style](5-Resources/Homebrew%20Templates%201/Template%20-%20Fighting%20Style.md) |
| A spell | [Spell](5-Resources/Homebrew%20Templates%201/Template%20-%20Spell.md) |
| A monster or companion | [Monster / Bestiary](5-Resources/Homebrew%20Templates%201/Template%20-%20Monster.md) |
| Equipment | [Weapon](5-Resources/Homebrew%20Templates%201/Template%20-%20Weapon.md) · [Armour](5-Resources/Homebrew%20Templates%201/Template%20-%20Armour.md) · [Shield](5-Resources/Homebrew%20Templates%201/Template%20-%20Shield.md) · [Item](5-Resources/Homebrew%20Templates%201/Template%20-%20Item.md) · [Consumable](5-Resources/Homebrew%20Templates%201/Template%20-%20Consumable.md) · [Container](5-Resources/Homebrew%20Templates%201/Template%20-%20Container.md) · [Tool](5-Resources/Homebrew%20Templates%201/Template%20-%20Tool.md) |
| A feature or reference note | [Feature](5-Resources/Homebrew%20Templates%201/Template%20-%20Feature.md) · [Rules Reference](5-Resources/Homebrew%20Templates%201/Template%20-%20Rules%20Reference.md) |

## 2. Make a copy and fill it in

Keep the blank template for next time. Make a copy and give it your homebrew's name, such as **Frost Lance**.

Replace the words in square brackets. For example:

- `[Spell name]` becomes `Frost Lance`.
- `[Casting time]` becomes `1 Action`.
- `[Damage dice]` becomes `2d6`.

Keep the headings and labels already in the template. Fill in any tables you need. If a section says **Optional** and does not apply, delete the whole section, including its table. Remove all leftover instructions before using the note.

The Properties at the top identify the note's type and rules version. Keep the supplied tags; change only the words in square brackets. You do not need to add a separate Class, Spell or Item tag.

## 3. Describe what it does

Write the rule as you would expect to read it in a D&D book. Include:

- When you can use it: an Action, Bonus Action, Reaction, or a particular event.
- Who it affects and how far away they can be.
- Any attack roll or saving throw.
- What happens, including damage, healing, temporary hit points or conditions.
- How long it lasts and how often you can use it.

For example: **“As a Bonus Action, you gain temporary hit points equal to your Proficiency Bonus.”**

If it has limited uses, also say when they return: **“You can use this feature twice. You regain all expended uses when you finish a Long Rest.”**

If it improves later, say which level and what changes. If it offers a choice, list the options. Delete these examples unless they are actually your rule.

Write background stories and flavour text for the reader. They don't add rules to the sheet, and a note doesn't need any special code beyond the Properties and sections already in the template.

## 4. Put the finished note with your homebrew

Keep finished notes separate from these blank templates. Put them in a folder of your choice, then add that folder under **Notes library** in the character-sheet settings. You can use numbered folders to keep a book's order.

| Your note | Folder |
| --- | --- |
| Class or subclass | `classes` |
| Species | `races` |
| Background | `backgrounds` |
| Feat | `feats` |
| Eldritch Invocation or Fighting Style | `optional-features` |
| Spell | `spells` |
| Any equipment | `items` |
| Monster or companion | `bestiary` |

These folder names are suggestions, not requirements. The note's Properties tell the sheet what it is; your folders are just for organising it.

**Feature notes:** put the feature's rules inside the class, subclass, species or background that gives it. A separate Feature note is useful for writing, but will not add itself to a character. You can also add a Feature directly on the sheet and set it up in Properties.

**Reference notes** are for reading, not for adding bonuses or abilities.

## 5. Add it to a character and try it

Add it in the same place you normally choose that kind of thing: **Build** for character options, **Spells** for spells, or **Inventory** for equipment.

For a creature, use **Extras → Companions & Creatures** and search for its name.

Try it on a spare character first. Check the rolls, effects and number of uses. If something is missing, open its **Properties** on the sheet to add or correct it. Not every rule can be filled in automatically.

If you change a note that a character already uses, save a backup and use **Refresh Rules** on that character. Check the result before playing. Avoid renaming the note after adding it to characters.

## Help with particular templates

<details>
<summary>Monsters and companions</summary>

Use the same creature name at the top and beside `name:`. Change the starting numbers to suit your creature. The six ability scores are labelled Strength through Charisma; the saving throw and skill numbers are their total bonuses, not their ability scores.

Keep the labels, quotation marks and spaces at the start of each line. Write inside the quotation marks; if you need a quote within a description, use single quotes. To add another trait or action, copy its `name` and `desc` lines together. Delete optional sections you do not need, including their heading and indented lines.

When your copy is ready, change `statblock: false` at the top to `statblock: inline`. Leave it as `false` in the blank template so Fantasy Statblocks does not add the unfinished template to your bestiary.

Put the finished note in your homebrew `bestiary` folder, not here among the blank templates. Add it to Fantasy Statblocks' bestiary for the full display; the character sheet can also show a simple preview. **Extras** keeps a creature reference and your notes—it does not add the creature's abilities to your character or manage its turns.

</details>

<details>
<summary>Spells: level, school and class</summary>

At the top, replace the spell-level blank with `cantrip`, or a number from `1` to `9`. Replace the class blank with a class name in small letters, such as `wizard`. For a name with spaces, join the words with dashes.

Below the spell's name, write its level and school: `1st-level, Evocation`, for example. For a cantrip, write `Evocation cantrip`.

Listing a class here means that class can choose the spell; it does not give every character the spell for free. Copy the class line at the top if the spell belongs to more than one class list.

For concentration, write a duration such as `Concentration, up to 1 minute`. Delete **At Higher Levels** if nothing changes when using a higher spell slot. For a cantrip, use that section for its level improvements instead.

</details>

<details>
<summary>Items: type, rarity and attunement</summary>

The blanks at the top use these choices:

- Weapon: `simple` or `martial`, then `melee` or `ranged`.
- Armour: `light`, `medium` or `heavy`. Put the armour's AC in its box without adding Dexterity.
- Other items: `gear` for ordinary equipment, or `wondrous` for a magic item.
- Rarity: `none`, `common`, `uncommon`, `rare`, `very-rare`, `legendary` or `artifact`.
- Tools: `artisans-tools`, `gaming-set`, `instrument` or `tool`.

For an item that needs attunement, include `(requires attunement)` beside its type. For a shield, enter the AC it adds, not your character's total AC.

A container's **Includes** section lists things that come inside it. Delete that section for an empty bag. If contents are listed, Weight is the weight of the full pack.

</details>

<details>
<summary>Classes, subclasses and Fighting Styles</summary>

In a class, write each feature beneath its own level heading. Copy the feature section to add more. Keep the heading style, including `(Level 3)`, so the feature arrives at the right level.

Both tables have rows for levels 1–20. **Keep only the one you need:** the first for a class without spells, the second for a spellcaster. Fill in the features at each level, using the same names as their headings below. In the spell table, choose `Spells Known` or `Prepared Spells`, fill in each level's numbers and put `0` where none are available. Delete rows beyond the class's maximum level.

These are ordinary editable tables. Keep their column headings so the sheet knows what the numbers mean. A number in a progression table does not, by itself, create a pool of uses: describe how a feature spends and regains its uses in its rules.

For Warlock-style Pact Magic, the spell columns are `Cantrips Known`, `Spells Known`, `Spell Slots` and `Slot Level`, rather than separate columns for each spell level. Name its feature `Pact Magic` and state its spellcasting ability and Short Rest recovery. Other unusual spellcasting may need help setting up.

For a subclass, fill in the parent class's name, its note location, and the class feature that lets you choose a subclass. The link starts with `./` for a class in the same folder; use `../` to go up a folder. Check that the link opens the right class rather than guessing its filename.

For Fighting Styles, the class choice at the top is `fs-b` for Bard, `fs-f` for Fighter, `fs-p` for Paladin or `fs-r` for Ranger. These are added to that class's existing Fighting Style choices.

</details>

<details>
<summary>Linking a feat, spell or item to another note</summary>

Some blanks ask for another note's location. Use its location within the vault, including its folders—for example, `3-Mechanics/Homebrew/5etools/feats/keen-eye`. The template already adds `.md`. Keep the brackets and parentheses around the link.

For a granted spell, say whether the character learns it, always has it prepared, or can cast it for free a certain number of times. These are different benefits. Include its casting ability and any level requirement.

If the sheet asks you to confirm a homebrew feat's type, choose the type you intended, such as Origin or General. If needed, use **Add manually**, then finish its Properties.

</details>

<details>
<summary>Using 2014 rules</summary>

These templates start with 2024 rules. For a 2014 note, change `homebrew-2024` at the top to `homebrew-2014`, and change `(2024)` on the Source line to `(2014)`.

Then write the 2014 version of the rules. A feat or invocation may still ask you to confirm its edition or type.

</details>
