#!/usr/bin/env node
// Offline tests for the installable app (PWA): manifest, icons, service worker cache list and js/pwa.js.
// Run: node test/pwa.test.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const root = path.join(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

function pngSize(p) {
  const buf = fs.readFileSync(path.join(root, p));
  assert.strictEqual(buf.toString("ascii", 1, 4), "PNG", p + " is a PNG");
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
}

function precacheList() {
  const src = read("sw.js");
  const m = src.match(/const PRECACHE = (\[[\s\S]*?\]);/);
  assert.ok(m, "PRECACHE list found");
  return JSON.parse(m[1]);
}

function loadPwa(opts) {
  const listeners = {};
  const registered = [];
  const events = [];
  const win = {
    App: {},
    location: { protocol: opts.protocol || "https:" },
    navigator: {
      userAgent: opts.ua || "Mozilla/5.0 (Linux; Android 14) Chrome/131",
      maxTouchPoints: opts.touch || 0,
      standalone: false,
      serviceWorker: { register: (u) => { registered.push(u); return Promise.resolve(); } }
    },
    matchMedia: () => ({ matches: !!opts.standalone }),
    addEventListener: (name, fn) => { (listeners[name] = listeners[name] || []).push(fn); },
    dispatchEvent: (e) => events.push(e.type)
  };
  win.window = win;
  const sandbox = { window: win, Event: function (type) { this.type = type; }, Promise };
  vm.createContext(sandbox);
  vm.runInContext(read("js/pwa.js"), sandbox, { filename: "pwa.js" });
  const fire = (name, ev) => (listeners[name] || []).forEach((fn) => fn(ev));
  return { pwa: win.App.pwa, fire, registered, events };
}

let passed = 0;
async function test(name, fn) {
  try {
    await fn();
    passed++;
    console.log("  ok  " + name);
  } catch (err) {
    console.error("FAIL  " + name);
    console.error(err && err.stack ? err.stack : err);
    process.exitCode = 1;
  }
}

(async () => {
  console.log("PWA files");

  await test("manifest: name, standalone display, relative start/scope, icons that exist with the right sizes", () => {
    const m = JSON.parse(read("manifest.webmanifest"));
    assert.strictEqual(m.short_name, "Darwaza Dutch");
    assert.ok(m.name.startsWith("Darwaza Dutch"));
    assert.strictEqual(m.display, "standalone");
    assert.strictEqual(m.start_url, "./");
    assert.strictEqual(m.scope, "./");
    assert.ok(/^#[0-9a-f]{6}$/i.test(m.theme_color) && /^#[0-9a-f]{6}$/i.test(m.background_color));
    const purposes = m.icons.map((i) => i.purpose);
    assert.ok(purposes.includes("maskable") && purposes.includes("any"));
    for (const icon of m.icons) {
      assert.ok(fs.existsSync(path.join(root, icon.src)), icon.src + " exists");
      if (icon.type === "image/png") {
        const [w, h] = pngSize(icon.src);
        assert.strictEqual(w + "x" + h, icon.sizes, icon.src + " size");
      }
    }
    assert.ok(m.icons.some((i) => i.sizes === "192x192") && m.icons.some((i) => i.sizes === "512x512"));
    const [aw, ah] = pngSize("icons/apple-touch-icon.png");
    assert.strictEqual(aw + "x" + ah, "180x180");
  });

  await test("index.html links the manifest, icons and loads pwa.js before app.js", () => {
    const html = read("index.html");
    assert.ok(html.includes('<link rel="manifest" href="manifest.webmanifest">'));
    assert.ok(html.includes('<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">'));
    assert.ok(html.includes('<link rel="icon" href="icons/icon.svg"'));
    assert.ok(html.includes('<meta name="theme-color" content="#f97316">'));
    assert.ok(html.indexOf("js/pwa.js") > 0 && html.indexOf("js/pwa.js") < html.indexOf("js/app.js"));
  });

  await test("service worker precaches every file the page loads, and every listed file exists", () => {
    const list = precacheList();
    const html = read("index.html");
    const local = [];
    html.replace(/(?:src|href)="((?:js|css|icons)\/[^"]+|manifest\.webmanifest)"/g, (m, p) => local.push(p));
    assert.ok(local.length >= 20);
    for (const p of local) assert.ok(list.includes(p), "precache has " + p);
    for (const p of list) {
      if (p === "./") continue;
      assert.ok(fs.existsSync(path.join(root, p)), p + " exists");
    }
    assert.ok(list.includes("./") && list.includes("index.html"));
    assert.strictEqual(new Set(list).size, list.length, "no duplicates");
    const m = JSON.parse(read("manifest.webmanifest"));
    for (const icon of m.icons) assert.ok(list.includes(icon.src), "precache has " + icon.src);
    assert.ok(/const VERSION = "dd-v\d+";/.test(read("sw.js")));
  });

  console.log("js/pwa.js");

  await test("registers the service worker on load over http(s), never from file://", () => {
    const web = loadPwa({ protocol: "https:" });
    assert.strictEqual(web.registered.length, 0, "waits for load");
    web.fire("load");
    assert.deepStrictEqual(web.registered.slice(), ["sw.js"]);
    const disk = loadPwa({ protocol: "file:" });
    disk.fire("load");
    assert.strictEqual(disk.registered.length, 0);
  });

  await test("installState: manual → prompt after beforeinstallprompt → back after installing; ios; installed", async () => {
    const env = loadPwa({});
    assert.strictEqual(env.pwa.installState(), "manual");
    assert.strictEqual(await env.pwa.promptInstall(), false, "nothing to prompt yet");
    let prompted = 0;
    let prevented = 0;
    env.fire("beforeinstallprompt", { preventDefault: () => prevented++, prompt: () => prompted++, userChoice: Promise.resolve({ outcome: "accepted" }) });
    assert.strictEqual(prevented, 1, "the mini-infobar is suppressed");
    assert.strictEqual(env.pwa.installState(), "prompt");
    assert.ok(env.events.includes("dd:pwa"), "the app is told to re-render");
    assert.strictEqual(await env.pwa.promptInstall(), true);
    assert.strictEqual(prompted, 1);
    assert.strictEqual(env.pwa.installState(), "manual", "a prompt can only be used once");
    assert.strictEqual(loadPwa({ ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)" }).pwa.installState(), "ios");
    assert.strictEqual(loadPwa({ ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", touch: 5 }).pwa.installState(), "ios", "iPadOS");
    assert.strictEqual(loadPwa({ standalone: true }).pwa.installState(), "installed");
  });

  console.log("\n" + passed + " tests passed" + (process.exitCode ? " (with failures)" : ""));
})();
