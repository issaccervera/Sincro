/* Sincro — motor de la app. */
{
const S = SINCRO;
S.prepare();
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = (n, c = 'ic') => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const delfi = (c = 'delfi', mood = 'normal') => S.delfi(mood, c);
const F_ = t => S.fmt(t);
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dayStr = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); };
const ALL = S.units.flatMap(u => u.lessons.map(L => Object.assign(L, { unitObj: u })));
const ALLQ = ALL.flatMap(L => L.quiz);
const QBYID = Object.fromEntries(ALLQ.concat(S.caseQs || []).map(q => [q.id, q]));
const EMBED = window.top === window; /* dentro de otra página (vista previa) los videos se abren en YouTube */
const KICON = { mc: 'star', tf: 'check', fill: 'learn', img: 'video', yt: 'video', match: 'review', order: 'exam', num: 'exam' };
const KIND = { mc: 'Elige la respuesta', tf: '¿Verdadero o falso?', fill: 'Completa la frase', img: 'Mira el dibujo', yt: 'Mira el video oficial', match: 'Une las parejas', order: 'Ordena los pasos', num: 'Escribe el número' };

/* ---------------- Estado guardado ---------------- */
const KEY = 'sincro.v1';
const DEF = { sfx: true, onboarded: false, xl: false, autoRead: false, speed: 1, subs: true, music: true, xp: 0, hearts: 5, heartsDay: '', streak: 0, lastDay: '', days: {}, lessons: {}, qstats: {}, feedback: [], exams: [], medals: {} };
let st;
try { st = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { st = { ...DEF }; }
/* Guardar: varias llamadas seguidas (misma tarea) se juntan en una sola escritura; al ocultar la app se escribe ya */
let saveQ = false;
const saveNow = () => { saveQ = false; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { } };
const save = () => { if (!saveQ) { saveQ = true; queueMicrotask(saveNow); } };
addEventListener('pagehide', () => { if (saveQ) saveNow(); });
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
if (st.speed && ![.8, 1, 1.25].includes(st.speed)) st.speed = st.speed < 1 ? .8 : 1.25;
if (st.heartsDay !== dayStr()) { st.hearts = 5; st.heartsDay = dayStr(); save(); }
const streakNow = () => (st.lastDay === dayStr() || st.lastDay === yesterday()) ? st.streak : 0;
/* Avance a media lección: se guarda en cada escena y en cada pregunta, para seguir tras una llamada o si Android cierra la app */
const setResume = r => { st.resume = Object.assign(r, { t: Date.now() }); save(); };
const clearResume = id => { if (st.resume && (!id || st.resume.id === id)) { delete st.resume; save(); } };
const resumeFor = id => { const r = st.resume; return r && r.id === id && Date.now() - r.t < 14 * 864e5 ? r : null; };
let onHide = null; /* lo define el reproductor o el ejercicio abierto */
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (onHide) onHide(); else Voice.stop(); Music.stop(); if (saveQ) saveNow(); } });
const applyXL = () => document.documentElement.classList.toggle('xl', !!st.xl);
applyXL();

/* ---------------- Toast ---------------- */
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }

/* ---------------- Audio: voz y música ---------------- */
/* Las voces vienen empacadas por unidad (audio/packs/uNN.mp3 + index.json); cada audio se recorta como blob */
/* Memoria acotada: solo 3 paquetes abiertos y 40 frases recortadas a la vez (la tableta no se queda sin memoria) */
const Packs = {
  index: null, bufs: new Map(), urls: new Map(), MAXP: 3, MAXU: 40,
  async idx() { if (!this.index) { try { this.index = await (await fetch('audio/packs/index.json')).json(); } catch { this.index = null; return {}; } } return this.index; },
  src(pack) { const v = this.index && this.index._v && this.index._v[pack]; return 'audio/packs/' + pack + '.mp3' + (v ? '?v=' + v : ''); },
  buf(pack) {
    let b = this.bufs.get(pack);
    if (b) { this.bufs.delete(pack); this.bufs.set(pack, b); return b; }
    b = fetch(this.src(pack)).then(r => { if (!r.ok) throw new Error('pack'); return r.arrayBuffer(); });
    b.catch(() => this.bufs.delete(pack));
    this.bufs.set(pack, b);
    while (this.bufs.size > this.MAXP) this.bufs.delete(this.bufs.keys().next().value);
    return b;
  },
  async warm(text) { const e = text && (await this.idx())[S.hash(text)]; if (e) this.buf(e[0]).catch(() => { }); },
  async url(text) {
    const h = S.hash(text); const u0 = this.urls.get(h); if (u0) { this.urls.delete(h); this.urls.set(h, u0); return u0; }
    const e = (await this.idx())[h]; if (!e) return 'audio/' + h + '.mp3';
    try {
      const ab = await this.buf(e[0]); const u = URL.createObjectURL(new Blob([ab.slice(e[1], e[1] + e[2])], { type: 'audio/mpeg' }));
      this.urls.set(h, u);
      while (this.urls.size > this.MAXU) { const [k, old] = this.urls.entries().next().value; this.urls.delete(k); if (Voice.el.src !== old) URL.revokeObjectURL(old); }
      return u;
    } catch { return 'audio/' + h + '.mp3'; }
  }
};
const Voice = {
  el: new Audio(), token: 0, synth: false,
  stop() { this.token++; this.el.pause(); this.el.onended = this.el.onerror = this.el.ontimeupdate = null; if (window.speechSynthesis) speechSynthesis.cancel(); this.synth = false; Music.duck(false); },
  play(text, { onend, onprogress } = {}) {
    this.stop(); const my = ++this.token;
    let fired = false;
    const done = () => { if (fired || my !== this.token) return; fired = true; Music.duck(false); onend && onend(); };
    let fellBack = false;
    const fallback = () => {
      if (my !== this.token || fellBack || fired) return; fellBack = true;
      if (!window.speechSynthesis) { done(); return; }
      this.synth = true;
      const u = new SpeechSynthesisUtterance(text); u.lang = 'es-MX'; u.rate = st.speed;
      const v = speechSynthesis.getVoices().find(v => /es[-_](MX|US|419)/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^es/i.test(v.lang)); if (v) u.voice = v;
      const est = Math.max(2, text.length / 14 / st.speed); const t0 = Date.now();
      const iv = setInterval(() => { if (my !== this.token) return clearInterval(iv); onprogress && onprogress(Math.min(1, (Date.now() - t0) / 1000 / est)); }, 250);
      const guard = setTimeout(() => { clearInterval(iv); onprogress && onprogress(1); done(); }, est * 1000 + 4000);
      u.onend = () => { clearTimeout(guard); clearInterval(iv); onprogress && onprogress(1); done(); };
      u.onerror = () => { clearInterval(iv); done(); };
      speechSynthesis.speak(u);
    };
    Music.duck(true);
    Packs.url(text).then(src => {
      if (my !== this.token) return;
      this.el.defaultPlaybackRate = st.speed; this.el.src = src; this.el.playbackRate = st.speed; this.el.preservesPitch = true;
      this.el.onloadedmetadata = () => { this.el.playbackRate = st.speed; };
      this.el.onended = done; this.el.onerror = fallback;
      this.el.ontimeupdate = () => { if (my === this.token && this.el.duration) onprogress && onprogress(this.el.currentTime / this.el.duration); };
      this.el.play().catch(e => { if (e && e.name === 'NotAllowedError') done(); else fallback(); });
    });
  },
  pause() { if (this.synth) speechSynthesis.pause(); else this.el.pause(); Music.duck(false); },
  resume() { Music.duck(true); if (this.synth) speechSynthesis.resume(); else this.el.play().catch(() => { }); }
};
const Music = {
  el: null, on: false,
  start() { if (!st.music) return; if (!this.el) { this.el = new Audio('audio/music.mp3'); this.el.loop = true; this.el.volume = .13; } this.on = true; this.el.play().catch(() => { }); },
  stop() { this.on = false; if (this.el) this.el.pause(); },
  duck(d) { if (this.el) this.el.volume = d ? .05 : .13; }
};
/* Efectos de sonido sintetizados (sin archivos) */
const Sfx = {
  ctx: null,
  ac() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } } if (this.ctx.state === 'suspended') this.ctx.resume(); return this.ctx; },
  tone(f, t0, dur, { type = 'sine', vol = .18, f2 } = {}) {
    const c = this.ac(); if (!c || st.sfx === false) return; const o = c.createOscillator(), g = c.createGain(); const t = c.currentTime + t0;
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .05);
  },
  tap() { this.tone(660, 0, .07, { type: 'triangle', vol: .08 }); },
  ok() { this.tone(784, 0, .12, { type: 'triangle' }); this.tone(1047, .09, .18, { type: 'triangle' }); this.tone(1319, .18, .28, { type: 'sine', vol: .12 }); },
  bad() { this.tone(300, 0, .16, { type: 'square', vol: .06, f2: 240 }); this.tone(220, .14, .24, { type: 'square', vol: .06, f2: 170 }); },
  heart() { this.tone(520, 0, .1, { type: 'sine', vol: .1, f2: 300 }); this.tone(260, .1, .2, { type: 'sine', vol: .1, f2: 150 }); },
  combo() { [880, 1109, 1319, 1760].forEach((f, i) => this.tone(f, i * .06, .14, { type: 'triangle', vol: .1 })); },
  win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => this.tone(f, i * .11, i > 4 ? .4 : .16, { type: 'triangle', vol: .14 })); },
  whoosh() { this.tone(200, 0, .25, { type: 'sine', vol: .05, f2: 900 }); },
  pop() { this.tone(500, 0, .08, { type: 'sine', vol: .1, f2: 1200 }); }
};
document.addEventListener('pointerdown', e => { if (e.target.closest('.opt,.chip,.keypad button,.ctl,.tab,.seg button,.switch')) Sfx.tap(); }, true);
function flyStar(from) {
  const r = from.getBoundingClientRect(); const target = document.querySelector('.bar') || document.body; const tr = target.getBoundingClientRect();
  for (let i = 0; i < 3; i++) { const f = document.createElement('div'); f.className = 'fly'; f.innerHTML = ic('star'); f.style.left = (r.left + r.width / 2 - 17 + i * 14) + 'px'; f.style.top = (r.top + 6) + 'px'; f.style.setProperty('--dx', (tr.left + tr.width * .6 - r.left - r.width / 2) + 'px'); f.style.setProperty('--dy', (tr.top - r.top) + 'px'); f.style.animationDelay = (i * .08) + 's'; document.body.appendChild(f); setTimeout(() => f.remove(), 1300); }
}
function comboBanner(n) { const b = document.createElement('div'); b.className = 'combo'; b.textContent = `¡${n} seguidas! ${pick(S.comboText)}`; document.body.appendChild(b); Sfx.combo(); setTimeout(() => b.remove(), 1700); }
function sayButton(text) {
  const b = document.createElement('button'); b.className = 'say-btn'; b.setAttribute('aria-label', 'Escuchar'); b.innerHTML = ic('sound');
  b.onclick = () => { if (b.classList.contains('playing')) { Voice.stop(); b.classList.remove('playing'); return; } $$('.say-btn.playing').forEach(x => x.classList.remove('playing')); b.classList.add('playing'); Voice.play(text, { onend: () => b.classList.remove('playing') }); };
  return b;
}

/* ---------------- Definiciones al tocar un término ---------------- */
function openTerm(key, en) {
  const d = S.defs[key]; if (!d) return; Sfx.pop();
  const es = (S.terms.find(t => t[0] === (en || key)) || S.terms.find(t => t[0] === key) || [])[1] || '';
  const pic = d.img ? `<div class="q-img"><img decoding="async" src="img/${esc(d.img)}.png" alt=""></div>` : d.yt ? `<div class="flip" data-flip>${['sddefault', 'hq1', 'hq2', 'hq3'].map((f, i) => `<img decoding="async" src="img/yt/${esc(d.yt)}_${f}.jpg" alt="" class="${i ? '' : 'on'}">`).join('')}</div>` : '';
  const q = encodeURIComponent('artistic swimming ' + (en || key));
  const s = sheet(`<div class="term-head">${delfi('q-delfi', 'wink')}<div><h2>${esc(en || key)}</h2><p class="term-es">${esc(es)}</p></div></div>
    <p class="term-def">${esc(d.d)}</p>${pic}
    <div class="gap">${d.yt ? `<a class="btn" href="https://youtu.be/${esc(d.yt)}" target="_blank" rel="noopener">${ic('play')} Ver video oficial</a>` : ''}
    <a class="btn ${d.yt ? 'ghost' : ''}" href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">${ic('video')} Buscar videos en YouTube</a>
    <a class="btn ghost" href="https://www.google.com/search?tbm=isch&q=${q}" target="_blank" rel="noopener">${ic('star')} Ver imágenes en internet</a>
    <button class="btn ghost" data-close>Entendido</button></div>`);
  $('[data-close]', s.el).onclick = s.close;
  const fl = $('[data-flip]', s.el); if (fl) flipbook(fl);
}
function flipbook(el, ms = 900) {
  const imgs = $$('img', el); let k = 0;
  const iv = setInterval(() => { if (!el.isConnected) return clearInterval(iv); imgs[k].classList.remove('on'); k = (k + 1) % imgs.length; imgs[k].classList.add('on'); }, ms);
}
document.addEventListener('click', e => {
  const t = e.target.closest('.term.has-def'); if (!t) return;
  /* en una opción sin contestar, tocar = elegir la respuesta; la definición se abre ya contestada */
  if (t.closest('.opt') && !t.closest('.locked-opts') && !t.closest('.match .done')) return;
  e.preventDefault(); e.stopPropagation(); openTerm(t.dataset.term, t.dataset.en);
}, true);

/* ---------------- Capas (hojas y diálogos) ---------------- */
function sheet(html, { onclose, dismiss = true } = {}) {
  const layer = $('#layer'); const ov = document.createElement('div'); ov.className = 'overlay';
  ov.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  const close = () => { ov.remove(); onclose && onclose(); };
  if (dismiss) ov.addEventListener('click', e => { if (e.target === ov) close(); });
  layer.appendChild(ov); return { el: $('.sheet', ov), close };
}
function confirmBox(title, text, yes, no = 'Cancelar') {
  return new Promise(res => {
    const s = sheet(`<h2>${esc(title)}</h2><p class="muted">${esc(text)}</p><div class="row"><button class="btn ghost" data-n>${esc(no)}</button><button class="btn red" data-y>${esc(yes)}</button></div>`, { onclose: () => res(false) });
    $('[data-n]', s.el).onclick = () => { s.close(); };
    $('[data-y]', s.el).onclick = () => { res(true); s.close(); };
  });
}

/* ---------------- Comentarios ("¿Algo raro?") ---------------- */
function openFlag(ctx) {
  const reasons = ['La respuesta parece incorrecta', 'No entendí la explicación', 'El audio falla', 'La letra o el dibujo no se ve bien', 'Otra cosa'];
  const s = sheet(`<h2>¿Algo raro?</h2><p class="muted">Cuéntame qué pasó y lo reviso. Tu comentario se guarda aquí; luego lo puedes enviar por WhatsApp desde la pestaña Yo.</p>
    <div class="chips">${reasons.map((r, i) => `<button class="chip" data-i="${i}">${esc(r)}</button>`).join('')}</div>
    <textarea placeholder="Escribe aquí (opcional)"></textarea>
    <button class="btn" data-save disabled>Guardar comentario</button>`);
  let reason = null;
  $$('.chip', s.el).forEach(c => c.onclick = () => { $$('.chip', s.el).forEach(x => x.classList.remove('on')); c.classList.add('on'); reason = reasons[c.dataset.i]; $('[data-save]', s.el).disabled = false; });
  $('[data-save]', s.el).onclick = () => {
    st.feedback.push({ when: new Date().toLocaleString('es-MX'), reason, text: $('textarea', s.el).value.trim(), where: ctx }); save(); s.close(); toast('¡Gracias! Guardé tu comentario.');
  };
}

/* ---------------- Progreso, racha, medallas ---------------- */
const doneLessons = () => ALL.filter(L => st.lessons[L.id] && st.lessons[L.id].done);
const nextLesson = () => ALL.find(L => !(st.lessons[L.id] && st.lessons[L.id].done)) || ALL[ALL.length - 1];
const accuracy = () => { let ok = 0, bad = 0; for (const k in st.qstats) { ok += st.qstats[k].ok; bad += st.qstats[k].bad; } return ok + bad ? Math.round(100 * ok / (ok + bad)) : 0; };
const daysToExam = () => { const [y, m, d] = S.examDate.split('-').map(Number); const t = new Date(y, m - 1, d); const n = new Date(); n.setHours(0, 0, 0, 0); return Math.round((t - n) / 864e5); };
/* Plan intensivo: reparte las lecciones pendientes entre los días que faltan, en orden de importancia para el examen */
const PRIORITY = ['u04', 'u05', 'u06', 'u12', 'u13', 'u10', 'u11', 'u16', 'u03', 'u07', 'u08', 'u09', 'u02', 'u01', 'u14', 'u15'];
const PLAN_CAP = 7;
function examPlan() {
  const dte = daysToExam(); if (dte < 1 || dte > 40) return null;
  const today = dayStr();
  const order = PRIORITY.flatMap(u => ALL.filter(L => L.unitObj.id === u)).concat(ALL.filter(L => !PRIORITY.includes(L.unitObj.id)));
  const pending = order.filter(L => !st.lessons[L.id]?.done);
  const doneToday = order.filter(L => st.lessons[L.id]?.first === today);
  const studyDays = Math.max(1, dte - 1); /* el día antes del examen es de simulacro */
  const overflow = dte === 1 ? pending.length : Math.max(0, pending.length + doneToday.length - PLAN_CAP * studyDays);
  const quick = overflow ? pending.slice(pending.length - overflow) : [];
  const main = pending.slice(0, pending.length - overflow);
  const per = dte === 1 ? 0 : Math.min(PLAN_CAP, Math.ceil((main.length + doneToday.length) / studyDays));
  const todo = main.slice(0, Math.max(0, per - doneToday.length));
  return { dte, per, today: doneToday.concat(todo), doneToday, todo, pending, quick, last: dte === 1, studyDays };
}
const MEDALS = [
  { id: 'first', t: 'Primera lección', ok: () => doneLessons().length >= 1 },
  { id: 'perfect', t: 'Lección perfecta', ok: () => !!st.medals.perfect },
  { id: 'streak3', t: 'Racha de 3 días', ok: () => streakNow() >= 3 },
  { id: 'streak7', t: 'Racha de 7 días', ok: () => streakNow() >= 7 },
  { id: 'xp500', t: '500 estrellas', ok: () => st.xp >= 500 },
  { id: 'half', t: 'Mitad del camino', ok: () => doneLessons().length >= Math.ceil(ALL.length / 2) },
  { id: 'all', t: '¡Todo el reglamento!', ok: () => doneLessons().length === ALL.length },
  { id: 'exam1', t: 'Primer simulacro', ok: () => st.exams.some(e => e.kind === 'exam') },
  { id: 'exam8', t: 'Simulacro de 8 o más', ok: () => st.exams.some(e => e.kind === 'exam' && e.score >= 8) },
  ...S.units.map(u => ({ id: 'unit-' + u.id, t: u.title, ok: () => u.lessons.every(L => st.lessons[L.id] && st.lessons[L.id].done) }))
];
function checkMedals() {
  const news = [];
  for (const m of MEDALS) if (!st.medals[m.id] && m.ok()) { st.medals[m.id] = dayStr(); news.push(m.t); }
  save(); return news;
}
function markDay(lessonId, xp) {
  const t = dayStr();
  if (st.lastDay !== t) { st.streak = st.lastDay === yesterday() ? st.streak + 1 : 1; st.lastDay = t; }
  const d = st.days[t] || (st.days[t] = { lessons: [], xp: 0 });
  if (lessonId) d.lessons.push({ id: lessonId, h: new Date().getHours() });
  d.xp += xp; st.xp += xp; save();
}
function recordQ(q, ok) {
  const r = st.qstats[q.id] || (st.qstats[q.id] = { ok: 0, bad: 0, box: 1, last: 0 });
  if (ok) { r.ok++; r.box = Math.min(5, r.box + 1); } else { r.bad++; r.box = 1; }
  r.last = Date.now(); save();
}

/* ---------------- Navegación principal ---------------- */
let tab = 'learn';
function shell(inner) {
  const s = streakNow();
  return `<div class="screen">
    <header class="topbar"><div class="wrap">
      <div class="brand">${delfi('', 'wink')}Sincro</div>
      <span class="stat fire ${s ? '' : 'dim'}" title="Racha de días">${ic('flame')}<b>${s}</b></span>
      <span class="stat xp" title="Estrellas">${ic('star')}<b>${st.xp}</b></span>
      <span class="stat hearts" title="Corazones">${ic('heart')}<b>${st.hearts}</b></span>
    </div></header>
    <main class="wrap">${inner}</main>
    <nav class="tabs">
      ${[['learn', 'learn', 'Aprender'], ['review', 'review', 'Repasar'], ['exam', 'exam', 'Examen'], ['me', 'me', 'Yo']].map(([k, i, t]) => `<button class="tab ${tab === k ? 'on' : ''}" data-tab="${k}">${ic(i)}<span>${t}</span></button>`).join('')}
    </nav></div>`;
}
function render() {
  const views = { learn: viewLearn, review: viewReview, exam: viewExam, me: viewMe };
  $('#app').innerHTML = shell(views[tab]());
  $$('[data-tab]').forEach(b => b.onclick = () => { Voice.stop(); tab = b.dataset.tab; render(); scrollTo(0, 0); });
  bind[tab] && bind[tab]();
}
const bind = {};

/* ---------------- Aprender ---------------- */
function shade(hex, k = .78) { const n = parseInt(hex.slice(1), 16); const f = v => Math.max(0, Math.min(255, Math.round(v * k))); return '#' + [f(n >> 16), f(n >> 8 & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join(''); }
function planHTML(P) {
  const item = (L, done, quick) => `<button class="plan-item ${done ? 'done' : ''}" data-go="${L.id}"><span class="dot" style="--c:${L.unitObj.color}">${ic(done ? 'check' : quick ? 'learn' : 'play')}</span><span class="t">${esc(L.title)}<small>${esc(L.unitObj.title)}${quick ? ' · solo práctica rápida' : ''}</small></span></button>`;
  const quickBox = P.quick.length ? `<details class="plan-quick"><summary>${ic('learn')} ${P.last ? 'Lecciones que faltan' : 'Si te sobra tiempo'} · ${P.quick.length} de menor peso, <b>solo práctica</b></summary><div class="plan-list">${P.quick.map(L => item(L, false, true)).join('')}</div></details>` : '';
  if (P.last) return `<section class="plan"><div class="plan-head">${ic('exam')}<div><b>¡Mañana es tu examen!</b><small>Hoy toca simulacro y repaso, nada nuevo pesado.</small></div></div>
    <div class="plan-list"><button class="plan-item" data-plan="exam"><span class="dot" style="--c:#CE82FF">${ic('exam')}</span><span class="t">Simulacro completo<small>30 preguntas · 40 minutos</small></span></button>
    <button class="plan-item" data-plan="wrong"><span class="dot" style="--c:#FF4B4B">${ic('review')}</span><span class="t">Repasa tus errores<small>Las preguntas que más te han costado</small></span></button>
    <button class="plan-item" data-plan="vcases"><span class="dot" style="--c:#B8336A">${ic('video')}</span><span class="t">Juzga con video<small>Casos prácticos con los videos oficiales</small></span></button></div>${quickBox}</section>`;
  const n = P.today.length, d = P.doneToday.length, half = Math.ceil(n / 2);
  const pct = n ? Math.round(100 * Math.min(d, n) / n) : 100;
  const list = P.today.map((L, k) => (k === 0 ? `<div class="plan-part">${ic('star')} Mañana</div>` : k === half ? `<div class="plan-part">${ic('star')} Noche</div>` : '') + item(L, P.doneToday.includes(L))).join('');
  return `<section class="plan"><div class="plan-head">${ic('flame')}<div><b>Plan intensivo para el examen</b><small>Faltan ${P.dte} días · ${P.per} lecciones al día, primero lo que más pesa</small></div></div>
    <div class="plan-prog"><div class="bar"><i style="width:${pct}%"></i></div><b>${Math.min(d, n)} de ${n}</b></div>
    ${d >= n ? `<div class="note">${ic('crown')} ¡Cumpliste el plan de hoy! Si quieres más, adelanta la siguiente o haz un caso con video.</div>` : ''}
    <div class="plan-list">${list}</div>
    <button class="plan-item" data-plan="vcases"><span class="dot" style="--c:#B8336A">${ic('video')}</span><span class="t">Caso del día: juzga con video<small>Mira una rutina oficial y contesta como jueza</small></span></button>
    ${quickBox}</section>`;
}
function viewLearn() {
  const P = examPlan();
  const nl = P && P.todo[0] ? P.todo[0] : nextLesson(); const today = st.days[dayStr()]?.lessons.length || 0; const dte = daysToExam();
  const greet = doneLessons().length ? `¡Hola, ${S.userName}! Hoy toca: <b>${esc(nl.title)}</b>.` : `¡Hola, ${S.userName}! Soy Delfi. Empecemos por la primera lección.`;
  let html = `<section class="hero">${delfi('delfi', doneLessons().length ? 'wink' : 'happy')}<div class="bubble">${greet}<br><span class="muted" style="font-size:.9rem">${esc(pick(S.homeJokes))}</span></div></section>
  <section class="goal">
    <div class="row"><button class="btn" data-go="${nl.id}">${ic('play')} ${doneLessons().length ? 'Continuar' : 'Empezar'}</button></div>
    ${P ? planHTML(P) : `<div class="goal-row">
      <div class="goal-pill ${today >= 1 ? 'done' : ''}"><span class="dot">${today >= 1 ? ic('check') : '1'}</span>Lección de la mañana</div>
      <div class="goal-pill ${today >= 2 ? 'done' : ''}"><span class="dot">${today >= 2 ? ic('check') : '2'}</span>Lección de la noche</div>
    </div>`}
    ${dte >= 0 ? `<div class="countdown">${ic('flame')}${dte === 0 ? '<b>¡Hoy es tu examen!</b> ¡Mucho éxito!' : `<span>Faltan <b>${dte}</b> ${dte === 1 ? 'día' : 'días'} para tu examen</span>`}</div>` : ''}
  </section>`;
  S.units.forEach((u, ui) => {
    const pct = Math.round(100 * u.lessons.filter(L => st.lessons[L.id]?.done).length / u.lessons.length);
    const cd = shade(u.color);
    html += `<section class="unit"><div class="unit-head" style="background:${u.color};box-shadow:0 4px 0 ${cd}"><div class="uh-t"><small>Unidad ${ui + 1}</small><h2>${esc(u.title)}</h2><p>${esc(u.desc)}</p></div><span class="uh-pct">${pct}%</span></div><div class="path">`;
    const off = [0, 70, 100, 70, 0, -70, -100, -70];
    const curIdx = ALL.indexOf(nl);
    u.lessons.forEach((L, li) => {
      const done = st.lessons[L.id]?.done; const cur = L === nl && !done; const later = !done && !cur && ALL.indexOf(L) > curIdx;
      html += `<div class="node ${done ? 'done' : ''} ${cur ? 'current' : ''} ${later ? 'later' : ''}" style="--x:${off[(ui * 3 + li) % 8]}px;--c:${u.color};--cd:${cd}">${cur ? '<span class="here">¡Empieza aquí!</span>' : ''}<button class="node-btn" data-go="${L.id}" aria-label="${esc(L.title)}">${ic(done ? 'crown' : cur ? 'play' : 'star')}</button><div class="node-label">${esc(L.title)}<small>${done ? '¡Completada!' : `${L.min} min de video · ${L.quiz.length} ejercicios`}</small></div></div>`;
    });
    html += `</div><div class="lane"></div></section>`;
  });
  return html + `<p class="center muted" style="margin:28px 0 8px">Reglamento World Aquatics · Parte 7 (vigente desde nov. 2026)</p>`;
}
bind.learn = () => {
  $$('[data-go]').forEach(b => b.onclick = () => openLesson(ALL.find(L => L.id === b.dataset.go)));
  $$('[data-plan]').forEach(b => b.onclick = () => { const k = b.dataset.plan; if (k === 'exam') { tab = 'exam'; render(); scrollTo(0, 0); } else if (k === 'wrong') { const w = shuffle(wrongQs()).slice(0, 12); if (!w.length) return toast('¡No tienes errores pendientes! Muy bien.'); runQuiz({ items: w, mode: 'review' }); } else if (k === 'vcases') videoCases(); });
  const cur = $('.node.current'); if (cur && doneLessons().length && !bind._scrolled) { bind._scrolled = true; setTimeout(() => cur.scrollIntoView({ block: 'center', behavior: 'smooth' }), 300); }
};

function openLesson(L) {
  const seen = st.lessons[L.id]?.video, r = resumeFor(L.id);
  Sfx.pop(); Packs.warm(L.video[r && r.phase === 'video' ? r.scene : 0]?.say);
  const s = sheet(`<div class="center">${delfi('delfi', 'happy')}</div><h2>${esc(L.title)}</h2>
    <p class="muted">${esc(L.unitObj.title)} · Video de ${L.min} min · ${L.quiz.length} ejercicios</p>
    ${r ? `<button class="btn green" data-r>${ic('play')} <span>Continuar donde te quedaste<small class="btn-sub">${r.phase === 'video' ? `Video · escena ${r.scene + 1} de ${L.video.length}` : `Práctica · te faltan ${r.queue.length} ejercicios`}</small></span></button>` : ''}
    <button class="btn ${r ? 'ghost' : ''}" data-v>${ic('play')} ${seen ? 'Ver el video otra vez' : 'Ver el video'}</button>
    <button class="btn ${seen ? 'green' : 'ghost'}" data-q>${ic('learn')} Practicar</button>
    ${L.videos ? `<button class="btn ghost" data-yt>${ic('video')} Videos oficiales (${L.videos.length})</button>` : ''}`);
  if (r) $('[data-r]', s.el).onclick = () => { s.close(); resumeLesson(r); };
  $('[data-v]', s.el).onclick = () => { s.close(); playVideo(L); };
  $('[data-q]', s.el).onclick = () => { s.close(); startLessonQuiz(L); };
  if (L.videos) $('[data-yt]', s.el).onclick = () => { s.close(); showVideos(L.videos, L.title); };
}
function resumeLesson(r) {
  const L = ALL.find(x => x.id === r.id); if (!L) return clearResume();
  if (r.phase === 'video') playVideo(L, true, r);
  else startLessonQuiz(L, r);
}
function showVideos(list, title) {
  sheet(`<h2>Videos oficiales</h2><p class="muted">${esc(title)}. Se abren en YouTube; al terminar, regresa a Sincro.</p>
    <div class="list">${list.map(v => `<a class="li" href="https://youtu.be/${esc(v.yt)}" target="_blank" rel="noopener"><span class="badge" style="background:#E53935">${ic('play')}</span><span class="t">${esc(v.t)}</span></a>`).join('')}</div>`);
}

/* ---------------- Reproductor de "video" ---------------- */
function lessonFrame() {
  const el = document.createElement('div'); el.className = 'lesson';
  el.innerHTML = `<div class="lesson-top"><button class="icon-btn" data-x aria-label="Salir">${ic('close')}</button><div class="bar"><i></i></div><div class="hearts" data-h></div></div><div class="lesson-body"></div><div class="lesson-foot"></div>`;
  document.body.appendChild(el); document.body.style.overflow = 'hidden';
  return { el, body: $('.lesson-body', el), foot: $('.lesson-foot', el), bar: $('.bar i', el), hearts: $('[data-h]', el), x: $('[data-x]', el), close() { Voice.stop(); onHide = null; el.remove(); document.body.style.overflow = ''; $$('.feedback').forEach(f => f.remove()); } };
}
function sceneHTML(sc) {
  const h = sc.h ? `<h3>${F_(sc.h)}</h3>` : '';
  const bubbles = `<div class="bubbles">${Array.from({ length: 6 }, (_, i) => `<i style="left:${8 + i * 16}%;animation-duration:${5 + (i % 3) * 2}s;animation-delay:${i * .7}s"></i>`).join('')}</div>`;
  switch (sc.v) {
    case 'title': return bubbles + `<div class="s-title">${delfi('', sc.mood || 'happy')}<h3>${F_(sc.h)}</h3></div>`;
    case 'bullets': return h + `<div class="s-list">${sc.items.map((t, i) => `<div class="s-item r"><span class="n">${i + 1}</span><span>${F_(t)}</span></div>`).join('')}</div>`;
    case 'table': return h + `<div class="s-table"><table>${sc.rows.map(r => `<tr class="r">${r.map(c => `<td>${F_(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
    case 'big': return bubbles + h + `<div class="s-big"><b>${esc(sc.big)}</b><span>${F_(sc.small || '')}</span></div>`;
    case 'img': return h + `<div class="s-img"><div class="pic"><img decoding="async" src="img/${esc(sc.img)}.png" alt="${esc(sc.h || '')}"></div><div class="cap">${F_(sc.cap || '')}</div></div>`;
    case 'ill': return h + `<div class="s-img"><div class="pic">${S.ill[sc.ill] ? S.ill[sc.ill]() : ''}</div>${sc.cap ? `<div class="cap">${F_(sc.cap)}</div>` : ''}</div>`;
    case 'calc': return h + `<div class="s-calc">${sc.lines.map(l => `<div class="r">${esc(l)}</div>`).join('')}</div>`;
    case 'icons': return h + `<div class="ic-grid n${sc.cards.length}">${sc.cards.map(c => `<div class="ic-card r" style="--cc:${c.c || '#1CB0F6'}">${c.n !== undefined ? S.pic.number(c.n) : (S.pic[c.p] || '')}${c.b ? `<b>${F_(c.b)}</b>` : ''}<span>${F_(c.t || '')}</span></div>`).join('')}</div>`;
    case 'photo': return `<div class="s-photo kb"><img decoding="async" src="img/yt/${esc(sc.yt)}_${esc(sc.f || 'sddefault')}.jpg" alt=""></div><div class="s-over">${h}${sc.tag ? `<span class="tag">${F_(sc.tag)}</span>` : ''}</div>`;
    case 'clip': return `<div class="s-photo flip on-dark" data-flip>${['sddefault', 'hq1', 'hq2', 'hq3'].map((f, i) => `<img decoding="async" src="img/yt/${esc(sc.yt)}_${f}.jpg" alt="" class="${i ? '' : 'on'}">`).join('')}</div><div class="s-over">${h}<span class="tag">${ic('play')} ${F_(sc.tag || 'Video oficial')}</span><a class="tag yt-link" href="https://youtu.be/${esc(sc.yt)}" target="_blank" rel="noopener">Ver completo</a></div>`;
    case 'count': return bubbles + h + `<div class="s-big"><b data-count="${sc.n}" data-suf="${esc(sc.suf || '')}">0${esc(sc.suf || '')}</b><span>${F_(sc.small || '')}</span></div>`;
    case 'vs': return h + `<div class="vs">${[sc.left, sc.right].map((x, j) => `<div class="vs-col r" style="--cc:${x.c || (j ? '#CE82FF' : '#1CB0F6')}">${S.pic[x.p] || ''}<b>${F_(x.t)}</b>${(x.items || []).map(t => `<span>${F_(t)}</span>`).join('')}</div>`).join('<div class="vs-mid">VS</div>')}</div>`;
    case 'dolphin': return bubbles + `<div class="s-delfi">${delfi('', sc.mood || 'wink')}<div class="say"><h3>${F_(sc.h || '')}</h3>${(sc.items || []).map(t => `<p class="r">${F_(t)}</p>`).join('')}${sc.joke ? `<p class="r joke">${esc(sc.joke)}</p>` : ''}</div></div>`;
  }
  return h;
}
/* Ajusta el tamaño de letra de la escena para que nada se salga de la tarjeta */
function fitScene(stage) {
  const sc = stage.querySelector('.scene'); if (!sc) return;
  const fits = f => { sc.style.fontSize = f + 'px'; return sc.scrollHeight <= sc.clientHeight + 1; };
  const max = Math.max(15, Math.min(24, stage.clientWidth / 34));
  if (fits(max)) return;
  let lo = 11, hi = max; /* lo cabe (o es el mínimo), hi no cabe */
  while (hi - lo > .4) { const mid = (lo + hi) / 2; if (fits(mid)) lo = mid; else hi = mid; }
  sc.style.fontSize = lo + 'px';
}
function playVideo(L, afterQuiz = true, res = null) {
  const F = lessonFrame(); F.hearts.innerHTML = ''; if (!res) Music.start();
  let i = 0, playing = !res, advanceT, spoken = -1, closed = false, ro = null, lastW = 0;
  const close0 = F.close; F.close = () => { closed = true; playing = false; clearTimeout(advanceT); if (ro) ro.disconnect(); close0(); };
  const scenes = L.video;
  F.body.innerHTML = `<div class="player">
    <div class="stage" aria-live="polite"></div>
    <div class="caption ${st.subs ? '' : 'off'}"></div>
    <div class="controls">
      <button class="ctl" data-prev aria-label="Anterior">${ic('prev')}</button>
      <button class="ctl main" data-pp aria-label="Pausa">${ic('pause')}</button>
      <button class="ctl" data-next aria-label="Siguiente">${ic('next')}</button>
      <div class="dots">${scenes.map(() => '<i></i>').join('')}</div>
      <button class="ctl ${st.subs ? 'on' : ''}" data-cc aria-label="Subtítulos">${ic('cc')}</button>
      <button class="speed" data-sp></button>
      <button class="ctl" data-flag aria-label="¿Algo raro?">${ic('flag')}</button>
    </div></div>`;
  F.foot.innerHTML = `<button class="btn ghost" data-skip>${ic('learn')} Ir a practicar</button>`;
  const stage = $('.stage', F.body), cap = $('.caption', F.body), pp = $('[data-pp]', F.body), dots = $$('.dots i', F.body);
  const spLabel = () => { $('[data-sp]', F.body).textContent = st.speed < 1 ? '🐢 Lenta' : st.speed > 1 ? '🐇 Rápida' : 'Normal'; };
  const heard = new Set(res ? (res.heard || []).filter(k => k !== res.scene) : []); let sceneDone = false;
  spLabel();
  const reveal = f => { const r = $$('.r', stage); const n = r.length; if (!n) return; const k = Math.min(n, 1 + Math.floor(f * n * 1.05)); r.forEach((x, j) => x.classList.toggle('on', j < k)); };
  const preload = sc => { if (!sc) return; if (sc.img) new Image().src = 'img/' + sc.img + '.png'; if (sc.yt) (sc.v === 'clip' ? ['sddefault', 'hq1', 'hq2', 'hq3'] : [sc.f || 'sddefault']).forEach(f => { new Image().src = 'img/yt/' + sc.yt + '_' + f + '.jpg'; }); };
  function show(k, nav) {
    if (closed) return;
    clearTimeout(advanceT); Voice.stop(); i = Math.max(0, Math.min(scenes.length - 1, k)); const sc = scenes[i];
    const replay = nav && heard.has(i);
    if (replay) { playing = false; pp.innerHTML = ic('play'); }
    stage.innerHTML = `<div class="scene sc-${sc.v}">${sceneHTML(sc)}</div>`; fitScene(stage); lastW = stage.clientWidth; if (k) Sfx.whoosh();
    preload(scenes[i + 1]); if (scenes[i + 1]) Packs.warm(scenes[i + 1].say);
    const fl = $('[data-flip]', stage); if (fl) flipbook(fl, 1100);
    const cnt = $('[data-count]', stage); if (cnt) { const n = +cnt.dataset.count, t0 = performance.now(); const step = t => { const f = Math.min(1, (t - t0) / 1200); cnt.textContent = Math.round(n * (1 - Math.pow(1 - f, 3))) + cnt.dataset.suf; if (f < 1 && cnt.isConnected) requestAnimationFrame(step); else if (f >= 1) Sfx.pop(); }; requestAnimationFrame(step); }
    cap.innerHTML = esc(sc.say) + (replay ? `<button class="btn small ghost listen" data-listen>${ic('sound')} Escuchar otra vez</button>` : '');
    if (replay) $('[data-listen]', cap).onclick = () => { $('[data-listen]', cap).remove(); playing = true; pp.innerHTML = ic('pause'); heard.delete(i); show(i); };
    if (playing) heard.add(i);
    setResume({ id: L.id, phase: 'video', scene: i, heard: [...heard] });
    dots.forEach((d, j) => { d.className = j === i ? 'on' : j < i ? 'seen' : ''; });
    F.bar.style.width = (100 * (i + 1) / scenes.length) + '%';
    reveal(0);
    sceneDone = false; spoken = playing ? i : -1;
    if (playing) Voice.play(sc.say, { onprogress: reveal, onend: () => { reveal(1); sceneDone = true; advanceT = setTimeout(() => { if (!playing || closed) return; if (i < scenes.length - 1) show(i + 1); else end(); }, 900); } });
    else reveal(1);
  }
  function end() {
    if (closed) return;
    playing = false; pp.innerHTML = ic('play');
    st.lessons[L.id] = Object.assign(st.lessons[L.id] || {}, { video: true });
    setResume({ id: L.id, phase: 'quiz', queue: shuffle(L.quiz).map(q => q.id), doneN: 0, wrong: [], streakQ: 0 });
    F.foot.innerHTML = `<button class="btn green" data-go>${ic('learn')} ¡A practicar!</button>`;
    $('[data-go]', F.foot).onclick = () => { F.close(); Music.stop(); startLessonQuiz(L, resumeFor(L.id)); };
  }
  pp.onclick = () => {
    playing = !playing; pp.innerHTML = ic(playing ? 'pause' : 'play');
    if (playing) { if (sceneDone) { if (i < scenes.length - 1) show(i + 1); else end(); } else if (spoken === i && (Voice.el.src && !Voice.el.ended && Voice.el.currentTime > 0 || Voice.synth)) { Music.start(); Voice.resume(); } else { Music.start(); show(i); } }
    else { clearTimeout(advanceT); Voice.pause(); }
  };
  $('[data-prev]', F.body).onclick = () => { if (!heard.has(i - 1)) { playing = true; pp.innerHTML = ic('pause'); } show(i - 1, true); };
  $('[data-next]', F.body).onclick = () => { if (i === scenes.length - 1) { Voice.stop(); reveal(1); end(); return; } if (!heard.has(i + 1)) { playing = true; pp.innerHTML = ic('pause'); } show(i + 1, true); };
  $('[data-cc]', F.body).onclick = e => { st.subs = !st.subs; save(); cap.classList.toggle('off', !st.subs); e.currentTarget.classList.toggle('on', st.subs); };
  $('[data-sp]', F.body).onclick = () => { st.speed = st.speed === 1 ? .8 : st.speed < 1 ? 1.25 : 1; save(); spLabel(); Voice.el.defaultPlaybackRate = st.speed; Voice.el.playbackRate = st.speed; toast(st.speed < 1 ? 'Voz más lenta' : st.speed > 1 ? 'Voz más rápida' : 'Voz normal'); };
  $('[data-flag]', F.body).onclick = () => { if (playing) pp.click(); openFlag({ lesson: L.id, scene: i + 1, text: scenes[i].h || '' }); };
  $('[data-skip]', F.foot).onclick = () => { F.close(); Music.stop(); st.lessons[L.id] = Object.assign(st.lessons[L.id] || {}, { video: true }); save(); startLessonQuiz(L); };
  F.x.onclick = () => { F.close(); Music.stop(); if (st.resume) { st.resume.quit = true; save(); } render(); };
  onHide = () => { if (playing) pp.click(); };
  ro = new ResizeObserver(() => { if (stage.clientWidth !== lastW) { lastW = stage.clientWidth; fitScene(stage); } }); ro.observe(stage);
  if (res) { pp.innerHTML = ic('play'); show(res.scene); toast('¡Aquí te quedaste! Toca ▶ para seguir.'); }
  else show(0);
}

/* ---------------- Motor de ejercicios ---------------- */
function startLessonQuiz(L, res) {
  if (res && res.phase === 'quiz') {
    const byId = new Map(L.quiz.map(q => [q.id, q])); const items = res.queue.map(id => byId.get(id)).filter(Boolean);
    if (items.length) return runQuiz({ items: L.quiz, queue: items, mode: 'lesson', lesson: L, res });
  }
  runQuiz({ items: shuffle(L.quiz), mode: 'lesson', lesson: L });
}
function runQuiz(opt) {
  const F = lessonFrame();
  const exam = opt.mode === 'exam';
  const total = opt.items.length; let streakQ = 0, queue = [...(opt.queue || opt.items)], doneN = 0, firstWrong = new Set(), answers = [], cur, view;
  const R = opt.res; if (R) { doneN = R.doneN || 0; streakQ = R.streakQ || 0; firstWrong = new Set(R.wrong || []); F.bar.style.width = (100 * doneN / total) + '%'; }
  const keep = (q = []) => { if (opt.mode === 'lesson') setResume({ id: opt.lesson.id, phase: 'quiz', queue: [...q, ...queue].map(x => x.id), doneN, wrong: [...firstWrong], streakQ }); };
  onHide = () => Voice.stop();
  const t0 = Date.now(); let timerIv;
  const hearts = () => { F.hearts.innerHTML = exam ? `<span class="timer" data-timer></span>` : `${ic('heart')}<span>${st.hearts}</span>`; };
  hearts();
  if (exam && opt.minutes) {
    const tick = () => { const left = opt.minutes * 60 - Math.floor((Date.now() - t0) / 1000); const el = $('[data-timer]', F.el); if (!el) return clearInterval(timerIv); if (left <= 0) { clearInterval(timerIv); finish(); return; } el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; };
    tick(); timerIv = setInterval(tick, 1000);
  }
  F.x.onclick = async () => { Voice.stop(); if (await confirmBox('¿Salir?', exam ? 'Si sales ahora, este simulacro no se guardará.' : 'Tu avance queda guardado: cuando vuelvas, sigues justo aquí.', 'Sí, salir', 'Seguir aquí')) { clearInterval(timerIv); if (opt.mode === 'lesson' && st.resume) { st.resume.quit = true; save(); } F.close(); render(); } };
  function next() {
    $$('.feedback').forEach(f => f.remove());
    if (!queue.length) return finish();
    cur = queue.shift(); keep([cur]); view = renderQ(cur, F, () => { $('[data-check]', F.foot).disabled = !view.ready(); });
    F.foot.innerHTML = `<button class="btn" data-check disabled>${exam ? 'Siguiente' : 'Comprobar'}</button>`;
    $('[data-check]', F.foot).onclick = check;
    if (cur.t === 'match') $('[data-check]', F.foot).style.display = 'none';
    F.body.scrollTop = 0;
    if (st.autoRead) setTimeout(() => $('.say-btn', F.body)?.click(), 350);
  }
  function check() {
    const ok = view.check(); Voice.stop();
    recordQ(cur, ok);
    if (exam) { answers.push({ q: cur, ok, given: view.given() }); doneN++; F.bar.style.width = (100 * doneN / total) + '%'; next(); return; }
    view.lock(ok);
    if (ok) { doneN++; streakQ++; Sfx.ok(); const sel = $('.opt.right, .opt.sel, .num-show', F.body); if (sel) flyStar(sel); if ([3, 5, 8, 12].includes(streakQ)) setTimeout(() => comboBanner(streakQ), 350); }
    else { streakQ = 0; Sfx.bad(); firstWrong.add(cur.id); queue.push(cur); if (opt.mode !== 'free') { st.hearts = Math.max(0, st.hearts - 1); save(); hearts(); setTimeout(() => { F.hearts.classList.add('hit'); Sfx.heart(); setTimeout(() => F.hearts.classList.remove('hit'), 600); }, 250); } }
    F.bar.style.width = (100 * doneN / total) + '%';
    keep();
    feedback(ok);
  }
  function feedback(ok) {
    const fb = document.createElement('div'); fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
    const head = ok ? pick(S.praise) : pick(S.oops);
    const joke = ok ? pick(S.jokesOk) : pick(S.jokesBad);
    const right = rightAnswerText(cur);
    fb.innerHTML = `<div class="in"><div class="fb-head">${delfi('', ok ? pick(['happy', 'wink', 'wow']) : 'sad')}<div><div class="fb-title">${esc(head)}</div><div class="fb-joke">${esc(joke)}</div></div></div>
      ${!ok && right ? `<div class="fb-x">Respuesta correcta: <b>${F_(right)}</b></div>` : ''}
      ${cur.x ? `<div class="fb-x" data-x>${F_(cur.x)}</div>` : ''}
      ${cur.ill && S.ill[cur.ill] ? `<div class="q-img fb-ill">${S.ill[cur.ill]()}</div>` : ''}
      <div class="fb-tools">${cur.r ? `<span class="ref">Reglamento: ${esc(cur.r)}</span>` : ''}<button class="flag-btn" data-flag>${ic('flag')} ¿Algo raro?</button></div>
      <button class="btn ${ok ? 'green' : 'red'}" data-cont>Continuar</button></div>`;
    if (cur.x) $('.fb-tools', fb).prepend(sayButton(cur.x));
    document.body.appendChild(fb);
    $('[data-flag]', fb).onclick = () => openFlag({ q: cur.q, lesson: cur.lesson });
    $('[data-cont]', fb).onclick = () => { Voice.stop(); fb.remove(); if (!ok && st.hearts <= 0 && opt.mode !== 'free') heartsOut(); else next(); };
    F.foot.innerHTML = '';
    if (st.autoRead && cur.x) setTimeout(() => $('.say-btn', fb)?.click(), 300);
  }
  function heartsOut() {
    const L = opt.lesson || ALL.find(x => x.id === cur.lesson);
    const vc = cur.vcase && S.vcases.find(c => c.yt === cur.vcase);
    const keys = vc ? [{ h: vc.name + ' · ' + vc.cat, items: ['DD ' + vc.dd.toFixed(1), ...vc.steps] }] : !L ? [] : L.video.filter(s => s.items || s.rows || s.lines || s.cards || s.left).slice(0, 4).map(s => s.cards ? { h: s.h, items: s.cards.map(c => [c.b ?? c.n, c.t].filter(x => x !== undefined && x !== '').join(' · ')) } : s.left ? { h: s.h, items: [s.left, s.right].map(x => x.t + ': ' + (x.items || []).join(', ')) } : s);
    Voice.play(S.extraSpeech[2]);
    const s = sheet(`<div class="center">${delfi('delfi', 'sad')}</div><h2>¡Te quedaste sin corazones!</h2>
      <p class="muted">No pasa nada, ${S.userName}. Repasa estas ideas clave y te los regalo otra vez.</p>
      ${keys.map(k => `<div class="gl"><b>${F_(k.h || '')}</b>${(k.items || (k.rows ? k.rows.map(r => r.filter(Boolean).join(' — ')) : null) || k.lines || []).map(t => `<span>• ${F_(t)}</span>`).join('')}</div>`).join('')}
      <button class="btn green" data-ok>${ic('heart')} ¡Listo! Recuperar mis corazones</button>`, { dismiss: false });
    $('[data-ok]', s.el).onclick = () => { Voice.stop(); st.hearts = 5; save(); hearts(); s.close(); next(); };
  }
  function finish() {
    clearInterval(timerIv); Voice.stop(); $$('.feedback').forEach(f => f.remove());
    if (exam) return examResult(F, opt, answers);
    if (opt.onDone) opt.onDone(firstWrong);
    const acc = Math.round(100 * total / (total + firstWrong.size));
    let xp = 10 + (firstWrong.size === 0 ? 5 : 0);
    if (opt.mode === 'lesson') {
      const L = opt.lesson; const prev = st.lessons[L.id] || {}; clearResume(L.id);
      if (!prev.done) prev.first = dayStr();
      st.lessons[L.id] = Object.assign(prev, { done: true, best: Math.max(prev.best || 0, acc), times: (prev.times || 0) + 1 });
      if (firstWrong.size === 0) st.medals.perfect = st.medals.perfect || dayStr();
      if (st.hearts < 5) st.hearts++;
      markDay(L.id, xp);
    } else { xp = 5; markDay(null, xp); }
    const news = checkMedals();
    Music.start(); confetti(); Sfx.win(); Voice.play(S.extraSpeech[1]);
    const P = examPlan(); const nl = (P && P.todo[0]) || nextLesson();
    F.bar.style.width = '100%'; F.hearts.innerHTML = '';
    F.body.innerHTML = `<div class="done-screen">${delfi('delfi', 'happy')}<h2>${opt.mode === 'lesson' ? '¡Lección completada!' : '¡Repaso terminado!'}</h2>
      <p class="muted">${esc(pick(S.doneJokes))}</p><div class="tiles"><div class="tile gold"><small>Estrellas</small><b>+${xp}</b></div><div class="tile green"><small>Aciertos</small><b>${acc}%</b></div><div class="tile red"><small>Racha</small><b>${streakNow()} ${streakNow() === 1 ? 'día' : 'días'}</b></div></div>
      ${news.map(n => `<div class="note">${ic('crown')} ¡Nueva medalla: <b>${esc(n)}</b>!</div>`).join('')}</div>`;
    F.foot.innerHTML = `<div class="gap">${opt.mode === 'lesson' && nl && !st.lessons[nl.id]?.done ? `<button class="btn green" data-next>${ic('play')} Siguiente: ${esc(nl.title)}</button>` : ''}<button class="btn ghost" data-home>Volver al inicio</button></div>`;
    $('[data-home]', F.foot).onclick = () => { Voice.stop(); Music.stop(); F.close(); render(); };
    const nb = $('[data-next]', F.foot); if (nb) nb.onclick = () => { Voice.stop(); Music.stop(); F.close(); render(); openLesson(nl); };
  }
  next();
}
function rightAnswerText(q) {
  if (['mc', 'fill', 'img', 'yt'].includes(q.t)) return q.o[q.a];
  if (q.t === 'tf') return q.a ? 'Verdadero' : 'Falso';
  if (q.t === 'num') return String(q.a).replace(/\.?0+$/, m => m.includes('.') ? '' : m) + (q.unit ? ' ' + q.unit : '');
  if (q.t === 'order') return q.o.join(' → ');
  return '';
}
function confetti() {
  const c = document.createElement('div'); c.className = 'confetti';
  const cols = ['#FFB81C', '#19C3D6', '#FF7EB3', '#22A866', '#2E86DE', '#F25F5C'];
  c.innerHTML = Array.from({ length: 70 }, () => `<i style="left:${Math.random() * 100}%;background:${pick(cols)};animation-duration:${2 + Math.random() * 2.5}s;animation-delay:${Math.random() * .6}s"></i>`).join('');
  document.body.appendChild(c); setTimeout(() => c.remove(), 5500);
}

/* Cada tipo de pregunta devuelve { ready, check, lock, given } */
function renderQ(q, F, changed) {
  const pic = q.photo ? `<div class="q-photo"><img decoding="async" src="img/yt/${esc(q.photo)}_sddefault.jpg" alt="Cuadro del video oficial"><a class="btn ghost small" href="https://youtu.be/${esc(q.photo)}" target="_blank" rel="noopener">${ic('video')} Ver el video otra vez</a></div>` : q.hint && S.ill[q.hint] ? `<div class="q-img">${S.ill[q.hint]()}${q.cap ? `<div class="q-img-cap">${F_(q.cap)}</div>` : ''}</div>` : '';
  F.body.innerHTML = `<div class="q-wrap"><div class="q-kind">${ic(KICON[q.t] || 'star')}${esc(KIND[q.t] || '')}</div>
    <div class="q-head">${delfi('q-delfi', 'think')}<div class="q-bubble">${q.c ? `<div class="q-ctx">${F_(q.c)}</div>` : ''}<div class="q-text"></div><div class="q-tools"></div></div></div>${pic}<div data-area></div></div>`;
  const qt = $('.q-text', F.body), area = $('[data-area]', F.body);
  $('.q-tools', F.body).appendChild(sayButton(S.questionSpeech(q)));
  if (q.t === 'fill') qt.innerHTML = F_(q.q).replace('___', '<span class="blank">&nbsp;</span>'); else qt.innerHTML = F_(q.q);
  let sel = null;
  const optsHTML = (o, cls = 'opts') => `<div class="${cls}">${o.map((t, i) => `<button class="opt" data-i="${i}"><span class="k">${i + 1}</span><span>${F_(t)}</span></button>`).join('')}</div>`;
  const choose = () => $$('.opt', area).forEach(b => b.onclick = () => { $$('.opt', area).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = +b.dataset.i; if (q.t === 'fill') $('.blank', qt).innerHTML = F_(q.o[sel]); changed(); });
  if (q.t === 'mc' || q.t === 'fill' || q.t === 'img' || q.t === 'yt') {
    let pre = '';
    if (q.t === 'img') pre = `<div class="q-img"><img decoding="async" src="img/${esc(q.img)}.png" alt="Dibujo del reglamento"></div><div style="height:16px"></div>`;
    if (q.t === 'yt') pre = `<div class="yt">${EMBED ? '' : '<p class="muted">Toca el botón para ver el video oficial; luego regresa aquí a contestar.</p>'}<div class="yt-frame" ${EMBED ? '' : 'hidden'}><iframe src="https://www.youtube-nocookie.com/embed/${esc(q.yt)}?rel=0&playsinline=1" title="Video oficial" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div><a class="btn ghost small" href="https://youtu.be/${esc(q.yt)}" target="_blank" rel="noopener">${ic('video')} Abrir en YouTube</a></div><div style="height:16px"></div>`;
    area.innerHTML = pre + optsHTML(q.o); choose();
    return {
      ready: () => sel !== null, check: () => sel === q.a, given: () => q.o[sel],
      lock: ok => { area.classList.add('locked-opts'); $$('.opt', area).forEach(b => { const i = +b.dataset.i; if (i === q.a) b.classList.add('right'); else if (i === sel) b.classList.add('wrong'); }); if (!ok) $('.opts', area).classList.add('shake'); }
    };
  }
  if (q.t === 'tf') {
    area.innerHTML = `<div class="tf opts"><button class="opt" data-i="1">${ic('check')} Verdadero</button><button class="opt" data-i="0">${ic('close')} Falso</button></div>`;
    $$('.opt', area).forEach(b => b.onclick = () => { $$('.opt', area).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b.dataset.i === '1'; changed(); });
    return {
      ready: () => sel !== null, check: () => sel === q.a, given: () => sel ? 'Verdadero' : 'Falso',
      lock: ok => { area.classList.add('locked-opts'); $$('.opt', area).forEach(b => { const v = b.dataset.i === '1'; if (v === q.a) b.classList.add('right'); else if (v === sel) b.classList.add('wrong'); }); }
    };
  }
  if (q.t === 'match') {
    const L = shuffle(q.p.map((p, i) => ({ t: p[0], i }))), R = shuffle(q.p.map((p, i) => ({ t: p[1], i })));
    area.innerHTML = `<div class="match"><div class="col">${L.map(x => `<button class="opt" data-s="L" data-i="${x.i}">${F_(x.t)}</button>`).join('')}</div><div class="col">${R.map(x => `<button class="opt" data-s="R" data-i="${x.i}">${F_(x.t)}</button>`).join('')}</div></div>`;
    let a = null, mistakes = 0, matched = 0;
    $$('.opt', area).forEach(b => b.onclick = () => {
      if (!a || a.dataset.s === b.dataset.s) { $$(`.opt[data-s="${b.dataset.s}"]`, area).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); a = b; return; }
      if (a.dataset.i === b.dataset.i) { Sfx.pop(); a.classList.remove('sel'); a.classList.add('done'); b.classList.add('done'); matched++; a = null; if (matched === q.p.length) setTimeout(() => { const btn = $('[data-check]', F.foot); btn.style.display = ''; btn.disabled = false; btn.click(); }, 350); }
      else { mistakes++; Sfx.bad(); const x = a; [x, b].forEach(e => { e.classList.add('shake', 'wrong'); setTimeout(() => e.classList.remove('shake', 'wrong'), 450); }); x.classList.remove('sel'); a = null; }
    });
    return { ready: () => matched === q.p.length, check: () => mistakes === 0, given: () => mistakes ? `${mistakes} intento(s) fallido(s)` : 'Todo bien', lock: () => { } };
  }
  if (q.t === 'order') {
    const bank = shuffle(q.o.map((t, i) => ({ t, i }))); const ans = [];
    area.innerHTML = `<div class="gap"><div class="order-ans"></div><div class="order-bank"></div></div>`;
    const draw = () => {
      $('.order-ans', area).innerHTML = ans.map((x, k) => `<button class="opt" data-k="${k}"><span class="k">${k + 1}</span><span>${F_(x.t)}</span></button>`).join('');
      $('.order-bank', area).innerHTML = bank.filter(x => !ans.includes(x)).map(x => `<button class="opt" data-b="${x.i}"><span>${F_(x.t)}</span></button>`).join('');
      $$('[data-k]', area).forEach(b => b.onclick = () => { ans.splice(+b.dataset.k, 1); draw(); changed(); });
      $$('[data-b]', area).forEach(b => b.onclick = () => { ans.push(bank.find(x => x.i === +b.dataset.b)); draw(); changed(); });
    };
    draw();
    return {
      ready: () => ans.length === q.o.length, check: () => ans.every((x, k) => x.i === k), given: () => ans.map(x => x.t).join(' → '),
      lock: () => { area.classList.add('locked-opts'); $$('[data-k]', area).forEach((b, k) => b.classList.add(ans[k].i === k ? 'right' : 'wrong')); }
    };
  }
  if (q.t === 'num') {
    let v = '';
    area.innerHTML = `<div class="gap"><div class="num-show"><span data-v>?</span>${q.unit ? `<span class="unit">${esc(q.unit)}</span>` : ''}</div><div class="keypad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map(k => `<button data-k="${k}" aria-label="${k === '⌫' ? 'Borrar' : k}">${k}</button>`).join('')}</div></div>`;
    $$('[data-k]', area).forEach(b => b.onclick = () => { const k = b.dataset.k; if (k === '⌫') v = v.slice(0, -1); else if (k === '.') { if (!v.includes('.')) v = (v || '0') + '.'; } else if (v.length < 9) v += k; $('[data-v]', area).textContent = v || '?'; changed(); });
    return {
      ready: () => v !== '' && v !== '.', given: () => v,
      check: () => Math.abs(parseFloat(v) - q.a) <= (q.tol ?? 0.0001) || Math.abs(Math.round(parseFloat(v) * 100) / 100 - Math.round(q.a * 100) / 100) < 1e-9,
      lock: ok => { $('.num-show', area).style.borderColor = ok ? 'var(--green)' : 'var(--coral)'; area.classList.add('locked-opts'); $$('.keypad button', area).forEach(b => b.disabled = true); }
    };
  }
  return { ready: () => true, check: () => true, given: () => '', lock: () => { } };
}

/* ---------------- Examen ---------------- */
/* Juzga con video: un caso = una rutina oficial + 4 preguntas de jueza sobre ella */
const vcDone = () => S.vcases.filter(c => (st.vcases || {})[c.yt]).length;
function videoCases(yt) {
  st.vcases = st.vcases || {};
  const c = yt ? S.vcases.find(x => x.yt === yt) : S.vcases.map((x, i) => [x, (st.vcases[x.yt] || 0) * 100 + ((i * 7 + dayStr().length + Object.keys(st.vcases).length * 5) % 36)]).sort((a, b) => a[1] - b[1])[0][0];
  const qs = S.caseQsFor(c.yt); const by = k => qs.find(q => q.k === k);
  const rest = shuffle(qs.filter(q => !['name', 'judge'].includes(q.k))).slice(0, 2);
  const items = [by('name'), ...rest, by('judge')].filter(Boolean);
  const kind = c.kind === 'tre' ? 'Rutina técnica · elemento requerido' : 'Sesión de Figuras';
  Sfx.pop();
  const s = sheet(`<h2>${ic('video')} Juzga con video</h2>
    <p class="muted">${esc(kind)}. Mira el video oficial con ojos de jueza: posición de inicio, cada movimiento y cómo termina. Luego contestas ${items.length} preguntas.</p>
    <div class="q-photo big">${EMBED ? `<div class="yt-frame"><iframe src="https://www.youtube-nocookie.com/embed/${esc(c.yt)}?rel=0&playsinline=1" title="Video oficial" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>` : `<img decoding="async" src="img/yt/${esc(c.yt)}_sddefault.jpg" alt="Cuadro del video oficial">`}</div>
    <a class="btn ${EMBED ? 'ghost small' : ''}" href="https://youtu.be/${esc(c.yt)}" target="_blank" rel="noopener" data-watch>${ic('play')} ${EMBED ? 'Abrir en YouTube' : 'Ver el video oficial'}</a>${EMBED ? '' : '<p class="muted center" style="font-size:.9rem">Se abre en YouTube. Al terminar, regresa a Sincro.</p>'}
    <button class="btn green" data-go>${ic('exam')} ¡Listo, a juzgar!</button>`);
  $('[data-go]', s.el).onclick = () => { s.close(); runQuiz({ items, mode: 'review', onDone: () => { st.vcases[c.yt] = (st.vcases[c.yt] || 0) + 1; save(); } }); };
}
function buildExam(n) {
  const pool = ALLQ.filter(q => ['mc', 'tf', 'fill', 'img', 'num'].includes(q.t)).concat((S.caseQs || []).filter(q => q.k === 'judge' || q.k === 'part'));
  const byUnit = {}; pool.forEach(q => (byUnit[q.unit] = byUnit[q.unit] || []).push(q));
  const out = []; const units = Object.keys(byUnit);
  let k = 0; const bags = Object.fromEntries(units.map(u => [u, shuffle(byUnit[u])]));
  while (out.length < n && k < 200) { const u = units[k % units.length]; const q = bags[u].pop(); if (q) out.push(q); k++; }
  return shuffle(out);
}
function examResult(F, opt, answers) {
  const right = answers.filter(a => a.ok).length; const n = opt.items.length || 1; const missing = Math.max(0, opt.items.length - answers.length);
  const score = Math.round(100 * right / n) / 10;
  st.exams.push({ when: dayStr(), kind: opt.examKind, score, right, n }); markDay(null, 10 + right);
  const news = checkMedals();
  const pass = score >= 5;
  if (pass) confetti();
  F.bar.style.width = '100%'; F.hearts.innerHTML = '';
  if (pass) Sfx.win(); else Sfx.heart();
  F.body.innerHTML = `<div class="done-screen">${delfi('delfi', score >= 8 ? 'happy' : pass ? 'wink' : 'think')}<p class="muted">Tu calificación</p><div class="result-big">${score.toFixed(1)}</div>
    <h2>${score >= 8 ? '¡Excelente, vas lista!' : pass ? '¡Aprobada! Sigamos subiendo.' : 'Vamos a repasar juntas.'}</h2>
    <p class="muted">${right} de ${n} correctas${missing ? ` · ${missing} sin contestar (se acabó el tiempo)` : ''} · Mínimo para aprobar: 5 · Tu meta: 8</p>
    ${news.map(x => `<div class="note">${ic('crown')} ¡Nueva medalla: <b>${esc(x)}</b>!</div>`).join('')}</div>
    <h3 class="section-title">Revisa tus respuestas</h3>
    <div class="list">${answers.map((a, i) => `<div class="review-item ${a.ok ? '' : 'bad'}"><b>${i + 1}. ${a.q.c ? esc(a.q.c) + ' ' : ''}${esc(a.q.q.replace('___', '…'))}</b>${a.ok ? `<span class="ans">✓ ${esc(rightAnswerText(a.q) || a.given)}</span>` : `<span>Tu respuesta: ${esc(a.given ?? '—')}</span><span class="ans">Correcta: ${esc(rightAnswerText(a.q))}</span>`}${a.q.x ? `<span class="muted">${esc(a.q.x)}</span>` : ''}</div>`).join('')}</div>`;
  F.foot.innerHTML = `<div class="gap">${answers.some(a => !a.ok) ? `<button class="btn" data-fix>${ic('review')} Practicar las que fallé</button>` : ''}<button class="btn ghost" data-home>Volver</button></div>`;
  $('[data-home]', F.foot).onclick = () => { F.close(); tab = 'exam'; render(); };
  const fx = $('[data-fix]', F.foot); if (fx) fx.onclick = () => { F.close(); runQuiz({ items: answers.filter(a => !a.ok).map(a => a.q), mode: 'review' }); };
}

/* ---------------- Repasar ---------------- */
const wrongQs = () => ALLQ.concat(S.caseQs || []).filter(q => { const r = st.qstats[q.id]; return r && r.box <= 2 && r.bad > 0; });
function viewReview() {
  const w = wrongQs().length;
  const allVids = ALL.flatMap(L => (L.videos || []));
  return `<h1 class="page-title">Repasar</h1><p class="muted">Lo que repasas, se queda. ¡Poquito y seguido!</p>
  <h3 class="section-title">Practicar</h3>
  <div class="list">
    <button class="li" data-r="wrong"><span class="badge" style="background:var(--coral)">${ic('review')}</span><span class="t">Mis errores<small>${w ? `${w} preguntas para reforzar` : 'Aún no tienes errores guardados'}</small></span></button>
    <button class="li" data-r="quick"><span class="badge" style="background:var(--sea)">${ic('star')}</span><span class="t">Repaso rápido<small>10 preguntas de lo que ya estudiaste</small></span></button>
    <button class="li" data-r="cases"><span class="badge" style="background:#B8336A">${ic('video')}</span><span class="t">Casos con video oficial<small>Mira y reconoce, como en el examen</small></span></button>
  </div>
  <h3 class="section-title">Herramientas de jueza</h3>
  <div class="list">
    <button class="li" data-tool="hybrid"><span class="badge" style="background:var(--purple)">${ic('star')}</span><span class="t">Calculadora de híbridos<small>Arma un híbrido con códigos y ve su DD</small></span></button>
    <button class="li" data-tool="element"><span class="badge" style="background:var(--blue)">${ic('exam')}</span><span class="t">Calculadora de un elemento<small>5 juezas → quita alta y baja → × DD</small></span></button>
    <button class="li" data-tool="sync"><span class="badge" style="background:var(--green)">${ic('check')}</span><span class="t">Calculadora de sincronía<small>Pequeños, obvios y mayores de las 2 STC</small></span></button>
    <button class="li" data-tool="codes"><span class="badge" style="background:#FF9600">${ic('review')}</span><span class="t">Buscador de códigos<small>Todos los códigos de híbridos con su valor</small></span></button>
  </div>
  <h3 class="section-title">Consultar</h3>
  <div class="list">
    <button class="li" data-r="videos"><span class="badge" style="background:#E53935">${ic('play')}</span><span class="t">Videos oficiales de World Aquatics<small>${allVids.length} videos de figuras y elementos técnicos</small></span></button>
    <button class="li" data-r="notes"><span class="badge" style="background:var(--sun)">${ic('flag')}</span><span class="t">Puntos a confirmar con tu curso<small>Donde el libro se contradice</small></span></button>
  </div>
  <h3 class="section-title">Glosario inglés–español</h3>
  <input class="search" type="search" placeholder="Buscar un término…" data-search>
  <div class="list" data-gl style="margin-top:12px">${glossHTML('')}</div>`;
}
function glossHTML(f) { f = f.toLowerCase(); return S.glossary.filter(([a, b]) => !f || (a + ' ' + b).toLowerCase().includes(f)).map(([a, b]) => `<div class="gl"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('') || '<p class="muted">No encontré ese término.</p>'; }
bind.review = () => {
  $$('[data-tool]').forEach(b => b.onclick = () => ({ hybrid: toolHybrid, element: toolElement, sync: toolSync, codes: toolCodes })[b.dataset.tool]());
  $('[data-search]').oninput = e => { $('[data-gl]').innerHTML = glossHTML(e.target.value); };
  $$('[data-r]').forEach(b => b.onclick = () => {
    const r = b.dataset.r;
    if (r === 'wrong') { const w = shuffle(wrongQs()).slice(0, 10); if (!w.length) return toast('¡No tienes errores pendientes! Muy bien.'); runQuiz({ items: w, mode: 'review' }); }
    if (r === 'quick') { const src = doneLessons().length ? doneLessons().flatMap(L => L.quiz) : ALLQ; runQuiz({ items: shuffle(src).slice(0, 10), mode: 'review' }); }
    if (r === 'cases') videoCases();
    if (r === 'videos') showVideos(ALL.flatMap(L => L.videos || []), 'Figuras y Elementos Técnicos Requeridos');
    if (r === 'notes') sheet(`<h2>Puntos a confirmar con tu curso</h2><p class="muted">El reglamento tiene algunas diferencias entre artículos y apéndices. Pregunta en tu curso cuál versión usarán en el examen.</p>${S.notes.map(n => `<div class="note">${esc(n)}</div>`).join('')}`);
  });
};

/* ---------------- Herramientas de jueza (inspiradas en apps profesionales) ---------------- */
function toolFrame(title) { const F = lessonFrame(); F.bar.parentElement.outerHTML = `<h2 style="flex:1;font-size:1.2rem">${esc(title)}</h2>`; F.hearts.innerHTML = ''; F.x.onclick = () => { F.close(); render(); }; F.foot.remove(); return F; }
const fmtN = (n, d = 2) => (Math.round(n * 1e4) / 1e4).toFixed(d).replace(/\.?0+$/, m => m.startsWith('.') ? '' : m);
function toolHybrid() {
  const F = toolFrame('Calculadora de híbridos'); let fam = 'T', list = [], pc = 0, team = false;
  const draw = () => {
    const sum = list.reduce((t, c) => t + c[2], 0) + .5 + (team ? pc * .2 : 0);
    const warn = [];
    Object.keys(S.families).forEach(f => { const n = list.filter(c => c[1] === f).length; if (n > 5) warn.push(`Más de 5 declaraciones de ${S.families[f][0]} → Base Mark`); });
    const tech = {}; list.forEach(c => { const k = c[0].replace('+', ''); tech[k] = (tech[k] || 0) + 1; }); Object.entries(tech).forEach(([k, n]) => { if (n > 2) warn.push(`${k} declarado ${n} veces (máximo 2) → Base Mark`); });
    if (list.length && list.length < 2) warn.push('Recuerda: un híbrido son 5 o más movimientos con la cabeza abajo.');
    F.body.innerHTML = `<div class="q-wrap">
      <div class="dd-box"><small>DD del híbrido</small><b>${fmtN(sum)}</b><span>Base Mark 0.5 + ${list.length} códigos${team && pc ? ` + ${pc} Pattern Change` : ''}</span></div>
      <div class="decl">${list.length ? list.map((c, i) => `<button class="chip code" style="--fc:${S.families[c[1]][1]}" data-rm="${i}">${esc(c[0])} <small>${fmtN(c[2])}</small> ✕</button>`).join('') : '<p class="muted">Toca los códigos de abajo, en el orden en que se hacen.</p>'}</div>
      ${warn.map(w => `<div class="note">${esc(w)}</div>`).join('')}
      <div class="setting"><span>Es equipo (Pattern Change +0.20 c/u, máx. 6)</span><button class="switch ${team ? 'on' : ''}" data-team></button></div>
      ${team ? `<div class="setting"><span>Pattern Changes: <b>${pc}</b></span><div class="seg"><button data-pc="-1">−</button><button data-pc="1">+</button></div></div>` : ''}
      <div class="chips">${Object.entries(S.families).map(([k, [n, c]]) => `<button class="chip ${fam === k ? 'on' : ''}" data-fam="${k}" style="${fam === k ? `border-color:${c};color:${c}` : ''}">${k} · ${esc(n)}</button>`).join('')}</div>
      <div class="code-list">${S.codes.filter(c => c[1] === fam).map(c => `<button class="li" data-add="${esc(c[0])}"><span class="badge" style="background:${S.families[c[1]][1]};width:64px">${esc(c[0])}</span><span class="t">${esc(c[3])}<small>${fmtN(c[2])}</small></span></button>`).join('')}</div>
      <div class="row"><button class="btn ghost small" data-clear>Borrar todo</button><button class="btn small" data-copy>Copiar declaración</button></div></div>`;
    $$('[data-fam]', F.body).forEach(b => b.onclick = () => { fam = b.dataset.fam; draw(); });
    $$('[data-add]', F.body).forEach(b => b.onclick = () => { list.push(S.codes.find(c => c[0] === b.dataset.add)); Sfx.pop(); draw(); });
    $$('[data-rm]', F.body).forEach(b => b.onclick = () => { list.splice(+b.dataset.rm, 1); draw(); });
    const tm = $('[data-team]', F.body); tm.onclick = () => { team = !team; draw(); };
    $$('[data-pc]', F.body).forEach(b => b.onclick = () => { pc = Math.max(0, Math.min(6, pc + +b.dataset.pc)); draw(); });
    $('[data-clear]', F.body).onclick = () => { list = []; pc = 0; draw(); };
    $('[data-copy]', F.body).onclick = () => { const t = list.map(c => c[0]).join(' ') + (team && pc ? ` ${pc}PC` : '') + ` = DD ${fmtN(sum)}`; navigator.clipboard?.writeText(t).then(() => toast('Copiado: ' + t), () => toast(t)); };
  };
  draw();
}
function toolElement() {
  const F = toolFrame('Calculadora de un elemento'); const sc = [7.5, 8, 7.75, 8.25, 7]; let dd = 2.5, ai = false;
  const draw = () => {
    const sorted = [...sc].sort((a, b) => a - b); const mid = sorted.slice(1, 4); const sum = mid.reduce((a, b) => a + b, 0);
    const hi = sc.indexOf(sorted[4]), lo = sc.indexOf(sorted[0]);
    F.body.innerHTML = `<div class="q-wrap">
      <div class="seg" style="align-self:start"><button data-m="0" class="${ai ? '' : 'on'}">Elemento</button><button data-m="1" class="${ai ? 'on' : ''}">Artistic Impression</button></div>
      <div class="judges">${sc.map((v, i) => `<div class="jcard ${i === hi || i === lo ? 'out' : ''}"><small>Jueza ${i + 1}</small><b>${fmtN(v)}</b><div class="row"><button data-j="${i}" data-d="-0.25">−</button><button data-j="${i}" data-d="0.25">+</button></div></div>`).join('')}</div>
      ${ai ? '' : `<div class="setting"><span>DD (grado de dificultad): <b>${fmtN(dd)}</b></span><div class="seg"><button data-dd="-0.1">−</button><button data-dd="0.1">+</button></div></div>`}
      <div class="s-calc" style="min-height:0"><div class="on">Se quitan ${fmtN(sorted[4])} (más alta) y ${fmtN(sorted[0])} (más baja)</div><div class="on">${mid.map(v => fmtN(v)).join(' + ')} = ${fmtN(sum)}</div>${ai ? `<div class="on">Artistic Impression: se queda la suma = ${fmtN(sum)}</div>` : `<div class="on">${fmtN(sum)} ÷ 3 = ${fmtN(sum / 3, 4)}</div><div class="on">${fmtN(sum / 3, 4)} × ${fmtN(dd)} = ${fmtN(sum / 3 * dd, 4)}</div>`}</div></div>`;
    $$('[data-j]', F.body).forEach(b => b.onclick = () => { const i = +b.dataset.j; sc[i] = Math.max(0, Math.min(10, sc[i] + +b.dataset.d)); draw(); });
    $$('[data-dd]', F.body).forEach(b => b.onclick = () => { dd = Math.max(.1, Math.round((dd + +b.dataset.dd) * 10) / 10); draw(); });
    $$('[data-m]', F.body).forEach(b => b.onclick = () => { ai = b.dataset.m === '1'; draw(); });
  };
  draw();
}
function toolSync() {
  const F = toolFrame('Calculadora de sincronía'); const c = [[0, 0, 0], [0, 0, 0]]; const names = ['Pequeño (0.1)', 'Obvio (0.5)', 'Mayor (3.0)'], val = [.1, .5, 3];
  const draw = () => {
    const avg = [0, 1, 2].map(k => (c[0][k] + c[1][k]) / 2); const tot = avg.reduce((t, a, k) => t + a * val[k], 0);
    F.body.innerHTML = `<div class="q-wrap"><p class="muted">Anota lo que contó cada controladora (STC). Se promedian y se restan de la calificación de Elementos.</p>
      ${[0, 1].map(j => `<div class="gl"><b>STC ${j + 1}</b>${[0, 1, 2].map(k => `<div class="setting" style="border:0;padding:4px 0"><span>${names[k]}: <b>${c[j][k]}</b></span><div class="seg"><button data-s="${j},${k},-1">−</button><button data-s="${j},${k},1">+</button></div></div>`).join('')}</div>`).join('')}
      <div class="dd-box"><small>Se restan de Elementos</small><b>−${fmtN(tot)}</b><span>Promedios: ${avg.map((a, k) => `${fmtN(a)} ${names[k].split(' ')[0].toLowerCase()}${a === 1 ? '' : 's'}`).join(' · ')}</span></div></div>`;
    $$('[data-s]', F.body).forEach(b => b.onclick = () => { const [j, k, d] = b.dataset.s.split(',').map(Number); c[j][k] = Math.max(0, c[j][k] + d); draw(); });
  };
  draw();
}
function toolCodes() {
  const F = toolFrame('Buscador de códigos de híbridos'); let q = '';
  F.body.innerHTML = `<div class="q-wrap"><input class="search" type="search" placeholder="Busca: T5, spin, knight, conexión…" data-q><div class="code-list" data-res></div></div>`;
  const res = $('[data-res]', F.body);
  const draw = () => { const f = q.toLowerCase(); res.innerHTML = S.codes.filter(c => !f || (c[0] + ' ' + c[3] + ' ' + S.families[c[1]][0]).toLowerCase().includes(f)).slice(0, 80).map(c => `<div class="li"><span class="badge" style="background:${S.families[c[1]][1]};width:64px">${esc(c[0])}</span><span class="t">${esc(c[3])}<small>${esc(S.families[c[1]][0])} · DD ${fmtN(c[2])}</small></span></div>`).join('') || '<p class="muted">No encontré ese código.</p>'; };
  $('[data-q]', F.body).oninput = e => { q = e.target.value; draw(); }; draw();
}

/* ---------------- Examen (pestaña) ---------------- */
function viewExam() {
  const ex = st.exams.filter(e => e.kind === 'exam' || e.kind === 'mini').slice(-6).reverse();
  return `<h1 class="page-title">Simulacro de examen</h1><p class="muted">Como el examen real: sin pistas hasta el final. Mínimo para aprobar: <b>5</b>. Tu meta: <b>8</b>.</p>
  <h3 class="section-title">Elige tu simulacro</h3>
  <div class="list">
    <button class="li" data-x="exam"><span class="badge" style="background:var(--sea)">${ic('exam')}</span><span class="t">Simulacro completo<small>30 preguntas de todo el reglamento · 40 minutos</small></span></button>
    <button class="li" data-x="mini"><span class="badge" style="background:var(--green)">${ic('exam')}</span><span class="t">Simulacro corto<small>15 preguntas · 20 minutos</small></span></button>
    <button class="li" data-x="vcases"><span class="badge" style="background:#FF9600">${ic('video')}</span><span class="t">Juzga con video<small>Mira una rutina oficial y contesta como jueza · ${vcDone()} de ${S.vcases.length} casos vistos</small></span></button>
    <button class="li" data-x="cases"><span class="badge" style="background:#B8336A">${ic('video')}</span><span class="t">Casos prácticos<small>"Tú eres la jueza": situaciones y videos, con explicación</small></span></button>
  </div>
  <h3 class="section-title">Tus últimos simulacros</h3>
  <div class="list">${ex.length ? ex.map(e => `<div class="li"><span class="badge" style="background:${e.score >= 8 ? 'var(--green)' : e.score >= 5 ? 'var(--sun)' : 'var(--coral)'}"><b>${e.score.toFixed(1)}</b></span><span class="t">${e.kind === 'exam' ? 'Simulacro completo' : 'Simulacro corto'}<small>${esc(e.when)} · ${e.right} de ${e.n} correctas</small></span></div>`).join('') : '<p class="muted">Todavía no haces ninguno. ¡Cuando termines algunas unidades, inténtalo!</p>'}</div>`;
}
bind.exam = () => $$('[data-x]').forEach(b => b.onclick = () => {
  const k = b.dataset.x;
  if (k === 'exam') runQuiz({ items: buildExam(30), mode: 'exam', examKind: 'exam', minutes: 40 });
  if (k === 'mini') runQuiz({ items: buildExam(15), mode: 'exam', examKind: 'mini', minutes: 20 });
  if (k === 'cases') runQuiz({ items: shuffle(ALL.filter(L => L.unitObj.id === 'u16').flatMap(L => L.quiz).concat(ALLQ.filter(q => q.t === 'yt' && q.unit !== 'u16'), (S.caseQs || []).filter(q => q.k === 'judge'))).slice(0, 14), mode: 'review' });
  if (k === 'vcases') videoCases();
});

/* ---------------- Yo ---------------- */
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
function viewMe() {
  const d = doneLessons().length;
  return `<h1 class="page-title">Mi avance</h1>
  <div class="big-stats">
    <div class="tile green"><small>Lecciones</small><b>${d} / ${ALL.length}</b></div>
    <div class="tile gold"><small>Estrellas</small><b>${st.xp}</b></div>
    <div class="tile red"><small>Racha</small><b>${streakNow()} ${streakNow() === 1 ? 'día' : 'días'}</b></div>
    <div class="tile blue"><small>Aciertos</small><b>${accuracy()}%</b></div>
  </div>
  <div style="margin-top:14px"><button class="btn" data-share>${ic('star')} Enviar mi avance por WhatsApp</button></div>
  <h3 class="section-title">Medallas</h3>
  <div class="medals">${MEDALS.map(m => `<div class="medal ${st.medals[m.id] ? 'on' : ''}"><span class="m">${ic('crown')}</span>${esc(m.t)}</div>`).join('')}</div>
  <h3 class="section-title">Ajustes</h3>
  <div class="gap">
    <div class="setting">Tamaño de letra<div class="seg"><button data-xl="0" class="${st.xl ? '' : 'on'}">Grande</button><button data-xl="1" class="${st.xl ? 'on' : ''}">Muy grande</button></div></div>
    <div class="setting">Leer las preguntas en voz alta automáticamente<button class="switch ${st.autoRead ? 'on' : ''}" data-sw="autoRead" aria-label="Lectura automática"></button></div>
    <div class="setting">Velocidad de la voz<div class="seg">${[[.8, 'Lenta'], [1, 'Normal'], [1.25, 'Rápida']].map(([v, t]) => `<button data-sp="${v}" class="${st.speed === v ? 'on' : ''}">${t}</button>`).join('')}</div></div>
    <div class="setting">Subtítulos en los videos<button class="switch ${st.subs ? 'on' : ''}" data-sw="subs" aria-label="Subtítulos"></button></div>
    <div class="setting">Música suave<button class="switch ${st.music ? 'on' : ''}" data-sw="music" aria-label="Música"></button></div>
    <div class="setting">Efectos de sonido<button class="switch ${st.sfx !== false ? 'on' : ''}" data-sw="sfx" aria-label="Efectos de sonido"></button></div>
  </div>
  <h3 class="section-title">Recordatorios diarios</h3>
  <p class="muted">Toca cada botón y luego "Guardar" en tu calendario. Te avisará todos los días hasta el examen.</p>
  <div class="gap" style="margin-top:10px">
    <a class="btn ghost" target="_blank" rel="noopener" href="${calLink(8, 'Sincro: lección de la mañana')}">Recordatorio de la mañana (8:00)</a>
    <a class="btn ghost" target="_blank" rel="noopener" href="${calLink(20, 'Sincro: lección de la noche')}">Recordatorio de la noche (20:00)</a>
  </div>
  <h3 class="section-title">Usar sin internet</h3>
  <div class="gap">
    <button class="btn ghost" data-dl>Descargar todas las voces</button>
    <button class="btn ghost" data-install>Instalar Sincro en la tableta</button>
  </div>
  <h3 class="section-title">Mis comentarios (${st.feedback.length})</h3>
  <div class="list">${st.feedback.slice(-5).reverse().map(f => `<div class="gl"><b>${esc(f.reason)}</b><span>${esc(f.text || '')}</span><small class="muted">${esc(f.when)}</small></div>`).join('') || '<p class="muted">Cuando algo no te cuadre, toca "¿Algo raro?" y aquí se guarda.</p>'}</div>
  ${st.feedback.length ? `<div style="margin-top:12px"><button class="btn" data-sendfb>Enviar mis comentarios por WhatsApp</button></div>` : ''}
  <h3 class="section-title">Otros</h3>
  <div class="gap"><button class="btn ghost" data-intro>Ver otra vez la bienvenida</button><button class="btn ghost" data-reset style="color:var(--coral)">Borrar mi avance</button></div>
  <p class="center muted" style="margin:24px 0 8px">Sincro ${S.version} · Basado en el Reglamento de Competencia de World Aquatics, Parte 7 (Natación Artística), vigente desde noviembre de 2026. App de estudio personal; no es un documento oficial.</p>`;
}
function calLink(hour, text) {
  const t = new Date(); t.setDate(t.getDate() + 1); const ds = dayStr(t).replace(/-/g, '');
  const hh = String(hour).padStart(2, '0');
  const p = new URLSearchParams({ action: 'TEMPLATE', text, details: '¡Hola, Biridiana! Es hora de tu lección de 10 minutos en Sincro. 🐬', dates: `${ds}T${hh}0000/${ds}T${hh}1500`, ctz: 'America/Mexico_City', recur: 'RRULE:FREQ=DAILY;UNTIL=20261212T235959Z' });
  return 'https://calendar.google.com/calendar/render?' + p.toString();
}
async function share(text) {
  if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  location.href = 'https://wa.me/?text=' + encodeURIComponent(text);
}
bind.me = () => {
  $$('[data-xl]').forEach(b => b.onclick = () => { st.xl = b.dataset.xl === '1'; save(); applyXL(); render(); });
  $$('[data-sp]').forEach(b => b.onclick = () => { st.speed = +b.dataset.sp; save(); render(); Voice.play('Así sonará mi voz. ¿Te gusta esta velocidad?'); });
  $$('[data-sw]').forEach(b => b.onclick = () => { const k = b.dataset.sw; st[k] = !st[k]; save(); b.classList.toggle('on', st[k]); if (k === 'music') st.music ? (Music.start(), setTimeout(() => Music.stop(), 4000)) : Music.stop(); });
  $('[data-share]').onclick = () => {
    const weak = S.units.map(u => { const qs = u.lessons.flatMap(L => L.quiz).map(q => st.qstats[q.id]).filter(Boolean); const b = qs.reduce((s, r) => s + r.bad, 0), o = qs.reduce((s, r) => s + r.ok, 0); return { t: u.title, r: o + b ? o / (o + b) : 1, n: o + b }; }).filter(x => x.n >= 4).sort((a, b) => a.r - b.r).slice(0, 2).map(x => x.t);
    const last = st.exams.filter(e => e.kind === 'exam').slice(-1)[0];
    share(`🐬 Sincro · Avance de ${S.userName}\n✅ Lecciones: ${doneLessons().length} de ${ALL.length}\n🔥 Racha: ${streakNow()} días\n⭐ Estrellas: ${st.xp}\n🎯 Aciertos: ${accuracy()}%${last ? `\n📝 Último simulacro: ${last.score.toFixed(1)} / 10` : ''}${weak.length ? `\n📚 Por reforzar: ${weak.join(', ')}` : ''}`);
  };
  const sf = $('[data-sendfb]'); if (sf) sf.onclick = () => share('🐬 Comentarios de Sincro:\n\n' + st.feedback.map((f, i) => `${i + 1}. [${f.when}] ${f.reason}${f.text ? ': ' + f.text : ''}${f.where ? `\n   (${[f.where.lesson, f.where.scene ? 'escena ' + f.where.scene : '', f.where.q || f.where.text || ''].filter(Boolean).join(' · ')})` : ''}`).join('\n'));
  $('[data-dl]').onclick = downloadAll;
  $('[data-install]').onclick = () => {
    if (installEvt) { installEvt.prompt(); installEvt = null; return; }
    sheet(`<h2>Instalar Sincro</h2><div class="gap"><div class="gl"><b>1.</b><span>En Chrome, toca los tres puntitos ⋮ arriba a la derecha.</span></div><div class="gl"><b>2.</b><span>Toca "Agregar a la pantalla principal" o "Instalar app".</span></div><div class="gl"><b>3.</b><span>Toca "Instalar". ¡Listo! Delfi aparecerá en tu pantalla de inicio.</span></div></div>`);
  };
  $('[data-intro]').onclick = () => onboarding(true);
  $('[data-reset]').onclick = async () => { if (await confirmBox('¿Borrar todo tu avance?', 'Se borrarán lecciones, estrellas, racha y medallas. No se puede deshacer.', 'Sí, borrar todo')) { const keep = { xl: st.xl, speed: st.speed, autoRead: st.autoRead, subs: st.subs, music: st.music, onboarded: true, feedback: st.feedback }; st = Object.assign({}, DEF, keep); save(); render(); toast('Listo, empezamos de nuevo.'); } };
};
async function downloadAll() {
  const idx = await Packs.idx(); const packs = [...new Set(Object.entries(idx).filter(([k]) => k !== '_v').map(([, e]) => e[0]))];
  const urls = ['audio/music.mp3', ...packs.map(p => Packs.src(p))];
  const s = sheet(`<h2>Descargando voces…</h2><p class="muted">Deja la app abierta. Tarda unos minutos con buen internet.</p><div class="bar"><i></i></div><p class="center" data-p>0%</p>`, { dismiss: false });
  let n = 0, fail = 0; const bar = $('.bar i', s.el), p = $('[data-p]', s.el);
  const work = async () => { while (urls.length) { const u = urls.shift(); try { const r = await fetch(u); if (!r.ok) fail++; } catch { fail++; } n++; const pc = Math.round(100 * n / (n + urls.length)); bar.style.width = pc + '%'; p.textContent = pc + '%'; } };
  await Promise.all([work(), work(), work(), work()]);
  s.close(); toast(fail ? `Listo, pero ${fail} archivos fallaron. Inténtalo de nuevo con internet.` : '¡Listo! Ya puedes estudiar sin internet.');
}

/* ---------------- Bienvenida ---------------- */
function onboarding(again) {
  const steps = [
    () => `<div class="center">${delfi('delfi', 'happy')}</div><h2>¡Hola, ${S.userName}!</h2><p>Soy <b>Delfi</b> y voy a ser tu compañera para estudiar el <b>reglamento de natación artística</b> de World Aquatics. Cada día haremos <b>2 lecciones de 10 minutos</b>: una en la mañana y otra en la noche.</p><button class="btn" data-n>${ic('play')} ¡Vamos!</button>`,
    () => `<h2>¿Cómo ves mejor la letra?</h2><p class="muted">Lo puedes cambiar cuando quieras en la pestaña "Yo".</p><div class="row"><button class="btn ${st.xl ? 'ghost' : ''}" data-xl="0">Grande</button><button class="btn ${st.xl ? '' : 'ghost'}" data-xl="1" style="font-size:1.3rem">Muy grande</button></div><button class="btn green" data-n>Así está bien</button>`,
    () => `<h2>Así funciona cada lección</h2><div class="gap"><div class="gl"><b>1. Mira el video</b><span>Te explico el tema con dibujos y mi voz. Puedes pausar, regresar y quitar los subtítulos.</span></div><div class="gl"><b>2. Practica</b><span>Contestas ejercicios. Si te equivocas, te explico y la pregunta vuelve al final.</span></div><div class="gl"><b>3. Corazones</b><span>Tienes 5. Si se acaban, repasamos las ideas clave y te los regalo. ¡Siempre puedes seguir!</span></div><div class="gl"><b>¿Algo raro?</b><span>Si algo no te cuadra, toca la banderita y me lo cuentas.</span></div></div><button class="btn green" data-n>Entendido</button>`,
    () => `<h2>Instálame en tu tableta</h2><p>Así me encuentras fácil, sin buscar el enlace:</p><div class="gap"><div class="gl"><span>Toca los tres puntitos <b>⋮</b> de Chrome y luego <b>"Agregar a la pantalla principal"</b>.</span></div></div>${installEvt ? `<button class="btn" data-inst>Instalar ahora</button>` : ''}<button class="btn green" data-n>Listo, ¡a estudiar!</button>`
  ];
  let k = 0; let s;
  const show = () => {
    if (s) s.close();
    s = sheet(steps[k](), { dismiss: false });
    $$('[data-xl]', s.el).forEach(b => b.onclick = () => { st.xl = b.dataset.xl === '1'; save(); applyXL(); show(); });
    const inst = $('[data-inst]', s.el); if (inst) inst.onclick = () => { installEvt && installEvt.prompt(); installEvt = null; };
    $('[data-n]', s.el).onclick = () => {
      if (k === 0) Voice.play(S.extraSpeech[0]);
      k++; if (k < steps.length) show(); else { Voice.stop(); s.close(); st.onboarded = true; save(); render(); }
    };
  };
  show();
}

/* ---------------- Arranque ---------------- */
render();
const autoR = st.onboarded && st.resume && !st.resume.quit && resumeFor(st.resume.id);
if (autoR) resumeLesson(autoR);
else if (!st.onboarded) onboarding(); else if (st.lastDay && st.lastDay !== dayStr()) toast(`¡Bienvenida de vuelta, ${S.userName}!`);
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => { });
}
