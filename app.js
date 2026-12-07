/* Jean’s Daily Exercises — app logic. Plain JS, no build step; progress is kept in this browser’s localStorage. */
(function () {
  "use strict";
  const D = window.SS_DATA, V = window.SS_VIDEOS || {};
  const EX = {}; D.EX.forEach(e => { EX[e.id] = e; });
  const PATH = {}; D.PATHS.forEach(p => { PATH[p.id] = p; });
  const STEPS = {}; D.PATHS.forEach(p => { STEPS[p.id] = D.EX.filter(e => e.path === p.id && e.lvl > 0 && !e.altOnly && !e.retired).sort((a, b) => a.lvl - b.lvl); });
  const WARM = {}; D.WARM.forEach(w => { WARM[w.id] = w; });
  const COOL = {}; D.COOL.forEach(c => { COOL[c.id] = c; });
  const PLAN_V = 1;
  const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const DOW_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const EQUIP = [
    { k: "ladder", label: "Swedish ladder" }, { k: "band", label: "Resistance bands" }, { k: "weights", label: "8 lb hand weights (pair)" },
    { k: "vest", label: "10 lb weight vest" }, { k: "treadmill", label: "Treadmill" }, { k: "slack", label: "GIBBON slackboard" },
    { k: "mat", label: "Yoga mat" }];
  const EQUIP_LABEL = {}; EQUIP.forEach(q => { EQUIP_LABEL[q.k] = q.label; });
  const HEALTH = [
    { k: "bone", label: "Osteoporosis or osteopenia", hides: ["flex", "twist"], note: "Stretches that round or twist the spine are left out. Bend at the hips, not the waist — the hip hinge in your plan teaches exactly that." },
    { k: "noimpact", label: "Told to avoid impact, or a past spine fracture", hides: ["impact"], note: "Heel drops are left out." },
    { k: "hip", label: "Hip replacement", hides: ["hipflex"], note: "Deep hip bends and crossed legs are left out. Your surgeon’s precautions come first." },
    { k: "knee", label: "Knee replacement or sore knees", hides: ["kneel", "kneebend"], note: "Kneeling and deep knee bends are left out. Squat and lunge only as low as is comfortable." },
    { k: "shoulder", label: "Shoulder pain", hides: ["overhead"], note: "Overhead lifting is left out." },
    { k: "heart", label: "High blood pressure or a heart condition", hides: [], note: "Keep breathing — never hold your breath — and stay at an effort where you can still talk. Get your doctor’s OK first." },
    { k: "falls", label: "A fall in the last year, or dizzy spells", hides: ["free"], note: "Balance work always keeps a hand on the ladder. Please tell your doctor about any fall." },
    { k: "nofloor", label: "I’d rather not get down on the floor", hides: ["floor"], note: "Everything stays standing or on the chair." }];
  const DAYTYPES = [{ k: "strength", label: "Strength", short: "Strength", icon: "💪" }, { k: "walk", label: "Walk & balance", short: "Walk", icon: "🚶‍♀️" }, { k: "rest", label: "Rest", short: "Rest", icon: "🌿" }];
  const DT = {}; DAYTYPES.forEach(d => { DT[d.k] = d; });
  /* STEADI 30-second chair stand: "below average" cut-offs for women (CDC, 2017) */
  const CHAIR_NORMS = [[60, 64, 12], [65, 69, 11], [70, 74, 10], [75, 79, 10], [80, 84, 9], [85, 89, 8], [90, 94, 4]];
  const BAL_STAGES = ["Feet side by side", "Half-step (instep against big toe)", "Heel-to-toe", "One leg"];

  /* ---------------- state ---------------- */
  const KEY = "strongsteady.v1";
  /* starting steps for someone in good health and mobility (the questions can move any of them) */
  const START = { sit: 3, step: 3, hinge: 3, calf: 1, push: 2, row: 2, press: 1, core: 2, carry: 1, balance: 3, slack: 1, walk: 1, floor: 2 };
  function defaults() {
    const level = {}; D.PATHS.forEach(p => { level[p.id] = START[p.id] || 0; });
    const equip = {}; EQUIP.forEach(q => { equip[q.k] = true; });
    const health = {}; HEALTH.forEach(h => { health[h.k] = false; });
    return { v: 1, onboarded: false, name: "Jean", age: 65,
      settings: { week: { 0: "rest", 1: "strength", 2: "walk", 3: "walk", 4: "strength", 5: "rest", 6: "walk" }, minutes: 30, text: "large", theme: "light", sound: true, equip, health },
      level, bump: {}, log: {}, plans: {}, drafts: {}, shuffle: {}, checkups: [], mig: 2 };
  }
  function load() {
    const base = defaults();
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === 1) {
        s.settings = Object.assign(base.settings, s.settings || {});
        s.settings.equip = Object.assign(defaults().settings.equip, s.settings.equip || {});
        s.settings.health = Object.assign(defaults().settings.health, s.settings.health || {});
        s.settings.week = Object.assign(defaults().settings.week, s.settings.week || {});
        s.level = Object.assign(base.level, s.level || {});
        ["log", "plans", "drafts", "shuffle"].forEach(k => { if (!s[k] || typeof s[k] !== "object") s[k] = {}; });
        if (!Array.isArray(s.checkups)) s.checkups = [];
        if (!s.bump || typeof s.bump !== "object") s.bump = {};
        if (!s.mig || s.mig < 2) {
          /* v2: chair moves became ladder moves, seated presses standing ones, walks start at 20 minutes */
          const remap = { sit: [0, 1, 2, 3, 3, 5], press: [0, 1, 1, 2, 4], walk: [0, 0, 0, 1, 2, 3, 4, 5] };
          Object.keys(remap).forEach(k => { const m = remap[k]; s.level[k] = m[Math.min(s.level[k] || 0, m.length - 1)]; });
          if (!s.onboarded) Object.keys(START).forEach(k => { s.level[k] = Math.max(s.level[k] || 0, START[k]); });
          s.mig = 2;
        }
        return s;
      }
    } catch (e) { /* fall through */ }
    return base;
  }
  let S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Couldn’t save — your browser’s storage is full or blocked."); } }

  /* ---------------- helpers ---------------- */
  const $ = (sel, el) => (el || document).querySelector(sel);
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function pad(n) { return String(n).padStart(2, "0"); }
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parseYmd(s) { const p = s.split("-").map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  const FORCED_TODAY = (new URLSearchParams(location.search)).get("today");
  function todayStr() { return FORCED_TODAY && /^\d{4}-\d{2}-\d{2}$/.test(FORCED_TODAY) ? FORCED_TODAY : ymd(new Date()); }
  function addDays(s, n) { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); }
  function weekStart(s) { const d = parseYmd(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return ymd(d); }
  function weekIndex(s) { return Math.round((parseYmd(weekStart(s)) - new Date(2024, 0, 1)) / 604800000); }
  function prettyDate(s) { const d = parseYmd(s); return DOW_LONG[d.getDay()] + ", " + MONTHS[d.getMonth()] + " " + d.getDate(); }
  function hashStr(s) { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rngFrom(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffled(arr, rng) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function vid(key) { const v = V[key]; return v && v.id ? v : null; }
  function thumb(id) { return "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"; }
  function unitWord(e, n) { if (e.type === "hold") return n === 1 ? "second" : "seconds"; if (e.type === "walk") return "minutes"; if (e.unit) return e.unit; return n === 1 ? "time" : "times"; }
  function bumpStep(e) { return e.type === "walk" ? 5 : e.type === "hold" ? (e.verb ? 15 : 10) : (e.target >= 10 ? 2 : 1); }
  function bumpCap(e) { return e.type === "walk" ? 60 : e.type === "hold" ? 120 : 30; }
  function tgt(e) { return Math.min(bumpCap(e), e.target + (S.bump[e.id] || 0) * bumpStep(e)); }
  function doseText(e, sets) {
    const n = sets || e.sets, t = tgt(e);
    if (e.type === "walk") return t + " minutes";
    const per = e.side ? " each side" : "";
    return n + (n === 1 ? " set" : " sets") + " × " + t + " " + (e.type === "hold" ? (e.verb ? "seconds of walking" : "seconds") : unitWord(e, t)) + per;
  }

  /* ---------------- rules: equipment, health, levels ---------------- */
  function hiddenFlags() { const out = new Set(); HEALTH.forEach(h => { if (S.settings.health[h.k]) h.hides.forEach(f => out.add(f)); }); return out; }
  function allowed(item) {
    if (!item) return false;
    const eq = S.settings.equip, hide = hiddenFlags();
    return (item.equip || []).every(k => eq[k]) && !(item.flags || []).some(f => hide.has(f));
  }
  function whyHidden(item) {
    const eq = S.settings.equip, out = [];
    (item.equip || []).forEach(k => { if (!eq[k]) out.push("needs your " + EQUIP_LABEL[k].toLowerCase()); });
    HEALTH.forEach(h => { if (S.settings.health[h.k] && h.hides.some(f => (item.flags || []).includes(f))) out.push("left out for: " + h.label.toLowerCase()); });
    return out.join("; ");
  }
  function lvl(path) { return Math.max(0, Math.min(S.level[path] || 0, STEPS[path].length - 1)); }
  function idxOf(e) { return STEPS[e.path] ? STEPS[e.path].indexOf(e) : -1; }
  function pick(path) {
    const st = STEPS[path], i = lvl(path);
    const ok = e => (e && allowed(e)) ? e : (e && e.alt && allowed(EX[e.alt]) ? EX[e.alt] : null);
    for (let j = i; j >= 0; j--) { const r = ok(st[j]); if (r) return { ex: r, wanted: st[i], moved: j < i ? "down" : (r !== st[j] ? "alt" : null) }; }
    for (let j = i + 1; j < st.length; j++) { const r = ok(st[j]); if (r) return { ex: r, wanted: st[i], moved: "up" }; }
    return null;
  }
  function stepOf(e) { if (e.altOnly) { const main = D.EX.find(x => x.alt === e.id); return main ? idxOf(main) : 0; } return idxOf(e); }
  function setLevel(path, i) { S.level[path] = Math.max(0, Math.min(i, STEPS[path].length - 1)); }

  /* ---------------- plan generator ---------------- */
  function dayType(s) { return S.settings.week[parseYmd(s).getDay()] || "rest"; }
  function strengthDays() { return [1, 2, 3, 4, 5, 6, 0].filter(d => S.settings.week[d] === "strength"); }
  function abFor(s) {
    const days = strengthDays(), d = parseYmd(s).getDay(), ord = days.indexOf(d);
    return ((weekIndex(s) * days.length + Math.max(0, ord)) % 2 === 0) ? "A" : "B";
  }
  function cardFor(slot, path) { const p = pick(path); return p ? { slot, path, ex: p.ex.id, moved: p.moved, wanted: p.wanted.id } : null; }
  function genPlan(dateStr) {
    const kind = dayType(dateStr), m = S.settings.minutes;
    const rng = rngFrom(hashStr(dateStr + "|" + (S.shuffle[dateStr] || 0)));
    const standing = D.COOL.filter(c => !c.mat && allowed(c)).map(c => c.id);
    const onMat = D.COOL.filter(c => c.mat && allowed(c)).map(c => c.id);
    if (kind === "rest") {
      const cool = shuffled(standing, rng).slice(0, onMat.length ? 2 : 4).concat(shuffled(onMat, rng).slice(0, 2));
      return { v: PLAN_V, date: dateStr, kind, name: "Rest day", cards: [], warm: [], cool, floor: null };
    }
    if (kind === "walk") {
      const cards = [cardFor("w0", "walk"), cardFor("b0", "balance"), m >= 30 ? cardFor("b1", "slack") : null].filter(Boolean);
      if (!cards.some(c => c.path === "walk")) cards.unshift({ slot: "w0", path: null, ex: "walk-outside" });
      else if (m >= 45 && allowed(EX["tandem-walk"])) cards.push({ slot: "b2", path: null, ex: "tandem-walk" });
      const rest = standing.filter(id => id !== "c-calf");
      const cool = (standing.includes("c-calf") ? ["c-calf"] : []).concat(shuffled(rest, rng)).slice(0, m <= 20 ? 2 : 3);
      return { v: PLAN_V, date: dateStr, kind, name: "Walk & balance", cards, warm: [], cool, floor: null };
    }
    const ab = abFor(dateStr);
    const order = ab === "A" ? ["sit", "row", "push", "core", "calf", "x:upper"] : ["step", "hinge", "press", "carry", "row", "x:lower"];
    const count = m <= 20 ? 3 : (m <= 30 ? 4 : 6);
    const cards = [];
    for (const k of order) {
      if (cards.length >= count) break;
      if (k.startsWith("x:")) {
        const pool = D.EX.filter(e => e.extra && e.zone === k.slice(2) && allowed(e));
        if (pool.length) cards.push({ slot: "s" + cards.length, path: null, ex: shuffled(pool, rng)[0].id });
        continue;
      }
      const c = cardFor("s" + cards.length, k); if (c) cards.push(c);
    }
    /* if equipment or health settings removed some, top up from the other day’s list */
    const other = ab === "A" ? ["step", "hinge", "carry", "press"] : ["sit", "push", "core", "calf"];
    for (const k of other) { if (cards.length >= count) break; if (cards.some(c => c.path === k)) continue; const c = cardFor("s" + cards.length, k); if (c) cards.push(c); }
    const bal = [cardFor("b0", "balance"), m >= 30 ? cardFor("b1", "slack") : null].filter(Boolean);
    const tread = allowed(EX["walk-warmup"]) ? { slot: "w0", path: null, ex: "walk-warmup" } : null;
    const dayEx = new Set(cards.concat(bal).map(c => c.ex));
    const up = shuffled(D.WARM.filter(w => w.tag === "upper" && allowed(w) && !repeats(w.id, dayEx)).map(w => w.id), rng);
    const low = shuffled(D.WARM.filter(w => w.tag === "lower" && allowed(w) && !repeats(w.id, dayEx)).map(w => w.id), rng);
    const nWarm = m <= 20 ? 1 : 2;
    const seq = ab === "A" ? [up, low, up] : [low, up, low];
    const warm = tread || repeats("w-march", dayEx) ? [] : ["w-march"]; const used = new Set(), want = warm.length + nWarm;
    for (let i = 0; i < 3 && warm.length < want; i++) { const id = (seq[i] || []).find(x => !used.has(x)); if (id) { warm.push(id); used.add(id); } }
    const floor = ab === "B" && !S.settings.health.nofloor ? cardFor("f0", "floor") : null;
    const cool = floor && onMat.length
      ? shuffled(onMat, rng).slice(0, 2).concat(shuffled(standing, rng).slice(0, m <= 20 ? 0 : 1))
      : shuffled(standing, rng).slice(0, m <= 20 ? 2 : 3);
    return { v: PLAN_V, date: dateStr, kind, ab, name: ab === "A" ? "Strength A — squats, rows, push-ups" : "Strength B — steps, hips, arms", cards: (tread ? [tread] : []).concat(cards, bal), warm, cool, floor };
  }
  /* warm-up items that are the same move as an exercise card: never both on one day */
  const SAME_MOVE = { "w-ladder-reach": ["ladder-hand-walk"], "w-march": ["ladder-march"], "w-mini-squats": ["ladder-squat", "ladder-squat-light", "ladder-squat-slow"] };
  function repeats(id, exs) { return (SAME_MOVE[id] || []).some(x => exs.has(x)); }
  function tidy(plan, dateStr) {
    /* saved plans may still pair them: hide the warm-up repeat on display unless it was already ticked (nothing is saved) */
    if (!plan.warm || !plan.warm.length) return plan;
    const exs = new Set(allCards(plan).map(c => c.ex)), ck = ((S.drafts[dateStr] || {}).check) || {};
    const warm = plan.warm.filter(id => ck[id] || !repeats(id, exs));
    return warm.length === plan.warm.length ? plan : Object.assign({}, plan, { warm });
  }
  function planFor(dateStr) { const fz = S.plans[dateStr]; return tidy(fz && fz.v === PLAN_V ? fz : genPlan(dateStr), dateStr); }
  function freeze(dateStr) { if (!S.plans[dateStr]) S.plans[dateStr] = genPlan(dateStr); }
  function allCards(plan) { return plan.cards.concat(plan.floor ? [plan.floor] : []); }
  function setsFor(plan, e) { return S.settings.minutes <= 20 && e.type !== "walk" ? Math.min(e.sets, 2) : e.sets; }
  function estimateMin(plan) {
    if (plan.kind === "rest") return 10;
    let sec = plan.warm.reduce((t, id) => t + (id === "w-treadmill" ? 300 : (id === "w-march" ? 120 : 60)), 0) + plan.cool.length * 60;
    allCards(plan).forEach(c => {
      const e = EX[c.ex], n = setsFor(plan, e), sides = e.side ? 2 : 1;
      if (e.type === "walk") { sec += tgt(e) * 60; return; }
      const work = (e.type === "hold" ? tgt(e) : tgt(e) * 4) * sides;
      sec += n * (work + (e.path === "balance" || e.path === "slack" ? 20 : e.rest)) + 30;
    });
    return Math.max(10, Math.round(sec / 300) * 5);
  }
  function unfreezeFuture() {
    const t = todayStr();
    Object.keys(S.plans).forEach(d => { if (d >= t && !hasProgress(d)) delete S.plans[d]; });
  }

  /* ---------------- drafts & log ---------------- */
  function draft(d) { if (!S.drafts[d]) S.drafts[d] = { sets: {}, check: {}, rate: {}, ups: [] }; const r = S.drafts[d]; r.rate = r.rate || {}; r.ups = r.ups || []; return r; }
  function hasProgress(d) {
    const r = S.drafts[d]; if (!r) return false;
    return Object.keys(r.sets || {}).some(k => (r.sets[k] || []).some(Boolean)) || Object.keys(r.check || {}).some(k => r.check[k]) || !!(S.log[d] && S.log[d].finished);
  }
  function syncLog(d) {
    const plan = planFor(d), r = S.drafts[d];
    if (!r) { delete S.log[d]; return; }
    let sets = 0, walkMin = 0, balance = false, moves = 0;
    allCards(plan).forEach(c => {
      const e = EX[c.ex], done = (r.sets[c.slot] || []).filter(Boolean).length;
      if (!done) return;
      moves++; sets += done;
      if (e.type === "walk") walkMin += tgt(e);
      if (e.path === "balance" || e.path === "slack" || e.id === "tandem-walk") balance = true;
    });
    if (r.check["w-treadmill"]) walkMin += 5;
    const checks = Object.keys(r.check).filter(k => r.check[k]).length;
    const prev = S.log[d] || {};
    if (!sets && !checks && !prev.finished) { delete S.log[d]; return; }
    S.log[d] = { kind: plan.kind, name: plan.name, moves, sets, checks, walkMin, balance, ups: r.ups.length, finished: !!prev.finished, ts: Date.now() };
  }


  /* ---------------- rendering ---------------- */
  const app = () => $("#app");
  function route() { const h = location.hash.replace(/^#\/?/, ""); const p = h.split("/"); return { page: p[0] || "today", arg: p[1] || null }; }
  function render() {
    const r = route();
    applyPrefs();
    let html;
    if (r.page === "today") html = viewToday(r.arg && /^\d{4}-\d{2}-\d{2}$/.test(r.arg) ? r.arg : todayStr());
    else if (r.page === "library") html = viewLibrary();
    else if (r.page === "path" && PATH[r.arg]) html = viewPath(r.arg);
    else if (r.page === "ex" && (EX[r.arg] || WARM[r.arg] || COOL[r.arg])) html = viewEx(r.arg);
    else if (r.page === "progress") html = viewProgress();
    else if (r.page === "guide") html = viewGuide();
    else if (r.page === "settings") html = viewSettings();
    else if (r.page === "start") html = viewStart();
    else html = viewToday(todayStr());
    app().innerHTML = html;
    document.querySelectorAll(".tabs a").forEach(a => { a.classList.toggle("on", a.dataset.page === (r.page === "path" || r.page === "ex" ? "library" : r.page)); });
  }
  function rerender() { const y = window.scrollY; render(); window.scrollTo(0, y); }

  function greeting() {
    const h = new Date().getHours(), who = S.name ? ", " + esc(S.name) : "";
    return (h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening") + who;
  }
  function weekStrip(dateStr) {
    const ws = weekStart(dateStr), today = todayStr();
    let h = '<nav class="week" aria-label="This week">';
    h += '<a class="wk-nav" href="#/today/' + addDays(ws, -7) + '" aria-label="Previous week">‹</a>';
    for (let i = 0; i < 7; i++) {
      const d = addDays(ws, i), t = dayType(d), dd = parseYmd(d), L = S.log[d];
      const cls = ["wk-day", "t-" + t, d === dateStr ? "sel" : "", d === today ? "today" : ""].join(" ");
      h += '<a class="' + cls + '" href="#/today/' + d + '"><span class="wk-dow">' + DOW[dd.getDay()] + '</span><span class="wk-num">' + dd.getDate() + '</span><span class="wk-ico" aria-label="' + DT[t].label + '">' + DT[t].icon + "</span>" + (L ? '<span class="wk-done" aria-label="done">✓</span>' : "") + "</a>";
    }
    h += '<a class="wk-nav" href="#/today/' + addDays(ws, 7) + '" aria-label="Next week">›</a></nav>';
    return h;
  }
  function healthNotes() {
    return HEALTH.filter(h => S.settings.health[h.k] && h.k !== "nofloor").map(h => "<li>" + esc(h.note) + "</li>").join("");
  }
  /* Finished items fold to one line so what is left stands out; tap a folded line to open it again.
     Display only: nothing is saved, so plans, sets and ticks are untouched. */
  const openDone = new Set();
  function cardDone(plan, c, dateStr) {
    const r = S.drafts[dateStr]; if (!r) return false;
    const e = EX[c.ex], n = e.type === "walk" ? 1 : setsFor(plan, e);
    return (((r.sets || {})[c.slot]) || []).filter(Boolean).length >= n;
  }
  function cardIt(plan, c, dateStr, dr) { return { done: cardDone(plan, c, dateStr), html: exCard(plan, c, dateStr, dr) }; }
  function checkIt(w, dateStr, dr) { return { done: !!(w && dr.check && dr.check[w.id]), html: checkItem(w, dateStr, dr) }; }
  function sectionFold(dateStr, key, title, sub, items, wrap) {
    items = items.filter(Boolean);
    const all = items.length > 0 && items.every(x => x.done), k = dateStr + "|sec|" + key;
    if (all && !openDone.has(k))
      return '<button class="secdone" data-act="toggle-done" data-key="' + esc(k) + '" aria-expanded="false"><span class="dtick">✓</span><span class="secname">' + title + '</span><span class="dsum">' + (items.length === 1 ? "done" : "all done") + '</span><span class="dchev" aria-hidden="true">▸</span></button>';
    const body = items.map(x => x.html).join("");
    return sectionHead(title, sub) + (all ? '<button class="linkbtn fold" data-act="toggle-done" data-key="' + esc(k) + '">Fold this section ▴</button>' : "") + (wrap ? '<div class="' + wrap + '">' + body + "</div>" : body);
  }
  function viewToday(dateStr) {
    const today = todayStr(), plan = planFor(dateStr), dr = S.drafts[dateStr] || { sets: {}, check: {}, rate: {}, ups: [] };
    const isToday = dateStr === today, L = S.log[dateStr];
    let h = "";
    if (!S.onboarded) h += '<section class="welcome"><h1>Jean’s Daily Exercises</h1><p>Strength, balance and mobility at home — with the Swedish ladder, bands, light weights, the treadmill and the slackboard.</p><a class="btn primary big" href="#/start">Start here: 6 quick questions</a><p class="muted">Already done? Your plan is below.</p></section>';
    h += '<section class="hero"><div class="hello">' + (isToday ? greeting() : esc(prettyDate(dateStr))) + '</div>' +
      '<h1>' + DT[plan.kind].icon + " " + esc(plan.name) + "</h1>" +
      '<div class="hero-meta">' + (isToday ? "Today · " : "") + (plan.kind === "rest" ? "optional 10-minute stretch" : "about " + estimateMin(plan) + " minutes") + "</div>" +
      (plan.kind !== "rest" ? '<button class="linkbtn" data-act="shuffle" data-date="' + dateStr + '">↻ Different warm-up &amp; stretches</button>' : "") + "</section>";
    h += weekStrip(dateStr);
    if (dateStr > today) h += '<div class="note">A look ahead — the exact exercises follow your progress on the day.</div>';
    const hn = healthNotes(); if (hn && plan.kind !== "rest") h += '<details class="note"><summary>Your health notes</summary><ul>' + hn + "</ul></details>";
    if (isToday && dueCheckup()) h += '<a class="note link" href="#/progress">📋 Monthly check-up due: the 30-second chair stand and balance test (3 minutes). <b>Do it on the Progress page</b></a>';

    if (plan.kind === "rest") {
      h += sectionFold(dateStr, "rest", "Rest &amp; recover", "No workout today. A walk outside and a few gentle stretches help — if you feel like it.", plan.cool.map(id => checkIt(COOL[id], dateStr, dr)), "checklist");
      h += finishBlock(dateStr, L, "Mark today done");
      return h;
    }
    const strength = plan.cards.filter(c => /^s/.test(c.slot)), bal = plan.cards.filter(c => /^b/.test(c.slot)), walk = plan.cards.filter(c => /^w/.test(c.slot));
    let n = 1; const num = t => (n++) + ". " + t;
    if (walk.length) h += sectionFold(dateStr, "walk", num("Walk"), plan.kind === "strength" ? "On the treadmill — this is your warm-up" : "Safety key on, start slowly", walk.map(c => cardIt(plan, c, dateStr, dr)));
    if (plan.warm.length) h += sectionFold(dateStr, "warm", num(walk.length ? "Loosen up" : "Warm up"), walk.length ? "A minute or two for the joints, at the ladder" : "Gently, about 5 minutes", plan.warm.map(id => checkIt(WARM[id], dateStr, dr)), "checklist");
    if (bal.length) h += sectionFold(dateStr, "bal", num("Balance"), "Right next to the ladder — grab a rung whenever you need it", bal.map(c => cardIt(plan, c, dateStr, dr)));
    if (strength.length) h += sectionFold(dateStr, "strength", num("Strength"), "Rest about a minute between sets. The last few reps should feel hard but still smooth.", strength.map(c => cardIt(plan, c, dateStr, dr)));
    if (plan.floor) h += sectionFold(dateStr, "floor", num("Down to the mat"), "Practise getting down — then do your stretches there", [cardIt(plan, plan.floor, dateStr, dr)]);
    h += sectionFold(dateStr, "cool", num("Stretch"), "Hold each stretch gently — no bouncing, no pain", plan.cool.map(id => checkIt(COOL[id], dateStr, dr)), "checklist");
    h += finishBlock(dateStr, L, plan.kind === "walk" ? "Finish" : "Finish workout");
    return h;
  }
  function finishBlock(dateStr, L, label) {
    return '<div class="finish"><button class="btn primary big" data-act="finish" data-date="' + dateStr + '">' + (L && L.finished ? "✓ Done — see summary" : label) + "</button>" +
      '<p class="muted small">Everything is saved as you tap it.</p></div>';
  }
  function sectionHead(t, sub) { return '<h2 class="sec">' + t + (sub ? '<span class="sub">' + sub + "</span>" : "") + "</h2>"; }
  function videoBtn(key, box) {
    const v = vid(key); if (!v) return "";
    return '<button class="thumb" data-act="demo" data-vid="' + esc(v.id) + '" data-box="' + box + '" aria-label="Play the demo video"><img loading="lazy" src="' + thumb(v.id) + '" alt=""><span class="play">▶</span></button>';
  }
  function checkItem(w, dateStr, dr) {
    if (!w) return "";
    const on = !!(dr.check && dr.check[w.id]), box = "iv-" + w.id, dkey = dateStr + "|" + w.id;
    if (on && !openDone.has(dkey))
      return '<div class="check on folded"><button class="cbox" data-act="check" data-date="' + dateStr + '" data-id="' + esc(w.id) + '" aria-pressed="true" aria-label="Mark ' + esc(w.name) + ' not done">✓</button>' +
        '<button class="dline" data-act="toggle-done" data-key="' + esc(dkey) + '" aria-expanded="false" aria-label="' + esc(w.name) + ', done. Show it again"><span class="dname">' + esc(w.name) + '</span><span class="dchev" aria-hidden="true">▸</span></button></div>';
    return '<div class="check' + (on ? " on" : "") + '"><button class="cbox" data-act="check" data-date="' + dateStr + '" data-id="' + esc(w.id) + '" aria-pressed="' + on + '" aria-label="Mark ' + esc(w.name) + ' done">' + (on ? "✓" : "") + "</button>" +
      '<div class="cbody"><div class="cname">' + esc(w.name) + ' <span class="dose">' + esc(w.dose || "") + "</span></div>" +
      '<div class="chow">' + esc(w.how || "") + "</div>" + (on ? '<button class="linkbtn fold" data-act="toggle-done" data-key="' + esc(dkey) + '">Fold ▴</button>' : "") + "</div>" + videoBtn(w.v, box) +
      '<div class="inline-video" id="' + box + '" hidden></div></div>';
  }
  function doneCard(plan, c, dateStr, dr, dkey) {
    const e = EX[c.ex], n = setsFor(plan, e), adj = (dr.ups || []).filter(u => u.slot === c.slot).pop();
    const sum = e.type === "walk" ? tgt(e) + " minutes" : n + " × " + tgt(e) + (e.type === "hold" ? " s" : "") + (e.side ? " each side" : "");
    let h = '<article class="card folded" id="card-' + c.slot + '"><button class="dline" data-act="toggle-done" data-key="' + esc(dkey) + '" aria-expanded="false" aria-label="' + esc(e.name) + ', done. Show it again">' +
      '<span class="dtick">✓</span><span class="dname">' + esc(e.name) + '</span><span class="dsum">' + esc(sum) + '</span><span class="dchev" aria-hidden="true">▸</span></button>';
    if (adj) h += '<div class="rnote ' + (adj.dir > 0 ? "up" : "down") + '">' + esc(adj.msg) + ' <button class="linkbtn" data-act="undo-adj" data-date="' + dateStr + '" data-slot="' + c.slot + '">Undo</button></div>';
    else if (e.id !== "walk-outside") h += '<div class="fold-adjust"><button class="linkbtn" data-act="harder" data-date="' + dateStr + '" data-slot="' + c.slot + '">⬆ Too easy</button><button class="linkbtn" data-act="easier" data-date="' + dateStr + '" data-slot="' + c.slot + '">⬇ Too hard</button></div>';
    return h + "</article>";
  }
  function exCard(plan, c, dateStr, dr) {
    const dkey = dateStr + "|" + c.slot, finished = cardDone(plan, c, dateStr);
    if (finished && !openDone.has(dkey)) return doneCard(plan, c, dateStr, dr, dkey);
    const e = EX[c.ex], n = setsFor(plan, e), vals = (dr.sets && dr.sets[c.slot]) || [], done = vals.filter(Boolean).length;
    const box = "iv-" + c.slot + "-" + e.id;
    const p = e.path ? PATH[e.path] : null, st = e.path ? STEPS[e.path] : null;
    const firstTime = !Object.keys(S.drafts).some(d => d < dateStr && S.plans[d] && allCards(S.plans[d]).some(x => x.ex === e.id && ((S.drafts[d].sets || {})[x.slot] || []).some(Boolean)));
    let h = '<article class="card' + (done >= n ? " complete" : "") + '" id="card-' + c.slot + '">';
    h += '<div class="card-top">' + videoBtn(e.v, box) + '<div class="card-title"><h3><a href="#/ex/' + e.id + '">' + esc(e.name) + "</a></h3>" +
      '<div class="dose-line">' + esc(doseText(e, n)) + "</div>" +
      (p && stepOf(e) >= 0 ? '<div class="step">' + p.icon + " " + esc(p.name) + " · step " + (stepOf(e) + 1) + " of " + st.length + "</div>" : "") + "</div></div>";
    h += '<div class="inline-video" id="' + box + '" hidden></div>';
    if (c.note) h += '<div class="wnote">' + esc(c.note) + "</div>";
    if (c.moved === "down" || c.moved === "up") h += '<div class="wnote">Your step is ' + esc(EX[c.wanted].name) + " (" + esc(whyHidden(EX[c.wanted])) + "), so today it’s this one.</div>";
    if (e.setup) h += '<div class="setup">🔧 ' + esc(e.setup) + "</div>";
    h += '<details class="how"' + (firstTime ? " open" : "") + '><summary>How to do it</summary><ol>' + (e.how || []).map(x => "<li>" + esc(x) + "</li>").join("") + "</ol>" +
      ((e.tips || []).length ? '<ul class="tips">' + e.tips.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>" : "") + "</details>";
    if (e.type === "walk") {
      const ok = vals[0];
      h += '<div class="sets"><button class="setbtn wide' + (ok ? " done" : "") + '" data-act="set" data-date="' + dateStr + '" data-slot="' + c.slot + '" data-k="0">' + (ok ? "✓ Walked " + tgt(e) + " minutes" : "Tap when you’ve finished your " + tgt(e) + "-minute walk") + "</button></div>";
    } else {
      h += '<div class="sets" role="group" aria-label="Sets">';
      for (let k = 0; k < n; k++) {
        const ok = vals[k];
        h += '<button class="setbtn' + (ok ? " done" : "") + '" data-act="set" data-date="' + dateStr + '" data-slot="' + c.slot + '" data-k="' + k + '" aria-pressed="' + !!ok + '">' +
          '<span class="sn">Set ' + (k + 1) + "</span><span class=\"sv\">" + (ok ? "✓" : (e.type === "hold" ? "▶ " + tgt(e) + "s" : tgt(e))) + "</span>" + (!ok && e.side ? '<span class="su">each side</span>' : "") + "</button>";
      }
      h += "</div>";
      if (e.type === "hold" && !done) h += '<p class="muted small center">Tap a set to start the timer' + (e.side ? " (it tells you when to switch sides)" : "") + ".</p>";
    }
    const adj = (dr.ups || []).filter(u => u.slot === c.slot).pop();
    if (e.id !== "walk-outside") h += '<div class="adjust"><button class="adjbtn" data-act="harder" data-date="' + dateStr + '" data-slot="' + c.slot + '">⬆ Too easy</button><button class="adjbtn" data-act="easier" data-date="' + dateStr + '" data-slot="' + c.slot + '">⬇ Too hard</button></div>';
    if (adj) h += '<div class="rnote ' + (adj.dir > 0 ? "up" : "down") + '">' + esc(adj.msg) + ' <button class="linkbtn" data-act="undo-adj" data-date="' + dateStr + '" data-slot="' + c.slot + '">Undo</button></div>';
    if (finished) h += '<button class="linkbtn fold" data-act="toggle-done" data-key="' + esc(dkey) + '">Fold ▴</button>';
    h += "</article>";
    return h;
  }

  /* ---------------- library ---------------- */
  function viewLibrary() {
    let h = '<section class="hero slim"><h1>Exercises</h1><div class="hero-meta">Every move has a step-by-step guide and a short demo video. Your current step is highlighted.</div></section>';
    const groups = [];
    D.PATHS.forEach(p => { if (!groups.includes(p.group)) groups.push(p.group); });
    groups.forEach(g => {
      h += sectionHead(esc(g), "");
      h += '<div class="pathlist">' + D.PATHS.filter(p => p.group === g).map(p => {
        const cur = STEPS[p.id][lvl(p.id)];
        return '<a class="pathrow" href="#/path/' + p.id + '"><span class="pico">' + p.icon + '</span><span><b>' + esc(p.name) + '</b><span class="muted small">Now: ' + esc(cur.name) + " · step " + (lvl(p.id) + 1) + " of " + STEPS[p.id].length + "</span></span><span class=\"chev\">›</span></a>";
      }).join("") + "</div>";
    });
    h += sectionHead("Extras", "Added on longer days");
    h += '<div class="pathlist">' + D.EX.filter(e => e.extra).map(e => '<a class="pathrow" href="#/ex/' + e.id + '"><span><b>' + esc(e.name) + "</b>" + (allowed(e) ? "" : '<span class="muted small">' + esc(whyHidden(e)) + "</span>") + '</span><span class="chev">›</span></a>').join("") + "</div>";
    h += sectionHead("Warm-up moves", "");
    h += '<div class="pathlist">' + D.WARM.map(w => '<a class="pathrow" href="#/ex/' + w.id + '"><span><b>' + esc(w.name) + '</b><span class="muted small">' + esc(w.dose) + '</span></span><span class="chev">›</span></a>').join("") + "</div>";
    h += sectionHead("Stretches", "");
    h += '<div class="pathlist">' + D.COOL.map(w => '<a class="pathrow" href="#/ex/' + w.id + '"><span><b>' + esc(w.name) + '</b><span class="muted small">' + esc(w.dose) + (allowed(w) ? "" : " · " + esc(whyHidden(w))) + '</span></span><span class="chev">›</span></a>').join("") + "</div>";
    return h;
  }
  function viewPath(pid) {
    const p = PATH[pid], st = STEPS[pid], L = lvl(pid);
    let h = '<section class="hero slim"><a class="back" href="#/library">‹ Exercises</a><h1>' + p.icon + " " + esc(p.name) + '</h1><div class="hero-meta">' + esc(p.why) + "</div></section>";
    h += '<ol class="steps">' + st.map((e, i) => {
      const cls = i < L ? "done" : (i === L ? "current" : "next");
      return '<li class="' + cls + '"><a href="#/ex/' + e.id + '"><span class="snum">' + (i < L ? "✓" : i + 1) + '</span><span><b>' + esc(e.name) + '</b><span class="muted small">' + esc(doseText(e)) + (allowed(e) ? "" : " · " + esc(whyHidden(e))) + "</span></span></a>" +
        (i === L ? '<span class="tag">You are here</span>' : '<button class="linkbtn" data-act="set-level" data-path="' + pid + '" data-i="' + i + '">Make this my step</button>') + "</li>";
    }).join("") + "</ol>";
    h += '<p class="muted">On the Today page, tap “⬆ Too easy” on an exercise to move up a step, or “⬇ Too hard” to go back one.</p>';
    return h;
  }
  function viewEx(id) {
    const e = EX[id] || WARM[id] || COOL[id], isEx = !!EX[id];
    const p = isEx && e.path ? PATH[e.path] : null;
    let h = '<section class="hero slim"><a class="back" href="' + (p ? "#/path/" + p.id : "#/library") + '">‹ ' + (p ? esc(p.name) : "Exercises") + "</a><h1>" + esc(e.name) + '</h1><div class="hero-meta">' + esc(isEx ? doseText(e) : e.dose) + (p ? " · step " + (stepOf(e) + 1) + " of " + STEPS[p.id].length : "") + "</div></section>";
    const v = vid(e.v);
    if (v) h += '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(v.id) + '?rel=0&modestbranding=1&playsinline=1" title="' + esc(v.t) + '" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe><div class="muted small">Video: ' + esc(v.t) + " — " + esc(v.c) + "</div></div>";
    if (!allowed(e)) h += '<div class="wnote">Not in your plan right now: ' + esc(whyHidden(e)) + ".</div>";
    if (e.setup) h += '<div class="setup">🔧 ' + esc(e.setup) + "</div>";
    if (isEx) {
      h += "<h2 class=\"sec\">How to do it</h2><ol class=\"howlist\">" + (e.how || []).map(x => "<li>" + esc(x) + "</li>").join("") + "</ol>";
      if ((e.tips || []).length) h += '<h2 class="sec">Tips</h2><ul class="tips">' + e.tips.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>";
      if (e.goal) h += '<div class="goal"><b>Ready for the next step when:</b> ' + esc(e.goal) + "</div>";
      if (p && !e.altOnly) h += '<div class="center"><button class="btn" data-act="set-level" data-path="' + p.id + '" data-i="' + idxOf(e) + '">' + (idxOf(e) === lvl(p.id) ? "✓ This is your current step" : "Make this my current step") + "</button></div>";
    } else h += '<p class="big">' + esc(e.how) + "</p>";
    return h;
  }

  /* ---------------- progress ---------------- */
  function dueCheckup() { const last = S.checkups[S.checkups.length - 1]; return S.onboarded && (!last || (parseYmd(todayStr()) - parseYmd(last.date)) / 86400000 >= 30); }
  function chairNorm() { const a = +S.age || 65; const r = CHAIR_NORMS.find(n => a >= n[0] && a <= n[1]); return r || (a < 60 ? [60, 64, 12] : null); }
  function viewProgress() {
    const ws = weekStart(todayStr());
    let str = 0, strPlan = 0, walks = 0, walkPlan = 0, balDays = 0, mins = 0;
    for (let i = 0; i < 7; i++) {
      const d = addDays(ws, i), t = dayType(d), L = S.log[d];
      if (t === "strength") strPlan++; if (t === "walk") walkPlan++;
      if (!L) continue;
      if (L.kind === "strength" && L.sets) str++;
      if (L.kind === "walk" && (L.sets || L.checks)) walks++;
      if (L.balance) balDays++;
      mins += L.walkMin || 0;
    }
    const bar = (v, max) => '<div class="bar"><span style="width:' + Math.min(100, Math.round(100 * v / Math.max(1, max))) + '%"></span></div>';
    let h = '<section class="hero slim"><h1>Progress</h1><div class="hero-meta">Week of ' + esc(prettyDate(ws).replace(/^\w+, /, "")) + "</div></section>";
    h += '<div class="stats">' +
      '<div class="stat"><b>' + str + " / " + strPlan + "</b><span>strength sessions</span>" + bar(str, strPlan) + "</div>" +
      '<div class="stat"><b>' + walks + " / " + walkPlan + "</b><span>walk days</span>" + bar(walks, walkPlan) + "</div>" +
      '<div class="stat"><b>' + balDays + " / 3</b><span>days with balance practice</span>" + bar(balDays, 3) + "</div>" +
      '<div class="stat"><b>' + mins + " / 150</b><span>minutes of walking (goal for the week, any walking counts)</span>" + bar(mins, 150) + "</div></div>";
    h += sectionHead("Your steps", "");
    h += '<div class="pathlist">' + D.PATHS.map(p => {
      const L = lvl(p.id), n = STEPS[p.id].length;
      return '<a class="pathrow" href="#/path/' + p.id + '"><span class="pico">' + p.icon + "</span><span class=\"grow\"><b>" + esc(p.name) + '</b><span class="muted small">' + esc(STEPS[p.id][L].name) + " · step " + (L + 1) + " of " + n + "</span>" + bar(L + 1, n) + '</span><span class="chev">›</span></a>';
    }).join("") + "</div>";
    const norm = chairNorm(), last = S.checkups.slice(-6).reverse();
    h += sectionHead("Monthly check-up", "Two quick tests from the CDC’s fall-prevention program. Same chair each time, someone nearby if you can.");
    h += '<form class="form checkup" id="checkup"><label>1. 30-second chair stand<span class="muted small">Chair (no arms) against the wall, arms crossed over your chest. Count how many times you stand up fully in 30 seconds. Need your hands? Enter 0 for now.</span>' +
      '<input type="number" name="chair" min="0" max="60" inputmode="numeric" placeholder="Number of stands"></label>' +
      '<button type="button" class="btn" data-act="timer30">▶ 30-second timer</button>' +
      '<label>2. Balance test<span class="muted small">Next to the ladder, without holding on, try each position for 10 seconds. Which was the last one you could hold for 10 seconds?</span><select name="balance"><option value="">Choose…</option>' + BAL_STAGES.map((b, i) => '<option value="' + (i + 1) + '">' + (i + 1) + ". " + esc(b) + "</option>").join("") + '<option value="0">None without holding on</option></select></label>' +
      '<button class="btn primary" type="submit">Save check-up</button></form>';
    if (norm) h += '<p class="muted small">For women aged ' + norm[0] + "–" + norm[1] + ", fewer than " + norm[2] + " chair stands is below average (CDC STEADI). If you can’t hold the heel-to-toe stand for 10 seconds, tell your doctor — it’s a sign of higher fall risk, and it’s very trainable.</p>";
    if (last.length) h += '<table class="hist"><thead><tr><th>Date</th><th>Chair stands</th><th>Balance</th></tr></thead><tbody>' + last.map(c => "<tr><td>" + esc(prettyDate(c.date).replace(/^\w+, /, "")) + "</td><td>" + (c.chair == null ? "–" : c.chair + (norm && c.chair < norm[2] ? " ↓" : "")) + "</td><td>" + (c.balance == null ? "–" : (c.balance ? BAL_STAGES[c.balance - 1] : "with support")) + "</td></tr>").join("") + "</tbody></table>";
    const dates = Object.keys(S.log).sort().reverse().slice(0, 12);
    h += sectionHead("Recent days", "");
    h += dates.length ? '<ul class="hist-list">' + dates.map(d => { const L = S.log[d]; return '<li><a href="#/today/' + d + '">' + esc(prettyDate(d)) + "</a><span>" + esc(L.name || "") + "</span><b>" + (L.finished ? "✓ " : "") + (L.sets ? L.sets + " sets" : "") + (L.walkMin ? (L.sets ? " · " : "") + L.walkMin + " min walk" : "") + (L.ups ? " · ⬆️" : "") + "</b></li>"; }).join("") + "</ul>"
      : '<p class="muted">Nothing yet — your first session is on the <a href="#/today">Today</a> page.</p>';
    return h;
  }

  /* ---------------- guide ---------------- */
  function viewGuide() {
    return '<section class="hero slim"><h1>Guide &amp; safety</h1><div class="hero-meta">Read this once before you start.</div></section><div class="prose">' +
      "<h2>Before you start</h2><ul><li>Check with your doctor first, especially with heart or blood-pressure problems, osteoporosis, a joint replacement, dizziness or a recent fall. Set your health notes in <a href=\"#/settings\">Settings</a> and the plan leaves out moves that don’t suit you.</li>" +
      "<li><b>Stop and get help</b> if you feel chest pain or pressure, unusual shortness of breath, dizziness or faintness, a racing or irregular heartbeat, or sudden sharp pain.</li>" +
      "<li>Muscle soreness for a day or two is normal at first. Joint pain is not — go back a step.</li></ul>" +
      "<h2>How hard?</h2><ul><li><b>Strength:</b> the last 2–3 repetitions feel hard, but you can still do them smoothly. If you could do 10 more, tap “Easy”; if your form breaks, tap “Too hard”.</li>" +
      "<li><b>Walking:</b> brisk means you can talk but not sing.</li><li><b>Breathe out</b> as you lift, push or stand up. Never hold your breath.</li></ul>" +
      "<h2>How the plan works</h2><ul><li>Each week: strength 2–3 days, walking &amp; balance on others, rest days in between. Change the days in <a href=\"#/settings\">Settings</a>.</li>" +
      "<li>Every active day starts with at least 20 minutes on the treadmill. Strength days then alternate: <b>A</b> (squats, rows, push-ups, core) and <b>B</b> (steps, hips, arms overhead, carries), plus a little balance practice every time.</li>" +
      "<li>Every exercise is a step on a path. Tap <b>⬆ Too easy</b> on any exercise and it moves up a step straight away (at the top of a path you get more repetitions or time instead). <b>⬇ Too hard</b> does the opposite. Both can be undone.</li>" +
      "<li>This matches the World Health Organization’s advice for people over 65: about 150 minutes of moderate activity a week, muscle-strengthening on 2 or more days, and balance and strength work on 3 or more days to prevent falls.</li></ul>" +
      "<h2>Setting up</h2><ul><li><b>Swedish ladder:</b> check it’s bolted firmly into the wall before you hang or lean on it. Wear shoes with grip.</li>" +
      "<li><b>Bands:</b> check for nicks and tears. Loop the band around a rung at the height the exercise says (around the rung and through itself), tug it hard to test it, and let it back slowly — never let go when it’s stretched.</li>" +
      "<li><b>8 lb weights:</b> if a move is too heavy, do it without weight or with one weight held in both hands.</li>" +
      "<li><b>10 lb vest:</b> wear it snug and evenly loaded. Start with short walks and add 5 minutes a week. Skip it if your back hurts, and never wear it on the slackboard.</li>" +
      "<li><b>Treadmill:</b> clip the safety key to your clothes, start the belt slowly while standing on the side rails, hold the rails lightly for balance only, look ahead, and stop the belt fully before stepping off.</li>" +
      "<li><b>GIBBON slackboard:</b> set it alongside the ladder so you can always hold a rung, on a clear floor. Barefoot or thin-soled shoes. Have someone at home the first few times.</li>" +
      "<li><b>Mat:</b> fold it double under your knees when kneeling.</li></ul>" +
      "<h2>Strong bones</h2><ul><li>Bend at the hips (the hinge), not the waist, when you pick things up.</li><li>Strength training, walking with the vest and heel drops all load the bones in a good way.</li>" +
      "<li>With osteoporosis: avoid sit-ups, toe-touches and twisting stretches — switch on the osteoporosis note in Settings and they’re left out.</li></ul>" +
      "<h2>Handy tips</h2><ul><li><b>Put it on your home screen:</b> on an iPhone or iPad open this page in Safari, tap Share, then “Add to Home Screen”. On Android, open the Chrome menu and tap “Add to Home screen”.</li>" +
      "<li>Make the text bigger or smaller in <a href=\"#/settings\">Settings</a>.</li><li>Tap a picture to play the demo video; tap the exercise name for the full guide.</li></ul>" +
      "<h2>Learn more</h2><ul><li><a href=\"https://www.who.int/news-room/fact-sheets/detail/physical-activity\" target=\"_blank\" rel=\"noopener\">WHO — physical activity guidelines</a></li>" +
      "<li><a href=\"https://www.nia.nih.gov/health/exercise-and-physical-activity/three-types-exercise-can-improve-your-health-and-physical\" target=\"_blank\" rel=\"noopener\">National Institute on Aging — three types of exercise for older adults</a></li>" +
      "<li><a href=\"https://www.cdc.gov/steadi/hcp/clinical-resources/index.html\" target=\"_blank\" rel=\"noopener\">CDC STEADI — fall-prevention tests (chair stand, balance)</a></li>" +
      "<li><a href=\"https://osteoporosis.ca/too-fit-to-fracture/\" target=\"_blank\" rel=\"noopener\">Osteoporosis Canada — Too Fit to Fracture</a></li></ul>" +
      '<p class="muted small">General information, not medical advice. The demo videos belong to their creators on YouTube.</p></div>';
  }

  /* ---------------- settings & onboarding ---------------- */
  function weekEditor() {
    return '<div class="weekedit">' + [1, 2, 3, 4, 5, 6, 0].map(d => '<div class="wrow"><span class="wname">' + DOW_LONG[d] + '</span><div class="seg">' +
      DAYTYPES.map(t => '<button type="button" class="segbtn' + (S.settings.week[d] === t.k ? " on" : "") + '" data-act="daytype" data-d="' + d + '" data-t="' + t.k + '" aria-label="' + DOW_LONG[d] + ": " + t.label + '">' + t.icon + " " + t.short + "</button>").join("") + "</div></div>").join("") + "</div>";
  }
  function viewSettings() {
    const s = S.settings;
    let h = '<section class="hero slim"><h1>Settings</h1><div class="hero-meta">Changes apply from today, unless you’ve already started today’s session.</div></section><div class="form">';
    h += '<fieldset><legend>You</legend><label>Name (optional)<input data-act="name" value="' + esc(S.name) + '" maxlength="30" autocomplete="given-name"></label><label>Age<input data-act="age" type="number" min="40" max="100" value="' + esc(S.age) + '" inputmode="numeric"></label></fieldset>';
    h += '<fieldset><legend>Text size</legend><div class="seg">' + [["normal", "A"], ["large", "A+"], ["xl", "A++"]].map(t => '<button type="button" class="segbtn' + (s.text === t[0] ? " on" : "") + '" data-act="text" data-v="' + t[0] + '">' + t[1] + "</button>").join("") + "</div></fieldset>";
    h += '<fieldset><legend>Your week</legend>' + weekEditor() + "</fieldset>";
    h += '<fieldset><legend>Strength time (after your treadmill walk)</legend><div class="seg">' + [20, 30, 45].map(m => '<button type="button" class="segbtn' + (s.minutes === m ? " on" : "") + '" data-act="minutes" data-v="' + m + '">' + m + " min</button>").join("") + "</div></fieldset>";
    h += '<fieldset><legend>Equipment</legend>' + EQUIP.map(q => '<label class="cb"><input type="checkbox" data-act="equip" data-k="' + q.k + '"' + (s.equip[q.k] ? " checked" : "") + "> " + esc(q.label) + "</label>").join("") + "</fieldset>";
    h += '<fieldset><legend>Health notes</legend><p class="muted small">Tick anything that applies; the plan leaves out moves that don’t suit. Your doctor’s or physio’s advice always comes first.</p>' +
      HEALTH.map(x => '<label class="cb"><input type="checkbox" data-act="health" data-k="' + x.k + '"' + (s.health[x.k] ? " checked" : "") + "> " + esc(x.label) + "</label>").join("") + "</fieldset>";
    h += '<fieldset><legend>Sound</legend><label class="cb"><input type="checkbox" data-act="sound"' + (s.sound ? " checked" : "") + "> Beep at the end of timers</label></fieldset>";
    h += '<fieldset><legend>Look</legend><div class="seg">' + [["light", "Light"], ["dark", "Dark"], ["auto", "Automatic"]].map(t => '<button type="button" class="segbtn' + (s.theme === t[0] ? " on" : "") + '" data-act="theme" data-v="' + t[0] + '">' + t[1] + "</button>").join("") + "</div></fieldset>";
    h += '<fieldset><legend>Backup</legend><p class="muted small">Progress is saved in this browser only. Save a backup file now and then, or to move to another device.</p><div class="row"><button type="button" class="btn" data-act="export">Save backup</button><label class="btn">Load backup<input type="file" accept="application/json" data-act="import" hidden></label></div></fieldset>';
    h += '<fieldset><legend>Start over</legend><div class="row"><a class="btn" href="#/start">Redo the questions</a><button type="button" class="btn danger" data-act="reset">Delete all progress</button></div></fieldset></div>';
    return h;
  }
  const QUIZ = [
    { q: "How many times can you stand up from a chair in 30 seconds, arms crossed?", opts: [
      ["I need my hands to stand up", { sit: 0, step: 0, hinge: 0, calf: 0 }], ["Fewer than 8", { sit: 1, step: 1, hinge: 1, calf: 0 }],
      ["8 to 11", { sit: 2, step: 2, hinge: 2, calf: 1 }], ["12 to 15", { sit: 3, step: 3, hinge: 3, calf: 1 }], ["16 or more", { sit: 4, step: 4, hinge: 4, calf: 2 }]] },
    { q: "Standing without holding on, how is your balance?", opts: [
      ["I hold on even with my feet together", { balance: 0, slack: 0 }], ["Heel-to-toe is OK, one leg isn’t", { balance: 2, slack: 1 }],
      ["I can stand on one leg for 5–10 seconds", { balance: 3, slack: 2 }], ["One leg for 20 seconds or more", { balance: 4, slack: 3 }]] },
    { q: "Push-ups against a wall — how many could you do?", opts: [
      ["Not sure, or just a few", { push: 0, row: 0, press: 0, core: 0, carry: 0 }], ["About 10", { push: 1, row: 1, press: 1, core: 1, carry: 0 }],
      ["20 or more", { push: 2, row: 2, press: 1, core: 2, carry: 1 }], ["I can do push-ups on my knees or the floor", { push: 4, row: 3, press: 2, core: 3, carry: 2 }]] },
    { q: "Getting down to the floor and back up?", opts: [
      ["I can’t, or I’d rather not — keep everything standing", { _nofloor: true, floor: 0 }], ["Yes, holding onto something", { floor: 1 }],
      ["Yes, with one hand on something", { floor: 2 }], ["Yes, without help", { floor: 3 }]] },
    { q: "How long can you walk briskly?", opts: [
      ["About 20 minutes", { walk: 0 }], ["25 to 30 minutes", { walk: 1 }], ["30 minutes, easily", { walk: 2 }], ["30 minutes or more, hills included", { walk: 3 }]] }];
  function viewStart() {
    const s = S.settings;
    let h = '<section class="hero slim"><h1>Find your starting point</h1><div class="hero-meta">Five questions, then your health notes, equipment and week. Answer for how you are now — the plan adjusts as you go.</div></section><form id="quiz" class="form">';
    h += '<fieldset><legend>Your name (optional)</legend><input name="name" value="' + esc(S.name) + '" maxlength="30" autocomplete="given-name"></fieldset>';
    QUIZ.forEach((q, qi) => {
      h += "<fieldset><legend>" + (qi + 1) + ". " + esc(q.q) + '</legend><div class="opts">' + q.opts.map((o, oi) => '<label class="opt"><input type="radio" name="q' + qi + '" value="' + oi + '"' + "" + "><span>" + esc(o[0]) + "</span></label>").join("") + "</div></fieldset>";
    });
    h += "<fieldset><legend>6. Health notes (tick any that apply)</legend>" + HEALTH.filter(x => x.k !== "nofloor").map(x => '<label class="cb"><input type="checkbox" name="h" value="' + x.k + '"' + (s.health[x.k] ? " checked" : "") + "> " + esc(x.label) + "</label>").join("") + "</fieldset>";
    h += "<fieldset><legend>7. Equipment at home</legend>" + EQUIP.map(q => '<label class="cb"><input type="checkbox" name="eq" value="' + q.k + '"' + (s.equip[q.k] ? " checked" : "") + "> " + esc(q.label) + "</label>").join("") + "</fieldset>";
    h += "<fieldset><legend>8. Your week</legend><p class=\"muted small\">Two or three strength days with a day in between work best.</p>" + weekEditor() +
      '<div class="seg" style="margin-top:.8rem">' + [20, 30, 45].map(m => '<label class="segbtn radio"><input type="radio" name="min" value="' + m + '"' + (s.minutes === m ? " checked" : "") + "><span>" + m + " min</span></label>").join("") + "</div></fieldset>";
    h += '<button class="btn primary big" type="submit">Make my plan</button></form>';
    return h;
  }
  function submitQuiz(f) {
    const fd = new FormData(f), lv = {}; let nofloor = false;
    QUIZ.forEach((q, qi) => { const v = fd.get("q" + qi); if (v == null) return; const m = q.opts[+v][1]; Object.keys(m).forEach(k => { if (k === "_nofloor") nofloor = true; else lv[k] = m[k]; }); });
    Object.keys(lv).forEach(k => setLevel(k, lv[k]));
    S.name = String(fd.get("name") || "").trim().slice(0, 30);
    const hs = fd.getAll("h"); HEALTH.forEach(x => { if (x.k !== "nofloor") S.settings.health[x.k] = hs.includes(x.k); });
    S.settings.health.nofloor = nofloor;
    const eq = fd.getAll("eq"); EQUIP.forEach(q => { S.settings.equip[q.k] = eq.includes(q.k); });
    const m = +fd.get("min"); if ([20, 30, 45].includes(m)) S.settings.minutes = m;
    S.onboarded = true; unfreezeFuture(); save();
    location.hash = "#/today"; window.scrollTo(0, 0);
    toast("Your plan is ready. Start with today’s session — take it easy the first week.");
  }

  /* ---------------- timers & sound ---------------- */
  let actx = null;
  function beep(f, ms) {
    if (!S.settings.sound) return;
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = f || 880; o.connect(g); g.connect(actx.destination); g.gain.setValueAtTime(0.25, actx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + (ms || 180) / 1000); o.start(); o.stop(actx.currentTime + (ms || 180) / 1000); } catch (e) { /* no audio */ }
  }
  let T = null, R = null;
  /* Keep the screen on while any timer runs (hold or rest), and take it back when the page returns to view. */
  let wakeLock = null, wakePending = false, wakeTipShown = false;
  function wakeTip() {
    if (wakeTipShown) return; wakeTipShown = true;
    toast("If the screen still turns off: Settings › Display & Brightness › Auto-Lock › Never while you exercise (Low Power Mode also forces it off).");
  }
  function syncAwake() {
    if (!(T || R)) { if (wakeLock) { const w = wakeLock; wakeLock = null; w.release().catch(() => {}); } return; }
    if (wakeLock || wakePending) return;
    if (!("wakeLock" in navigator)) { wakeTip(); return; }
    wakePending = true;
    navigator.wakeLock.request("screen").then(w => {
      wakePending = false;
      if (!(T || R)) { w.release().catch(() => {}); return; }
      wakeLock = w; w.addEventListener("release", () => { if (wakeLock === w) wakeLock = null; });
    }).catch(() => { wakePending = false; wakeTip(); });
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") syncAwake(); });
  function stopTimer() { if (T) { clearInterval(T.iv); T = null; } $("#timer").hidden = true; syncAwake(); }
  function runPhases(phases, title, onDone) {
    stopTimer();
    const el = $("#timer"); el.hidden = false;
    let i = 0, left = phases[0].secs;
    const paint = () => { $("#t-title").textContent = title; $("#t-label").textContent = phases[i].label; $("#t-num").textContent = left; el.classList.toggle("switch", !!phases[i].switch); };
    paint(); beep(660, 120);
    T = { iv: setInterval(() => {
      left--;
      if (left > 0) { if (left <= 3) beep(660, 90); paint(); return; }
      i++;
      if (i >= phases.length) { beep(990, 400); if (navigator.vibrate) navigator.vibrate(300); stopTimer(); onDone && onDone(); return; }
      beep(880, 250); left = phases[i].secs; paint();
    }, 1000) };
    syncAwake();
  }
  function startRest(secs, label) {
    stopRest();
    const bar = $("#restbar"); let left = secs; bar.hidden = false;
    const paint = () => { $("#r-num").textContent = left; $("#r-label").textContent = label || ""; };
    paint();
    R = setInterval(() => { left--; if (left <= 0) { beep(880, 300); stopRest(); toast("Rest over — next set when you’re ready."); return; } paint(); }, 1000);
    syncAwake();
  }
  function stopRest() { if (R) clearInterval(R); R = null; const b = $("#restbar"); if (b) b.hidden = true; syncAwake(); }

  /* ---------------- actions ---------------- */
  function cardIn(plan, slot) { return allCards(plan).find(c => c.slot === slot); }
  function markSet(dateStr, slot, k, plan) {
    const dr = draft(dateStr), arr = dr.sets[slot] = dr.sets[slot] || [];
    arr[k] = true; syncLog(dateStr); save();
    const c = cardIn(plan, slot), e = EX[c.ex], n = setsFor(plan, e);
    if (e.type !== "walk" && arr.filter(Boolean).length < n) startRest(e.path === "balance" || e.path === "slack" ? 20 : e.rest, "· " + e.name);
    else stopRest();
    rerender();
  }
  /* "Too easy" / "Too hard": move one step along the path (and swap today's card if no set is logged yet);
     at either end of a path, or for moves without a path, change the dose instead. Always undoable. */
  function adjust(dateStr, slot, dir) {
    freeze(dateStr);
    const plan = S.plans[dateStr], c = cardIn(plan, slot), e = EX[c.ex], dr = draft(dateStr);
    const untouched = !((dr.sets[slot] || []).some(Boolean));
    const rec = { slot, dir, ex: e.id };
    const swapTo = (nx) => { rec.to = nx.id; if (untouched) { rec.swapped = true; c.ex = nx.id; c.moved = null; delete dr.sets[slot]; } };
    if (e.retired && e.path) {
      const nx = pick(e.path); if (nx) { rec.kind = "swap"; swapTo(nx.ex); rec.msg = "Switched to: " + nx.ex.name + "."; }
    } else if (e.path && (dir > 0 ? !(S.bump[e.id] < 0) : !(S.bump[e.id] > 0))) {
      const i = stepOf(e), from = lvl(e.path), st = STEPS[e.path];
      if (i + dir >= 0 && i + dir < st.length) {
        setLevel(e.path, i + dir); const nx = pick(e.path);
        if (nx && nx.ex.id !== e.id && (stepOf(nx.ex) - i) * dir > 0) {
          rec.kind = "level"; rec.path = e.path; rec.from = from; swapTo(nx.ex);
          rec.msg = (dir > 0 ? "⬆ Harder " : "⬇ Easier ") + (rec.swapped ? "from today: " : "next time: ") + nx.ex.name + ".";
        } else setLevel(e.path, from);
      }
    }
    if (!rec.kind) {
      const b = S.bump[e.id] || 0, nb = b + dir;
      if (dir < 0 && e.target + nb * bumpStep(e) < Math.max(1, Math.ceil(e.target / 2))) { toast("This is already the easiest version — do fewer, or rest longer today."); return; }
      if (dir > 0 && e.target + b * bumpStep(e) >= bumpCap(e)) { toast("That’s the most for this one — try the next step on the Exercises page."); return; }
      S.bump[e.id] = nb; rec.kind = "bump";
      rec.msg = (dir > 0 ? "⬆ More from now on: " : "⬇ Less from now on: ") + doseText(e, setsFor(plan, e)) + ".";
    }
    dr.ups.push(rec); syncLog(dateStr); save(); rerender(); toast(rec.msg, "Undo", () => undoAdjust(dateStr, slot));
  }
  function undoAdjust(dateStr, slot) {
    const dr = draft(dateStr), plan = S.plans[dateStr], rec = dr.ups.filter(u => u.slot === slot).pop(); if (!rec) return;
    if (rec.kind === "level") setLevel(rec.path, rec.from);
    if (rec.kind === "bump") S.bump[rec.ex] = (S.bump[rec.ex] || 0) - rec.dir;
    if (rec.swapped && plan) { const c = cardIn(plan, slot); if (c) { c.ex = rec.ex; delete dr.sets[slot]; } }
    dr.ups = dr.ups.filter(u => u !== rec); syncLog(dateStr); save(); rerender(); toast("Undone.");
  }
  function onClick(ev) {
    const t = ev.target.closest("[data-act]"); if (!t) return;
    const act = t.dataset.act, dateStr = t.dataset.date;
    if (["check", "set", "harder", "easier", "undo-adj", "daytype", "text", "minutes", "theme", "set-level", "shuffle", "finish", "export", "reset", "demo", "timer30", "toggle-done"].includes(act)) ev.preventDefault();
    switch (act) {
      case "check": { freeze(dateStr); const dr = draft(dateStr); dr.check[t.dataset.id] = !dr.check[t.dataset.id]; syncLog(dateStr); save(); rerender(); break; }
      case "set": {
        freeze(dateStr); const plan = planFor(dateStr), slot = t.dataset.slot, k = +t.dataset.k, c = cardIn(plan, slot), e = EX[c.ex];
        const dr = draft(dateStr), arr = dr.sets[slot] = dr.sets[slot] || [];
        if (arr[k]) { arr[k] = false; syncLog(dateStr); save(); rerender(); break; }
        if (e.type === "hold") {
          const ph = e.side ? [{ label: "Get ready", secs: 5 }, { label: "First side", secs: tgt(e) }, { label: "Switch sides", secs: 8, switch: true }, { label: "Second side", secs: tgt(e) }]
            : [{ label: "Get ready", secs: 5 }, { label: e.verb ? "Walk" : "Hold", secs: tgt(e) }];
          runPhases(ph, e.name + " · set " + (k + 1), () => markSet(dateStr, slot, k, plan));
        } else markSet(dateStr, slot, k, plan);
        break;
      }
      case "harder": case "easier": { adjust(dateStr, t.dataset.slot, act === "harder" ? 1 : -1); break; }
      case "undo-adj": { undoAdjust(dateStr, t.dataset.slot); break; }
      case "set-level": { setLevel(t.dataset.path, +t.dataset.i); unfreezeFuture(); save(); rerender(); toast("Current step: " + STEPS[t.dataset.path][lvl(t.dataset.path)].name); break; }
      case "shuffle": { if (hasProgress(dateStr)) { toast("Already started — finish this one first."); break; } S.shuffle[dateStr] = (S.shuffle[dateStr] || 0) + 1; delete S.plans[dateStr]; save(); rerender(); break; }
      case "finish": {
        freeze(dateStr); draft(dateStr);
        if (!S.log[dateStr]) { const p = planFor(dateStr); S.log[dateStr] = { kind: p.kind, name: p.name, moves: 0, sets: 0, checks: 0, walkMin: 0, balance: false, ups: 0, ts: Date.now() }; }
        S.log[dateStr].finished = true; save(); showSummary(dateStr); rerender(); break;
      }
      case "demo": {
        const box = document.getElementById(t.dataset.box); if (!box) break;
        if (!box.hidden) { box.hidden = true; box.innerHTML = ""; break; }
        box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(t.dataset.vid) + '?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="Demo video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><button class="linkbtn" data-act="close-demo" data-box="' + t.dataset.box + '">Close video</button>';
        box.hidden = false; break;
      }
      case "toggle-done": { const k = t.dataset.key; if (openDone.has(k)) openDone.delete(k); else openDone.add(k); rerender(); break; }
      case "close-demo": { const box = document.getElementById(t.dataset.box); if (box) { box.hidden = true; box.innerHTML = ""; } break; }
      case "daytype": {
        S.settings.week[t.dataset.d] = t.dataset.t; unfreezeFuture(); save();
        if (t.closest("#quiz")) t.parentNode.querySelectorAll(".segbtn").forEach(b => b.classList.toggle("on", b === t)); else rerender();
        break;
      }
      case "text": S.settings.text = t.dataset.v; save(); rerender(); break;
      case "theme": S.settings.theme = t.dataset.v; save(); rerender(); break;
      case "minutes": S.settings.minutes = +t.dataset.v; unfreezeFuture(); save(); rerender(); break;
      case "timer30": runPhases([{ label: "Get ready", secs: 5 }, { label: "Stand up, sit down — count!", secs: 30 }], "30-second chair stand", () => toast("Time! Enter your count.")); break;
      case "export": {
        const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "jeans-daily-exercises-backup-" + todayStr() + ".json"; document.body.appendChild(a); a.click(); a.remove(); break;
      }
      case "reset": if (confirm("Delete all progress and settings on this device?")) { localStorage.removeItem(KEY); S = load(); location.hash = "#/today"; render(); toast("Everything reset."); } break;
      case "stop-timer": stopTimer(); break;
      case "skip-rest": stopRest(); break;
      case "close-modal": $("#modal").hidden = true; break;
      case "toast-act": { const f = toastAction; hideToast(); if (f) f(); break; }
    }
  }
  function onChange(ev) {
    const t = ev.target, act = t.dataset.act;
    if (act === "equip") { S.settings.equip[t.dataset.k] = t.checked; unfreezeFuture(); save(); rerender(); }
    else if (act === "health") { S.settings.health[t.dataset.k] = t.checked; unfreezeFuture(); save(); rerender(); }
    else if (act === "sound") { S.settings.sound = t.checked; save(); }
    else if (act === "name") { S.name = t.value.trim().slice(0, 30); save(); }
    else if (act === "age") { const a = +t.value; if (a >= 40 && a <= 100) { S.age = a; save(); } }
    else if (act === "import" && t.files && t.files[0]) {
      const r = new FileReader();
      r.onload = () => { try { const s = JSON.parse(r.result); if (!s || s.v !== 1 || !s.settings || !s.level) throw new Error("bad"); localStorage.setItem(KEY, JSON.stringify(s)); S = load(); render(); toast("Backup loaded."); } catch (e) { toast("That file isn’t a backup from this site."); } };
      r.readAsText(t.files[0]);
    }
  }
  function onSubmit(ev) {
    if (ev.target.id === "quiz") { ev.preventDefault(); submitQuiz(ev.target); }
    else if (ev.target.id === "checkup") {
      ev.preventDefault();
      const fd = new FormData(ev.target), c = fd.get("chair"), b = fd.get("balance");
      if (c === "" && b === "") { toast("Enter at least one result."); return; }
      const rec = { date: todayStr(), chair: c === "" ? null : Math.max(0, Math.min(60, +c)), balance: b === "" ? null : +b };
      S.checkups = S.checkups.filter(x => x.date !== rec.date).concat([rec]); save(); rerender(); toast("Check-up saved.");
    }
  }
  function showSummary(dateStr) {
    const L = S.log[dateStr] || {}, plan = planFor(dateStr), dr = S.drafts[dateStr] || { sets: {}, ups: [] };
    const moves = allCards(plan).filter(c => ((dr.sets || {})[c.slot] || []).some(Boolean)).map(c => EX[c.ex].name);
    let next = null, d = addDays(dateStr, 1);
    for (let i = 0; i < 7; i++, d = addDays(d, 1)) { if (dayType(d) !== "rest") { next = d; break; } }
    $("#m-body").innerHTML = '<div class="big-emoji">🎉</div><h2>Well done' + (S.name ? ", " + esc(S.name) : "") + "!</h2>" +
      (moves.length ? "<p>You did: " + esc(moves.join(", ")) + ".</p>" : "<p>Every bit of movement counts.</p>") +
      (L.walkMin ? "<p>🚶‍♀️ " + L.walkMin + " minutes of walking.</p>" : "") +
      ((dr.ups || []).length ? "<p>" + dr.ups.map(u => esc(u.msg)).join("<br>") + "</p>" : "") +
      (next ? '<p class="muted">Next: ' + esc(prettyDate(next)) + " — " + esc(DT[dayType(next)].label) + ".</p>" : "") +
      '<button class="btn primary big" data-act="close-modal">Close</button>';
    $("#modal").hidden = false;
  }
  let toastTimer = null, toastAction = null;
  function toast(msg, actLabel, fn) {
    const el = $("#toast"); if (!el) return;
    toastAction = fn || null;
    el.innerHTML = esc(msg) + (actLabel ? ' <button class="linkbtn" data-act="toast-act">' + esc(actLabel) + "</button>" : "");
    el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, 5000);
  }
  function hideToast() { const el = $("#toast"); if (el) el.hidden = true; toastAction = null; }
  function applyPrefs() {
    const r = document.documentElement;
    r.dataset.text = S.settings.text;
    const dark = S.settings.theme === "dark" || (S.settings.theme === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    r.dataset.theme = dark ? "dark" : "light";
  }

  document.addEventListener("click", onClick);
  document.addEventListener("change", onChange);
  document.addEventListener("submit", onSubmit);
  window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
  window.addEventListener("storage", e => { if (e.key === KEY) { S = load(); render(); } });
  render();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  window.SS = { state: () => S, genPlan, planFor, pick, allowed, estimateMin, EX, STEPS, WARM, COOL, todayStr, lvl };
})();
