/* =====================================================================
   STORAGE — everything the user creates is saved here.
   For now it lives on the user's device (localStorage).
   Later, when user accounts exist, only this file needs to change:
   the rest of the app talks to `Store` and never to localStorage.
   ===================================================================== */

(function () {
  var KEY = "abr:v1";
  var listeners = [];

  function emptyState() {
    return {
      version: 1,
      stars: [],          // [{ id, itemId, title, type, topic, date, bright, at }]
      days: {},           // { "2026-11-28": { done:{}, notes:{}, answers:{}, opened:{} } }
      settings: { language: "fr", level: "intermediate", skyFilter: "all" }
    };
  }

  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return emptyState();
      var s = JSON.parse(raw);
      var base = emptyState();
      s.stars = s.stars || [];
      s.days = s.days || {};
      s.settings = Object.assign(base.settings, s.settings || {});
      return s;
    } catch (e) {
      return emptyState();
    }
  }

  var state = load();

  function persist() {
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable: keep in memory */ }
    listeners.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
  }

  function day(date) {
    if (!state.days[date]) state.days[date] = { done: {}, notes: {}, answers: {}, opened: {} };
    var d = state.days[date];
    d.done = d.done || {}; d.notes = d.notes || {}; d.answers = d.answers || {}; d.opened = d.opened || {};
    return d;
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  window.Store = {
    onChange: function (fn) { listeners.push(fn); },

    /* ---- completed items + stars ---- */
    isDone: function (date, itemId) {
      return !!(state.days[date] && state.days[date].done && state.days[date].done[itemId]);
    },

    /** item = { id, title, type, topic }. Toggles done and its star. */
    toggleDone: function (date, item) {
      var d = day(date);
      var starId = date + ":" + item.id;
      if (d.done[item.id]) {
        delete d.done[item.id];
        state.stars = state.stars.filter(function (s) { return s.id !== starId; });
      } else {
        d.done[item.id] = { title: item.title, type: item.type, topic: item.topic, at: Date.now() };
        state.stars.push({
          id: starId, itemId: item.id, title: item.title, type: item.type,
          topic: item.topic, date: date, bright: false, at: Date.now()
        });
      }
      persist();
      return !!d.done[item.id];
    },

    stars: function () { return state.stars; },

    toggleBright: function (starId) {
      var s = state.stars.find(function (x) { return x.id === starId; });
      if (s) { s.bright = !s.bright; persist(); }
      return s;
    },

    /* ---- notes: a list per pop-up per day ---- */
    notes: function (date, ctx) {
      return (state.days[date] && state.days[date].notes && state.days[date].notes[ctx]) || [];
    },
    saveNote: function (date, ctx, id, text, label) {
      var d = day(date);
      var list = d.notes[ctx] = d.notes[ctx] || [];
      var n = list.find(function (x) { return x.id === id; });
      if (!n) { n = { id: id || uid(), text: "", at: Date.now() }; list.push(n); }
      n.text = text; n.updated = Date.now();
      if (label) n.label = label;
      persist();
      return n.id;
    },
    deleteNote: function (date, ctx, id) {
      var d = day(date);
      if (!d.notes[ctx]) return;
      d.notes[ctx] = d.notes[ctx].filter(function (x) { return x.id !== id; });
      if (!d.notes[ctx].length) delete d.notes[ctx];
      persist();
    },
    newId: uid,

    /* ---- exercise answers ---- */
    answer: function (date, key) {
      return (state.days[date] && state.days[date].answers && state.days[date].answers[key]) || "";
    },
    setAnswer: function (date, key, value) {
      var d = day(date);
      if (value) d.answers[key] = value; else delete d.answers[key];
      persist();
    },

    /* ---- conversations with the AI coach (Express) ---- */
    chat: function (date, key) {
      return (state.days[date] && state.days[date].chats && state.days[date].chats[key]) || [];
    },
    addChatMessage: function (date, key, role, text) {
      var d = day(date);
      d.chats = d.chats || {};
      (d.chats[key] = d.chats[key] || []).push({ role: role, text: text, at: Date.now() });
      persist();
    },
    clearChat: function (date, key) {
      var d = day(date);
      if (d.chats) delete d.chats[key];
      persist();
    },

    /* ---- small flags, e.g. "creative box opened" ---- */
    flag: function (date, key) { return !!(state.days[date] && state.days[date].opened && state.days[date].opened[key]); },
    setFlag: function (date, key) { day(date).opened[key] = true; persist(); },

    /* ---- settings ---- */
    settings: function () { return state.settings; },
    setSetting: function (key, value) { state.settings[key] = value; persist(); },

    /* ---- whole days (for archive + progress) ---- */
    dayData: function (date) { return state.days[date] || null; },
    allDates: function () { return Object.keys(state.days).sort().reverse(); },
    hasActivity: function (date) {
      var d = state.days[date];
      if (!d) return false;
      return Object.keys(d.done || {}).length > 0 ||
             Object.keys(d.notes || {}).length > 0 ||
             Object.keys(d.answers || {}).length > 0 ||
             Object.keys(d.chats || {}).length > 0;
    }
  };
})();
