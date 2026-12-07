(function () {
  'use strict';

  const STORAGE_KEY = 'vue-nuxt-lernpfad.v1';
  const VUE_CDN = 'https://unpkg.com/vue@3/dist/vue.global.prod.js';
  const course = window.COURSE;
  const sessions = course.sessions;
  const byId = Object.fromEntries(sessions.map(s => [s.id, s]));

  const main = document.getElementById('main');
  const nav = document.getElementById('nav');
  const sidebar = document.getElementById('sidebar');
  const search = document.getElementById('search');
  let mountedApps = [];

  /* ---------------- State ---------------- */
  function emptyState() {
    return { done: {}, quiz: {}, notes: {}, steps: {}, last: null, theme: null };
  }
  function load() {
    try {
      return Object.assign(emptyState(), JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
    } catch (e) {
      return emptyState();
    }
  }
  let state = load();
  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  /* ---------------- Helpers ---------------- */
  const esc = s => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const stripTags = s => String(s).replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ');
  const groupOf = s => course.groups.find(g => g.id === s.group);

  function progress(list) {
    const done = list.filter(s => state.done[s.id]).length;
    return { done, total: list.length, pct: list.length ? Math.round((done / list.length) * 100) : 0 };
  }
  function quizStats(s) {
    const answers = state.quiz[s.id] || {};
    const total = (s.quiz || []).length;
    let answered = 0, correct = 0;
    (s.quiz || []).forEach((q, i) => {
      if (answers[i] !== undefined) {
        answered++;
        if (answers[i] === q.answer) correct++;
      }
    });
    return { total, answered, correct };
  }
  function nextOpenSession() {
    return sessions.find(s => !state.done[s.id]) || null;
  }

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function setDone(id, value) {
    if (value) state.done[id] = new Date().toISOString();
    else delete state.done[id];
    save();
    updateProgressUI();
  }

  /* ---------------- Code blocks ---------------- */
  const HL_LANG = { vue: 'xml', jsx: 'javascript', javascript: 'javascript', typescript: 'typescript', plaintext: 'plaintext', bash: 'bash' };

  function playgroundUrl(code) {
    const json = JSON.stringify({ 'App.vue': code });
    const b64 = btoa(unescape(encodeURIComponent(json)));
    return 'https://play.vuejs.org/#' + b64;
  }

  function codeBox(part) {
    const labelClass = /react|next|zustand|swr/i.test(part.label) ? 'react' : (/vue|nuxt|pinia|nitro|ref|reactive/i.test(part.label) ? 'vue' : '');
    const pg = part.playground
      ? `<a href="${esc(playgroundUrl(part.code))}" target="_blank" rel="noopener" title="Im offiziellen Vue Playground öffnen und bearbeiten">▶ Playground</a>`
      : '';
    return `
      <div class="code-box">
        <div class="code-head">
          <span class="lbl ${labelClass}">${esc(part.label)}</span>
          <span class="spacer"></span>
          ${pg}
          <button type="button" data-copy>Kopieren</button>
        </div>
        <pre><code class="language-${HL_LANG[part.lang] || 'plaintext'}">${esc(part.code)}</code></pre>
      </div>`;
  }

  function highlight() {
    if (!window.hljs) return;
    main.querySelectorAll('pre code:not(.hljs)').forEach(el => window.hljs.highlightElement(el));
  }

  /* ---------------- Navigation ---------------- */
  function renderNav() {
    const q = search.value.trim().toLowerCase();
    const route = currentRoute();
    const match = s => !q || (s.title + ' ' + (s.tags || []).join(' ') + ' ' + stripTags(s.tldr) + ' ' + stripTags((s.points || []).join(' '))).toLowerCase().includes(q);

    let html = `
      <div class="nav-top">
        <a href="#/" class="${route.name === 'home' ? 'active' : ''}">🏠 Übersicht</a>
        <a href="#/spickzettel" class="${route.name === 'cheatsheet' ? 'active' : ''}">📋 Spickzettel React→Vue / Next→Nuxt</a>
        <a href="#/ressourcen" class="${route.name === 'resources' ? 'active' : ''}">📚 Ressourcen & Tutorials</a>
      </div>`;

    let any = false;
    course.groups.forEach(g => {
      const list = sessions.filter(s => s.group === g.id);
      const visible = list.filter(match);
      if (!visible.length) return;
      any = true;
      const p = progress(list);
      html += `
        <div class="nav-group">
          <div class="nav-group-title"><span>${esc(g.title)}</span><span>${p.done}/${p.total}</span></div>
          <div class="bar"><div class="fill" style="width:${p.pct}%"></div></div>
          ${visible.map(s => `
            <a href="#/s/${s.id}" class="nav-item ${state.done[s.id] ? 'done' : ''} ${route.id === s.id ? 'active' : ''}">
              <input type="checkbox" class="check" data-toggle-done="${s.id}" ${state.done[s.id] ? 'checked' : ''} aria-label="Als erledigt markieren" title="Erledigt abhaken" />
              <span class="title">${esc(s.title)}</span>
              <span class="min">${s.minutes}′</span>
            </a>`).join('')}
        </div>`;
    });
    if (!any) html += `<p class="empty">Keine Session gefunden für „${esc(q)}“.</p>`;
    nav.innerHTML = html;
  }

  function updateProgressUI() {
    const p = progress(sessions);
    document.getElementById('topFill').style.width = p.pct + '%';
    document.getElementById('topLabel').textContent = `${p.done}/${p.total} · ${p.pct} %`;
    renderNav();
  }

  /* ---------------- Pages ---------------- */
  function renderHome() {
    const p = progress(sessions);
    const next = nextOpenSession();
    const last = state.last && byId[state.last];
    const totalMin = sessions.reduce((a, s) => a + s.minutes, 0);
    const openMin = sessions.filter(s => !state.done[s.id]).reduce((a, s) => a + s.minutes, 0);
    let quizTotal = 0, quizCorrect = 0;
    sessions.forEach(s => { const q = quizStats(s); quizTotal += q.total; quizCorrect += q.correct; });

    const groupStats = course.groups.map(g => {
      const gp = progress(sessions.filter(s => s.group === g.id));
      return `<div class="card stat"><div class="muted">${esc(g.title)}</div><div class="num">${gp.done}/${gp.total}</div><div class="bar"><div class="fill" style="width:${gp.pct}%"></div></div></div>`;
    }).join('');

    main.innerHTML = `
      <div class="hero">
        <h1>Vue.js & Nuxt – kompakt für React/Next-Devs</h1>
        <p>Du kennst React und Next.js? Dann musst du nicht bei null anfangen. Jede Session zeigt dir das Vue/Nuxt-Konzept <strong>direkt neben dem React/Next-Pendant</strong>, nennt typische Stolperfallen und prüft dein Verständnis mit einem Mini-Quiz. Vertiefende Links führen dich bei Bedarf weiter.</p>
      </div>

      <div class="stats">
        <div class="card stat"><div class="muted">Gesamtfortschritt</div><div class="num">${p.pct} %</div><div class="bar"><div class="fill" style="width:${p.pct}%"></div></div></div>
        ${groupStats}
        <div class="card stat"><div class="muted">Quizfragen richtig</div><div class="num">${quizCorrect}/${quizTotal}</div><div class="muted" style="font-size:.85rem">Restzeit ca. ${openMin} von ${totalMin} Min.</div></div>
      </div>

      <div class="actions">
        ${next ? `<a class="btn primary" href="#/s/${next.id}">${p.done ? 'Weiter mit' : 'Starten mit'}: ${esc(next.title)} →</a>` : `<span class="pill ok">🎉 Alle Sessions abgeschlossen!</span>`}
        ${last && (!next || last.id !== next.id) ? `<a class="btn" href="#/s/${last.id}">Zuletzt geöffnet: ${esc(last.title)}</a>` : ''}
        <a class="btn" href="#/spickzettel">📋 Spickzettel</a>
      </div>

      <section class="block card howto">
        <h2 style="margin-top:0">So funktioniert's</h2>
        <ol>
          <li><strong>Kompakt starten:</strong> Teil 1 (Vue) vor Teil 2 (Nuxt) – Nuxt baut komplett auf Vue auf. Jede Session dauert ca. 10–20 Minuten.</li>
          <li><strong>Lesen → Vergleichen → Quiz:</strong> TL;DR, Kernpunkte, Code-Vergleich, Stolperfallen, dann 2–3 Fragen.</li>
          <li><strong>Abhaken:</strong> per Button am Ende der Session oder per Kreis in der Seitenleiste. Fortschritt, Quizantworten und Notizen werden lokal im Browser gespeichert.</li>
          <li><strong>Bei Bedarf vertiefen:</strong> Jede Session hat Doku-Links und einen „Später vertiefen“-Bereich.</li>
          <li><strong>Ausprobieren:</strong> Code-Beispiele mit <em>▶ Playground</em> öffnen sich editierbar im offiziellen Vue Playground; einige Sessions haben Live-Demos direkt auf der Seite.</li>
        </ol>
        <p class="muted" style="margin-bottom:0">Tastatur: <kbd>←</kbd> / <kbd>→</kbd> wechselt zwischen Sessions.</p>
      </section>

      ${course.groups.map(g => `
        <section class="block">
          <h2>${esc(g.title)}</h2>
          <div class="path">
            ${sessions.filter(s => s.group === g.id).map((s, i) => {
              const q = quizStats(s);
              return `
              <a class="card path-card ${state.done[s.id] ? 'is-done' : ''}" href="#/s/${s.id}">
                <span class="pill ${g.id}">${i + 1} · ${s.minutes} Min.</span>
                <h3>${state.done[s.id] ? '✅ ' : ''}${esc(s.title)}</h3>
                <p>${stripTags(s.tldr).slice(0, 140).trim()}…</p>
                <div class="meta">
                  <span class="muted" style="font-size:.8rem">${q.total ? `Quiz ${q.correct}/${q.total}` : (s.steps ? `${countSteps(s)}/${s.steps.length} Schritte` : '')}</span>
                  <span class="muted" style="font-size:.8rem">${state.done[s.id] ? 'erledigt' : 'offen'}</span>
                </div>
              </a>`;
            }).join('')}
          </div>
        </section>`).join('')}

      <section class="block card">
        <h2 style="margin-top:0">Fortschritt sichern</h2>
        <p class="muted">Der Fortschritt liegt im <code>localStorage</code> dieses Browsers. Exportiere ihn, um ihn auf einem anderen Gerät/Browser zu importieren.</p>
        <div class="actions">
          <button class="btn" data-action="export">⬇ Exportieren</button>
          <label class="btn">⬆ Importieren<input type="file" accept="application/json" data-action="import" hidden /></label>
          <button class="btn" data-action="reset">↺ Zurücksetzen</button>
        </div>
      </section>`;
  }

  function countSteps(s) {
    const st = state.steps[s.id] || {};
    return Object.values(st).filter(Boolean).length;
  }

  function renderSession(s) {
    const g = groupOf(s);
    const idx = sessions.indexOf(s);
    const prev = sessions[idx - 1];
    const next = sessions[idx + 1];
    const done = !!state.done[s.id];
    const answers = state.quiz[s.id] || {};
    const qs = quizStats(s);
    state.last = s.id;
    save();

    const tableHtml = s.table ? `
      <section class="block">
        <h2>🔁 Übersetzungstabelle</h2>
        <div class="table-wrap"><table class="map">
          <thead><tr>${s.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${s.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>
      </section>` : '';

    const compareHtml = (s.compare || []).length ? `
      <section class="block">
        <h2>⚖️ Direkter Vergleich</h2>
        ${s.compare.map(c => `
          <div class="compare">
            <h3>${esc(c.title)}</h3>
            <div class="compare-grid">${codeBox(c.left)}${codeBox(c.right)}</div>
            ${c.note ? `<p class="compare-note">${c.note}</p>` : ''}
          </div>`).join('')}
      </section>` : '';

    const demo = s.demo && course.demos[s.demo];
    const demoHtml = demo ? `
      <section class="block">
        <h2>🧪 ${esc(demo.title)}</h2>
        <div class="demo">
          ${codeBox({ label: 'Vue SFC', lang: 'vue', code: demo.source, playground: true })}
          <div class="demo-live"><div class="live-tag">● Live – echtes Vue im Browser</div><div id="demo-mount"><p class="muted">Lade Vue …</p></div></div>
        </div>
      </section>` : '';

    const stepsHtml = s.steps ? `
      <section class="block">
        <h2>🛠️ Schritte (${countSteps(s)}/${s.steps.length})</h2>
        <ol class="steps">
          ${s.steps.map((st, i) => {
            const checked = !!(state.steps[s.id] || {})[i];
            const ref = byId[st.ref];
            return `<li class="${checked ? 'done' : ''}">
              <input type="checkbox" class="check" data-step="${i}" ${checked ? 'checked' : ''} aria-label="Schritt ${i + 1} erledigt" />
              <span class="txt">${i + 1}. ${st.text}</span>
              ${ref ? `<a class="ref" href="#/s/${ref.id}" title="${esc(ref.title)}">↗ Session</a>` : ''}
            </li>`;
          }).join('')}
        </ol>
      </section>` : '';

    const quizHtml = (s.quiz || []).length ? `
      <section class="block">
        <h2>❓ Mini-Quiz</h2>
        ${s.quiz.map((q, qi) => {
          const chosen = answers[qi];
          const answered = chosen !== undefined;
          return `
          <div class="quiz-q card">
            <div class="q">${qi + 1}. ${q.q}</div>
            <div class="quiz-opts">
              ${q.options.map((o, oi) => {
                let cls = '';
                if (answered && oi === q.answer) cls = 'correct';
                else if (answered && oi === chosen) cls = 'wrong';
                return `<button class="quiz-opt ${cls}" data-quiz="${qi}" data-opt="${oi}" ${answered ? 'disabled' : ''}>${o}</button>`;
              }).join('')}
            </div>
            ${answered ? `<div class="explain">${chosen === q.answer ? '✅ Richtig!' : '❌ Nicht ganz.'} ${q.explain}</div>` : ''}
          </div>`;
        }).join('')}
        <div class="quiz-score">
          <span class="muted">${qs.answered}/${qs.total} beantwortet · ${qs.correct} richtig</span>
          ${qs.answered ? `<button class="btn small" data-action="quiz-reset">Quiz wiederholen</button>` : ''}
        </div>
      </section>` : '';

    const linkList = items => `<ul class="links">${items.map(l => `
      <li>${l.lang ? `<span class="lang ${l.lang}">${l.lang}</span>` : '<span class="lang">↗</span>'}
        <span><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>${l.note ? ` <span class="note">– ${esc(l.note)}</span>` : ''}</span>
      </li>`).join('')}</ul>`;

    main.innerHTML = `
      <div class="session-head">
        <div class="crumbs">
          <span class="pill ${g.id}">${esc(g.title)}</span>
          <span class="muted">Session ${idx + 1}/${sessions.length} · ⏱ ca. ${s.minutes} Min.</span>
          ${done ? '<span class="pill ok">✓ erledigt</span>' : ''}
        </div>
        <h1>${esc(s.title)}</h1>
        <div class="tldr"><span class="label">TL;DR</span>${s.tldr}</div>
      </div>

      <section class="block">
        <h2>🎯 Das Wichtigste</h2>
        <ul class="points">${s.points.map(p => `<li>${p}</li>`).join('')}</ul>
      </section>

      ${tableHtml}
      ${compareHtml}
      ${demoHtml}
      ${stepsHtml}

      ${(s.pitfalls || []).length ? `
      <section class="block">
        <h2>⚠️ React-Reflexe, die hier täuschen</h2>
        <div class="pitfalls"><ul>${s.pitfalls.map(p => `<li>${p}</li>`).join('')}</ul></div>
      </section>` : ''}

      ${quizHtml}

      <section class="block">
        <h2>📖 Doku & Tutorials</h2>
        ${linkList(s.links || [])}
      </section>

      ${(s.deeper || []).length ? `
      <section class="block">
        <h2>🔭 Später vertiefen</h2>
        ${linkList(s.deeper)}
      </section>` : ''}

      <section class="block">
        <h2>📝 Meine Notizen</h2>
        <textarea class="notes" data-notes placeholder="Eigene Notizen zu dieser Session (werden lokal gespeichert)…">${esc(state.notes[s.id] || '')}</textarea>
      </section>

      <div class="session-foot">
        ${prev ? `<a class="btn" href="#/s/${prev.id}">← ${esc(prev.title)}</a>` : '<a class="btn" href="#/">← Übersicht</a>'}
        <button class="btn ${done ? 'done' : 'primary'}" data-action="toggle-done">${done ? '✓ Erledigt (rückgängig)' : '✔ Als erledigt markieren'}</button>
        ${next ? `<a class="btn" href="#/s/${next.id}">${esc(next.title)} →</a>` : '<a class="btn" href="#/">Übersicht →</a>'}
      </div>`;

    if (demo) mountDemo(demo);
  }

  function renderCheatsheet() {
    main.innerHTML = `
      <div class="hero">
        <h1>📋 Spickzettel</h1>
        <p>Die wichtigsten Entsprechungen auf einen Blick. Tipp: Seite drucken (<kbd>Ctrl</kbd>+<kbd>P</kbd>) ergibt einen kompakten Spickzettel.</p>
      </div>
      <input type="search" class="search" id="csFilter" placeholder="Filtern… (z. B. useEffect, middleware, env)" style="max-width:420px" />
      ${course.cheatsheet.map((t, ti) => `
        <section class="block">
          <h2>${esc(t.title)}</h2>
          <div class="table-wrap"><table class="map" data-cs="${ti}">
            <thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
            <tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
          </table></div>
        </section>`).join('')}`;
    document.getElementById('csFilter').addEventListener('input', e => {
      const q = e.target.value.toLowerCase();
      main.querySelectorAll('table[data-cs] tbody tr').forEach(tr => {
        tr.style.display = !q || tr.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }

  function renderResources() {
    main.innerHTML = `
      <div class="hero">
        <h1>📚 Ressourcen & Tutorials</h1>
        <p>Kuratierte Einstiegspunkte zum Weiterlernen – offizielle Doku zuerst, dann Kurse und Werkzeuge.</p>
      </div>
      ${course.resources.map(group => `
        <section class="block card">
          <h2 style="margin-top:0">${esc(group.title)}</h2>
          <ul class="links">${group.items.map(l => `
            <li><span class="lang ${l.lang}">${l.lang}</span>
              <span><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>${l.note ? ` <span class="note">– ${esc(l.note)}</span>` : ''}</span>
            </li>`).join('')}</ul>
        </section>`).join('')}`;
  }

  /* ---------------- Live demos ---------------- */
  let vueLoading = null;
  function loadVue() {
    if (window.Vue) return Promise.resolve(window.Vue);
    if (!vueLoading) {
      vueLoading = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = VUE_CDN;
        s.onload = () => resolve(window.Vue);
        s.onerror = () => { vueLoading = null; reject(new Error('Vue konnte nicht geladen werden')); };
        document.head.appendChild(s);
      });
    }
    return vueLoading;
  }
  function unmountDemos() {
    mountedApps.forEach(app => { try { app.unmount(); } catch (e) { /* ignore */ } });
    mountedApps = [];
  }
  function mountDemo(demo) {
    loadVue().then(Vue => {
      const el = document.getElementById('demo-mount');
      if (!el) return;
      el.innerHTML = '';
      const app = Vue.createApp(demo.create(Vue));
      app.mount(el);
      mountedApps.push(app);
    }).catch(() => {
      const el = document.getElementById('demo-mount');
      if (el) el.innerHTML = '<p class="muted">Live-Demo braucht Internetzugang (Vue wird vom CDN geladen). Nutze alternativ den ▶ Playground-Link.</p>';
    });
  }

  /* ---------------- Router ---------------- */
  function currentRoute() {
    const h = location.hash.replace(/^#\/?/, '');
    if (h.startsWith('s/')) return { name: 'session', id: h.slice(2) };
    if (h === 'spickzettel') return { name: 'cheatsheet' };
    if (h === 'ressourcen') return { name: 'resources' };
    return { name: 'home' };
  }

  function render() {
    unmountDemos();
    const r = currentRoute();
    if (r.name === 'session' && byId[r.id]) renderSession(byId[r.id]);
    else if (r.name === 'cheatsheet') renderCheatsheet();
    else if (r.name === 'resources') renderResources();
    else renderHome();
    const titles = { session: byId[r.id] && byId[r.id].title, cheatsheet: 'Spickzettel', resources: 'Ressourcen' };
    document.title = (titles[r.name] ? titles[r.name] + ' · ' : '') + 'Vue & Nuxt Lernpfad';
    updateProgressUI();
    highlight();
    sidebar.classList.remove('open');
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  /* ---------------- Events ---------------- */
  nav.addEventListener('click', e => {
    const cb = e.target.closest('[data-toggle-done]');
    if (!cb) return;
    e.stopPropagation();
    const id = cb.dataset.toggleDone;
    // Checkbox in einem Link: Navigation verhindern, Status manuell setzen
    e.preventDefault();
    setDone(id, !state.done[id]);
    toast(state.done[id] ? '✓ Session abgehakt' : 'Session wieder offen');
    const r = currentRoute();
    if ((r.name === 'session' && r.id === id) || r.name === 'home') {
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
    }
  });

  search.addEventListener('input', renderNav);

  main.addEventListener('click', e => {
    const copy = e.target.closest('[data-copy]');
    if (copy) {
      const code = copy.closest('.code-box').querySelector('code').textContent;
      navigator.clipboard.writeText(code).then(() => toast('In die Zwischenablage kopiert'), () => toast('Kopieren nicht möglich'));
      return;
    }

    const opt = e.target.closest('[data-quiz]');
    if (opt) {
      const id = currentRoute().id;
      state.quiz[id] = state.quiz[id] || {};
      state.quiz[id][opt.dataset.quiz] = Number(opt.dataset.opt);
      save();
      rerenderKeepScroll();
      return;
    }

    const action = e.target.closest('[data-action]');
    if (!action) return;
    const id = currentRoute().id;
    switch (action.dataset.action) {
      case 'toggle-done': {
        const nowDone = !state.done[id];
        setDone(id, nowDone);
        toast(nowDone ? '🎉 Session abgeschlossen!' : 'Session wieder offen');
        rerenderKeepScroll();
        break;
      }
      case 'quiz-reset':
        delete state.quiz[id];
        save();
        rerenderKeepScroll();
        break;
      case 'export': {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'vue-nuxt-lernfortschritt.json';
        a.click();
        URL.revokeObjectURL(a.href);
        break;
      }
      case 'reset':
        if (confirm('Gesamten Fortschritt, Quizantworten und Notizen löschen?')) {
          const theme = state.theme;
          state = emptyState();
          state.theme = theme;
          save();
          render();
          toast('Fortschritt zurückgesetzt');
        }
        break;
    }
  });

  main.addEventListener('change', e => {
    if (e.target.matches('[data-action="import"]')) {
      const file = e.target.files[0];
      if (!file) return;
      file.text().then(txt => {
        const data = JSON.parse(txt);
        if (typeof data !== 'object' || !data.done) throw new Error('Ungültig');
        state = Object.assign(emptyState(), data);
        save();
        render();
        toast('Fortschritt importiert');
      }).catch(() => toast('Import fehlgeschlagen – ungültige Datei'));
      return;
    }
    if (e.target.matches('[data-step]')) {
      const id = currentRoute().id;
      state.steps[id] = state.steps[id] || {};
      state.steps[id][e.target.dataset.step] = e.target.checked;
      save();
      const s = byId[id];
      if (countSteps(s) === s.steps.length && !state.done[id]) {
        setDone(id, true);
        toast('🏆 Alle Schritte erledigt – Projekt abgeschlossen!');
      }
      rerenderKeepScroll();
    }
  });

  let notesTimer;
  main.addEventListener('input', e => {
    if (!e.target.matches('[data-notes]')) return;
    const id = currentRoute().id;
    const val = e.target.value;
    clearTimeout(notesTimer);
    notesTimer = setTimeout(() => {
      if (val.trim()) state.notes[id] = val; else delete state.notes[id];
      save();
    }, 300);
  });

  function rerenderKeepScroll() {
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  }

  document.getElementById('themeBtn').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    state.theme = next;
    save();
  });

  document.getElementById('menuBtn').addEventListener('click', () => sidebar.classList.toggle('open'));

  document.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
    const r = currentRoute();
    if (r.name !== 'session') return;
    const idx = sessions.findIndex(s => s.id === r.id);
    if (e.key === 'ArrowRight' && sessions[idx + 1]) location.hash = '#/s/' + sessions[idx + 1].id;
    if (e.key === 'ArrowLeft' && sessions[idx - 1]) location.hash = '#/s/' + sessions[idx - 1].id;
  });

  window.addEventListener('hashchange', render);
  window.addEventListener('load', highlight);
  render();
})();
