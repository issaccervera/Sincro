/* Términos del reglamento: inglés (como aparece en las hojas oficiales) → nombre en español usado en México.
   La app muestra el término en inglés y, debajo y en chico, el nombre en español.
   ¿Algún nombre no es el que usan en México? Corrígelo aquí (o márcalo con "¿Algo raro?" en la app). */
SINCRO.terms = [
  // Posiciones básicas
  ['Back Layout', 'extendida de espalda'], ['Front Layout', 'extendida de frente'],
  ['Ballet Leg Double', 'pierna de ballet doble'], ['Ballet Leg', 'pierna de ballet'],
  ['Flamingo', 'flamenco'], ['Crane', 'grulla'], ['Side Fishtail', 'cola de pez lateral'], ['Fishtail', 'cola de pez'],
  ['Tuck', 'bolita / agrupada'], ['Front Pike', 'carpa al frente'], ['Back Pike', 'carpa atrás'],
  ['Surface Arch', 'arco en superficie'], ['Bent Knee', 'rodilla flexionada'], ['Tub', 'tina'],
  ['Airborne Split', 'split aéreo'], ['Surface Split', 'split en superficie'], ['Split', 'split / abierta'],
  ['Knight Variant', 'caballero variante'], ['Knight', 'caballero'], ['Vertical Position', 'posición vertical'],
  // Movimientos básicos
  ['Thrust', 'empuje'], ['Vertical Descent', 'descenso vertical'], ['Rocket Split', 'split en el empuje'],
  ['Catch', 'atrapada (pausa de control)'], ['Twirl', 'giro rápido 180°'], ['Half Twist', 'medio giro (180°)'], ['Full Twist', 'giro completo (360°)'],
  ['Twist', 'giro a altura fija'], ['Continuous Spin', 'giro continuo'], ['Combined Spin', 'giro combinado'], ['Spin Up', 'giro ascendente'], ['Spin', 'giro descendente'],
  ['Catalina Reverse', 'catalina invertida'], ['Walkout Front', 'salida caminando al frente'], ['Walkout Back', 'salida caminando atrás'], ['Walkout', 'salida caminando'],
  ['Helicopter', 'helicóptero'], ['Fouetté', 'látigo'], ['Eggbeater', 'batidora'], ['Swirl', 'giro en carpa o arco'],
  // Rutinas y eventos
  ['Technical Routine', 'rutina técnica'], ['Free Routine', 'rutina libre'], ['Acrobatic Routine', 'rutina acrobática'],
  ['Open Free Combination', 'combinada libre (combo)'], ['Free Combination', 'combinada libre (combo)'], ['Mixed Duet', 'dueto mixto'],
  ['Open Team', 'equipo abierto'], ['Figures', 'figuras'],
  // Calificación y oficiales
  ['Artistic Impression', 'impresión artística'], ['Choreography and Musicality', 'coreografía y musicalidad'], ['Performance', 'interpretación'],
  ['Transitions', 'transiciones'], ['Execution', 'ejecución'], ['Degree of Difficulty', 'grado de dificultad'], ['Base Mark', 'marca base'],
  ['Coach Card', 'tarjeta del entrenador'], ['Referee', 'árbitro'], ['Difficulty Technical Controllers', 'controladores de dificultad'], ['Difficulty Technical Controller', 'controlador de dificultad'],
  ['Synchronisation Technical Controllers', 'controladores de sincronía'], ['Synchronisation Technical Controller', 'controlador de sincronía'],
  ['Technical Required Elements', 'elementos técnicos requeridos'], ['Technical Required Element', 'elemento técnico requerido'],
  ['Choreography Hybrid', 'híbrido coreográfico'], ['Hybrids', 'híbridos'], ['Hybrid', 'híbrido'], ['Pattern Change', 'cambio de formación'], ['Cadence', 'cadencia'],
  ['Pair Acrobatics', 'acrobacias en pareja'], ['Pair Acrobatic', 'acrobacia en pareja'], ['Walk-on', 'caminata de entrada'], ['walk-on', 'caminata de entrada'],
  ['deck movements', 'movimientos en la orilla'], ['Featured-Athlete', 'volante (flyer)'], ['Spotter', 'ayudante'],
  ['Near perfect', 'casi perfecto'], ['Very good', 'muy bueno'], ['Competent', 'competente'], ['Satisfactory', 'satisfactorio'], ['Deficient', 'deficiente'], ['Hardly recognisable', 'apenas reconocible'],
  // Categorías
  ['12U', '12 años y menores'], ['Youth', 'juvenil 13-15']
];

/* Envuelve el primer término en inglés de cada texto (ya escapado) con su nombre en español debajo. */
SINCRO.fmt = (function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const list = [...SINCRO.terms].sort((a, b) => b[0].length - a[0].length);
  const re = new RegExp('(?<![\\wÁÉÍÓÚáéíóúñ-])(' + list.map(t => t[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\wÁÉÍÓÚáéíóúñ])', 'g');
  const map = Object.fromEntries(list.map(([en, es]) => [en, es]));
  /* Nombres completos de figuras y TRE: se muestran enteros, sin partirlos en términos */
  let pre = null, preN = -1;
  const protect = h => {
    const P = SINCRO.protectNames || [];
    if (P.length !== preN) { preN = P.length; pre = P.length ? new RegExp('(' + [...P].sort((a, b) => b.length - a.length).map(n => esc(n).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'g') : null; }
    const keep = []; return [pre ? h.replace(pre, m => { keep.push(m); return '\u0001' + (keep.length - 1) + '\u0002'; }) : h, keep];
  };
  return function (text, { once = true } = {}) {
    const raw = String(text ?? ''); const low = raw.toLowerCase(); const used = new Set();
    const [h, keep] = protect(esc(raw));
    return h.replace(re, m => {
      const es = map[m]; if (!es) return m;
      if (used.has(m) && once) return m;
      used.add(m);
      const base = es.split(/[(/]/)[0].trim().toLowerCase();
      if (base.length > 3 && low.includes(base)) return m; /* ya está en español en el mismo texto */
      const k = SINCRO.defKey ? SINCRO.defKey(m) : null;
      return k ? `<span class="term has-def" role="button" tabindex="0" data-term="${esc(k)}" data-en="${esc(m)}"><span>${m}</span><small>(${esc(es)}) ⓘ</small></span>` : `<span class="term"><span>${m}</span><small>(${esc(es)})</small></span>`;
    }).replace(/\u0001(\d+)\u0002/g, (_, i) => `<span class="pname">${keep[+i]}</span>`);
  };
})();

/* Variantes que comparten definición */
SINCRO.defKey = function (m) {
  const alias = { 'Walkout Front': 'Walkout', 'Walkout Back': 'Walkout', 'Difficulty Technical Controllers': 'Difficulty Technical Controller', 'Synchronisation Technical Controllers': 'Synchronisation Technical Controller', 'Technical Required Elements': 'Technical Required Element', 'Hybrids': 'Hybrid', 'Pair Acrobatics': 'Pair Acrobatic', 'walk-on': 'Walk-on', 'Free Combination': 'Open Free Combination', 'Surface Split': 'Split', 'Half Twist': 'Twist', 'Full Twist': 'Twist' };
  const k = alias[m] || m; return SINCRO.defs && SINCRO.defs[k] ? k : null;
};
