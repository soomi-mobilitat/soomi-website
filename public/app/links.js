// What the /app page opens, by device and link. The app reads the same values
// (lib/src/common/deep_links/deep_link.dart in the frontend repo).

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

function isDay(text) {
  if (!DAY.test(text)) return false;
  const date = new Date(text + "T00:00:00Z");
  // 31 February is either invalid or turned into March, depending on the browser.
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === text;
}

// The query to pass on to the app: a community (c), or one of its trips or requests (e) and
// the day it leaves (d). Empty when there's none or any value is malformed; anything else in
// the address is dropped.
export function sharedQuery(search) {
  const params = new URLSearchParams(search);
  const c = params.get("c");
  const e = params.get("e");
  const d = params.get("d");
  if (c === null || !UUID.test(c)) return "";
  if (e === null && d === null) return "?c=" + c.toLowerCase();
  if (e === null || d === null || !UUID.test(e) || !isDay(d)) return "";
  return "?c=" + c.toLowerCase() + "&e=" + e.toLowerCase() + "&d=" + d;
}

export function platformOf(userAgent, maxTouchPoints) {
  if (
    /iPhone|iPad|iPod/.test(userAgent) ||
    (/Macintosh/.test(userAgent) && maxTouchPoints > 1) // modern iPad
  ) {
    return "ios";
  }
  return /Android/.test(userAgent) ? "android" : "desktop";
}

// What the page does:
// - shared: whether it opens something shared, with a button for the app and another for the store
// - automatic: the address it goes to by itself
// - replace: whether that leaves the page out of the history
// - open, store: the buttons' addresses
// - qr: the address the QR holds, on a computer
export function planFor({ userAgent, maxTouchPoints, address, app }) {
  const { origin, pathname, search } = new URL(address);
  const query = sharedQuery(search);
  const shared = query !== "";

  switch (platformOf(userAgent, maxTouchPoints)) {
    case "ios": {
      // Safari shows an error for a custom scheme when the app is missing, so it's only tried
      // for something shared. The App Store page offers to open the app if it's installed.
      const open = "soomi://open" + query;
      return shared
        ? { platform: "ios", shared, automatic: open, replace: false, open, store: app.iosStore }
        : { platform: "ios", shared, automatic: app.iosStore, replace: true, store: app.iosStore };
    }
    case "android": {
      // Chrome opens the app if installed, otherwise follows the fallback URL to the store.
      // It may block the automatic launch without a user gesture, so the button carries the
      // same link.
      const open = "intent://open" + query +
        "#Intent;scheme=soomi;package=" + app.androidPackage +
        ";S.browser_fallback_url=" + encodeURIComponent(app.androidStore) + ";end";
      return { platform: "android", shared, automatic: open, replace: false, open, store: app.androidStore };
    }
    default:
      return { platform: "desktop", shared, qr: origin + pathname + query };
  }
}
