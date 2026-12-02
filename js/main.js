/* =====================================================================
   MAIN — starts the app and switches between the tabs:
   Today · Articulation · Explore · Archive
   ===================================================================== */

(function () {
  var A = window.ABR;
  var VIEWS = ["today", "articulate", "explore", "archive"];
  var current = null;

  function show(name) {
    if (VIEWS.indexOf(name) < 0) name = "today";
    if (current && current !== name && A.views[current].leave) A.views[current].leave();
    current = name;
    document.body.setAttribute("data-view", name);
    VIEWS.forEach(function (v) {
      document.getElementById("view-" + v).hidden = v !== name;
      var tab = document.querySelector('[data-tab="' + v + '"]');
      if (tab) {
        tab.classList.toggle("on", v === name);
        if (v === name) tab.setAttribute("aria-current", "page"); else tab.removeAttribute("aria-current");
      }
    });
    A.views[name].render();
    window.scrollTo(0, 0);
  }

  /* Dark mode (sky background) or Light mode (large sky header). Remembered on this device. */
  function applyTheme(theme) {
    document.body.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-btn]").forEach(function (b) {
      var on = b.getAttribute("data-theme-btn") === theme;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    window.dispatchEvent(new Event("resize")); // let the skies measure themselves again
  }

  function fromHash() { return (location.hash || "#today").slice(1); }

  function start() {
    A.Modal.init();
    applyTheme(Store.settings().theme === "light" ? "light" : "dark");
    document.querySelectorAll("[data-theme-btn]").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        var t = b.getAttribute("data-theme-btn");
        Store.setSetting("theme", t);
        applyTheme(t);
      });
    });
    window.addEventListener("hashchange", function () { show(fromHash()); });
    // After a pop-up closes, refresh the page behind it.
    A.Modal.afterClose(function () { if (current && current !== "articulate") A.views[current].render(); else A.views.today.updateHeaderStats(); });
    Store.onChange(function () {
      A.refreshDoneButtons();
      A.views.today.updateHeaderStats();
      var mc = document.getElementById("map-count");
      if (mc) { var st = Store.stars(); mc.textContent = st.length + (st.length === 1 ? " star" : " stars") + " · " + st.filter(function (x) { return x.bright; }).length + " yours"; }
    });
    show(fromHash());
    if ("speechSynthesis" in window) window.speechSynthesis.getVoices();
  }

  document.addEventListener("DOMContentLoaded", start);
})();
