import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import vm from "node:vm";

import { planFor, platformOf, sharedQuery } from "../public/app/links.js";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

// The same file as test/fixtures/deep_links.json in the frontend repo.
const links = JSON.parse(read("./fixtures/deep_links.json"));

const config = vm.createContext({});
vm.runInContext(read("../public/app/config.js"), config);
const app = config.SOOMI_APP;

const devices = {
  iphone: ["Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.1 Mobile/15E148 Safari/604.1", 5],
  ipad: ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.1 Safari/605.1.15", 5],
  mac: ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.1 Safari/605.1.15", 0],
  android: ["Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36", 5],
  windows: ["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36", 0],
};

const page = "https://soomi.cat/app/";
const plan = (device, query) => {
  const [userAgent, maxTouchPoints] = devices[device];
  return planFor({ userAgent, maxTouchPoints, address: page + (query ? "?" + query : ""), app });
};
const intent = (query) =>
  `intent://open${query}#Intent;scheme=soomi;package=${app.androidPackage};` +
  `S.browser_fallback_url=${encodeURIComponent(app.androidStore)};end`;

test("each device is told apart, an iPad from a Mac by its touch screen", () => {
  const platforms = Object.fromEntries(
    Object.entries(devices).map(([name, device]) => [name, platformOf(...device)]),
  );
  assert.deepEqual(platforms, {
    iphone: "ios", ipad: "ios", mac: "desktop", android: "android", windows: "desktop",
  });
});

describe("a valid link", () => {
  for (const { name, query, values } of links.valid) {
    const passedOn = "?" + new URLSearchParams(values);

    test(`${name}: only its own values are passed on`, () => {
      assert.equal(sharedQuery("?" + query), passedOn);
    });

    test(`${name}: iPhone and iPad try the app and offer both buttons`, () => {
      for (const device of ["iphone", "ipad"]) {
        assert.deepEqual(plan(device, query), {
          platform: "ios",
          shared: true,
          automatic: "soomi://open" + passedOn,
          replace: false,
          open: "soomi://open" + passedOn,
          store: app.iosStore,
        });
      }
    });

    test(`${name}: Android opens the app, or Google Play without it`, () => {
      assert.deepEqual(plan("android", query), {
        platform: "android",
        shared: true,
        automatic: intent(passedOn),
        replace: false,
        open: intent(passedOn),
        store: app.androidStore,
      });
    });

    test(`${name}: a computer's QR holds the whole link`, () => {
      assert.equal(plan("windows", query).qr, page + passedOn);
    });
  }
});

describe("without a link, or with a malformed one", () => {
  for (const { name, query } of links.invalid) {
    test(`${name}: nothing is passed on`, () => {
      assert.equal(sharedQuery("?" + query), "");
      for (const device of ["iphone", "ipad"]) {
        assert.deepEqual(plan(device, query), {
          platform: "ios",
          shared: false,
          automatic: app.iosStore,
          replace: true,
          store: app.iosStore,
        });
      }
      assert.equal(plan("android", query).automatic, intent(""));
      assert.equal(plan("android", query).shared, false);
      assert.equal(plan("mac", query).qr, page);
    });
  }
});

// Runs the page's own script against a minimal document.
describe("the page", () => {
  const html = read("../public/app/index.html");
  const script = html
    .match(/<script type="module">([\s\S]*?)<\/script>/)[1]
    .replace(/^\s*import .*$/m, "");

  function open(device, query) {
    const [userAgent, maxTouchPoints] = devices[device];
    const elements = {};
    for (const [tag, id] of html.matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g)) {
      const classes = new Set((tag.match(/class="([^"]*)"/)?.[1] ?? "").split(" "));
      elements[id] = {
        visible: () => !classes.has("hidden"),
        classList: { remove: (c) => classes.delete(c), add: (c) => classes.add(c) },
      };
    }
    const went = [];
    const location = {
      get href() { return page + (query ? "?" + query : ""); },
      set href(to) { went.push(["go", to]); },
      replace: (to) => went.push(["replace", to]),
    };
    const loaded = [];
    const timers = [];
    vm.runInNewContext(script, {
      planFor,
      SOOMI_APP: app,
      navigator: { userAgent, maxTouchPoints },
      window: { location },
      setTimeout: (...args) => timers.push(args),
      document: {
        getElementById: (id) => {
          assert.ok(elements[id], `no element with id "${id}"`);
          return elements[id];
        },
        createElement: () => ({}),
        body: { appendChild: (node) => loaded.push(node) },
      },
    });
    assert.equal(timers.length, 0, "it never jumps after a while");
    return { elements, went, loaded };
  }

  const link = links.valid[0].query;

  test("iPhone with a link: goes to the app, both buttons stay", () => {
    const { elements, went } = open("iphone", link);
    assert.deepEqual(went, [["go", "soomi://open?" + link]]);
    assert.ok(elements.mobile.visible() && !elements.desktop.visible());
    assert.ok(elements["open-link"].visible());
    assert.equal(elements["open-link"].href, "soomi://open?" + link);
    assert.equal(elements["store-link"].href, app.iosStore);
  });

  test("iPhone without a link: straight to the App Store, one button", () => {
    const { elements, went } = open("iphone", "");
    assert.deepEqual(went, [["replace", app.iosStore]]);
    assert.ok(!elements["open-link"].visible());
    assert.equal(elements["store-link"].href, app.iosStore);
    assert.equal(elements["store-link"].textContent, "Ves a l'App Store");
  });

  test("Android with a link: goes to the app, the second button to Google Play", () => {
    const { elements, went } = open("android", link);
    assert.deepEqual(went, [["go", intent("?" + link)]]);
    assert.equal(elements["open-link"].href, intent("?" + link));
    assert.equal(elements["store-link"].href, app.androidStore);
  });

  test("Android without a link: one button, which also opens the app if installed", () => {
    const { elements, went } = open("android", "");
    assert.deepEqual(went, [["go", intent("")]]);
    assert.ok(!elements["open-link"].visible());
    assert.equal(elements["store-link"].href, intent(""));
  });

  test("computer: only the QR", () => {
    const { elements, went, loaded } = open("windows", link);
    assert.deepEqual(went, []);
    assert.ok(elements.desktop.visible() && !elements.mobile.visible());
    assert.equal(loaded.length, 1);
  });
});
