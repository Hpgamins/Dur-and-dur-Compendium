const sourcePath = "1-DM Toolkit/Travel Calculator.md";
const choices = [
  {
    "value": 30.001,
    "label": "Walking",
    "kind": "overland",
    "group": "Walking",
    "description": "Walking",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 50.001,
    "label": "Camel",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "camel",
    "defaultHireGP": 1,
    "defaultFeedGP": 0.05,
    "defaultStablingGP": 0.5,
    "careSuggested": false
  },
  {
    "value": 40.001,
    "label": "Donkey",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "donkey",
    "defaultHireGP": 0.2,
    "defaultFeedGP": 0.05,
    "defaultStablingGP": 0.5,
    "careSuggested": false
  },
  {
    "value": 40.002,
    "label": "Mule",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "mule",
    "defaultHireGP": 0.2,
    "defaultFeedGP": 0.05,
    "defaultStablingGP": 0.5,
    "careSuggested": false
  },
  {
    "value": 40.003,
    "label": "Draft Horse",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "draft-horse",
    "defaultHireGP": 1,
    "defaultFeedGP": 0.05,
    "defaultStablingGP": 0.5,
    "careSuggested": false
  },
  {
    "value": 40.004,
    "label": "Elephant",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "elephant",
    "defaultHireGP": 10,
    "defaultFeedGP": 0.5,
    "defaultStablingGP": 5,
    "careSuggested": true
  },
  {
    "value": 40.005,
    "label": "Mastiff",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "mastiff",
    "defaultHireGP": 0.5,
    "defaultFeedGP": 0.05,
    "defaultStablingGP": 0.5,
    "careSuggested": false
  },
  {
    "value": 40.006,
    "label": "Moorbounder",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "moorbounder",
    "defaultHireGP": 10,
    "defaultFeedGP": 1,
    "defaultStablingGP": 3,
    "careSuggested": true
  },
  {
    "value": 40.007,
    "label": "Pony",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "pony",
    "defaultHireGP": 0.5,
    "defaultFeedGP": 0.05,
    "defaultStablingGP": 0.5,
    "careSuggested": false
  },
  {
    "value": 40.008,
    "label": "Rhinoceros",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "rhinoceros",
    "defaultHireGP": 15,
    "defaultFeedGP": 0.5,
    "defaultStablingGP": 5,
    "careSuggested": true
  },
  {
    "value": 60.001,
    "label": "Riding Horse",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "riding-horse",
    "defaultHireGP": 2,
    "defaultFeedGP": 0.05,
    "defaultStablingGP": 0.5,
    "careSuggested": false
  },
  {
    "value": 40.009,
    "label": "Saber-Toothed Tiger",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "saber-toothed-tiger",
    "defaultHireGP": 15,
    "defaultFeedGP": 1,
    "defaultStablingGP": 3,
    "careSuggested": true
  },
  {
    "value": 60.002,
    "label": "Warhorse",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "warhorse",
    "defaultHireGP": 10,
    "defaultFeedGP": 0.05,
    "defaultStablingGP": 0.5,
    "careSuggested": false
  },
  {
    "value": 20.001,
    "label": "Griffon [walking]",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "griffon",
    "defaultHireGP": 25,
    "defaultFeedGP": 2,
    "defaultStablingGP": 5,
    "careSuggested": true
  },
  {
    "value": 40.01,
    "label": "Hippogriff [walking]",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "hippogriff",
    "defaultHireGP": 20,
    "defaultFeedGP": 1,
    "defaultStablingGP": 3,
    "careSuggested": true
  },
  {
    "value": 60.004,
    "label": "Pegasus [walking]",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "pegasus",
    "defaultHireGP": 50,
    "defaultFeedGP": 0.1,
    "defaultStablingGP": 2,
    "careSuggested": true
  },
  {
    "value": 20.002,
    "label": "Peryton [walking]",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "peryton",
    "defaultHireGP": 25,
    "defaultFeedGP": 1,
    "defaultStablingGP": 3,
    "careSuggested": true
  },
  {
    "value": 50.002,
    "label": "Unicorn",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "unicorn",
    "defaultHireGP": 100,
    "defaultFeedGP": 0.1,
    "defaultStablingGP": 2,
    "careSuggested": true
  },
  {
    "value": 30.004,
    "label": "Cart pulled by Horses",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 30.005,
    "label": "Cart pulled by PCs",
    "kind": "overland",
    "group": "Land mounts & wagons",
    "description": "Land travel",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 30.007,
    "label": "Coach (hired)",
    "kind": "overland",
    "group": "Hired ground transport",
    "description": "Hired coach",
    "dailyHours": 8,
    "fareType": "coach"
  },
  {
    "value": 30.008,
    "label": "City coach (hired)",
    "kind": "overland",
    "group": "Hired ground transport",
    "description": "City coach",
    "dailyHours": 8,
    "fareType": "city"
  },
  {
    "value": 80.001,
    "label": "Griffon [flying]",
    "kind": "speed",
    "group": "Flying mounts",
    "description": "Flying mount",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "griffon",
    "defaultHireGP": 25,
    "defaultFeedGP": 2,
    "defaultStablingGP": 5,
    "careSuggested": true
  },
  {
    "value": 60.003,
    "label": "Hippogriff [flying]",
    "kind": "speed",
    "group": "Flying mounts",
    "description": "Flying mount",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "hippogriff",
    "defaultHireGP": 20,
    "defaultFeedGP": 1,
    "defaultStablingGP": 3,
    "careSuggested": true
  },
  {
    "value": 90.001,
    "label": "Pegasus [flying]",
    "kind": "speed",
    "group": "Flying mounts",
    "description": "Flying mount",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "pegasus",
    "defaultHireGP": 50,
    "defaultFeedGP": 0.1,
    "defaultStablingGP": 2,
    "careSuggested": true
  },
  {
    "value": 60.005,
    "label": "Peryton [flying]",
    "kind": "speed",
    "group": "Flying mounts",
    "description": "Flying mount",
    "dailyHours": 8,
    "fareType": "mount",
    "mountKey": "peryton",
    "defaultHireGP": 25,
    "defaultFeedGP": 1,
    "defaultStablingGP": 3,
    "careSuggested": true
  },
  {
    "value": 50.004,
    "label": "Broom of Flying",
    "kind": "speed",
    "group": "Magical travel",
    "description": "Magical movement",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 30.002,
    "label": "Broom of Flying [over 200 lbs]",
    "kind": "speed",
    "group": "Magical travel",
    "description": "Magical movement",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 80.002,
    "label": "Carpet of Flying [3ft x 5ft]",
    "kind": "speed",
    "group": "Magical travel",
    "description": "Magical movement",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 60.007,
    "label": "Carpet of Flying [4ft x 6ft]",
    "kind": "speed",
    "group": "Magical travel",
    "description": "Magical movement",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 40.011,
    "label": "Carpet of Flying [5ft x 7ft]",
    "kind": "speed",
    "group": "Magical travel",
    "description": "Magical movement",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 30.003,
    "label": "Carpet of Flying [6ft x 9ft]",
    "kind": "speed",
    "group": "Magical travel",
    "description": "Magical movement",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 300.001,
    "label": "Wind Walk",
    "kind": "speed",
    "group": "Magical travel",
    "description": "Magical movement",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 50.005,
    "label": "Cauldron of Flying",
    "kind": "speed",
    "group": "Magical travel",
    "description": "Magical movement",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 40.012,
    "label": "PHB Galley",
    "kind": "vessel",
    "group": "Ships & boats",
    "description": "Ship / boat",
    "dailyHours": 24,
    "fareType": "ship"
  },
  {
    "value": 10.001,
    "label": "PHB Keelboat",
    "kind": "vessel",
    "group": "Ships & boats",
    "description": "Ship / boat",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 30.006,
    "label": "PHB Longship",
    "kind": "vessel",
    "group": "Ships & boats",
    "description": "Ship / boat",
    "dailyHours": 24,
    "fareType": "ship"
  },
  {
    "value": 15.001,
    "label": "PHB Rowboat",
    "kind": "vessel",
    "group": "Ships & boats",
    "description": "Ship / boat",
    "dailyHours": 8,
    "fareType": "none"
  },
  {
    "value": 20.003,
    "label": "PHB Sailing Ship",
    "kind": "vessel",
    "group": "Ships & boats",
    "description": "Ship / boat",
    "dailyHours": 24,
    "fareType": "ship"
  },
  {
    "value": 25.001,
    "label": "PHB Warship",
    "kind": "vessel",
    "group": "Ships & boats",
    "description": "Ship / boat",
    "dailyHours": 24,
    "fareType": "ship"
  },
  {
    "value": 50.006,
    "label": "GOS Sailing Ship",
    "kind": "vessel",
    "group": "Ships & boats",
    "description": "Ship / boat",
    "dailyHours": 24,
    "fareType": "ship"
  },
  {
    "value": 45.001,
    "label": "Acquisitions Inc Battle Balloon",
    "kind": "vessel",
    "group": "Other vehicles",
    "description": "Powered vehicle",
    "dailyHours": 24,
    "fareType": "quote"
  },
  {
    "value": 15.003,
    "label": "Acquisitions Inc Mechanical Beholder",
    "kind": "vessel",
    "group": "Other vehicles",
    "description": "Powered vehicle",
    "dailyHours": 24,
    "fareType": "quote"
  },
  {
    "value": 200.001,
    "label": "Eberron Lyrandar Airship",
    "kind": "vessel",
    "group": "Other vehicles",
    "description": "Powered vehicle",
    "dailyHours": 24,
    "fareType": "quote"
  },
  {
    "value": 100.001,
    "label": "Eberron Lyrandar Galleon",
    "kind": "vessel",
    "group": "Other vehicles",
    "description": "Powered vehicle",
    "dailyHours": 24,
    "fareType": "ship"
  },
  {
    "value": 300.002,
    "label": "Eberron Orien Lightning Rail",
    "kind": "vessel",
    "group": "Other vehicles",
    "description": "Powered vehicle",
    "dailyHours": 24,
    "fareType": "quote"
  },
  {
    "value": 0,
    "label": "Custom speed (enter below)",
    "kind": "custom",
    "group": "Custom",
    "description": "Custom movement",
    "dailyHours": 8,
    "fareType": "none"
  }
];
const preview = dv.container.closest(".markdown-preview-view");
if (!preview) return;
// Reading-view virtualization can remove the view's inline CSS when its section scrolls away.
// Keep one scoped stylesheet for the controls throughout this window's lifetime.
const controlsCSS = await app.vault.adapter.read("5-Resources/z_Templates/DataviewViews/travel-calculator-controls/view.css");
let controlsStyle = document.head.querySelector("style[data-codex-travel-controls]");
if (!controlsStyle) controlsStyle = document.head.createEl("style", {attr:{"data-codex-travel-controls":""}});
if (controlsStyle.textContent !== controlsCSS) controlsStyle.textContent = controlsCSS;
const api = app.plugins.plugins["obsidian-meta-bind-plugin"].api;
const targets = new Map();
const target = key => { if (!targets.has(key)) targets.set(key, api.parseBindTarget(key, sourcePath)); return targets.get(key); };
const read = key => api.getMetadata(target(key));
const write = (key, value) => { if (read(key) !== value) api.setMetadata(target(key), value); };
const stateKey = Symbol.for("codex.travelCalculator.controls");
preview[stateKey]?.stop();
let timer;
const text = (el, value) => { if (el && el.textContent !== value) el.textContent = value; };
const rows = () => [...preview.querySelectorAll("table tr")];
const row = name => rows().find(el => el.cells[0]?.textContent.trim().startsWith(name));
const choiceFor = value => choices.find(c => c.value === Number(value)) ?? {value:Number(value),label:"Saved custom transport",kind:"speed",group:"Custom",description:"Speed-based movement"};
const defaultHours = choice => Number(choice.dailyHours ?? (choice.kind === "vessel" ? 24 : 8));
function syncCalculation(choice) {
  write("TravelModel", choice.kind === "overland" ? 0 : 1);
  write("VesselTravel", choice.kind === "vessel");
}
function availability(name, enabled, reason = "") {
  const el = row(name);
  if (!el) return;
  el.classList.toggle("codex-travel-inactive", !enabled);
  for (const control of el.querySelectorAll("input,select,button")) {
    control.disabled = !enabled;
    control.setAttribute("aria-disabled", String(!enabled));
    control.title = enabled ? "" : reason;
  }
  let hint = el.querySelector(".codex-travel-setting-hint");
  if (!hint && !enabled) hint = el.cells[1]?.createDiv({cls: "codex-travel-setting-hint"});
  if (hint) { text(hint, enabled ? "" : reason); hint.hidden = enabled; }
}
const roundMoney = value => Math.round((value + Number.EPSILON) * 100) / 100;
const money = value => roundMoney(value).toLocaleString(undefined, {maximumFractionDigits:2}) + " gp";
const fareMap = key => { const value=read(key); return value && typeof value === "object" && !Array.isArray(value) ? value : {}; };
function fareProfile(choice) {
  const type=choice.fareType ?? (choice.kind === "vessel" ? "quote" : "none");
  if (type === "mount") {
    const key=choice.mountKey,rates=fareMap("MountHireRates"),counts=fareMap("MountHireCounts");
    const hired=fareMap("MountHireModes")[key] === "hired";
    const raw=rates[key];
    const hasOverride=Object.prototype.hasOwnProperty.call(rates,key) && raw !== null && raw !== "" && typeof raw !== "boolean" && Number.isFinite(Number(raw)) && Number(raw) >= 0;
    const defaultRate=Number(choice.defaultHireGP),hasDefault=Number.isFinite(defaultRate) && defaultRate >= 0;
    const hasQuote=hasOverride || hasDefault,hasCount=Object.prototype.hasOwnProperty.call(counts,key);
    return {type,flat:false,rate:hasOverride ? Number(raw) : hasDefault ? defaultRate : 0,hasQuote,hasOverride,defaultRate,usingDefault:!hasOverride && hasDefault,hired,mountKey:key,count:Number(hasCount ? counts[key] : read("PartyMembers")),hasCount,waived:!hired,living:true,unit:"gp per mount / day"};
  }
  const flat=type === "city";
  const defaultField=type === "ship" ? "ShipCostPerM" : type === "coach" ? "CoachCostPerM" : type === "city" ? "CoachCost" : null;
  const overrides=fareMap("TransportFareRates");
  const stored=Object.prototype.hasOwnProperty.call(overrides,String(choice.value));
  const rate=Math.max(0,Number(stored ? overrides[String(choice.value)] : defaultField ? read(defaultField) : 0) || 0);
  const waived=type === "none" || fareMap("TransportFareWaivers")[String(choice.value)] === true;
  return {type,flat,rate,waived,living:type !== "city",unit:flat ? "cp per traveller / trip" : "cp per traveller / mile"};
}
const mountTypes = [...new Map(choices.filter(c=>c.mountKey).map(c=>[c.mountKey,c])).values()];
const rosterRows = () => Array.isArray(read("PartyMounts")) ? read("PartyMounts") : [];
const mountLabel = choice => choice.label.replace(/ \[(walking|flying)\]$/, "");
function newMountGroup(key,owned=1,hired=0) {
  const group={id:crypto.randomUUID(),mountKey:key,owned,hired,
    feedMode:fareMap("MountFeedModes")[key] === "included" ? "included" : "paid",
    stablingMode:fareMap("MountStablingModes")[key] ?? "camp"};
  for (const [field,map] of [["hireRateGP","MountHireRates"],["feedRateGP","MountFeedRates"],["stablingRateGP","MountStablingRates"],["stablingNights","MountStablingNights"]]) {
    const value=fareMap(map)[key];
    if(value !== undefined && value !== null && value !== "" && typeof value !== "boolean" && Number.isFinite(Number(value)) && Number(value)>=0)group[field]=Number(value);
  }
  return group;
}
function mountGroupCost(group,days,factor) {
  const choice=mountTypes.find(c=>c.mountKey===group?.mountKey),owned=Number(group?.owned),hired=Number(group?.hired),count=owned+hired;
  const rate=(field,fallback)=>{
    const raw=group?.[field],overridden=raw !== undefined && raw !== null && raw !== "";
    const value=overridden ? Number(raw) : fallback;
    return {field,value,defaultValue:fallback,overridden,valid:typeof raw !== "boolean" && Number.isFinite(value) && value>=0};
  };
  const hireRate=rate("hireRateGP",choice?.defaultHireGP ?? 0),feedRate=rate("feedRateGP",choice?.defaultFeedGP ?? .05),stableRate=rate("stablingRateGP",choice?.defaultStablingGP ?? .5);
  const feedMode=group?.feedMode === "included" ? "included" : "paid",stableMode=["overnight","custom"].includes(group?.stablingMode) ? group.stablingMode : "camp";
  const rawNights=group?.stablingNights,customNights=Number(rawNights === undefined ? Math.max(0,days-1) : rawNights);
  const nights=days===0 || stableMode==="camp" ? 0 : stableMode==="overnight" ? Math.max(0,days-1) : customNights;
  const countsValid=Number.isInteger(owned)&&owned>=0&&Number.isInteger(hired)&&hired>=0&&count>0;
  const nightsValid=stableMode!=="custom" || typeof rawNights!=="boolean"&&Number.isInteger(customNights)&&customNights>=0;
  const ratesValid=hireRate.valid&&feedRate.valid&&stableRate.valid;
  const valid=!!choice&&countsValid&&nightsValid&&ratesValid;
  const hire=roundMoney(hired*hireRate.value*days*factor),feed=roundMoney(feedMode==="paid" ? count*feedRate.value*days : 0),stabling=roundMoney(count*stableRate.value*nights);
  const error=!choice ? "Choose a listed mount." : !countsValid ? "Use whole counts of 0 or more, with at least one mount, or remove this group." : !nightsValid ? "Use a whole number of paid nights, 0 or more." : !ratesValid ? "Use non-negative rates." : "";
  return {choice,owned,hired,count,hireRate,feedRate,stableRate,feedMode,stableMode,customNights,nights,valid,error,hire,feed,stabling,total:roundMoney(hire+feed+stabling)};
}
function mountRoster(days,factor) {
  const groups=rosterRows().map(g=>mountGroupCost(g,days,factor));
  const sum=field=>roundMoney(groups.reduce((n,g)=>n+g[field],0));
  return {groups,valid:groups.every(g=>g.valid),hire:sum("hire"),feed:sum("feed"),stabling:sum("stabling"),owned:sum("owned"),hired:sum("hired"),count:sum("count"),nights:sum("nights"),total:sum("total")};
}
function rosterControls(choice,days,factor,roster) {
  const host=preview.querySelector(".codex-travel-mount-roster");if(!host)return;host.hidden=false;
  if(!host.querySelector(".codex-travel-roster-list")){
    host.createEl("h3",{text:"Party mount roster"});
    host.createEl("p",{cls:"codex-travel-setting-hint",text:"Add mounts and their owned/hired counts. The slowest travelling mount or walker sets the party estimate. Leave this empty for walking only."});
    host.createDiv({cls:"codex-travel-roster-list"});
    host.createEl("button",{text:"Add mount group",cls:"codex-travel-roster-add",attr:{type:"button"}});
    host.createEl("p",{cls:"codex-travel-roster-summary"});
  }
  const list=host.querySelector(".codex-travel-roster-list"),rows=rosterRows();
  while(list.children.length>rows.length)list.lastElementChild.remove();
  while(list.children.length<rows.length){
    const card=list.createDiv({cls:"codex-travel-roster-group"}),head=card.createDiv({cls:"codex-travel-roster-head"});
    const select=head.createEl("select",{cls:"dropdown codex-travel-roster-type",attr:{"aria-label":"Mount type"}});
    for(const c of mountTypes)select.createEl("option",{text:mountLabel(c),value:c.mountKey});
    head.createEl("button",{text:"Remove",cls:"codex-travel-roster-remove",attr:{type:"button"}});
    const counts=card.createDiv({cls:"codex-travel-roster-counts"});
    for(const [field,label]of [["owned","Owned"],["hired","Hired"]]){const wrapper=counts.createEl("label",{text:label+" "});wrapper.createEl("input",{cls:"codex-travel-roster-"+field,attr:{type:"number",min:"0",step:"1","aria-label":label+" mounts in this group"}});}
    const movement=counts.createEl("label",{cls:"codex-travel-roster-movement",text:"Move "}).createEl("select",{cls:"dropdown",attr:{"aria-label":"Mount movement"}});
    movement.createEl("option",{text:"Ground",value:"ground"});movement.createEl("option",{text:"Flying",value:"flying"});
    counts.createEl("span",{cls:"codex-travel-roster-total"});
    const details=card.createEl("details"),summary=details.createEl("summary");summary.textContent="Rates & care";
    const table=details.createEl("table"),body=table.createEl("tbody");
    const makeRow=(label,cls)=>{const tr=body.createEl("tr");tr.createEl("td",{text:label});return tr.createEl("td",{cls});};
    for(const[field,label]of [["hireRateGP","Hire · gp/mount/day"],["feedRateGP","Feed · gp/mount/day"],["stablingRateGP","Stabling · gp/mount/night"]]){
      const cell=makeRow(label,"codex-travel-roster-"+field);cell.createEl("input",{attr:{type:"number",min:"0",step:"any","aria-label":label}});cell.createEl("button",{text:"Use default",attr:{type:"button"}});cell.createEl("span",{cls:"codex-travel-fare-unit"});
    }
    const feed=makeRow("Feed","codex-travel-roster-feedMode").createEl("select",{cls:"dropdown",attr:{"aria-label":"Group feed"}});
    for(const[value,text]of [["paid","Buy daily feed"],["included","Included / foraged / no charge"]])feed.createEl("option",{value,text});
    const stable=makeRow("Stabling","codex-travel-roster-stablingMode").createEl("select",{cls:"dropdown",attr:{"aria-label":"Group stabling"}});
    for(const[value,text]of [["camp","Camp / already covered"],["overnight","Pay at overnight stops"],["custom","Set paid nights"]])stable.createEl("option",{value,text});
    makeRow("Paid nights","codex-travel-roster-nights").createEl("input",{attr:{type:"number",min:"0",step:"1","aria-label":"Paid nights for this group"}});
    card.createEl("p",{cls:"codex-travel-roster-breakdown"});
  }
  rows.forEach((group,index)=>{
    const card=list.children[index],cost=roster.groups[index],token=(group.id??index)+":"+group.mountKey;
    const patch=changes=>{const next=rosterRows().map((g,i)=>i===index?{...g,...changes}:g);write("PartyMounts",next);update();};
    const clear=field=>{const next=rosterRows().map((g,i)=>{if(i!==index)return g;const copy={...g};delete copy[field];return copy;});write("PartyMounts",next);update();};
    const select=card.querySelector(".codex-travel-roster-type");
    if(![...select.options].some(o=>o.value===group.mountKey))select.createEl("option",{text:"Choose a listed mount",value:group.mountKey??""});
    select.value=group.mountKey??"";
    select.onchange=()=>{const replacement=newMountGroup(select.value,Number(group.owned),Number(group.hired));replacement.id=group.id??replacement.id;replacement.movement=group.movement==="flying"&&choices.some(c=>c.mountKey===select.value&&c.kind==="speed")?"flying":"ground";replacement.feedMode=cost.feedMode;replacement.stablingMode=cost.stableMode;if(group.stablingNights!==undefined)replacement.stablingNights=group.stablingNights;const next=rosterRows().map((g,i)=>i===index?replacement:g);write("PartyMounts",next);update();};
    card.querySelector(".codex-travel-roster-remove").onclick=()=>{write("PartyMounts",rosterRows().filter((g,i)=>i!==index));update();};
    const setInput=(input,value)=>{if(input.dataset.group!==token||document.activeElement!==input)input.value=String(value);input.dataset.group=token;};
    for(const field of ["owned","hired"]){const input=card.querySelector(".codex-travel-roster-"+field);setInput(input,cost[field]);input.oninput=input.onchange=()=>patch({[field]:input.value===""?0:input.valueAsNumber});}
    const movement=card.querySelector(".codex-travel-roster-movement select"),canFly=choices.some(c=>c.mountKey===group.mountKey&&c.kind==="speed");
    movement.closest("label").hidden=!canFly;movement.value=canFly&&group.movement==="flying"?"flying":"ground";movement.onchange=()=>patch({movement:movement.value});
    text(card.querySelector(".codex-travel-roster-total"),cost.valid ? money(cost.total) : "Check group");
    card.classList.toggle("codex-travel-roster-invalid",!cost.valid);
    const summary=card.querySelector("summary");text(summary,"Rates & care · hire "+money(cost.hireRate.value)+"/day · feed "+money(cost.feedRate.value)+"/day · stabling "+money(cost.stableRate.value)+"/night");
    for(const[rate,enabled]of [[cost.hireRate,cost.hired>0],[cost.feedRate,cost.feedMode==="paid"],[cost.stableRate,cost.stableMode!=="camp"]]){
      const cell=card.querySelector(".codex-travel-roster-"+rate.field),input=cell.querySelector("input"),reset=cell.querySelector("button");setInput(input,rate.value);input.disabled=!enabled;
      const save=committed=>{if(input.value===""){clear(rate.field);if(committed)input.value=String(rate.defaultValue);return;}if(Number.isFinite(input.valueAsNumber))patch({[rate.field]:input.valueAsNumber});};
      input.oninput=()=>save(false);input.onchange=()=>save(true);reset.hidden=!rate.overridden;reset.disabled=!enabled;reset.onclick=()=>clear(rate.field);
      text(cell.querySelector("span"),(!enabled ? "No charge selected. " : "")+(rate.overridden ? "Group override; default "+money(rate.defaultValue) : rate.field==="hireRateGP"||cost.choice?.careSuggested ? "Suggested DM default" : "Standard equipment rate"));
    }
    for(const[field,value]of [["feedMode",cost.feedMode],["stablingMode",cost.stableMode]]){const el=card.querySelector(".codex-travel-roster-"+field+" select");el.value=value;el.onchange=()=>patch({[field]:el.value});}
    const nights=card.querySelector(".codex-travel-roster-nights input");nights.closest("tr").hidden=cost.stableMode!=="custom";setInput(nights,cost.customNights);nights.oninput=nights.onchange=()=>patch({stablingNights:nights.value===""?0:nights.valueAsNumber});
    text(card.querySelector(".codex-travel-roster-breakdown"),!cost.valid ? cost.error : cost.count+" mounts · "+days+" feed "+(days===1?"day":"days")+" · "+cost.nights+" paid "+(cost.nights===1?"night":"nights")+" · hire "+money(cost.hire)+" · feed "+money(cost.feed)+" · stabling "+money(cost.stabling));
  });
  host.querySelector(".codex-travel-roster-add").onclick=()=>{write("PartyMounts",[...rosterRows(),newMountGroup(choice.mountKey??"riding-horse")]);update();};
  text(host.querySelector(".codex-travel-roster-summary"),!rows.length ? "No mounts added. Add a group to include its costs." : !roster.valid ? "Check the highlighted groups before using this budget." : roster.count+" mounts: "+roster.owned+" owned + "+roster.hired+" hired · all mount costs "+money(roster.total)+". Counts stay as entered when traveller count changes.");
}

function fareControls(choice,profile) {
  const host=preview.querySelector(".codex-travel-fare-rate"),waiver=preview.querySelector(".codex-travel-fare-waiver");
  if(host){
    if(profile.type==="none"){if(host.dataset.kind!=="none"){host.empty();host.dataset.kind="none";}text(host,"No passenger fare; mount costs come from the roster.");}
    else {
      if(host.dataset.kind!=="input"){host.empty();host.dataset.kind="input";host.createEl("input",{attr:{type:"number",min:"0",step:"any","aria-label":"Selected transport fare rate"}});host.createEl("span",{cls:"codex-travel-fare-unit"});}
      const input=host.querySelector("input");if(input.dataset.choice!==String(choice.value)||document.activeElement!==input)input.value=String(profile.rate);input.dataset.choice=String(choice.value);input.disabled=profile.waived;
      input.oninput=input.onchange=()=>{const value=input.value===""?0:input.valueAsNumber;if(Number.isFinite(value)&&value>=0){write("TransportFareRates",{...fareMap("TransportFareRates"),[String(choice.value)]:value});update();}};
      text(host.querySelector("span"),profile.unit+(profile.type==="quote"&&profile.rate===0&&!profile.waived?" · enter a fare quote":""));
    }
  }
  if(waiver){let input=waiver.querySelector("input");if(!input)input=waiver.createEl("input",{attr:{type:"checkbox","aria-label":"Own transport or free passage"}});input.checked=profile.waived;input.disabled=profile.type==="none";input.onchange=()=>{write("TransportFareWaivers",{...fareMap("TransportFareWaivers"),[String(choice.value)]:input.checked});update();};}
  availability("Include daily living costs",profile.living,"City coach quotes exclude a daily living budget.");availability("Living cost ·",profile.living&&read("IncludeMeals")===true,"Enable daily living costs to use this rate.");
}
function initialisePartyMovement() {
  if (read("PartyMovementVersion") !== 1) {
    const legacy=choiceFor(read("BaseSpeed"));
    if (read("MountPlan") !== "roster" && legacy.mountKey && !rosterRows().length) {
      const profile=fareProfile(legacy),count=Number.isInteger(profile.count)&&profile.count>0 ? profile.count : 1;
      const group=newMountGroup(legacy.mountKey,profile.hired?0:count,profile.hired?count:0);
      group.movement=legacy.kind==="speed"?"flying":"ground";write("PartyMounts",[group]);
    }
    if (read("JourneyTransport") === undefined) write("JourneyTransport",legacy.mountKey||legacy.value===30.001 ? "party" : String(legacy.value));
    write("MountPlan","roster");write("PartyMovementVersion",1);
  }
  if(read("AnyoneOnFoot")===undefined)write("AnyoneOnFoot",false);
  if(read("WalkingSpeed")===undefined)write("WalkingSpeed",30);
  if(read("PartyMounts")===undefined)write("PartyMounts",[]);
}
const partyTransport = () => read("JourneyTransport") === "party";
function mountMovement(group) {
  const flying=group?.movement==="flying";
  return choices.find(c=>c.mountKey===group?.mountKey&&c.kind===(flying?"speed":"overland"));
}
function adjustedSpeed(base,mount=false,vessel=false) {
  let speed=Math.max(0,Number(base)+(Number(read("AdditionalBonus"))||0));
  if(vessel)return speed;
  if(mount&&read("HorseshoesofSpeed")===true)speed+=30;
  if(read("Encumbered")===true)speed=Math.max(0,speed-10);
  const exhaustion=Number(read("ExhaustionLevel"))||0;
  if(exhaustion>=6)return 0;
  if(Number(read("RulesEdition"))===2024)return Math.max(0,speed-5*exhaustion);
  return exhaustion>=5?0:exhaustion>=2?speed/2:speed;
}
function dailyEstimate(speed,kind,hours) {
  if(!Number.isFinite(speed)||speed<=0||!Number.isFinite(hours)||hours<=0)return 0;
  const pace=Number(read("SpeedMultiplier")),fast=pace<1,slow=pace>1;
  if(kind==="overland")return speed/30*((fast?30:slow?18:24)*Math.min(hours,8)/8+(fast?4:slow?2:3)*Math.max(0,hours-8));
  return speed/10*hours/(kind==="vessel"?1:fast?.75:slow?1.5:1);
}
function partyMovement() {
  const groups=rosterRows(),units=[];let valid=true;
  for(const group of groups){
    const owned=Number(group?.owned),hired=Number(group?.hired),choice=mountMovement(group);
    if(!choice||!Number.isInteger(owned)||owned<0||!Number.isInteger(hired)||hired<0||owned+hired<=0){valid=false;continue;}
    units.push({name:mountLabel(choice)+(choice.kind==="speed"?" (flying)":""),speed:adjustedSpeed(Math.floor(choice.value),true),baseSpeed:Math.floor(choice.value),kind:choice.kind,mount:true});
  }
  const mounts=[...units];
  if(read("AnyoneOnFoot")===true||!groups.length){
    const base=Number(read("WalkingSpeed"));if(!Number.isFinite(base)||base<=0)valid=false;
    units.push({name:"Travellers on foot",speed:adjustedSpeed(base),baseSpeed:base,kind:"overland",mount:false});
  }
  const minimum=units.length?Math.min(...units.map(u=>u.speed)):0;
  const limiting=units.filter(u=>u.speed===minimum),kind="overland";
  const slowestMount=mounts.length?Math.min(...mounts.map(u=>u.speed)):0,fastestMount=mounts.length?Math.max(...mounts.map(u=>u.speed)):0;
  const names=items=>[...new Set(items.map(u=>u.name))].join(" / ");
  return {units,mounts,valid,kind,speed:valid?minimum:0,baseSpeed:limiting[0]?.baseSpeed??30,limiter:names(limiting),
    slowest:mounts.filter(u=>u.speed===slowestMount),fastest:mounts.filter(u=>u.speed===fastestMount),names};
}
function journeyDuration(distance,daily,hours) {
  if(!Number.isFinite(distance)||distance<0||!(daily>0)||!(hours>0))return {text:"No travel estimate",arrival:"Enter a valid distance, positive travel hours and usable movement speed."};
  if(distance===0)return {text:"No travel needed",arrival:"The destination is already reached."};
  const dayMinutes=Math.max(1,Math.round(hours*60)),total=Math.round(distance/daily*dayMinutes),fullDays=Math.floor(total/dayMinutes),remainder=total%dayMinutes,h=Math.floor(remainder/60),m=remainder%60,parts=[];
  if(fullDays)parts.push(fullDays+" travel "+(fullDays===1?"day":"days"));if(h)parts.push(h+" h");if(m)parts.push(m+" min");
  const day=Math.max(1,fullDays+(remainder>0?1:0)),when=remainder?[h?h+" h":"",m?m+" min":""].filter(Boolean).join(" ")+" into that day":"at the end of that day’s travel";
  return {text:parts.length?parts.join(" + "):"Under 1 minute",arrival:"Arrive on travel day "+day+", "+when+". Each travel day uses your "+hours+"-hour schedule."};
}
function transportSelect(choice) {
  const host=preview.querySelector(".codex-travel-by");if(!host)return;
  let select=host.querySelector("select");
  if(!select){
    select=host.createEl("select",{cls:"dropdown",attr:{"aria-label":"Transport override"}});
    select.createEl("option",{text:"Party (automatic)",value:"party"});const groups=new Map();
    for(const item of choices.filter(c=>!c.mountKey&&c.value!==30.001)){
      if(!groups.has(item.group))groups.set(item.group,select.createEl("optgroup",{attr:{label:item.group}}));
      groups.get(item.group).createEl("option",{text:item.label,value:String(item.value)});
    }
  }
  select.value=String(read("JourneyTransport"));
  select.onchange=()=>{
    const value=select.value,selected=value==="party"?{dailyHours:8}:choiceFor(value);
    if(String(read("JourneyTransport"))!==value)write("HoursPerDay",defaultHours(selected));
    if(selected.kind==="custom"&&!(Number(read("ManualSpeed"))>0))write("ManualSpeed",30);
    write("JourneyTransport",value);update();
  };
}
function comparison(movement,distance,hours) {
  const callout=preview.querySelector(".codex-travel-mount-comparison")?.closest(".callout");
  if(callout)callout.hidden=!partyTransport()||!movement.mounts.length;
  for(const[selector,units]of [[".codex-travel-slowest-mount",movement.slowest],[".codex-travel-fastest-mount",movement.fastest]]){
    const el=preview.querySelector(selector);if(!el)continue;
    if(!movement.valid||!units.length){text(el,"Check the mount roster.");for(const key of Object.keys(el.dataset))delete el.dataset[key];continue;}
    // Each selected movement mode uses the same pace calculation as the party.
    const unit=units[0],daily=dailyEstimate(unit.speed,"overland",hours),duration=journeyDuration(distance,daily,hours);
    Object.assign(el.dataset,{speed:String(unit.speed),daily:String(daily),duration:duration.text,name:movement.names(units)});
    text(el,movement.names(units)+" · "+unit.speed+" ft · "+Math.round(daily*100)/100+" miles/day · "+duration.text);
  }
}
function updateCosts(choice,journey) {
  for(const key of ["TransportFareRates","TransportFareWaivers","MountHireModes","MountHireRates","MountHireCounts","MountFeedModes","MountFeedRates","MountStablingModes","MountStablingRates","MountStablingNights"])if(read(key)===undefined)write(key,{});
  if(read("JourneyExtraCostGP")===undefined)write("JourneyExtraCostGP",0);
  const profile=fareProfile(choice);fareControls(choice,profile);
  const party=Number(read("PartyMembers")),factor=Math.max(0,(Number(read("DangerLevel"))||0)-(read("FamiliarRoute")===true?.5:0));
  const {distance,daily,hours}=journey,days=distance>0&&daily>0?Math.max(1,Math.ceil(distance/daily-1e-10)):0,roster=mountRoster(days,factor);
  rosterControls(choice,days,factor,roster);
  text(preview.querySelector(".codex-travel-fare-context"),partyTransport()?"The roster supplies mount costs. The slowest travelling mount or walker sets the party estimate.":choice.label+": "+(profile.waived?"no passenger fare selected.":profile.rate+" "+profile.unit+"; fare multiplier ×"+factor+".")+" Roster hire and care are added for the journey days.");
  const budget=preview.querySelector(".codex-travel-budget"),breakdown=preview.querySelector(".codex-travel-cost-breakdown");if(!budget)return;
  const valid=Number.isFinite(distance)&&distance>=0&&daily>0&&hours>0&&Number.isInteger(party)&&party>0&&roster.valid;
  Object.assign(budget.dataset,{valid:String(valid),fareType:profile.type,mountPlan:"roster",hireMode:"mixed",mountCount:String(roster.count),ownedMounts:String(roster.owned),hiredMounts:String(roster.hired),mountGroups:String(roster.groups.length),hireDays:String(days)});
  if(!valid){
    text(budget,"No cost estimate");text(breakdown,!roster.valid?"Check the highlighted mount groups.":"Use a valid journey, usable movement speed and whole-number traveller count above 0.");
    for(const key of ["fareGp","transportFareGp","mountHireGp","feedGp","stablingGp","careGp","stablingNights","livingGp","extrasGp","totalGp","quoteNeeded"])delete budget.dataset[key];return;
  }
  const moving=distance>0,quoteNeeded=moving&&profile.type==="quote"&&profile.rate<=0&&!profile.waived;
  const transportFare=roundMoney(!moving||profile.waived?0:profile.rate*factor*party*(profile.flat?1:distance)/100),mountHire=roster.hire,fare=roundMoney(transportFare+mountHire);
  const living=roundMoney(profile.living&&read("IncludeMeals")===true?days*party*Math.max(0,Number(read("LifestyleCostSP"))||0)/10:0),extras=roundMoney(moving?Math.max(0,Number(read("JourneyExtraCostGP"))||0):0),total=roundMoney(fare+roster.feed+roster.stabling+living+extras);
  Object.assign(budget.dataset,{fareGp:String(fare),transportFareGp:String(transportFare),mountHireGp:String(mountHire),feedGp:String(roster.feed),stablingGp:String(roster.stabling),careGp:String(roundMoney(roster.feed+roster.stabling)),stablingNights:String(roster.nights),livingGp:String(living),extrasGp:String(extras),totalGp:String(total),quoteNeeded:String(quoteNeeded)});
  text(budget,money(total)+(quoteNeeded?" + fare quote":""));
  text(breakdown,(quoteNeeded?"Fare quote needed":"Fare "+money(transportFare))+" · mount hire "+money(mountHire)+" · feed "+money(roster.feed)+" · stabling "+money(roster.stabling)+" · living "+money(living)+" · other "+money(extras)+" · equal share "+money(total/party)+" each");
}
function update() {
  initialisePartyMovement();const automatic=partyTransport(),movement=partyMovement();
  const choice=automatic?{value:movement.baseSpeed,label:"Party (automatic)",kind:movement.kind,dailyHours:8,fareType:"none"}:choiceFor(read("JourneyTransport"));
  transportSelect(choice);syncCalculation(choice);
  const hours=Number(read("HoursPerDay")),distance=Number(read("TravelDistance")),vessel=choice.kind==="vessel",custom=choice.kind==="custom";
  const speed=automatic?movement.speed:adjustedSpeed(custom?Number(read("ManualSpeed")):Math.floor(choice.value),false,vessel),daily=automatic&&!movement.valid?0:dailyEstimate(speed,choice.kind,hours);
  write("BaseSpeed",automatic?movement.baseSpeed:choice.value);write("DailyDistance",Math.round(daily*1e6)/1e6);write("TravelCalc",daily>0?Math.round(hours*60/daily*1e6)/1e6:0);
  const pace=Number(read("SpeedMultiplier"))<1?"Fast":Number(read("SpeedMultiplier"))>1?"Slow":"Normal";
  const status=preview.querySelector(".codex-travel-active-method");
  text(status,automatic?"Party pace: "+(movement.valid?movement.limiter+" · "+speed+" ft":"check the mount counts and walking speed")+" · "+pace+" · "+hours+" h/day. DM travel estimate.":choice.label+" · "+speed/10+" miles/hour before pace adjustments · "+hours+" h/day.");
  if(status)Object.assign(status.dataset,{automatic:String(automatic),limiter:automatic?movement.limiter:choice.label,speed:String(speed),daily:String(daily)});
  text(preview.querySelector(".codex-travel-party-limiter"),automatic?(movement.valid?movement.limiter+" · "+speed+" ft":"Check the party roster"):choice.label+" · "+speed+" ft");
  text(preview.querySelector(".codex-travel-daily-distance"),Math.round(daily*100)/100+" miles");
  const result=journeyDuration(distance,daily,hours);text(preview.querySelector(".codex-travel-duration"),result.text);text(preview.querySelector(".codex-travel-arrival"),result.arrival);
  availability("Custom Speed",custom,"Choose Custom speed under Other transport & overrides.");
  availability("Anyone on foot",automatic,"Party movement is handled by the selected transport override.");
  availability("Walking Speed",automatic,"Used for walkers in Party (automatic).");
  availability("Horseshoes",automatic&&movement.mounts.length>0,"Applied to mounts in the party roster.");
  for(const label of ["Pace","Exhaustion level","Exhaustion rules edition","Apply −10"])availability(label,!vessel,"This vehicle uses its own speed; creature pace and conditions do not change it.");
  const hoursRow=row("Hours each day");if(hoursRow){let hint=hoursRow.querySelector(".codex-travel-hours-hint");if(!hint)hint=hoursRow.cells[1].createDiv({cls:"codex-travel-setting-hint codex-travel-hours-hint"});text(hint,"Default "+defaultHours(choice)+" h/day; editable. Roster changes keep your hours.");}
  comparison(movement,distance,hours);updateCosts(choice,{distance,daily,hours});
  const factor=Math.max(0,(Number(read("DangerLevel"))||0)-(read("FamiliarRoute")===true?.5:0));
  text(preview.querySelector(".codex-travel-messenger-quote"),Number.isFinite(distance)&&distance>=0?money(distance*Math.max(0,Number(read("MessengerCostPerM"))||0)*factor/100):"Enter a non-negative distance.");
}

const schedule = () => { clearTimeout(timer);timer=setTimeout(update,80); };
const event = app.metadataCache.on("changed", file => {if(file.path===sourcePath)schedule();});
const observer = new MutationObserver(schedule);observer.observe(preview,{subtree:true,childList:true});
// The helper's code block may be virtualized while controls elsewhere in this note are in use.
// Keep the controller until its note view closes or changes, and replace it on a fresh render.
const ownsPreview=()=>app.workspace.getLeavesOfType("markdown").some(leaf=>leaf.view.file?.path===sourcePath&&leaf.view.containerEl.contains(preview));
const release=()=>{if(!ownsPreview())state.stop();};
const layoutEvent=app.workspace.on("layout-change",release),fileEvent=app.workspace.on("file-open",release);
const state = {stop(){clearTimeout(timer);observer.disconnect();app.metadataCache.offref(event);app.workspace.offref(layoutEvent);app.workspace.offref(fileEvent);if(preview[stateKey]===state)delete preview[stateKey];}};
preview[stateKey]=state;
update();
