const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");

const SOURCE = fs.readFileSync(path.join(__dirname, "..", "dist", "solax-fve-card.js"), "utf8");

function boot(withIO) {
  const dom = new JSDOM("<!doctype html><html><body></body></html>", { runScripts: "dangerously", pretendToBeVisual: true, url: "http://localhost/lovelace/0" });
  const w = dom.window;
  if (withIO) {
    w.__io = [];
    w.IntersectionObserver = class {
      constructor(cb) { this.cb = cb; w.__io.push(this); }
      observe(el) { this.el = el; }
      disconnect() { this.off = true; }
      fire(isIntersecting) { this.cb([{ isIntersecting, target: this.el }]); }
    };
  }
  const script = w.document.createElement("script");
  script.textContent = SOURCE;
  w.document.body.appendChild(script);
  return w;
}

const s = (state, attributes) => ({ state: String(state), attributes: attributes || {} });
const CFG = {
  type: "custom:solax-fve-card",
  entities: { solar_power: "sensor.pv", pv1_power: "sensor.pv1", pv2_power: "sensor.pv2", grid_power: "sensor.grid", total_power: "sensor.load" },
};
function hass(pv, extra) {
  return Object.assign(
    {
      language: "sk",
      locale: { language: "sk" },
      states: { "sensor.pv": s(pv), "sensor.pv1": s(pv / 2), "sensor.pv2": s(pv / 2), "sensor.grid": s(-500), "sensor.load": s(1200) },
      callService: () => {},
    },
    extra || {},
  );
}
const watts = (card) => card.querySelector(".sf-svg .sf-nodes").textContent;

test("off-screen card pauses animations and skips redraws, catches up when visible", () => {
  const w = boot(true);
  const card = w.document.createElement("solax-fve-card");
  card.setConfig(CFG);
  w.document.body.appendChild(card);
  card.hass = hass(4000);
  const io = w.__io[0];
  assert.ok(io, "IntersectionObserver is used");
  const root = card.querySelector(".sf-root");
  const before = watts(card);

  io.fire(false);
  assert.ok(root.classList.contains("sf-paused"));
  card.hass = hass(2000);
  assert.equal(watts(card), before, "hidden card does not redraw");

  io.fire(true);
  assert.ok(!root.classList.contains("sf-paused"));
  assert.notEqual(watts(card), before, "visible again: pending update applied");

  card.remove();
  assert.ok(io.off, "observer disconnected on removal");
});

test("unchanged diagram markup is not rewritten (animations keep running)", () => {
  const w = boot(false);
  const card = w.document.createElement("solax-fve-card");
  card.setConfig(CFG);
  w.document.body.appendChild(card);
  card.hass = hass(4000);
  const lines = card.querySelector(".sf-svg .sf-lines");
  const firstPath = lines.firstElementChild;
  // a different object with the same values -> relevant change, same output
  card.hass = hass(4000);
  assert.equal(lines.firstElementChild, firstPath);
});

test("in HA (hass.connection) bursts of state changes are coalesced", async () => {
  const w = boot(false);
  const card = w.document.createElement("solax-fve-card");
  card.setConfig(CFG);
  w.document.body.appendChild(card);
  let n = 0;
  const conn = { subscribeMessage: () => () => {} };
  card.hass = hass(4000, { connection: conn, callWS: async () => ({}) });
  const orig = card._updateContent.bind(card);
  card._updateContent = () => { n++; orig(); };
  try {
    for (let i = 1; i <= 10; i++) card.hass = hass(4000 + i * 100, { connection: conn, callWS: async () => ({}) });
    assert.ok(n <= 1, `at most one immediate redraw, got ${n}`);
  } finally {
    card.remove();
  }
});

test("sun glow does not animate geometry", () => {
  assert.ok(!/@keyframes sf-sun-pulse[^}]*\br:\s*\d/.test(SOURCE));
});
