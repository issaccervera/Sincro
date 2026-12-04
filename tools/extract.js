// Extrae todos los textos hablados de la app (mismo orden de opciones que la app) -> JSON [{h, text}]
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2];
const ctx = { window: {}, TextEncoder, console };
ctx.window = ctx; vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
load('js/core.js');
for (const f of fs.readdirSync(path.join(root, 'js/content')).sort()) load('js/content/' + f);
const S = ctx.SINCRO; S.prepare();
const texts = new Map(S.extraSpeech.map(t => [t, 'x']));
const add = (t, u) => { if (!texts.has(t)) texts.set(t, u); };
for (const u of S.units) for (const L of u.lessons) {
  L.video.forEach(s => add(s.say, u.id));
  L.quiz.forEach(q => { add(S.questionSpeech(q), u.id); if (q.x) add(q.x, u.id); });
}
/* casos con video: un paquete de audio por cada 3 casos, para que cargue rápido */
const vcPack = q => 'vc' + String(Math.floor(S.vcases.findIndex(c => c.yt === q.vcase) / 3)).padStart(2, '0');
for (const q of S.caseQs || []) { add(S.questionSpeech(q), vcPack(q)); if (q.x) add(q.x, vcPack(q)); }
const out = [...texts].map(([t, u]) => ({ h: S.hash(t), text: t, u }));
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
const nq = S.units.flatMap(u => u.lessons.flatMap(L => L.quiz)).length;
const nl = S.units.flatMap(u => u.lessons).length;
console.log('units', S.units.length, 'lessons', nl, 'questions', nq, 'texts', out.length, 'chars', out.reduce((s, o) => s + o.text.length, 0));
