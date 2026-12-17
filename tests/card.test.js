const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");

const SOURCE = fs.readFileSync(path.join(__dirname, "..", "dist", "solax-fve-card.js"), "utf8");

function boot() {
  const dom = new JSDOM("<!doctype html><html><body></body></html>", { runScripts: "dangerously", url: "http://localhost/lovelace/0" });
  const script = dom.window.document.createElement("script");
  script.textContent = SOURCE;
  dom.window.document.body.appendChild(script);
  return dom.window;
}

const s = (state, attributes) => ({ state: String(state), attributes: attributes || {} });

function baseStates(extra) {
  return Object.assign(
    {
      "sensor.solax_pv_power_1": s(4200),
      "sensor.solax_pv_power_2": s(1800),
      "sensor.solax_pv_power_total": s(6000),
      "sensor.solax_today_s_solar_energy": s(21.4),
      "sensor.solax_run_mode": s("Normal Mode"),
      "sensor.solax_inverter_power": s(5100),
      "sensor.solax_energy_dashboard_solax_grid_power": s(-1500),
      "sensor.solax_battery_power_charge": s(900),
      "sensor.solax_battery_capacity": s(64, { unit_of_measurement: "%" }),
      "sensor.solax_bms_battery_capacity": s(11520, { unit_of_measurement: "Wh" }),
      "number.solax_selfuse_discharge_min_soc": s(15, { min: 10, max: 100, step: 1 }),
      "number.solax_battery_charge_upper_soc": s(100, { min: 10, max: 100, step: 1 }),
      "sensor.solax_energy_dashboard_solax_home_consumption_power": s(3600),
      "sensor.solax_wallbox_charge_power_total": s(0),
      "sensor.solax_wallbox_run_mode": s("Available"),
      "select.solax_wallbox_charge_mode": s("Eco", { options: ["Fast", "Eco", "Green"] }),
      "select.solax_wallbox_control_command": s("Start Charging", { options: ["Start Charging", "Stop Charging"] }),
    },
    extra || {}
  );
}

function makeHass(lang, extra) {
  const calls = [];
  return {
    states: baseStates(extra),
    language: lang,
    locale: { language: lang },
    callService: (domain, service, data) => calls.push({ domain, service, data }),
    calls,
  };
}

function render(window, config, hass) {
  const card = window.document.createElement("solax-fve-card");
  card.setConfig(config);
  window.document.body.appendChild(card);
  card.hass = hass;
  return card;
}

test("registers the card, the editor and the picker entry", () => {
  const w = boot();
  assert.ok(w.customElements.get("solax-fve-card"));
  assert.ok(w.customElements.get("solax-fve-card-editor"));
  assert.ok(w.customCards.some((c) => c.type === "solax-fve-card"));
});

test("stub config discovers solax_modbus entities by suffix", () => {
  const w = boot();
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(makeHass("en"));
  assert.equal(cfg.entities.pv1_power, "sensor.solax_pv_power_1");
  assert.equal(cfg.entities.battery_soc, "sensor.solax_battery_capacity");
  assert.equal(cfg.entities.battery_capacity, "sensor.solax_bms_battery_capacity");
  assert.equal(cfg.entities.inverter_status, "sensor.solax_run_mode");
  assert.equal(cfg.entities.wallbox_status, "sensor.solax_wallbox_run_mode");
  assert.equal(cfg.entities.wallbox_mode, "select.solax_wallbox_charge_mode");
  assert.equal(cfg.entities.grid_power, "sensor.solax_energy_dashboard_solax_grid_power");
});

test("renders in English", () => {
  const w = boot();
  const hass = makeHass("en");
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  const card = render(w, cfg, hass);
  const html = card.innerHTML;
  assert.match(html, /Home energy/);
  assert.match(html, /Produced today/);
  assert.match(html, /Charging mode/);
  assert.match(html, /Normal mode/);
  assert.match(html, /6,000 W/);
});

test("renders in Slovak", () => {
  const w = boot();
  const hass = makeHass("sk");
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  const card = render(w, cfg, hass);
  const html = card.innerHTML.replace(/\u00a0|\u202f|&nbsp;/g, " ");
  assert.match(html, /Energia domu/);
  assert.match(html, /Vyrobené dnes/);
  assert.match(html, /Režim nabíjania/);
  assert.match(html, /Normálny režim/);
  assert.match(html, /6 ?000 W/);
});

test("language option overrides Home Assistant", () => {
  const w = boot();
  const hass = makeHass("en");
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  cfg.language = "sk";
  const card = render(w, cfg, hass);
  assert.match(card.innerHTML, /Energia domu/);
});

test("Czech: auto from Home Assistant, forced per card and legacy cz alias", () => {
  const w = boot();
  const hassCs = makeHass("cs");
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hassCs), hassCs);
  assert.match(card.innerHTML, /Energie domu/);
  for (const code of ["cs", "cz"]) {
    const w2 = boot();
    const hass = makeHass("en");
    const cfg = w2.customElements.get("solax-fve-card").getStubConfig(hass);
    cfg.language = code;
    const c2 = render(w2, cfg, hass);
    assert.match(c2.innerHTML, /Energie domu/, code);
  }
  const w3 = boot();
  const hassSk = makeHass("sk");
  const c3 = render(w3, w3.customElements.get("solax-fve-card").getStubConfig(hassSk), hassSk);
  assert.match(c3.innerHTML, /Energia domu/);
});

test("mode chips are ordered GREEN, ECO, FAST and followed by STOP", () => {
  const w = boot();
  const hass = makeHass("en");
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hass), hass);
  const chips = [...card.querySelectorAll(".sf-chip")].map((c) => c.textContent.replace(/[^A-Z]/g, ""));
  assert.deepEqual(chips, ["GREEN", "ECO", "FAST", "STOP"]);
  card.querySelector(".sf-chip-stop").onclick();
  assert.deepEqual(JSON.parse(JSON.stringify(hass.calls.pop())), { domain: "select", service: "select_option", data: { entity_id: "select.solax_wallbox_control_command", option: "Stop Charging" } });
});

const plain = (x) => JSON.parse(JSON.stringify(x));
const stoppedCommand = {
  "select.solax_wallbox_control_command": s("Stop Charging", { options: ["No Command", "Available", "Unavailable", "Stop Charging", "Start Charging"] }),
  "sensor.solax_wallbox_run_mode": s("Finishing"),
};

test("after STOP the chip turns into START, which sends Start Charging", () => {
  const w = boot();
  const hass = makeHass("en", stoppedCommand);
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hass), hass);
  assert.equal(card.querySelector(".sf-chip-stop"), null);
  const start = card.querySelector(".sf-chip-start");
  assert.ok(start);
  assert.match(start.textContent, /START/);
  start.onclick();
  assert.deepEqual(plain(hass.calls.pop()), { domain: "select", service: "select_option", data: { entity_id: "select.solax_wallbox_control_command", option: "Start Charging" } });
});

test("picking a charge mode while stopped also restarts charging", async () => {
  const w = boot();
  const hass = makeHass("en", stoppedCommand);
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hass), hass);
  card.querySelector('.sf-chip[data-mode="Green"]').onclick();
  await new Promise((r) => setTimeout(r, 10));
  assert.deepEqual(plain(hass.calls), [
    { domain: "select", service: "select_option", data: { entity_id: "select.solax_wallbox_charge_mode", option: "Green" } },
    { domain: "select", service: "select_option", data: { entity_id: "select.solax_wallbox_control_command", option: "Start Charging" } },
  ]);
});

test("STOP stays when the car charges again even if the command still says Stop", () => {
  const w = boot();
  const hass = makeHass("en", Object.assign({}, stoppedCommand, {
    "sensor.solax_wallbox_charge_power_total": s(7200),
    "sensor.solax_wallbox_run_mode": s("Charging"),
  }));
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hass), hass);
  assert.ok(card.querySelector(".sf-chip-stop"));
  assert.equal(card.querySelector(".sf-chip-start"), null);
});

test("STOP / START chip updates when only the command entity changes", () => {
  const w = boot();
  const hass = makeHass("en");
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hass), hass);
  assert.ok(card.querySelector(".sf-chip-stop"));
  const next = Object.assign({}, hass, { states: Object.assign({}, hass.states, stoppedCommand) });
  delete next.states["sensor.solax_wallbox_run_mode"];
  next.states["sensor.solax_wallbox_run_mode"] = hass.states["sensor.solax_wallbox_run_mode"];
  card.hass = next;
  assert.ok(card.querySelector(".sf-chip-start"));
});

test("close MIN and MAX SOC share one label", () => {
  const w = boot();
  const hass = makeHass("en", { "number.solax_battery_charge_upper_soc": s(15, { min: 10, max: 100, step: 1 }) });
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hass), hass);
  const labels = [...card.querySelectorAll(".sf-batt-mark-label")].map((e) => e.textContent);
  assert.deepEqual(labels, ["Min = Max"]);
});

test("distant MIN and MAX SOC keep separate labels", () => {
  const w = boot();
  const hass = makeHass("en", { "number.solax_battery_charge_upper_soc": s(90, { min: 10, max: 100, step: 1 }) });
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hass), hass);
  const labels = [...card.querySelectorAll(".sf-batt-mark-label")].map((e) => e.textContent);
  assert.deepEqual(labels, ["Min SOC", "Max SOC"]);
});

test("night mode collapses the strings", () => {
  const w = boot();
  const hass = makeHass("en", { "sensor.solax_pv_power_1": s(0), "sensor.solax_pv_power_2": s(0), "sensor.solax_pv_power_total": s(0) });
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hass), hass);
  assert.match(card.innerHTML, /No production/);
  assert.equal(card.querySelectorAll(".sf-panel-grid").length, 0);
});

test("inverter image element survives value updates", () => {
  const w = boot();
  const hass = makeHass("en");
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  cfg.inverter_image = "/local/inverter.png";
  const card = render(w, cfg, hass);
  const img = card.querySelector(".sf-img-layer image");
  assert.ok(img);
  card.hass = Object.assign({}, hass, { states: Object.assign({}, hass.states, { "sensor.solax_pv_power_1": s(4300) }) });
  assert.equal(card.querySelector(".sf-img-layer image"), img);
});

test("editor renders in both languages", () => {
  for (const [lang, word] of [
    ["en", "Card title"],
    ["sk", "Názov karty"],
    ["cs", "Název karty"],
  ]) {
    const w = boot();
    const ed = w.document.createElement("solax-fve-card-editor");
    ed.setConfig({ type: "custom:solax-fve-card" });
    ed.hass = makeHass(lang);
    assert.ok(ed.textContent.includes(word), lang);
  }
});

const tilesLoads = [
  { id: "a", label: "Boiler", icon: "🚿", color: "#e0a020", entity: "sensor.boiler_power", today: "sensor.boiler_today" },
  { id: "b", label: "Car", icon: "🚗", color: "#8e6ecb", entity: "sensor.solax_wallbox_charge_power_total" },
  { id: "c", label: "Heating", icon: "♨️", color: "#4ba3c7", entity: "sensor.heating_power" },
  { id: "d", label: "", icon: "⚡", entity: "" },
];
function tilesCard(cfgPatch, extra) {
  const w = boot();
  const hass = makeHass("en", Object.assign({
    "sensor.boiler_power": s(1200), "sensor.boiler_today": s(2.5),
    "sensor.solax_wallbox_charge_power_total": s(1000),
    "sensor.heating_power": s(0),
  }, extra || {}));
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  Object.assign(cfg, { loads: tilesLoads, loads_layout: "tiles" }, cfgPatch || {});
  return render(w, cfg, hass);
}
test("tiles layout: loads plus OTHER = home minus measured loads", () => {
  const card = tilesCard();
  const boxes = [...card.querySelectorAll(".sf-svg .sf-box")].filter((g) => g.querySelector("rect") && g.querySelector(".sf-t-label") && !g.classList.contains("sf-home"));
  const labels = boxes.map((g) => g.querySelector(".sf-t-label").textContent);
  assert.deepEqual(labels.slice(-4), ["Boiler", "Car", "Heating", "Other"]);
  const other = boxes[boxes.length - 1].querySelector(".sf-t-value").textContent.replace(/ | /g, " ");
  assert.match(other, /^1[ ,.]?400 W$/); // 3600 - 1200 - 1000 - 0
});

test("OTHER tile can be switched off and needs at least one load", () => {
  let card = tilesCard({ show: { loads_other: false } });
  assert.ok(!card.innerHTML.includes(">Other<"));
  card = tilesCard({ loads: [] });
  assert.ok(!card.innerHTML.includes(">Other<"));
});

test("OTHER never goes below zero", () => {
  const card = tilesCard({}, { "sensor.boiler_power": s(5000) });
  const html = card.innerHTML;
  const m = html.match(/>Other<\/text>\s*<text class="sf-t-value"[^>]*>([^<]*)</);
  assert.ok(m);
  assert.match(m[1], /^0 W$/);
});

test("tiles layout: one coloured arrow per running load, travelling from the house", () => {
  const card = tilesCard();
  const arrows = [...card.querySelectorAll(".sf-svg .sf-arrow-move polygon")].map((p) => p.getAttribute("fill"));
  ["#e0a020", "#8e6ecb", "#9aa0a8"].forEach((c) => assert.ok(arrows.includes(c), c));
  assert.ok(!arrows.includes("#4ba3c7"), "idle heating has no arrow");
});

test("rows layout puts at most loads_per_row loads in one row", () => {
  const card = tilesCard({ loads_layout: "rows", loads_per_row: 2 });
  const ys = new Set([...card.querySelectorAll(".sf-svg .sf-box:not(.sf-home) circle")].map((c) => c.getAttribute("cy")));
  assert.ok(ys.size >= 2);
});

test("editor sections are colour coded and show an expand marker", () => {
  const w = boot();
  const ed = w.document.createElement("solax-fve-card-editor");
  ed.setConfig({ type: "custom:solax-fve-card", loads: tilesLoads });
  ed.hass = makeHass("sk");
  const secs = [...ed.querySelectorAll("details.sf-ed-section")];
  assert.ok(secs.length >= 8);
  secs.forEach((d) => {
    assert.ok(d.style.getPropertyValue("--sec"));
    assert.ok(d.querySelector(".sf-ed-chev"));
  });
  assert.ok(ed.textContent.includes("záťaže: 4"));
  assert.ok(ed.textContent.includes("Rozloženie záťaží"));
});

const multiStates = {
  "sensor.batt2_power": s(1200), "sensor.batt2_soc": s(64), "sensor.batt2_voltage": s(402), "sensor.batt2_current": s(3),
  "sensor.batt2_temp": s(31), "sensor.batt2_in_today": s(5.1), "sensor.batt2_out_today": s(1.4),
  "sensor.evc2_charge_power_total": s(3600), "sensor.evc2_run_mode": s("Charging"),
  "select.evc2_charge_mode": s("Fast", { options: ["Fast", "Eco", "Green"] }),
  "select.evc2_control_command": s("Start Charging", { options: ["Start Charging", "Stop Charging"] }),
  "number.evc2_charge_current": s(16, { min: 6, max: 16, step: 1 }),
};
function multiCard(patch) {
  const w = boot();
  const hass = makeHass("en", multiStates);
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  Object.assign(cfg, patch || {});
  return { card: render(w, cfg, hass), hass, cfg };
}
const battery2 = { label: "B", capacity_kwh: 10, battery_power: "sensor.batt2_power", battery_soc: "sensor.batt2_soc",
  battery_voltage: "sensor.batt2_voltage", battery_current: "sensor.batt2_current", battery_temp: "sensor.batt2_temp",
  battery_charge_today: "sensor.batt2_in_today", battery_discharge_today: "sensor.batt2_out_today" };

test("several batteries are combined: power summed, SOC weighted by capacity", () => {
  const { card } = multiCard({ battery_capacity_kwh: 30, battery_label: "A", batteries: [Object.assign({}, battery2)] });
  const el = card.querySelector(".sf-batt-graphic");
  const text = el.textContent.replace(/ | /g, " ");
  assert.match(text, /64%/); // both 64 % -> weighted 64 %
  assert.match(text, /×2/);
  assert.match(text, /A 64% · B 64%/);
  assert.ok(card.innerHTML.replace(/ | |&nbsp;/g, " ").match(/2[ ,.]?100 W/), "900 + 1200 W");
});

test("weighted SOC uses each battery's capacity", () => {
  const w = boot();
  const hass = makeHass("en", Object.assign({}, multiStates, { "sensor.solax_battery_capacity": s(80, { unit_of_measurement: "%" }), "sensor.batt2_soc": s(40) }));
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  Object.assign(cfg, { battery_capacity_kwh: 30, batteries: [Object.assign({}, battery2)] }); // 80*30 + 40*10 = 2800 / 40 = 70
  const card = render(w, cfg, hass);
  assert.equal(card._battAgg("battery_soc"), 70);
  assert.equal(card._battAgg("battery_temp"), 31);
  assert.equal(card._battCapacityKwh(), 40);
});

test("a battery without a power entity is ignored", () => {
  const { card } = multiCard({ batteries: [{ label: "X" }] });
  assert.ok(!card.querySelector(".sf-batt-graphic").textContent.includes("×2"));
});

test("second wallbox stays hidden until it is switched on", () => {
  const { card } = multiCard({ entities: undefined });
  const panels = [...card.querySelectorAll(".sf-wallbox-panel")];
  assert.equal(panels.length, 2);
  assert.ok(panels[1].classList.contains("hidden"));
});

test("second wallbox gets its own panel, title, modes and STOP", () => {
  const w = boot();
  const hass = makeHass("en", multiStates);
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  cfg.wallbox2 = true;
  cfg.wallbox2_label = "Yard";
  Object.assign(cfg.entities, {
    wb2_wallbox_power: "sensor.evc2_charge_power_total", wb2_wallbox_status: "sensor.evc2_run_mode",
    wb2_wallbox_mode: "select.evc2_charge_mode", wb2_wallbox_current: "number.evc2_charge_current",
  });
  const card = render(w, cfg, hass);
  const p2 = card.querySelector('.sf-wallbox-panel[data-wb="wb2_"]');
  assert.ok(!p2.classList.contains("hidden"));
  assert.equal(p2.querySelector(".sf-wb-title").textContent, "Yard");
  assert.equal(p2.querySelector(".sf-chip.active").dataset.mode, "Fast");
  p2.querySelector(".sf-chip-stop").onclick();
  assert.deepEqual(JSON.parse(JSON.stringify(hass.calls.pop())), { domain: "select", service: "select_option", data: { entity_id: "select.evc2_control_command", option: "Stop Charging" } });
  p2.querySelector('.sf-chip[data-mode="Eco"]').onclick();
  assert.equal(hass.calls.pop().data.entity_id, "select.evc2_charge_mode");
  const p1 = card.querySelector('.sf-wallbox-panel[data-wb=""]');
  assert.equal(p1.querySelector(".sf-wb-title").textContent, "Wallbox");
  assert.equal(p1.querySelector(".sf-chip.active").dataset.mode, "Eco");
});

test("editor shows the Wallbox 2 section only when switched on and lists extra batteries", () => {
  const w = boot();
  const mk = (cfg) => {
    const ed = w.document.createElement("solax-fve-card-editor");
    ed.setConfig(Object.assign({ type: "custom:solax-fve-card" }, cfg));
    ed.hass = makeHass("sk");
    return ed;
  };
  const titles = (ed) => [...ed.querySelectorAll(".sf-ed-title")].map((e) => e.textContent);
  assert.ok(!titles(mk({})).includes("Wallbox 2"));
  const ed = mk({ wallbox2: true, batteries: [Object.assign({}, battery2)] });
  assert.ok(titles(ed).includes("Wallbox 2"));
  assert.ok(ed.textContent.includes("batérie: 2"));
  assert.ok(ed.textContent.includes("Ďalšie batérie"));
});

test("night layout waits before switching, so a flickering inverter does not resize the card", () => {
  const w = boot();
  const night = { "sensor.solax_pv_power_1": s(0), "sensor.solax_pv_power_2": s(0), "sensor.solax_pv_power_total": s(0) };
  const dawn = { "sensor.solax_pv_power_1": s(40), "sensor.solax_pv_power_2": s(20), "sensor.solax_pv_power_total": s(60) };
  const hass = makeHass("en", night);
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hass), hass);
  assert.equal(card.querySelectorAll(".sf-panel-grid").length, 0, "night at first render");
  const realNow = w.Date.now;
  let now = realNow.call(w.Date);
  w.Date.now = () => now;
  card.hass = makeHass("en", dawn);
  assert.equal(card.querySelectorAll(".sf-panel-grid").length, 0, "a short burst of production keeps the night layout");
  now += 5 * 60 * 1000;
  card.hass = makeHass("en", night);
  card.hass = makeHass("en", dawn);
  now += 9 * 60 * 1000;
  card.hass = makeHass("en", Object.assign({}, dawn, { "sensor.solax_pv_power_total": s(61) }));
  assert.equal(card.querySelectorAll(".sf-panel-grid").length, 0, "the hold restarts after production dropped again");
  now += 2 * 60 * 1000;
  card.hass = makeHass("en", Object.assign({}, dawn, { "sensor.solax_pv_power_total": s(62) }));
  assert.ok(card.querySelectorAll(".sf-panel-grid").length > 0, "day layout after 10 minutes of production");
  w.Date.now = realNow;
});

test("wallbox power bar keeps its place when the car is not charging", () => {
  const w = boot();
  const hass = makeHass("en");
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hass), hass);
  const bar = card.querySelector(".sf-bar-wrap");
  assert.ok(bar, "bar exists");
  assert.ok(!bar.classList.contains("hidden"), "bar is not removed at 0 W");
  assert.ok(bar.classList.contains("is-idle"));
  card.hass = makeHass("en", { "sensor.solax_wallbox_charge_power_total": s(7200), "sensor.solax_wallbox_run_mode": s("Charging") });
  assert.ok(!bar.classList.contains("hidden"));
  assert.ok(!bar.classList.contains("is-idle"));
});

test("unchanged wallbox and car rows are not rebuilt on every update", () => {
  const w = boot();
  const extra = {
    "sensor.solax_wallbox_charger_temperature": s(10, { unit_of_measurement: "°C" }),
    "sensor.car_soc": s(80, { unit_of_measurement: "%" }),
    "sensor.car_range": s(339, { unit_of_measurement: "km" }),
    "binary_sensor.car_plug": s("on"),
    "sensor.solax_today_s_import_energy": s(26.9, { unit_of_measurement: "kWh" }),
  };
  const hass = makeHass("en", extra);
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  cfg.entities = Object.assign({}, cfg.entities, { wallbox_temp: "sensor.solax_wallbox_charger_temperature", car_soc: "sensor.car_soc",
    car_range: "sensor.car_range", car_plug: "binary_sensor.car_plug", grid_import_today: "sensor.solax_today_s_import_energy" });
  cfg.show = Object.assign({}, cfg.show, { energy_today: true });
  const card = render(w, cfg, hass);
  const rows = [".sf-wb-meta", ".sf-car-meta", ".sf-today-row"].map((q) => card.querySelector(q));
  rows.forEach((el, i) => assert.ok(el && el.firstChild, `row ${i} has content`));
  const first = rows.map((el) => el.firstChild);
  card.hass = makeHass("en", Object.assign({}, extra, { "sensor.solax_inverter_power": s(5200) }));
  rows.forEach((el, i) => assert.strictEqual(el.firstChild, first[i], `row ${i} kept its nodes`));
});

const pv3States = {
  "sensor.solax_pv_power_3": s(1500), "sensor.solax_pv_voltage_3": s(380.5), "sensor.solax_pv_current_3": s(3.9),
};

test("third string: three panels, shares of all three, sum and today in one pill", () => {
  const w = boot();
  const hass = makeHass("en", Object.assign({ "sensor.solax_today_s_solar_energy": s(21.4) }, pv3States));
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  assert.equal(cfg.entities.pv3_power, "sensor.solax_pv_power_3");
  cfg.pv3_label = "Garage";
  delete cfg.entities.solar_power;
  const card = render(w, cfg, hass);
  const html = card.innerHTML.replace(/ | |&nbsp;/g, " ");
  assert.match(html, /Garage · 20%/i);
  assert.match(html, /380\.5 V · 3\.9 A/);
  assert.ok(html.match(/7[ ,.]?500 W/), "sum of three strings");
  assert.match(html, /· 21\.4 kWh today/);
  assert.ok(!html.includes("Produced today"), "big 'produced today' is replaced by the pill");
});

test("without a third string the solar part stays as before", () => {
  const w = boot();
  const hass = makeHass("en", { "sensor.solax_today_s_solar_energy": s(21.4) });
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hass), hass);
  const html = card.innerHTML;
  assert.ok(html.toLowerCase().includes("produced today"));
  assert.ok(!/String 3/.test(html));
});

test("editor has String 3 fields", () => {
  const w = boot();
  const ed = w.document.createElement("solax-fve-card-editor");
  ed.setConfig({ type: "custom:solax-fve-card" });
  ed.hass = makeHass("sk");
  assert.ok(ed.textContent.includes("Názov String 3"));
  assert.ok(ed.textContent.includes("String 3 – výkon"));
});

const pvLabelX = (card) =>
  [...card.querySelectorAll(".sf-box[data-entity^='sensor.solax_pv_power'] .sf-t-label")].map((el) => ({
    id: el.parentNode.getAttribute("data-entity"),
    x: Number(el.getAttribute("x")),
  }));

test("three strings are drawn left to right in order 1 · 2 · 3", () => {
  const w = boot();
  const hass = makeHass("en", Object.assign({}, pv3States));
  const card = render(w, w.customElements.get("solax-fve-card").getStubConfig(hass), hass);
  const xs = Object.fromEntries(pvLabelX(card).map((p) => [p.id.slice(-1), p.x]));
  assert.ok(xs[1] < xs[2] && xs[2] < xs[3], JSON.stringify(xs));
  assert.equal(xs[2], 250, "string 2 sits in the middle");
});

test("two strings: no empty third panel when the String 3 entity does not exist", () => {
  const w = boot();
  const hass = makeHass("en", {});
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  cfg.entities.pv3_power = "sensor.solax_pv_power_3"; // configured, but not in HA
  const card = render(w, cfg, hass);
  assert.equal(pvLabelX(card).length, 2);
  assert.ok(!/String 3/.test(card.innerHTML));
});

test("stub config skips an unavailable pv_power_3 sensor", () => {
  const w = boot();
  const hass = makeHass("en", { "sensor.solax_pv_power_3": s("unavailable") });
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  assert.equal(cfg.entities.pv3_power, "");
  assert.equal(cfg.pv3_label, undefined);
});

test("pv_split option is labelled as separate display of strings", () => {
  const w = boot();
  const ed = w.document.createElement("solax-fve-card-editor");
  ed.setConfig({ type: "custom:solax-fve-card" });
  ed.hass = makeHass("en");
  assert.ok(ed.textContent.includes("separate display of strings"));
  assert.ok(!ed.textContent.includes("two separate strings"));
});

test("saving only the collapsed sections does not rebuild the card (no scroll jump)", () => {
  const w = boot();
  const cfg = { type: "custom:solax-fve-card" };
  const hass = makeHass("en");
  const card = render(w, cfg, hass);
  const root = card.firstElementChild;
  const sec = card.querySelector('details[data-sec="today"]');
  assert.ok(root && sec);
  const wasOpen = sec.open;
  // what Home Assistant does after lovelace/config/save
  card.setConfig(Object.assign({}, cfg, { collapsed: { today: wasOpen } }));
  card.hass = Object.assign({}, hass);
  assert.equal(card.firstElementChild, root, "card was rebuilt");
  assert.equal(card.querySelector('details[data-sec="today"]'), sec);
  assert.equal(sec.open, !wasOpen);
});

test("a real config change still rebuilds the card", () => {
  const w = boot();
  const cfg = { type: "custom:solax-fve-card" };
  const hass = makeHass("en");
  const card = render(w, cfg, hass);
  const root = card.firstElementChild;
  card.setConfig(Object.assign({}, cfg, { language: "sk" }));
  card.hass = Object.assign({}, hass);
  assert.notEqual(card.firstElementChild, root);
});

test("? button opens an Info box with version and developer, Escape closes it", () => {
  const w = boot();
  const card = render(w, { type: "custom:solax-fve-card", language: "sk" }, makeHass("sk"));
  const btn = card.querySelector(".sf-info-btn");
  const pop = card.querySelector(".sf-info-pop");
  assert.ok(btn && pop);
  assert.equal(btn.textContent, "?");
  assert.ok(pop.classList.contains("hidden"));
  btn.click();
  assert.ok(!pop.classList.contains("hidden"));
  const version = card.querySelector(".sf-info-ver").textContent;
  assert.match(version, /^\d+\.\d+\.\d+(-[0-9A-Za-z.]+)?$/);
  assert.match(pop.textContent, new RegExp("Info\\s*Verzia\\s*" + version.replace(/\./g, "\\.") + "\\s*Vývojár\\s*Tomáš Bobaľa"));
  w.document.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape" }));
  assert.ok(pop.classList.contains("hidden"));
  btn.click();
  btn.click();
  assert.ok(pop.classList.contains("hidden"), "second tap closes it");
});

test("card_columns: content sits in three column groups and the root carries the layout mode", () => {
  const w = boot();
  const hass = makeHass("en");
  const card = render(w, { type: "custom:solax-fve-card" }, hass);
  const root = card.querySelector(".sf-root");
  assert.ok(root.classList.contains("sf-lay-auto"));
  assert.ok(card.querySelector("ha-card").classList.contains("sf-card"));
  const col = (k) => card.querySelector(`[data-sec="${k}"]`).parentElement.className;
  assert.match(col("forecast"), /sf-col-a/);
  assert.ok(card.querySelector(".sf-col-a > .sf-diagram-wrap"));
  ["phase_load", "wallbox", "wallbox2", "battery_settings", "phase_details"].forEach((k) => assert.match(col(k), /sf-col-b/, k));
  ["today", "chart"].forEach((k) => assert.match(col(k), /sf-col-c/, k));
  assert.ok(root.querySelector(":scope > .sf-header"), "header stays across all columns");
  for (const [v, want] of [["1", "1"], [2, "2"], ["3", "3"], ["9", "auto"]]) {
    const c = render(w, { type: "custom:solax-fve-card", card_columns: v }, hass);
    assert.ok(c.querySelector(".sf-root").classList.contains("sf-lay-" + want), String(v));
  }
});

test("editor offers the card layout choice", () => {
  const w = boot();
  const ed = w.document.createElement("solax-fve-card-editor");
  ed.hass = makeHass("sk");
  ed.setConfig({ type: "custom:solax-fve-card", language: "sk" });
  w.document.body.appendChild(ed);
  const sel = Array.from(ed.querySelectorAll("select")).find((s) => Array.from(s.options).some((o) => o.value === "3" && /3 stĺpce/.test(o.textContent)));
  assert.ok(sel, "layout select exists");
  assert.deepEqual(Array.from(sel.options).map((o) => o.value), ["auto", "1", "2", "3"]);
  assert.equal(sel.value, "auto");
});

test("Sunways preset finds solax_modbus English names and sets both sign options", () => {
  const w = boot();
  const st = {
    "sensor.solax_pv_input_total_power": s(5200),
    "sensor.solax_pv1_input_power": s(3000),
    "sensor.solax_pv2_input_power": s(2200),
    "sensor.solax_total_pv_generation_today": s(18.2),
    "sensor.solax_total_power_on_meter": s(-800),
    "sensor.solax_phase_a_power_on_meter": s(-250),
    "sensor.solax_grid_phase_a_voltage": s(231),
    "sensor.solax_ac_power": s(4100),
    "sensor.solax_inverter_running_status": s("On Grid"),
    "sensor.solax_battery_power": s(-900),
    "sensor.solax_battery_soc": s(55),
    "sensor.solax_bms_pack_temperature": s(21),
  };
  const hass = { states: st, language: "sk", locale: { language: "sk" } };
  const Card = w.customElements.get("solax-fve-card");
  const cfg = Card.getStubConfig(hass);
  assert.equal(cfg.brand, "sunways");
  assert.equal(cfg.entities.solar_power, "sensor.solax_pv_input_total_power");
  assert.equal(cfg.entities.pv2_power, "sensor.solax_pv2_input_power");
  assert.equal(cfg.entities.grid_power, "sensor.solax_total_power_on_meter");
  assert.equal(cfg.entities.grid_power_l1, "sensor.solax_phase_a_power_on_meter");
  assert.equal(cfg.entities.inverter_power, "sensor.solax_ac_power");
  assert.equal(cfg.entities.inverter_status, "sensor.solax_inverter_running_status");
  assert.equal(cfg.entities.battery_temp, "sensor.solax_bms_pack_temperature");
  assert.equal(cfg.invert_battery, true);
  assert.equal(cfg.invert_grid, true);
});

test("Sunways preset also finds the Slovak entity names from issue #3", () => {
  const w = boot();
  const st = {};
  ["celkovy_vykon_fv_vstupu", "vstupny_vykon_pv1", "vstupny_vykon_pv2_2", "celkova_vyroba_z_fotovoltiky_dnes", "napajanie_z_baterie", "bateria_soc", "celkovy_vykon_na_elektromere", "faza_1_napatia_na_meraci", "striedave_napajanie_vykon"].forEach((id, i) => (st["sensor." + id] = s(100 + i)));
  const hass = { states: st, language: "sk", locale: { language: "sk" } };
  const cfg = w.customElements.get("solax-fve-card").getStubConfig(hass);
  assert.equal(cfg.brand, "sunways");
  assert.equal(cfg.entities.solar_power, "sensor.celkovy_vykon_fv_vstupu");
  assert.equal(cfg.entities.pv2_power, "sensor.vstupny_vykon_pv2_2");
  assert.equal(cfg.entities.grid_power, "sensor.celkovy_vykon_na_elektromere");
  assert.equal(cfg.entities.grid_voltage_l1, "sensor.faza_1_napatia_na_meraci");
  assert.equal(cfg.entities.inverter_power, "sensor.striedave_napajanie_vykon");
  assert.equal(cfg.entities.battery_soc, "sensor.bateria_soc");
});
