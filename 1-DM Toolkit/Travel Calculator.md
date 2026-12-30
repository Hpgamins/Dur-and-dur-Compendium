---
obsidianUIMode: preview
obsidianEditingMode: source
BaseSpeed: 30
SpeedMultiplier: 1
AdditionalBonus: 0
Encumbered: false
HorseshoesofSpeed: false
HoursPerDay: 8
MinutesPerMile: 20
ExhaustionLevel: 0
TravelDistance: 700
varMins: 60
ShipCostPerM: 100
MessengerCostPerM: 7
CoachCost: 3
CoachCostPerM: 8
DangerLevel: 1.5
FamiliarRoute: true
PartyMembers: 5
LifestyleCostSP: 10
IncludeMeals: true
TravelCalc: 20
TravelModel: 0
RulesEdition: 2014
VesselTravel: false
DailyDistance: 24
ManualSpeed: 0
cssclasses:
  - codex-travel-calculator
TransportFareRates: {}
TransportFareWaivers: {}
JourneyExtraCostGP: 0
MountHireModes: {}
MountHireRates: {}
MountHireCounts: {}
MountFeedModes: {}
MountFeedRates: {}
MountStablingModes: {}
MountStablingRates: {}
MountStablingNights: {}
MountPlan: roster
PartyMounts: []
AnyoneOnFoot: false
WalkingSpeed: 30
JourneyTransport: party
PartyMovementVersion: 1
---

# Travel Calculator

[[1-DM Toolkit/0-Home|Home]] · [[1-DM Toolkit/1-DM Toolkit|DM Toolkit]]

Set the distance, travellers and pace, then add any mounts. The party estimate automatically follows the **slowest travelling mount or walker**. Tick **Anyone on foot** when some travellers walk. With no mounts listed, walking is used automatically.

| Journey | Your plan |
| --- | --- |
| Distance · miles | `INPUT[number:TravelDistance]` |
| Travellers | `INPUT[number:PartyMembers]` |
| Pace | `INPUT[inlineSelect(option(1.5, Slow), option(1, Normal), option(0.75, Fast)):SpeedMultiplier]` |
| Anyone on foot | `INPUT[toggle:AnyoneOnFoot]` |

<p class="codex-travel-active-method"></p>

```dataviewjs
await dv.view("5-Resources/z_Templates/DataviewViews/travel-calculator-controls");
```

<div class="codex-travel-mount-roster"></div>

## Journey estimate

| Result | Estimate |
| --- | --- |
| **Pace set by** | <span class="codex-travel-party-limiter">Calculating…</span> |
| **Journey duration** | <span class="codex-travel-duration">Calculating…</span> |
| **Distance each day** | <span class="codex-travel-daily-distance">Calculating…</span> |
| **Journey budget** | <span class="codex-travel-budget">Calculating…</span><span class="codex-travel-cost-breakdown"></span> |

<p class="codex-travel-arrival"></p>

Use the adventure’s stated journey times when provided. These are **DM travel estimates**; the party budget assumes everyone travels together.

> [!info]- Mount comparison · scouting ahead
> <span class="codex-travel-mount-comparison"></span>
>
> | Travelling separately | Estimate |
> | --- | --- |
> | **Slowest mount** | <span class="codex-travel-slowest-mount"></span> |
> | **Fastest mount** | <span class="codex-travel-fastest-mount"></span> |
>
> Uses this journey’s distance, chosen pace and daily hours. These individual estimates help when a rider scouts ahead; they do not change the main party time or budget. A flying mount uses **Ground** until its roster entry is set to **Flying**. The DM determines whether the route supports that movement.

> [!info]- Other transport & adjustments
> Keep **Party (automatic)** for walking or mounted travel. Choose a ship, coach, magical transport or custom speed here when needed; the roster’s hire and care costs are still included for the journey days.
>
> | Adjustment | Setting |
> | --- | --- |
> | Transport | <span class="codex-travel-by"></span> |
> | Hours each day | `INPUT[number:HoursPerDay]` |
> | Walking Speed · ft | `INPUT[number:WalkingSpeed]` |
> | Custom Speed · ft | `INPUT[number:ManualSpeed]` |
> | Exhaustion rules edition | `INPUT[inlineSelect(option(2014, 2014), option(2024, 2024)):RulesEdition]` |
> | Additional speed · ft | `INPUT[number:AdditionalBonus]` |
> | Exhaustion level | `INPUT[inlineSelect(option(0, 0), option(1, 1), option(2, 2), option(3, 3), option(4, 4), option(5, 5), option(6, 6)):ExhaustionLevel]` |
> | Apply −10 ft encumbrance adjustment | `INPUT[toggle:Encumbered]` |
> | Horseshoes of Speed · roster mounts | `INPUT[toggle:HorseshoesofSpeed]` |
>
> **Walking Speed** is the slowest walker’s Speed; 30 ft is the default. Conditions and speed bonuses apply to the travelling creatures as a group; Horseshoes of Speed apply to roster mounts. Vessels use their own speed. Changing transport fills in its daily hours; editing the roster keeps your chosen hours.
>
> Extended travel: `VIEW[{VesselTravel} ? "Use the vessel’s crew and rest requirements." : ({RulesEdition} == 2014 ? ({HoursPerDay} > 8 ? "Beyond 8 hours: Con save after each extra hour. DC 11 at hour 9, DC 12 at hour 10, and so on; failure adds 1 Exhaustion." : "Up to 8 hours scheduled; no forced-march checks added.") : "Apply your adventure’s extended-travel and rest rules.")]`

> [!info]- Journey costs
> <span class="codex-travel-fare-context"></span>
>
> | Budget setting | Value |
> | --- | --- |
> | Selected fare / hire rate | <span class="codex-travel-fare-rate"></span> |
> | Own transport / free passage | <span class="codex-travel-fare-waiver"></span> |
> | Include daily living costs | `INPUT[toggle:IncludeMeals]` |
> | Living cost · sp per person/day | `INPUT[inlineSelect(option(0, Wretched · 0), option(1, Squalid · 1), option(2, Poor · 2), option(10, Modest · 10), option(20, Comfortable · 20), option(40, Wealthy · 40), option(100, Aristocratic · 100)):LifestyleCostSP]` |
> | Other journey costs · gp for the whole party | `INPUT[number:JourneyExtraCostGP]` |
> | Price multiplier · hire / fares / messenger | `INPUT[number:DangerLevel]` |
> | Familiar-route discount · −0.5 from multiplier | `INPUT[toggle:FamiliarRoute]` |
>
> **Mounts:** add each type to the roster and enter **Owned** and **Hired** counts. Only hired animals pay hire. All animals receive the selected feed and stabling charges. Separate groups of the same type can keep different agreements. Counts stay as entered when traveller count changes.
>
> Expand a group’s **Rates & care** to edit hire, feed and stabling prices. Defaults fill in automatically; **Use default** or clearing a rate restores the suggestion. **0** records a free rate. Choose the included/no-charge options for care covered by a hire or stable package.
>
> > [!info]- How mount costs are counted
> > Hire uses **hired count × daily hire rate × started party travel days**, then the hire/fare multiplier. Feed uses **all animals × feed rate × started party travel days**. Stabling uses **all animals × stabling rate × paid nights**.
> >
> > Stabling starts as **Camp / already covered**, with no charge. **Pay at overnight stops** uses party travel days minus one; **Set paid nights** can include the arrival night or another quoted stay. Turn off separate feed charges if stabling includes feed. Care rates are separate from the hire/fare multiplier and travellers’ living expenses. The DM decides whether foraging or suitable stables are available.
>
> Living costs use each started travel day. **Other journey costs** can include a vehicle hire, crew, toll or spell cost for the whole trip; this amount stays until you edit it. City coach quotes use a flat fare without a daily living-cost budget.
>
> > [!info]- Daily mount defaults · hire, feed & stabling
> > Prices are **GP per mount/day** (stabling per paid overnight stay), editable for your table. Hire prices and exotic care prices are suggested campaign defaults. Ordinary feed **0.05 gp (5 cp)** and stabling **0.5 gp (5 sp)** use the equipment table. Exotic diet and suitable facilities need the DM’s judgement; these estimates do not guarantee availability.
> >
> > | Mount | Hire | Feed | Stabling |
> > | --- | ---: | ---: | ---: |
> > | Camel | 1 | 0.05 | 0.5 |
> > | Donkey | 0.2 | 0.05 | 0.5 |
> > | Mule | 0.2 | 0.05 | 0.5 |
> > | Draft Horse | 1 | 0.05 | 0.5 |
> > | Elephant | 10 | 0.5 | 5 |
> > | Mastiff | 0.5 | 0.05 | 0.5 |
> > | Moorbounder | 10 | 1 | 3 |
> > | Pony | 0.5 | 0.05 | 0.5 |
> > | Rhinoceros | 15 | 0.5 | 5 |
> > | Riding Horse | 2 | 0.05 | 0.5 |
> > | Saber-Toothed Tiger | 15 | 1 | 3 |
> > | Warhorse | 10 | 0.05 | 0.5 |
> > | Griffon | 25 | 2 | 5 |
> > | Hippogriff | 20 | 1 | 3 |
> > | Pegasus | 50 | 0.1 | 2 |
> > | Peryton | 25 | 1 | 3 |
> > | Unicorn | 100 | 0.1 | 2 |
>
> > [!info]- Messenger quote · separate from the journey budget
> > Messenger rate · cp per mile: `INPUT[number:MessengerCostPerM]`
> >
> > **Quote:** <span class="codex-travel-messenger-quote"></span>
> >
> > Uses the journey distance and fare multiplier. This quote is separate from the party’s journey budget.

> [!info]- Show a journey time in another note
> **Current conversion:** `VIEW[round({TravelCalc}, 2)]` minutes per mile. This is saved automatically for other notes.
>
> Copy this line and replace **88** with that route’s distance in miles. It uses the current settings saved in this calculator.
>
> ```
> `VIEW[{Travel Calculator#TravelCalc} > 0 ? round((88 * {Travel Calculator#TravelCalc}) / 60 / {Travel Calculator#HoursPerDay}, 1) : "—"]`
> ```

> [!info]- Sources & calculation method
> [[SRD 5.2.1 - 2024/5.2.1 Rules/05 Equipment#Tack, Harness, and Drawn Vehicles|Feed & stabling rates]] · [[09 Adventuring#Travel Pace|2014 travel rules]] · [[SRD 5.2.1 - 2024/5.2.1 Rules/01 Playing the Game#Travel Pace|2024 travel rules]]
>
> **Automatic party travel is a DM estimate.** It uses the slowest selected movement Speed among the travelling mounts and any walkers. A 30 ft Speed gives the ordinary 8-hour pace distances of 18 / 24 / 30 miles; the estimate scales those distances by the limiting Speed ÷ 30. Shorter days scale proportionally; hours beyond 8 use the pace table’s hourly distances, scaled the same way. This approximation is also used for the individual mount comparisons. It is not a replacement for the published mount, gallop, terrain or adventure-specific travel rules.
>
> A roster entry uses its ground Speed by default. **Flying** uses its listed flying Speed; walkers and ground mounts still limit a mixed party. The fastest and slowest mount results use the same distance, pace, conditions and daily hours as the party, and do not recalculate the main budget for a split party.
>
> Other transports retain their own calculation: ships use Speed ÷ 10 miles/hour without a walking-pace modifier; flying/magical/custom transports use Speed ÷ 10 with the selected pace. Default daily hours are 8 for party travel, rowboats and keelboats, and 24 for crewed ships and powered vehicles. The 24-hour setting assumes a rotating crew. The rules edition changes Exhaustion effects. Terrain, rests and actual travel conditions require the DM’s judgement.
>
> Pricing totals roster hire, feed and stabling with any separate passenger fare, daily living costs and extra journey costs. Hire prices and exotic care rates are suggested DM campaign defaults; ordinary feed and stabling use the equipment table. The equal-share figure divides the total by traveller count.
>
> Calculator layout and estimates adapted by The DM’s Codex.
>
> This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the Coast LLC and available at https://dnd.wizards.com/resources/systems-reference-document. The SRD 5.1 is licensed under the Creative Commons Attribution 4.0 International License available at https://creativecommons.org/licenses/by/4.0/legalcode.
>
> This work includes material from the System Reference Document 5.2.1 (“SRD 5.2.1”) by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.
>
