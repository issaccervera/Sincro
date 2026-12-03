/* Unidad 3 — Oficiales y paneles. Bloque 1 revisado. */
SINCRO.units.push({
  id: 'u03', color: '#CE82FF', title: 'Oficiales y paneles',
  desc: 'Quién califica qué: juezas, controladores y Árbitro',
  lessons: [
    {
      id: 'u03l1', title: 'Los paneles de rutina', min: 4,
      video: [
        { v: 'title', h: '¿Quién califica una rutina?', say: 'Biridiana, esta lección es tuya, futura jueza: vamos a ver quién se sienta dónde y qué califica cada quien.' },
        { v: 'ill', ill: 'panels', h: 'Así se acomodan (Art. 6.5)', cap: '2 paneles de 5 juezas en lados opuestos · 3 controladores de dificultad · 2 de sincronía', say: 'En todas las rutinas hay dos paneles de cinco juezas, sentadas en lugares elevados en lados opuestos de la alberca: el panel de Elementos y el panel de Impresión Artística. Además, tres Controladores Técnicos de Dificultad y dos de Sincronización.' },
        { v: 'bullets', h: 'Difficulty Technical Controllers (3)', items: ['Revisan número y orden de los elementos', 'Comparan lo declarado en la Coach Card con lo nadado', 'Verifican los elementos técnicos (TRE)', 'Marcan los "errores técnicos"'], say: 'Los tres controladores de dificultad revisan el número y orden de los elementos, y comparan lo que se declaró en la tarjeta del entrenador, la Coach Card, con lo que se hizo en el agua. Si no coincide, es un error técnico.' },
        { v: 'bullets', h: 'Synchronisation Technical Controllers (2)', items: ['Sentadas en la orilla, con vista clara', 'Cuentan los errores de sincronía', 'Pequeño, obvio o mayor', 'Se promedia lo de las dos'], say: 'Las dos controladoras de sincronía se sientan en la orilla y anotan los errores de sincronía: pequeños, obvios o mayores. Al final se promedia lo de las dos.' },
        { v: 'bullets', h: 'Revisión en video (Art. 6.5.3.1)', items: ['1 revisión por elemento (puede ser en cámara lenta)', '+1 si el híbrido tiene factoreo máximo', 'Para aplicar Base Mark o cero: 2 de 3 de acuerdo', 'Error Mayor de sincronía rechazado → pasa a Obvio o Pequeño'], say: 'Las controladoras pueden revisar el video una vez por elemento, incluso en cámara lenta. Para aplicar una Marca Base, un cero o un error mayor, deben estar de acuerdo dos de las tres. Y si un error mayor de sincronía se rechaza, se baja a obvio o pequeño.' }
      ],
      quiz: [
        { t: 'mc', c: 'Piensa en los paneles que rodean la alberca.', q: '¿Cuántas juezas tiene CADA panel en una rutina?', o: ['3', '4', '5', '7'], a: 2, x: 'Dos paneles de 5: uno de Elementos y uno de Impresión Artística.', r: '6.5.2', ill: 'panels' },
        { t: 'mc', c: 'Controladores técnicos (Art. 6.5.3).', q: '¿Cuántos Difficulty Technical Controllers hay?', o: ['1', '2', '3', '5'], a: 2, x: '3 de Dificultad (DTC) y 2 de Sincronización (STC).', r: '6.5.3' },
        { t: 'mc', c: 'Controladores técnicos (Art. 6.5.3).', q: '¿Cuántos Synchronisation Technical Controllers hay?', o: ['1', '2', '3', '5'], a: 1, x: 'Son 2 y se promedian sus conteos.', r: '6.5.3' },
        { t: 'match', q: 'Une a cada oficial con lo que revisa', p: [['Difficulty Technical Controller', 'Lo declarado en la Coach Card'], ['Synchronisation Technical Controller', 'Errores de sincronía'], ['Panel de Elementos', 'Execution de cada elemento'], ['Panel de Artistic Impression', 'Coreografía, interpretación y transiciones']] },
        { t: 'mc', c: 'Las 3 controladoras de dificultad revisan un híbrido en video.', q: 'Para aplicarle Base Mark, ¿cuántas deben estar de acuerdo?', o: ['1 de 3', '2 de 3', 'Las 3', 'Lo decide el Referee'], a: 1, x: 'Para Marca Base, cero o errores mayores (o para rechazar la revisión) deben coincidir 2 de las 3.', r: '6.5.3.1' },
        { t: 'tf', c: 'En la revisión de video, las controladoras rechazan un error MAYOR de sincronía.', q: 'Ese error desaparece por completo.', a: false, x: 'No desaparece: se reclasifica como Obvio (0.5) o Pequeño (0.1).', r: '6.5.3.1' },
        { t: 'tf', c: 'Ubicación de los Synchronisation Technical Controllers.', q: 'Se sientan en la orilla de la alberca.', a: true, x: 'Se sientan en la orilla (deck) con vista clara de la alberca.', r: '6.5.3.3', ill: 'panels' }
      ]
    },
    {
      id: 'u03l2', title: 'El Árbitro y los demás', min: 3,
      video: [
        { v: 'title', h: 'El Árbitro (Referee)', say: 'Ahora conozcamos al Árbitro, el Referee, que es quien manda en la sesión. Si las juezas son el jurado, el Árbitro es el director de orquesta.' },
        { v: 'bullets', h: 'El Referee…', items: ['Hace los sorteos y registra cambios', 'Da la señal para que empiece la música', 'Aprueba penalizaciones y resultados', 'Descalifica si ve una infracción', 'Nombra un oficial de reserva si alguien falta'], say: 'El Árbitro hace los sorteos, registra los cambios de atletas, da la señal para que empiece la música, aprueba penalizaciones y resultados, y descalifica a quien vea romper una regla. También nombra una oficial de reserva si alguien falta o no está actuando bien.' },
        { v: 'bullets', h: 'Las calificaciones', items: ['El Referee aprueba mostrarlas en el marcador', 'Ya publicadas, NO se cambian', 'Son oficiales cuando el Referee firma al final'], say: 'El Árbitro aprueba que se muestren las calificaciones. Ya publicadas, no se pueden cambiar, y son oficiales cuando el Árbitro firma al final de cada sesión.' },
        { v: 'table', h: 'Oficiales en eventos World Aquatics (Art. 8.2)', rows: [['Referee + asistente', '1 + 1'], ['DTC / STC', '3 / 2'], ['Cronometristas', '2'], ['Encargado de música', '1'], ['Camarógrafo subacuático', '1'], ['Evaluadores', '1 o 2']], say: 'En eventos de World Aquatics se requieren: Árbitro y asistente, tres controladoras de dificultad y dos de sincronía, dos cronometristas, un encargado de música, un locutor, un camarógrafo subacuático, y uno o dos evaluadores, que dirigen las discusiones de las juezas.' },
        { v: 'dolphin', h: 'Para ti, futura jueza', items: ['Llegar un día completo antes', 'Formulario de conflicto de interés', 'Capacitación en línea obligatoria'], joke: 'Y llevar suéter: las gradas de alberca siempre están heladas.', say: 'Las juezas deben estar en la sede un día completo antes para ver entrenamientos, llenar el formulario de conflicto de interés y completar la capacitación en línea. Y llevar suéter: las gradas siempre están heladas.' }
      ],
      quiz: [
        { t: 'mc', c: 'Inicio de una rutina.', q: '¿Quién da la señal para que empiece la música?', o: ['El encargado de música', 'El Referee (o un oficial designado)', 'La entrenadora', 'El locutor'], a: 1, x: 'La música empieza con la señal del Árbitro u otro oficial designado.', r: '6.3.6' },
        { t: 'tf', c: 'Una jueza se equivocó y su calificación ya salió en el marcador.', q: '¿Se puede corregir?', a: false, x: 'Las calificaciones ya publicadas en el marcador no se pueden cambiar.', r: '6.5.5' },
        { t: 'mc', c: 'Validez de las calificaciones.', q: '¿Cuándo se vuelven OFICIALES?', o: ['Al publicarse en el marcador', 'Cuando el Referee las firma al final de la sesión', 'Al terminar la rutina', 'Al día siguiente'], a: 1, x: 'Son oficiales cuando el Árbitro las firma al final de cada sesión.', r: '6.5.5' },
        { t: 'mc', c: 'Una jueza se enfermó y no dio calificación en una rutina.', q: '¿Qué se hace?', o: ['Se pone cero', 'Se repite la rutina', 'Se usa el promedio de las otras juezas (al 0.25 más cercano)', 'Se usa la calificación más baja'], a: 2, x: 'Se promedia lo de las demás y se redondea al 0.25 más cercano.', r: '6.5.4.1' },
        { t: 'num', c: 'Oficiales en eventos de World Aquatics (Art. 8.2).', q: '¿Cuántos cronometristas (Timers) se requieren?', a: 2, x: 'Se requieren 2 cronometristas.', r: '8.2.7' },
        { t: 'tf', c: 'Llegada de las juezas a la competencia.', q: 'Deben llegar a la sede un día completo antes para ver los entrenamientos.', a: true, x: 'Así lo pide el artículo 8.1.2.', r: '8.1.2' },
        { t: 'mc', c: 'Después de cada sesión hay retroalimentación al panel.', q: '¿Quién dirige las discusiones de las juezas?', o: ['El Referee', 'Los Evaluadores de World Aquatics', 'El Delegado Técnico', 'El locutor'], a: 1, x: 'Los Evaluadores dirigen las discusiones y retroalimentación (debriefs) de los paneles.', r: '8.2.11' }
      ]
    }
  ]
});
