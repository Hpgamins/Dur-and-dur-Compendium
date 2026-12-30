try {
const edition = String(input?.edition ?? "2014");
const quick = input?.mode === "quick";
const sourcePath = dv.current().file.path;
const base = "5-Resources/z_Templates/DataviewViews/codex-dm-screen";
const all = JSON.parse(await app.vault.adapter.read(base + "/rules.json"));
const data = all[edition];
if (!data) throw new Error("Unknown rules edition: " + edition);
const topics = quick ? data.quick : data.topics;
const shell = dv.container.createDiv({cls: "codex-reference " + (quick ? "codex-reference-quick" : "codex-reference-full")});
shell.createDiv({cls: "codex-ref-caption", text: quick ? "THE DM’S CODEX · SHORT-FORM REMINDERS" : "THE DM’S CODEX · FULL RULE TEXT"});
const tabs = shell.createDiv({cls: "codex-ref-tabs", attr: {role: "tablist", "aria-label": quick ? "Quick reference topics" : "Rules topics"}});
const body = shell.createDiv({cls: "codex-ref-body"});
const buttons = [];
const key = "codex-dm-screen:" + app.vault.getName() + ":" + edition + ":" + (quick ? "quick" : "full");
let saved = {};
try { saved = JSON.parse(sessionStorage.getItem(key) || "{}"); } catch {}
let topicIndex = Math.min(Math.max(Number(saved.topic) || 0, 0), topics.length - 1);
let ruleIndex = Math.max(Number(saved.rule) || 0, 0);
let version = 0;
const save = () => { try { sessionStorage.setItem(key, JSON.stringify({topic: topicIndex, rule: ruleIndex})); } catch {} };
const render = async (text, el) => { dv.el("div", text, {container: el}); await new Promise(resolve => setTimeout(resolve, 0)); };
const setButton = (button, selected) => {
  button.classList.toggle("is-active", selected);
  button.setAttribute("aria-selected", String(selected));
  button.tabIndex = selected ? 0 : -1;
};

async function showRule(index, navigation, select, article, token) {
  const entries = topics[topicIndex].entries;
  ruleIndex = Math.min(Math.max(index, 0), entries.length - 1);
  save();
  navigation.querySelectorAll("button").forEach((button, i) => {
    button.classList.toggle("is-active", i === ruleIndex);
    button.setAttribute("aria-current", i === ruleIndex ? "true" : "false");
  });
  select.value = String(ruleIndex);
  const selected = entries[ruleIndex];
  article.empty();
  article.dataset.rule = selected.label;
  article.createEl("h2", {text: selected.label});
  for (const part of selected.parts) {
    if (token !== version) return;
    const section = article.createDiv({cls: "codex-ref-rule-part"});
    if (selected.parts.length > 1) section.createEl("h3", {text: part.heading.replace(/\\([\[\]])/g, "$1")});
    await render(part.body, section, part.path);
    if (token !== version) return;
    const source = article.createDiv({cls: "codex-ref-rule-source"});
    const target = part.path.replace(/\.md$/, "") + (part.heading ? "#" + part.heading : "");
    await render("[[" + target + "|Open source rule ↗]]", source, part.path);
  }
}

async function activate(index, resetRule = false) {
  topicIndex = index;
  if (resetRule) ruleIndex = 0;
  const token = ++version;
  buttons.forEach((button, i) => setButton(button, i === index));
  body.empty();
  body.dataset.loading = "true";
  body.dataset.topic = topics[index].label;
  body.setAttribute("role", "tabpanel");
  body.setAttribute("aria-label", topics[index].label);
  if (quick) {
    save();
    const table = body.createEl("table", {cls: "codex-ref-quick-table"});
    const head = table.createEl("thead").createEl("tr");
    head.createEl("th", {text: "Rule", attr: {scope: "col"}});
    head.createEl("th", {text: "Quick reference", attr: {scope: "col"}});
    const tbody = table.createEl("tbody");
    for (const [name, reminder] of topics[index].rows) {
      if (token !== version) return;
      const row = tbody.createEl("tr");
      await render(name, row.createEl("th", {attr: {scope: "row"}}));
      await render(reminder, row.createEl("td"));
    }
    if (token === version) body.dataset.loading = "false";
    return;
  }
  const layout = body.createDiv({cls: "codex-ref-full-layout"});
  const navigation = layout.createEl("nav", {cls: "codex-ref-rule-nav", attr: {"aria-label": topics[index].label + " rules"}});
  const selectWrap = layout.createDiv({cls: "codex-ref-rule-select-wrap"});
  selectWrap.createEl("label", {text: "Rule", attr: {for: "codex-rule-" + edition}});
  const select = selectWrap.createEl("select", {cls: "codex-ref-rule-select", attr: {id: "codex-rule-" + edition, "aria-label": "Choose a full rule"}});
  const article = layout.createEl("article", {cls: "codex-ref-rule-text"});
  const choose = async index => {
    // Invalidate older asynchronous renders when the reader chooses another rule.
    const next = ++version;
    body.dataset.loading = "true";
    await showRule(index, navigation, select, article, next);
    if (next === version) body.dataset.loading = "false";
  };
  topics[index].entries.forEach((entry, i) => {
    const button = navigation.createEl("button", {cls: "codex-ref-rule-button", text: entry.label, attr: {type: "button"}});
    button.addEventListener("click", () => choose(i));
    select.createEl("option", {text: entry.label, value: String(i)});
  });
  select.addEventListener("change", () => choose(Number(select.value)));
  await showRule(ruleIndex, navigation, select, article, token);
  if (token === version) body.dataset.loading = "false";
}

topics.forEach((topic, i) => {
  const button = tabs.createEl("button", {cls: "codex-ref-tab", text: topic.label, attr: {type: "button", role: "tab"}});
  buttons.push(button);
  button.addEventListener("click", () => activate(i, true));
  button.addEventListener("keydown", event => {
    let next;
    if (event.key === "ArrowRight") next = (i + 1) % topics.length;
    if (event.key === "ArrowLeft") next = (i + topics.length - 1) % topics.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = topics.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      buttons[next].focus();
      activate(next, true);
    }
  });
});
await activate(topicIndex);

} catch (error) { dv.container.createEl("pre", {cls:"codex-reference-error", text:String(error.stack || error)}); }
