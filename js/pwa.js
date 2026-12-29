// Installable app (PWA): registers the service worker and keeps track of the install prompt.
(function () {
  const App = (window.App = window.App || {});
  let deferred = null;

  function isStandalone() {
    return !!((window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone);
  }

  function isIOS() {
    const ua = window.navigator.userAgent || "";
    return /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && window.navigator.maxTouchPoints > 1);
  }

  function notify() {
    try { window.dispatchEvent(new Event("dd:pwa")); } catch (e) { /* ignore */ }
  }

  // "installed" | "prompt" (browser install button available) | "ios" (Share → Add to Home Screen) | "manual"
  function installState() {
    if (isStandalone()) return "installed";
    if (deferred) return "prompt";
    if (isIOS()) return "ios";
    return "manual";
  }

  function promptInstall() {
    if (!deferred) return Promise.resolve(false);
    const ev = deferred;
    deferred = null;
    ev.prompt();
    return (ev.userChoice || Promise.resolve({})).then((choice) => {
      notify();
      return !!(choice && choice.outcome === "accepted");
    });
  }

  if (typeof window.addEventListener === "function") {
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferred = e;
      notify();
    });
    window.addEventListener("appinstalled", () => {
      deferred = null;
      notify();
    });
  }

  // Service workers need http(s); opening index.html from disk (file://) keeps working without one.
  if (window.navigator && "serviceWorker" in window.navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener("load", () => {
      window.navigator.serviceWorker.register("sw.js").catch(() => { /* offline support is optional */ });
    });
  }

  App.pwa = { installState, promptInstall, isStandalone, isIOS };
})();
