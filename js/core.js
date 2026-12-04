/* Sincro — núcleo compartido (se carga antes del contenido). */
window.SINCRO = {
  version: '1.0.0',
  units: [],
  glossary: [],
  notes: [],
  examDate: '2026-12-12',
  userName: 'Biridiana',
  /* FNV-1a 32 bits sobre UTF-8: mismo algoritmo que tools/tts_build.py para nombrar los audios */
  hash(text) {
    const s = String(text).replace(/\s+/g, ' ').trim();
    const bytes = new TextEncoder().encode(s);
    let h = 0x811c9dc5;
    for (const b of bytes) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, '0');
  },
  /* Texto que se lee en voz alta para cada pregunta */
  questionSpeech(q) {
    const c = q.c ? q.c + ' ' : '';
    if (q.t === 'mc' || q.t === 'fill' || q.t === 'img' || q.t === 'yt') return c + q.q.replace('___', 'blanco') + ' ' + q.o.join('. ') + '.';
    return c + q.q.replace('___', 'blanco');
  },
  /* Revuelve las opciones de forma determinista (misma semilla en la app y al generar audios) */
  prepare() {
    if (this._prepared) return; this._prepared = true;
    for (const u of this.units) for (const L of u.lessons) L.quiz.forEach((q, i) => {
      q.id = L.id + '#' + i; q.lesson = L.id; q.unit = u.id;
      this.shuffleOpts(q);
    });
  },
  shuffleOpts(q) {
      if (!['mc', 'fill', 'img', 'yt'].includes(q.t)) return;
      let seed = parseInt(this.hash(q.q + (q.vcase || '')), 16);
      const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      const idx = q.o.map((_, k) => k);
      for (let k = idx.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
      const right = q.o[q.a];
      q.o = idx.map(k => q.o[k]);
      q.a = q.o.indexOf(right);
  },
  praise: ['¡Muy bien!', '¡Excelente!', '¡Eso es!', '¡Perfecto!', '¡Así se hace!', '¡Bravo, Biridiana!', '¡Correctísimo!', '¡Qué bárbara!', '¡Diez de diez!', '¡Toma!'],
  oops: ['Casi, casi…', 'Uy, por poquito', 'No pasa nada', 'Ánimo, a la próxima', 'Respira y seguimos'],
  jokesOk: [
    'Eso estuvo más sincronizado que un equipo olímpico.',
    'Ni el Árbitro te pondría penalización por eso.',
    'Si fuera rutina, te daban 10 en Impresión Artística.',
    'Tu respuesta tuvo altura de Thrust: ¡hasta la cintura!',
    'Clarito como el agua… bueno, como el agua de alberca con buen cloro.',
    'Las juezas se pararon a aplaudir. Bueno, yo nada más, pero aplaudí con las aletas.',
    'Eso fue un Twirl mental: rápido y perfecto.',
    'Ya hasta me dieron ganas de hacer una Catalina de gusto.'
  ],
  jokesBad: [
    'Tranquila, hasta las olímpicas pierden la pinza de la nariz.',
    'Eso fue un error Pequeño: 0.1. Nada que un buen repaso no arregle.',
    'Sin Marca Base para ti: aquí siempre hay otra oportunidad.',
    'Me pasó igual la primera vez… y soy una delfín.',
    'Ni modo, salió un poquito chueco, como un Thrust a 40°.',
    'No te preocupes: esta pregunta vuelve al final para que la ganes.'
  ],
  comboText: ['¡Estás que ardes!', '¡Imparable!', '¡Modo olímpico!', '¡Qué racha!'],
  homeJokes: [
    '¿Sabes por qué las delfines no compiten en Solo? Porque siempre nadamos en equipo.',
    'Dato curioso: yo no uso pinza en la nariz… respiro por la cabeza.',
    'Diez minutitos y luego un cafecito. ¿Trato hecho?',
    'Hoy toca aprender, mañana toca presumir.',
    'Recuerda: la edad se cuenta al 31 de diciembre… la mía es secreta.'
  ],
  doneJokes: [
    'Si esto fuera un Combined Spin, ya subiste lo mismo que bajaste.',
    'Delfi está haciendo un Rocket Split de felicidad.',
    'Ya mereces tu gorra con florecita.',
    'Cada lección suma… como el grado de dificultad, pero sin Marca Base.'
  ],
  extraSpeech: [
    '¡Hola, Biridiana! Soy Delfi, tu compañera de estudio. Vamos a aprender juntas el reglamento de natación artística, paso a paso y sin prisas. ¿Lista?',
    '¡Terminaste la lección! Estoy muy orgullosa de ti.',
    'Te quedaste sin corazones, pero no pasa nada. Vamos a repasar las ideas clave y te los regalo de nuevo.',
    '¡Bienvenida de vuelta, Biridiana! ¿Seguimos?'
  ]
};
