---
cssclasses:
  - dnd-sheet
  - mobile-page-abilities
  - tab-actions
character_name: test
class: Barbarian
level: 5
race: Dragonborn
player: ""
armor_class: 10
hp_current: 40
hp_max: 40
temp_hp: 0
dmg_amount: 0
temp_hp_input: 0
new_condition_name: ""
heroic_inspiration: false
death_save_success_1: false
death_save_success_2: false
death_save_success_3: false
death_save_fail_1: false
death_save_fail_2: false
death_save_fail_3: false
tags:
  - Player
data_id: 7e42619a
ac: 10
hp: 40
current-hp: 40
modifier: 0
mobile_page: abilities
cover: player.png
---

# test

```mobile-nav-tracker
```

> [!row]
>
>> [!charinfo] Overview
>>
>> ```overview-tracker
>> ```
>
>> [!combat] Combat Values
>>
>>> [!ministat] Armor Class
>>> <span class="ministat-value">`VIEW[{armor_class}][text]`</span>
>>
>>> [!ministat] Initiative
>>> ```initiative-tracker
>>> ```
>>
>>> [!ministat] Speed
>>> ```speed-tracker
>>> ```
>
>> [!hp] Hit Points
>>
>> ```hp-tracker
>> ```

> [!row]
>
>> [!defenses] Defenses
>>
>> ```defenses-tracker
>> ```
>
>> [!conditions] Conditions
>>
>> ```conditions-tracker
>> ```

> [!row]
>
>> [!stat] STR
>> ```stat-tracker
>> str
>> ```
>
>> [!stat] DEX
>> ```stat-tracker
>> dex
>> ```
>
>> [!stat] CON
>> ```stat-tracker
>> con
>> ```
>
>> [!stat] INT
>> ```stat-tracker
>> int
>> ```
>
>> [!stat] WIS
>> ```stat-tracker
>> wis
>> ```
>
>> [!stat] CHA
>> ```stat-tracker
>> cha
>> ```


> [!row]
>
>> [!colstack]
>>
>>> [!saves] Saving Throws
>>>
>>> ```saves-tracker
>>> ```
>>
>>> [!senses] Senses
>>>
>>> ```senses-tracker
>>> ```
>>
>>> [!profbonus] Proficiency Bonus
>>>
>>> ```profbonus-tracker
>>> ```
>
>> [!skills] Skills
>>
>> ```skills-tracker
>> ```
>
>> [!details] Character Details
>>
>> ```meta-bind-button
>> label: "Actions"
>> style: "default"
>> hidden: true
>> id: "tab-actions-btn"
>> actions:
>>   - type: inlineJS
>>     code: |-
>>       const file = app.workspace.getActiveFile();
>>       await app.fileManager.processFrontMatter(file, (fm) => {
>>         const classes = new Set(fm.cssclasses || ["dnd-sheet"]);
>>         for (const c of [...classes]) { if (c.startsWith("tab-")) classes.delete(c); }
>>         classes.add("tab-actions");
>>         fm.cssclasses = Array.from(classes);
>>       });
>> ```
>>
>> ```meta-bind-button
>> label: "Spells"
>> style: "default"
>> hidden: true
>> id: "tab-spells-btn"
>> actions:
>>   - type: inlineJS
>>     code: |-
>>       const file = app.workspace.getActiveFile();
>>       await app.fileManager.processFrontMatter(file, (fm) => {
>>         const classes = new Set(fm.cssclasses || ["dnd-sheet"]);
>>         for (const c of [...classes]) { if (c.startsWith("tab-")) classes.delete(c); }
>>         classes.add("tab-spells");
>>         fm.cssclasses = Array.from(classes);
>>       });
>> ```
>>
>> ```meta-bind-button
>> label: "Inventory"
>> style: "default"
>> hidden: true
>> id: "tab-inventory-btn"
>> actions:
>>   - type: inlineJS
>>     code: |-
>>       const file = app.workspace.getActiveFile();
>>       await app.fileManager.processFrontMatter(file, (fm) => {
>>         const classes = new Set(fm.cssclasses || ["dnd-sheet"]);
>>         for (const c of [...classes]) { if (c.startsWith("tab-")) classes.delete(c); }
>>         classes.add("tab-inventory");
>>         fm.cssclasses = Array.from(classes);
>>       });
>> ```
>>
>> ```meta-bind-button
>> label: "Features"
>> style: "default"
>> hidden: true
>> id: "tab-features-btn"
>> actions:
>>   - type: inlineJS
>>     code: |-
>>       const file = app.workspace.getActiveFile();
>>       await app.fileManager.processFrontMatter(file, (fm) => {
>>         const classes = new Set(fm.cssclasses || ["dnd-sheet"]);
>>         for (const c of [...classes]) { if (c.startsWith("tab-")) classes.delete(c); }
>>         classes.add("tab-features");
>>         fm.cssclasses = Array.from(classes);
>>       });
>> ```
>>
>> ```meta-bind-button
>> label: "Training"
>> style: "default"
>> hidden: true
>> id: "tab-training-btn"
>> actions:
>>   - type: inlineJS
>>     code: |-
>>       const file = app.workspace.getActiveFile();
>>       await app.fileManager.processFrontMatter(file, (fm) => {
>>         const classes = new Set(fm.cssclasses || ["dnd-sheet"]);
>>         for (const c of [...classes]) { if (c.startsWith("tab-")) classes.delete(c); }
>>         classes.add("tab-training");
>>         fm.cssclasses = Array.from(classes);
>>       });
>> ```
>>
>> ```meta-bind-button
>> label: "Background"
>> style: "default"
>> hidden: true
>> id: "tab-background-btn"
>> actions:
>>   - type: inlineJS
>>     code: |-
>>       const file = app.workspace.getActiveFile();
>>       await app.fileManager.processFrontMatter(file, (fm) => {
>>         const classes = new Set(fm.cssclasses || ["dnd-sheet"]);
>>         for (const c of [...classes]) { if (c.startsWith("tab-")) classes.delete(c); }
>>         classes.add("tab-background");
>>         fm.cssclasses = Array.from(classes);
>>       });
>> ```
>>
>> ```meta-bind-button
>> label: "Notes"
>> style: "default"
>> hidden: true
>> id: "tab-notes-btn"
>> actions:
>>   - type: inlineJS
>>     code: |-
>>       const file = app.workspace.getActiveFile();
>>       await app.fileManager.processFrontMatter(file, (fm) => {
>>         const classes = new Set(fm.cssclasses || ["dnd-sheet"]);
>>         for (const c of [...classes]) { if (c.startsWith("tab-")) classes.delete(c); }
>>         classes.add("tab-notes");
>>         fm.cssclasses = Array.from(classes);
>>       });
>> ```
>>
>> ```meta-bind-button
>> label: "Creatures"
>> style: "default"
>> hidden: true
>> id: "tab-creatures-btn"
>> actions:
>>   - type: inlineJS
>>     code: |-
>>       const file = app.workspace.getActiveFile();
>>       await app.fileManager.processFrontMatter(file, (fm) => {
>>         const classes = new Set(fm.cssclasses || ["dnd-sheet"]);
>>         for (const c of [...classes]) { if (c.startsWith("tab-")) classes.delete(c); }
>>         classes.add("tab-creatures");
>>         fm.cssclasses = Array.from(classes);
>>       });
>> ```
>>
>> `BUTTON[tab-actions-btn, tab-spells-btn, tab-inventory-btn, tab-features-btn, tab-training-btn, tab-background-btn, tab-notes-btn, tab-creatures-btn]`
>>
>> <div class="tab-panel actions-panel">
>>
>> ```actions-tracker
>> ```
>>
>> </div>
>>
>> <div class="tab-panel spells-panel">
>>
>> ```spells-tracker
>> ```
>>
>> </div>
>>
>> <div class="tab-panel inventory-panel">
>>
>> ```inventory-tracker
>> ```
>>
>> </div>
>>
>> <div class="tab-panel features-panel">
>>
>> ```features-tracker
>> ```
>>
>> </div>
>>
>> <div class="tab-panel training-panel">
>>
>> ```training-tracker
>> ```
>>
>> </div>
>>
>> <div class="tab-panel background-panel">
>>
>> ```background-tracker
>> ```
>>
>> </div>
>>
>> <div class="tab-panel notes-panel">
>>
>> ```notes-tracker
>> ```
>>
>> </div>
>>
>> <div class="tab-panel creatures-panel">
>>
>> ```creatures-tracker
>> ```
>>
>> </div>

---

# Backstory
Write the character's backstory here.

# DnD Beyond
<iframe src="" allow="fullscreen" allowfullscreen="" style="height: 100%; width: 100%; aspect-ratio: 1 / 1;"></iframe>

# Life Events
- 

# Cíle
- 

# Plány DM
- 
