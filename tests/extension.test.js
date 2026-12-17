const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const vm = require("node:vm");

function player(settings = {}, paused = false) {
  const events = {};
  const calls = [];
  const video = {
    paused, currentTime: 12, readyState: 4,
    play() { this.paused = false; calls.push("play"); },
    pause() { this.paused = true; calls.push("pause"); }
  };
  const window = { addEventListener(name, fn) { events[name] = fn; } };
  const document = {
    ...window,
    querySelectorAll(selector) {
      assert.equal(selector, "video");
      return [video];
    }
  };
  const storage = {
    sync: { get(defaults, done) { done({ ...defaults, ...settings }); } },
    onChanged: { addListener(fn) { events.settings = fn; } }
  };
  vm.runInNewContext(fs.readFileSync("content.js", "utf8"), {
    window, document, chrome: { storage }
  });
  return { events, document, calls };
}

test("blur and visibility changes pause and resume only once", () => {
  const { events, document, calls } = player();
  events.blur();
  document.hidden = true;
  events.visibilitychange();
  assert.deepEqual(calls, ["pause"]);
  document.hidden = false;
  events.visibilitychange();
  events.focus();
  assert.deepEqual(calls, ["pause", "play"]);
});

test("a manual pause survives switching away", () => {
  const { events, calls } = player({}, true);
  events.blur();
  events.focus();
  assert.deepEqual(calls, []);
});

test("disabled, live settings changes and pause-only mode", () => {
  const { events, calls } = player({ enabled: false, autoResume: false });
  events.blur();
  events.focus();
  assert.deepEqual(calls, []);
  events.settings({ enabled: { newValue: true } });
  events.blur();
  events.focus();
  events.settings({ autoResume: { newValue: true } });
  events.focus();
  assert.deepEqual(calls, ["pause"]);
});

test("popup reads and syncs just the two preferences", () => {
  const elements = {};
  const html = fs.readFileSync("popup.html", "utf8");
  let saved;
  const document = {
    body: { classList: { toggle() {} } },
    getElementById(id) {
      assert.ok(html.includes(`id="${id}"`));
      return elements[id] = { addEventListener(name, fn) { this[name] = fn; } };
    }
  };
  const sync = {
    get(defaults, done) { done({ ...defaults, autoResume: false }); },
    set(values) { saved = { ...values }; }
  };
  vm.runInNewContext(fs.readFileSync("popup.js", "utf8"), {
    document, chrome: { storage: { sync } }
  });
  assert.equal(elements.enabled.checked, true);
  assert.equal(elements.autoResume.checked, false);
  elements.enabled.checked = false;
  elements.enabled.change();
  assert.deepEqual(saved, { enabled: false, autoResume: false });
  assert.match(elements.statusText.textContent, /standby/);
});
