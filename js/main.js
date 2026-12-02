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

  function fromHash() { return (location.hash || "#today").slice(1); }

  function start() {
    A.Modal.init();
    A.music.init();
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
