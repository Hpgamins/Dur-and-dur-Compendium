const TYPE_ORDER = [
  "Weapon",
  "Armor & Shield",
  "Ammunition",
  "Potion",
  "Ring",
  "Rod",
  "Scroll",
  "Staff",
  "Wand",
  "Tattoo",
  "Wondrous Item",
  "Gear & Tools",
  "Vehicle",
  "Other"
];

const CACHE_VERSION = 8;
const roots = { cli: "3-Mechanics/CLI/items", homebrew: "3-Mechanics/Homebrew" };
const source = input?.source === "homebrew" ? "homebrew" : "cli";
const itemFolder = roots[source];

const RARITY_ORDER = [
  "none",
  "common",
  "uncommon",
  "rare",
  "very-rare",
  "legendary",
  "artifact",
  "varies",
  "unknown",
  "unknown/magic"
];

const RARITY_LABELS = {
  "common": "Common",
  "uncommon": "Uncommon",
  "rare": "Rare",
  "very-rare": "Very Rare",
  "legendary": "Legendary",
  "artifact": "Artifact",
  "none": "Mundane",
  "varies": "Varies",
  "unknown": "Unknown",
  "unknown/magic": "Unknown Magic"
};

function getTimestamp(value) {
  if (!value) return 0;
  if (typeof value === "number") return value;
  if (typeof value.ts === "number") return value.ts;
  const parsed = Date.parse(String(value));
  return Number.isNaN(parsed) ? 0 : parsed;
}

function getTags(page) {
  return [...new Set([
    ...(page.tags ? Array.from(page.tags) : []),
    ...(page.file?.etags ? Array.from(page.file.etags) : []),
    ...(page.file?.tags ? Array.from(page.file.tags) : [])
  ].map(String).map(tag => tag.replace(/^#/, "")))];
}

function isHomebrewItem(page) {
  const classes = dv.array(page.cssclasses ?? []).array().flatMap(value => String(value).split(/\s+/));
  const tags = getTags(page);
  if (classes.includes("json5e-index")) return false;
  return classes.includes("json5e-item")
    || tags.some(tag => tag.startsWith("ttrpg-cli/item/"))
    || (page.file.path.startsWith(roots.homebrew + "/items/")
      && page.file.name !== page.file.folder.split("/").pop());
}

function getRarity(tags) {
  const match = tags.find(tag => tag.includes("ttrpg-cli/item/rarity/"));
  return match ? match.split("ttrpg-cli/item/rarity/")[1] : "unknown";
}

async function getType(page, tags) {
  const hasPrefix = (prefix) => tags.some(tag => tag.startsWith(prefix));

  if (hasPrefix("ttrpg-cli/item/weapon/")) return "Weapon";
  if (hasPrefix("ttrpg-cli/item/armor/") || hasPrefix("ttrpg-cli/item/shield/")) return "Armor & Shield";
  if (hasPrefix("ttrpg-cli/item/gear/ammunition")) return "Ammunition";
  if (hasPrefix("ttrpg-cli/item/wondrous/potion")) return "Potion";
  if (hasPrefix("ttrpg-cli/item/wondrous/ring")) return "Ring";
  if (hasPrefix("ttrpg-cli/item/wondrous/rod")) return "Rod";
  if (hasPrefix("ttrpg-cli/item/wondrous/scroll")) return "Scroll";
  if (hasPrefix("ttrpg-cli/item/wondrous/staff")) return "Staff";
  if (hasPrefix("ttrpg-cli/item/wondrous/wand")) return "Wand";
  if (hasPrefix("ttrpg-cli/item/wondrous/tattoo")) return "Tattoo";

  const content = await dv.io.load(page.file.path);
  const descriptorMatch = content.match(/^# .*\r?\n\*([^\n*]+)\*/m);
  const descriptor = descriptorMatch ? descriptorMatch[1].toLowerCase() : "";

  if (descriptor.startsWith("weapon")) return "Weapon";
  if (descriptor.startsWith("armor") || descriptor.startsWith("shield")) return "Armor & Shield";
  if (descriptor.startsWith("ammunition")) return "Ammunition";
  if (descriptor.startsWith("potion")) return "Potion";
  if (descriptor.startsWith("ring")) return "Ring";
  if (descriptor.startsWith("rod")) return "Rod";
  if (descriptor.startsWith("scroll")) return "Scroll";
  if (descriptor.startsWith("staff")) return "Staff";
  if (descriptor.startsWith("wand")) return "Wand";
  if (descriptor.startsWith("tattoo")) return "Tattoo";
  if (descriptor.startsWith("wondrous item")) return "Wondrous Item";
  if (descriptor.startsWith("vehicle")) return "Vehicle";
  if (
    descriptor.startsWith("adventuring gear") ||
    descriptor.startsWith("gear") ||
    descriptor.startsWith("artisan") ||
    descriptor.startsWith("tool") ||
    descriptor.startsWith("poison") ||
    descriptor.startsWith("trade good") ||
    descriptor.startsWith("mount") ||
    descriptor.startsWith("instrument") ||
    descriptor.startsWith("spellcasting focus")
  ) return "Gear & Tools";

  if (hasPrefix("ttrpg-cli/item/vehicle/")) return "Vehicle";
  if (hasPrefix("ttrpg-cli/item/gear/")) return "Gear & Tools";
  if (hasPrefix("ttrpg-cli/item/wondrous/")) return "Wondrous Item";

  return "Other";
}

function itemCacheState() {
  const key = source === "cli" ? "__ttrpgCliItemIndexCache" : "__ttrpgHomebrewItemIndexCache";
  const previous = globalThis[key];
  if (previous?.version === CACHE_VERSION && previous.app === app) return previous;
  previous?.dispose?.();

  const state = {
    version: CACHE_VERSION, app, entries: new Map(), pending: new Map(),
    revisions: new WeakMap(), signature: null, items: null, epoch: 0, fast: null
  };
  const refs = [];
  const relevant = path => typeof path === "string" && path.startsWith(itemFolder + "/") && path.endsWith(".md");
  const invalidate = (file, oldPath) => {
    if (!relevant(file?.path) && !relevant(oldPath)) return;
    state.entries.delete(file?.path);
    if (oldPath) state.entries.delete(oldPath);
    if (file && typeof file === "object") {
      state.revisions.set(file, (state.revisions.get(file) ?? 0) + 1);
    }
    state.signature = null;
    state.epoch++;
    state.fast = null;
  };
  const listen = (emitter, event) => {
    if (emitter?.on) refs.push([emitter, emitter.on(event, invalidate)]);
  };
  for (const event of ["create", "modify", "delete", "rename"]) listen(app.vault, event);
  listen(app.metadataCache, "changed");
  state.dispose = () => { for (const [emitter, ref] of refs) emitter.offref(ref); };
  globalThis[key] = state;
  return state;
}

async function buildCache() {
  const state = itemCacheState();
  const index = dv.api?.index ?? app.plugins?.plugins?.dataview?.api?.index;
  const canShareSnapshot = index?.initialized === true && Number.isFinite(index.revision);
  const token = canShareSnapshot ? {index, revision: index.revision, epoch: state.epoch} : null;
  if (token && state.fast?.index === token.index && state.fast.revision === token.revision && state.fast.epoch === token.epoch) {
    return state.fast.promise;
  }
  const promise = buildItemSnapshot(state);
  if (token) state.fast = {...token, promise};
  try { return await promise; }
  catch (error) {
    if (state.fast?.promise === promise) state.fast = null;
    throw error;
  }
}

async function buildItemSnapshot(state) {
  const pages = dv.pages(JSON.stringify(itemFolder))
    .where(page => page.file.name !== "items")
    .where(page => source !== "homebrew" || isHomebrewItem(page))
    .sort(page => page.file.name, "asc")
    .array();
  const snapshot = pages.map(page => {
    const tags = getTags(page);
    const file = app.vault.getAbstractFileByPath(page.file.path);
    const stamp = JSON.stringify([
      getTimestamp(page.file.mtime), file?.stat?.mtime ?? 0, file?.stat?.size ?? 0,
      file ? state.revisions.get(file) ?? 0 : 0, tags
    ]);
    return {page, tags, stamp};
  });
  // Membership, paths and every entry's version matter, not only the latest mtime.
  const signature = JSON.stringify(snapshot.map(({page, stamp}) => [page.file.path, stamp]));
  if (state.signature === signature && state.items) return state.items;
  if (state.pending.has(signature)) return state.pending.get(signature);

  const present = new Set(snapshot.map(({page}) => page.file.path));
  for (const path of state.entries.keys()) if (!present.has(path)) state.entries.delete(path);

  const build = async () => {
    const items = [];
    for (const {page, tags, stamp} of snapshot) {
      const path = page.file.path;
      let entry = state.entries.get(path);
      if (!entry || entry.stamp !== stamp) {
        entry = {stamp};
        const ownEntry = entry;
        entry.promise = (async () => ({rarity: getRarity(tags), type: await getType(page, tags)}))()
          .catch(error => {
            if (state.entries.get(path) === ownEntry) state.entries.delete(path);
            throw error;
          });
        state.entries.set(path, entry);
      }
      items.push({file: page.file, ...await entry.promise});
    }
    // An event during a build makes its result usable only by that older request.
    const stillCurrent = snapshot.every(({page, stamp}) => {
      const file = app.vault.getAbstractFileByPath(page.file.path);
      const now = JSON.stringify([
        getTimestamp(page.file.mtime), file?.stat?.mtime ?? 0, file?.stat?.size ?? 0,
        file ? state.revisions.get(file) ?? 0 : 0, getTags(page)
      ]);
      return now === stamp;
    });
    if (stillCurrent) { state.signature = signature; state.items = items; }
    return items;
  };
  const promise = build();
  state.pending.set(signature, promise);
  try { return await promise; }
  finally { if (state.pending.get(signature) === promise) state.pending.delete(signature); }
}

function matchesRarity(item, target) {
  if (target === "varies-unknown") {
    return ["varies", "unknown", "unknown/magic"].includes(item.rarity);
  }
  return item.rarity === target;
}

function renderRarityView(items, target) {
  const filtered = items.filter(item => matchesRarity(item, target));
  if (!filtered.length) {
    dv.paragraph("*No items found.*");
    return;
  }

  const groups = Object.fromEntries(TYPE_ORDER.map(type => [type, []]));
  for (const item of filtered) {
    groups[item.type] ??= [];
    groups[item.type].push(item);
  }

  const populated = TYPE_ORDER.filter(type => groups[type]?.length);
  dv.paragraph(`*${filtered.length} items*`);
  dv.table(["Type", "Count"], populated.map(type => [type, groups[type].length]));

  for (const type of populated) {
    dv.header(3, type);
    dv.list(groups[type].map(item => item.file.link));
  }
}

function renderTypeView(items, target) {
  const filtered = items.filter(item => item.type === target);
  if (!filtered.length) {
    dv.paragraph("*No items found.*");
    return;
  }

  const groups = Object.fromEntries(RARITY_ORDER.map(rarity => [rarity, []]));
  for (const item of filtered) {
    groups[item.rarity] ??= [];
    groups[item.rarity].push(item);
  }

  const populated = RARITY_ORDER.filter(rarity => groups[rarity]?.length);
  dv.paragraph(`*${filtered.length} items*`);
  dv.table(["Rarity", "Count"], populated.map(rarity => [RARITY_LABELS[rarity] ?? rarity, groups[rarity].length]));

  for (const rarity of populated) {
    dv.header(3, RARITY_LABELS[rarity] ?? rarity);
    dv.list(groups[rarity].map(item => item.file.link));
  }
}

function renderTypeRarityView(items, targetType, targetRarity) {
  const filtered = items.filter(item => item.type === targetType && matchesRarity(item, targetRarity));
  if (!filtered.length) {
    return;
  }

  dv.paragraph(`*${filtered.length} items*`);
  dv.list(filtered.map(item => item.file.link));
}

const items = await buildCache();

if (input?.mode === "all") {
  if (items.length) {
    dv.table(["Item", "Type", "Rarity"], items.map(item => [item.file.link, item.type, RARITY_LABELS[item.rarity] ?? item.rarity]));
  } else {
    dv.paragraph("*No items found.*");
  }
} else if (input?.mode === "type-rarity") {
  renderTypeRarityView(items, input.type, input.rarity);
} else if (input?.mode === "type") {
  renderTypeView(items, input.target);
} else {
  renderRarityView(items, input?.target ?? "common");
}
