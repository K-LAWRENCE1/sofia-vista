/* Learnence — shared engine
   Everything you may want to change lives in CONFIG and EXAMS below. */
(function () {
  "use strict";

  /* ─────────────────────────  CONFIG  ───────────────────────── */
  var CONFIG = {
    brand: "Learnence",
    tagline: "Practise like it's the real thing.",
    // Your WhatsApp in international digits only, no + and no spaces.
    // Leave empty and the WhatsApp buttons stay hidden until you set it.
    whatsapp: "2348069564602",
    // Where students send the transfer.
    transfer: {
      bank: "OPay",
      number: "8069564602",
      name: "EBUBE LAWRENCE AGHACHUKWU"
    },
    prices: { month: 1500, term: 3000 },
    freeTotal: 30,
    // A timed paper is a mock, not the whole bank: this many questions drawn
    // at random across the exam's subjects, one minute each on the clock.
    paperSize: 60,
    // Access codes you send after a transfer lands. Add or remove lines here.
    // LW1M- = one month, LW3M- = three months. Never give the same code twice.
    codes: {
      "1ki55cm": 30,
      "1ki9kic": 30,
      "1kjvmdi": 30,
      "1kkhyw7": 30,
      "1kl4z9y": 30,
      "1klz2wa": 30,
      "1kmb2gb": 30,
      "1ktjui4": 30,
      "1kubu5e": 30,
      "1kv2gzu": 30,
      "1kvg8vj": 30,
      "1kvh1yw": 30,
      "1kvn9gy": 30,
      "1kvrtzt": 30,
      "1kvs7ij": 30,
      "1kw9kzm": 30,
      "1kwjjdj": 30,
      "1kwtyfg": 30,
      "1kx8xah": 30,
      "1kxa2sr": 30,
      "1kxa4qz": 30,
      "1kxa4rh": 30,
      "1kym8pf": 30,
      "1kz7t2m": 30,
      "1kza5q1": 30,
      "1kze05v": 30,
      "1kzx5yy": 30,
      "1l1dmxg": 30,
      "1l47zv4": 30,
      "1l5idr0": 30,
      "1l76fs5": 30,
      "1l7gcyw": 30,
      "1l7lgp1": 30,
      "1l7pggw": 30,
      "1l88v81": 30,
      "1l8jrcb": 30,
      "1l8tcwy": 30,
      "1l9gvoq": 30,
      "1l9h4sc": 30,
      "1l9t75g": 30,
      "19js04v": 90,
      "19l7m99": 90,
      "19lpz0r": 90,
      "19lzzpw": 90,
      "19m5cd2": 90,
      "19mihz8": 90,
      "19ml46p": 90,
      "19mswzy": 90,
      "19mrhkn": 90,
      "19nvemw": 90,
      "19o19h7": 90,
      "19tx3lh": 90,
      "19uhvtn": 90,
      "19vic5d": 90,
      "19wp6x5": 90,
      "19x96vn": 90,
      "19xvanz": 90,
      "19ytpkx": 90,
      "19zdv5a": 90,
      "1a07az8": 90,
      "1a0y6dv": 90,
      "1a0yvwb": 90,
      "1a1clw4": 90,
      "1a290ib": 90,
      "1a2zoo4": 90,
      "1a5ig9x": 90,
      "1a5mcgi": 90,
      "1a5v8mq": 90,
      "1a6j75v": 90,
      "1a6x86v": 90,
      "1a7516e": 90,
      "1a7k39n": 90,
      "1a7k92v": 90,
      "1a7peq8": 90,
      "1a9dsl8": 90,
      "1a9qyxj": 90,
      "1aaflww": 90,
      "1abs87q": 90,
      "1abv5oe": 90,
      "1abz226": 90
    }
  };

  /* ─────────────────────────  EXAMS  ───────────────────────── */
  var EXAMS = {
    jamb: {
      name: "JAMB",
      full: "Unified Tertiary Matriculation Examination",
      tag: "UTME",
      blurb: "Practise the four subjects you registered, one question at a time, with the working shown after every answer.",
      subjects: ["english", "maths", "physics", "chemistry", "biology", "agric", "geography",
                 "government", "economics", "commerce", "accounting", "literature",
                 "crs", "irs", "history", "civic", "computer", "phe", "techdraw",
                 "fineart", "homeec", "french", "music", "humanities"],
      minutesPerQ: 1,
      note: "In the real UTME you sit four subjects and answer about 180 questions in roughly two hours. Use these drills to build speed, then move to the timed paper."
    },
    waec: {
      name: "WAEC",
      full: "West African Senior School Certificate Examination",
      tag: "SSCE",
      blurb: "Objective practice across the core SSCE subjects, with the reason behind each answer so the correction sticks.",
      subjects: ["english", "maths", "physics", "chemistry", "biology", "agric", "geography",
                 "government", "economics", "commerce", "accounting", "literature",
                 "crs", "irs", "history", "civic", "computer", "phe", "techdraw",
                 "fineart", "homeec", "french", "music", "humanities"],
      minutesPerQ: 1,
      note: "WAEC objectives reward accuracy more than raw speed, so read the options to the end before you choose."
    },
    neco: {
      name: "NECO",
      full: "National Examinations Council",
      tag: "SSCE",
      blurb: "Same syllabus, same style of questioning as WAEC — useful as a second pass to confirm what you actually know.",
      subjects: ["english", "maths", "physics", "chemistry", "biology", "agric", "geography",
                 "government", "economics", "commerce", "accounting", "literature",
                 "crs", "irs", "history", "civic", "computer", "phe", "techdraw",
                 "fineart", "homeec", "french", "music", "humanities"],
      minutesPerQ: 1,
      note: "If you can score well here after practising WAEC, you know the topic and not just the question."
    }
  };

  var DAY = 86400000;

  /* ─────────────────────────  storage  ───────────────────────── */
  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }

  function getAccess() {
    var a = readJSON("pm_access", null);
    if (!a || !a.exp) return null;
    return a.exp > Date.now() ? a : null;
  }
  function isPaid() { return !!getAccess(); }

  /* Free questions are a one-time taster, 40 in total across every subject.
     They do not reset, so the 40th answered question is where the paywall sits. */
  function freeUsed() {
    var f = readJSON("pm_free", null);
    var used = f && typeof f === "object" ? Number(f.used) : Number(f);
    return isFinite(used) && used > 0 ? Math.floor(used) : 0;
  }
  function bumpFree() {
    var f = readJSON("pm_free", null) || {};
    f.used = (f.used || 0) + 1;
    writeJSON("pm_free", f);
  }
  function freeLeft() {
    return Math.max(0, CONFIG.freeTotal - freeUsed());
  }

  /* ─────────────────────────  helpers  ───────────────────────── */
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function params() {
    var out = {};
    new URLSearchParams(location.search).forEach(function (v, k) { out[k] = v; });
    return out;
  }
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function bank() { return window.PM_BANK || {}; }

  /* ─────────────────────────  payments  ───────────────────────── */
  function naira(n) { return "\u20a6" + Number(n).toLocaleString("en-NG"); }

  function planLabel(plan) { return plan === "term" ? "3 months" : "1 month"; }

  function hashCode(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = (((h << 5) + h) + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  function normaliseCode(v) {
    var c = String(v || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    return c.indexOf("LW") === 0 && c.length === 9 ? c.slice(0, 4) + "-" + c.slice(4) : c;
  }

  function redeem(rawCode) {
    var code = normaliseCode(rawCode);
    var days = CONFIG.codes[hashCode(code)];
    if (!days) return { ok: false, why: "That code was not found. Check it and try again, or message us on WhatsApp." };
    var existing = getAccess();
    if (existing && existing.code === code) {
      return { ok: false, why: "That code is already active on this device." };
    }
    writeJSON("pm_access", {
      plan: days >= 90 ? "term" : "month",
      code: code,
      at: Date.now(),
      exp: Date.now() + days * DAY
    });
    return { ok: true, days: days };
  }

  function transferHref(plan, paid) {
    var amount = CONFIG.prices[plan || "month"];
    var msg = paid
      ? "Hi, I have sent " + naira(amount) + " for Learnence (" + planLabel(plan) + "). Here is my proof:"
      : "Hi, I want to pay for Learnence (" + naira(amount) + " for " + planLabel(plan) + ").";
    return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
      return true;
    }
    var t = document.createElement("textarea");
    t.value = text;
    document.body.appendChild(t);
    t.select();
    var done = false;
    try { done = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(t);
    return done;
  }

  function pay(plan) {
    var t = CONFIG.transfer;
    var amount = CONFIG.prices[plan];
    var old = document.getElementById("pmPay");
    if (old) old.parentNode.removeChild(old);

    var m = el("div", "modal show");
    m.id = "pmPay";

    var box = el("div", "box");
    var close = el("button", "x", "\u00d7");
    close.type = "button";
    close.onclick = function () { m.classList.remove("show"); };

    box.appendChild(close);
    box.appendChild(el("h3", null, "Pay " + naira(amount) + " by transfer"));
    box.appendChild(el("p", null, "Send " + naira(amount) + " for " + planLabel(plan) +
      " to the account below, then send your proof on WhatsApp. You get an access code back, paste it here and you are in."));

    var rows = el("div", "payrows");
    [["Bank", t.bank], ["Account number", t.number], ["Account name", t.name], ["Amount", naira(amount)]].forEach(function (r) {
      var row = el("div", "payrow");
      row.appendChild(el("span", "k", r[0]));
      row.appendChild(el("strong", null, r[1]));
      rows.appendChild(row);
    });
    box.appendChild(rows);

    var copy = el("button", "btn ghost wide", "Copy account number");
    copy.type = "button";
    copy.onclick = function () {
      copyText(t.number);
      copy.textContent = "Copied";
    };
    box.appendChild(copy);

    var wa = el("a", "btn wide", "I have paid \u2014 send proof");
    wa.href = transferHref(plan, true);
    wa.target = "_blank";
    wa.rel = "noopener";
    box.appendChild(wa);

    box.appendChild(el("p", "fine", "Already have a code? Paste it here."));

    var form = el("div", "codeform");
    var input = el("input");
    input.type = "text";
    input.placeholder = "LW1M-XXXXX";
    input.setAttribute("autocapitalize", "characters");
    input.spellcheck = false;
    var go = el("button", "btn", "Unlock");
    go.type = "button";
    var note = el("p", "fine");

    function attempt() {
      var r = redeem(input.value);
      if (r.ok) {
        note.textContent = "Unlocked. " + r.days + " days of access is open on this device.";
        note.className = "fine ok";
        setTimeout(function () { location.href = "jamb.html"; }, 1200);
      } else {
        note.textContent = r.why;
        note.className = "fine bad";
      }
    }
    go.onclick = attempt;
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") attempt(); });

    form.appendChild(input);
    form.appendChild(go);
    box.appendChild(form);
    box.appendChild(note);

    m.appendChild(box);
    m.addEventListener("click", function (e) { if (e.target === m) m.classList.remove("show"); });
    document.body.appendChild(m);
    if (input.focus) input.focus();
  }

  function modal(title, body) {
    var m = document.getElementById("pmModal");
    if (!m) {
      m = el("div", "modal");
      m.id = "pmModal";
      var box = el("div", "box");
      var h = el("h3"); h.id = "pmModalTitle";
      var p = el("p"); p.id = "pmModalBody";
      var b = el("button", "btn", "Close");
      b.type = "button";
      b.onclick = function () { m.classList.remove("show"); };
      box.appendChild(h); box.appendChild(p); box.appendChild(b);
      m.appendChild(box);
      m.addEventListener("click", function (e) { if (e.target === m) m.classList.remove("show"); });
      document.body.appendChild(m);
    }
    m.querySelector("#pmModalTitle").textContent = title;
    m.querySelector("#pmModalBody").textContent = body;
    m.classList.add("show");
  }

  /* ─────────────────────────  exam year  ───────────────────────── */
  /* The exam year label flips on its own. From September onward students are
     already preparing for next year's paper, before that they mean this year's.
     So the site never shows a stale year, and nobody has to remember to edit it. */
  function examYear() {
    var d = new Date();
    return d.getMonth() >= 8 ? d.getFullYear() + 1 : d.getFullYear();
  }

  function mountYear() {
    var nodes = document.querySelectorAll("[data-pm-year]");
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = examYear();
  }

  /* ─────────────────────────  nav  ───────────────────────── */
  function mountNav() {
    var host = document.querySelector("[data-pm-nav]");
    if (!host) return;
    var page = host.getAttribute("data-page") || "";
    var links = [
      { href: "jamb.html", text: "JAMB", key: "jamb" },
      { href: "waec.html", text: "WAEC", key: "waec" },
      { href: "neco.html", text: "NECO", key: "neco" },
      { href: "library.html", text: "Library", key: "library" },
      { href: "past-questions.html", text: "Papers", key: "papers", cls: "hide-sm" },
      { href: "pricing.html", text: isPaid() ? "My access" : "Pricing", key: "pricing" }
    ];
    links.forEach(function (l) {
      var a = el("a", (page === l.key ? "on " : "") + (l.cls || ""), l.text);
      a.href = l.href;
      host.appendChild(a);
    });
    var freeLeftBox = document.querySelector("[data-pm-access]");
    if (freeLeftBox) {
      var acc = getAccess();
      freeLeftBox.textContent = acc
        ? "Subscribed · " + Math.ceil((acc.exp - Date.now()) / DAY) + " days left"
        : "Free plan";
    }
  }

  /* ─────────────────────────  exam page  ───────────────────────── */
  function mountExam() {
    var host = document.getElementById("subjectGrid");
    if (!host) return;
    var examId = host.getAttribute("data-exam");
    var exam = EXAMS[examId];
    var b = bank();
    if (!exam) return;

    var note = document.getElementById("examNote");
    if (note) note.textContent = exam.note;

    exam.subjects.forEach(function (id) {
      var subject = b[id];
      if (!subject) return;
      var a = el("a", "subject");
      a.href = "practice.html?exam=" + examId + "&subject=" + id;
      var left = el("span");
      left.textContent = subject.name;
      var count = el("span", "count", subject.questions.length + " q");
      a.appendChild(left);
      a.appendChild(count);
      host.appendChild(a);
    });

    var paperLink = document.getElementById("paperLink");
    if (paperLink) paperLink.href = "past-questions.html?exam=" + examId;
  }

  /* ─────────────────────────  practice  ───────────────────────── */
  function mountPractice() {
    var host = document.getElementById("quizHost");
    if (!host) return;

    var p = params();
    var examId = p.exam || "jamb";
    var subjectId = p.subject || "maths";
    var exam = EXAMS[examId] || EXAMS.jamb;
    var subject = bank()[subjectId];
    if (!subject || !subject.questions || !subject.questions.length) {
      host.innerHTML = '<div class="notice">The question file did not load on this page. ' +
        'Check your connection and reload — if it keeps happening, the bank.js file is missing from the site.</div>' +
        '<div class="btn-row"><button class="btn" type="button" onclick="location.reload()">Reload the page</button>' +
        '<a class="btn ghost" href="' + (p.exam || "jamb") + '.html">Pick another subject</a></div>';
      return;
    }

    var titleEl = document.getElementById("quizTitle");
    if (titleEl) titleEl.textContent = exam.name + " · " + subject.name;
    var crumb = document.getElementById("quizCrumb");
    if (crumb) { crumb.textContent = exam.name; crumb.href = examId + ".html"; }

    var isPaper = p.mode === "paper";
    var paid = isPaid();

    if (isPaper) {
      if (!paid) {
        host.innerHTML =
          '<div class="quiz"><h2 class="sec">Timed papers are part of the subscription</h2>' +
          '<p class="sec-sub">You get ' + CONFIG.freeTotal + ' free questions in total, across every subject. ' +
          'A timed paper across subjects needs a plan.</p>' +
          '<div class="btn-row"><a class="btn" href="pricing.html">See plans</a>' +
          '<a class="btn ghost" href="practice.html?exam=' + examId + '&subject=' + subjectId + '">Practise free instead</a></div></div>';
        return;
      }
      var merged = [];
      exam.subjects.forEach(function (sid) {
        var s = bank()[sid];
        if (s) merged = merged.concat(s.questions);
      });
      subject = { name: "Timed paper", questions: shuffle(merged).slice(0, CONFIG.paperSize) };
      subjectId = "paper";
      if (titleEl) titleEl.textContent = exam.name + " · Timed paper";
    }

    var all = subject.questions;
    var room = Math.floor(Number(freeLeft(subjectId)));
    if (!isFinite(room) || room < 0) room = CONFIG.freeTotal;
    var limit = paid ? all.length : Math.min(room, all.length);

    if (limit === 0) {
      host.innerHTML =
        '<div class="quiz"><h2 class="sec">That is all ' + CONFIG.freeTotal + " free questions used</h2>" +
        '<p class="sec-sub">You have finished your ' + CONFIG.freeTotal + " free questions. " +
        subject.name + " is waiting behind a plan, along with the rest of the bank and every explanation.</p>" +
        '<div class="btn-row"><a class="btn" href="pricing.html">See plans</a>' +
        '<a class="btn ghost" href="' + examId + '.html">Try another subject</a></div></div>';
      return;
    }

    var list = shuffle(all).slice(0, Math.max(0, limit));
    var state = { idx: 0, chosen: [], score: 0, done: false, remaining: 0 };
    var tick = null;

    function fmt(s) {
      var m = Math.floor(s / 60), x = s % 60;
      return (m < 10 ? "0" : "") + m + ":" + (x < 10 ? "0" : "") + x;
    }

    if (isPaper) {
      state.remaining = Math.round(list.length * 60 * exam.minutesPerQ);
      tick = setInterval(function () {
        state.remaining--;
        var node = document.getElementById("pmTimer");
        if (node) node.textContent = fmt(Math.max(0, state.remaining));
        if (state.remaining <= 0) { clearInterval(tick); finish(); }
      }, 1000);
    }

    var speechOK = ("speechSynthesis" in window) && ("SpeechSynthesisUtterance" in window);

    function speakItem(item) {
      if (!speechOK) { modal("Reading out is not available here", "This browser cannot read questions aloud. Chrome, Safari and Edge on a phone all can."); return; }
      window.speechSynthesis.cancel();
      var parts = [item.q];
      item.o.forEach(function (text, i) { parts.push("Option " + "ABCD".charAt(i) + ". " + text); });
      var u = new window.SpeechSynthesisUtterance(parts.join(". "));
      u.lang = "en-NG";
      u.rate = 0.95;
      window.speechSynthesis.speak(u);
    }
    function stopSpeaking() {
      if (speechOK) window.speechSynthesis.cancel();
    }

    function render() {
      host.innerHTML = "";
      var item = list[state.idx];
      if (!item) {
        host.innerHTML = '<div class="notice">There are no questions left in this set. Pick another subject and try again.</div>';
        return;
      }
      var card = el("div", "quiz");

      var top = el("div", "quiz-top");
      var left = el("span", null, "Question " + (state.idx + 1) + " of " + list.length);
      top.appendChild(left);
      var pill;
      if (isPaper) {
        pill = el("span", "pill timer", fmt(Math.max(0, state.remaining)));
        pill.id = "pmTimer";
      } else {
        pill = el("span", paid ? "pill" : "pill free",
          paid ? subject.name : "Free · " + freeLeft() + " left");
      }
      top.appendChild(pill);
      var diff = list[state.idx] && list[state.idx].d;
      if (diff) top.appendChild(el("span", "pill diff " + diff, diff.charAt(0).toUpperCase() + diff.slice(1)));
      card.appendChild(top);

      var bar = el("div", "bar");
      var fill = el("i");
      fill.style.width = Math.round((state.idx / list.length) * 100) + "%";
      bar.appendChild(fill);
      card.appendChild(bar);

      card.appendChild(el("p", "q-text", item.q));

      if (speechOK) {
        var spk = el("button", "speak", "Read question aloud");
        spk.type = "button";
        spk.onclick = function () { speakItem(item); };
        card.appendChild(spk);
      }

      var opts = el("ul", "opts");
      var picked = state.chosen[state.idx];

      item.o.forEach(function (text, i) {
        var li = el("li");
        var btn = el("button", "opt");
        btn.type = "button";
        btn.appendChild(el("span", "k", "ABCD".charAt(i)));
        btn.appendChild(el("span", null, text));
        if (picked != null) {
          btn.disabled = true;
          if (i === picked) btn.classList.add("picked");
        } else {
          btn.onclick = function () { choose(i); };
        }
        li.appendChild(btn);
        opts.appendChild(li);
      });
      card.appendChild(opts);

      if (picked != null) {
        card.appendChild(el("p", "fine", "Answer locked in. No marks until the end, same as the real exam."));
        var next = el("button", "btn", state.idx === list.length - 1 ? "Finish and mark my paper" : "Next question");
        next.type = "button";
        next.onclick = function () {
          stopSpeaking();
          if (state.idx === list.length - 1) finish();
          else { state.idx++; render(); }
        };
        card.appendChild(next);
      }

      host.appendChild(card);
    }

    function choose(i) {
      if (state.chosen[state.idx] != null) return;
      state.chosen[state.idx] = i;
      if (i === list[state.idx].a) state.score++;
      if (!paid) bumpFree(subjectId);
      stopSpeaking();
      render();
    }

    function finish() {
      if (tick) { clearInterval(tick); tick = null; }
      stopSpeaking();
      host.innerHTML = "";
      var card = el("div", "quiz");
      var answered = state.chosen.filter(function (c) { return c != null; }).length;
      var pct = answered ? Math.round((state.score / list.length) * 100) : 0;
      var res = el("div", "result");
      res.appendChild(el("div", "score", state.score + "/" + list.length));
      res.appendChild(el("p", null, pct + "% correct in " + subject.name +
        (answered < list.length ? " · " + (list.length - answered) + " left blank" : "")));
      card.appendChild(res);

      var best = readJSON("pm_best", {});
      var key = examId + ":" + subjectId;
      if (!best[key] || pct > best[key]) { best[key] = pct; writeJSON("pm_best", best); }
      card.appendChild(el("p", "fine", "Best score on this device: " + best[key] + "%"));

      card.appendChild(el("h2", "sec review-head", "Corrections"));

      list.forEach(function (item, idx) {
        var picked = state.chosen[idx];
        var right = picked === item.a;
        var box = el("div", "review" + (picked == null ? " blank" : right ? " good" : " bad"));

        var head = el("div", "review-top");
        head.appendChild(el("span", "review-n", "Q" + (idx + 1)));
        head.appendChild(el("span", "review-mark", picked == null ? "No answer" : right ? "Correct" : "Wrong"));
        box.appendChild(head);

        box.appendChild(el("p", "review-q", item.q));

        var yours = el("p", "review-a");
        yours.appendChild(el("strong", null, "Your answer: "));
        yours.appendChild(document.createTextNode(picked == null ? "none" : "ABCD".charAt(picked) + ". " + item.o[picked]));
        box.appendChild(yours);

        var correct = el("p", "review-a");
        correct.appendChild(el("strong", null, "Correct answer: "));
        correct.appendChild(document.createTextNode("ABCD".charAt(item.a) + ". " + item.o[item.a]));
        box.appendChild(correct);

        if (paid) {
          box.appendChild(el("p", "explain", item.e));
        } else {
          box.appendChild(el("p", "locked", "The working for this one is part of the subscription."));
        }

        card.appendChild(box);
      });

      var row = el("div", "btn-row");
      var again = el("button", "btn", "Practise again");
      again.type = "button";
      again.onclick = function () { location.reload(); };
      row.appendChild(again);
      var other = el("a", "btn ghost", "Other subjects");
      other.href = examId + ".html";
      row.appendChild(other);
      card.appendChild(row);

      if (!paid) {
        var up = el("div");
        up.style.marginTop = "16px";
        var link = el("a", "btn big", "Unlock every subject");
        link.href = "pricing.html";
        up.appendChild(link);
        card.appendChild(up);
      }
      host.appendChild(card);
      try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {}
    }

    try {
      render();
    } catch (err) {
      host.innerHTML = '<div class="notice">The questions could not be drawn on this browser. ' +
        'Reload and try again.</div>' +
        '<p class="fine">If it happens every time, send us this line: ' +
        (err && err.message ? err.message.replace(/</g, "&lt;") : "unknown error") + '</p>' +
        '<button class="btn" type="button" onclick="location.reload()">Reload the page</button>';
    }
  }

  /* ─────────────────────────  pricing  ───────────────────────── */
  function mountPricing() {
    document.querySelectorAll("[data-pay]").forEach(function (btn) {
      btn.addEventListener("click", function () { pay(btn.getAttribute("data-pay")); });
    });

    document.querySelectorAll("[data-wa-proof]").forEach(function (a) {
      if (!CONFIG.whatsapp) return;
      a.href = transferHref("month", true);
      a.target = "_blank";
      a.rel = "noopener";
      a.style.display = "";
    });

    var status = document.getElementById("accessStatus");
    if (status) {
      var acc = getAccess();
      status.innerHTML = "";
      if (acc) {
        var left = Math.ceil((acc.exp - Date.now()) / DAY);
        status.textContent = "Access is open on this device \u2014 " + left + " days left (until " +
          new Date(acc.exp).toDateString() + ").";
      } else {
        status.textContent = "You are on the free plan: " + freeLeft() + " of " + CONFIG.freeTotal + " free questions left.";
      }
    }

    var box = document.getElementById("codeBox");
    if (box) {
      if (isPaid()) {
        box.style.display = "none";
      } else {
        var input = document.getElementById("codeInput");
        var go = document.getElementById("codeBtn");
        var note = document.getElementById("codeNote");
        function attempt() {
          var r = redeem(input.value);
          if (r.ok) {
            note.textContent = "Unlocked. " + r.days + " days of access is open on this device.";
            note.className = "fine ok";
            setTimeout(function () { location.reload(); }, 1200);
          } else {
            note.textContent = r.why;
            note.className = "fine bad";
          }
        }
        if (go) go.onclick = attempt;
        if (input) input.addEventListener("keydown", function (e) { if (e.key === "Enter") attempt(); });
      }
    }
  }

  /* ─────────────────────────  papers  ───────────────────────── */
  function mountPapers() {
    var host = document.getElementById("paperList");
    if (!host) return;
    var p = params();
    var b = bank();

    Object.keys(EXAMS).forEach(function (examId) {
      if (p.exam && p.exam !== examId) return;
      var exam = EXAMS[examId];
      var total = 0;
      exam.subjects.forEach(function (sid) { if (b[sid]) total += b[sid].questions.length; });

      var card = el("div", "card");
      card.appendChild(el("h3", null, exam.name + " timed paper"));
      var n = Math.min(total, CONFIG.paperSize);
      card.appendChild(el("p", null,
        n + " questions drawn from " + exam.subjects.filter(function (s) { return b[s]; }).length +
        " subjects · " + Math.round(n * exam.minutesPerQ) + " minutes. Answers and markings at the end."));
      var a = el("a", "btn", "Start paper");
      a.href = "practice.html?exam=" + examId + "&subject=" + exam.subjects[0] + "&mode=paper";
      card.appendChild(a);
      host.appendChild(card);
    });
  }

  /* ─────────────────────────  boot  ───────────────────────── */
  function boot() {
    [mountYear, mountNav, mountExam, mountPractice, mountPricing, mountPapers].forEach(function (fn) {
      try { fn(); } catch (err) { if (window.console && console.warn) console.warn(fn.name, err); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.PM = { CONFIG: CONFIG, EXAMS: EXAMS, isPaid: isPaid, getAccess: getAccess, pay: pay };
})();
