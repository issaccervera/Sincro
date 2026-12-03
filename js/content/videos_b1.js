/* Bloque 1 (unidades 1-4) — videos visuales: escenas cortas, fotos reales de videos oficiales, pictogramas y poca letra.
   Reemplaza el campo "video" de cada lección listada. */
(function () {
  const V = {
    u01l1: [
      { v: 'title', h: '¿Qué se compite?', say: '¡Hola, Biridiana! Soy Delfi. Hoy vemos qué eventos existen, con sus nombres oficiales en inglés.' },
      { v: 'clip', yt: 'PBhFYIv4FXs', h: 'Open Team', tag: 'Equipo · video oficial', say: 'Así se ve un equipo: hasta ocho atletas nadando como una sola.' },
      { v: 'icons', h: 'Las 5 sesiones', cards: [{ p: 'card', t: 'Technical Routine', c: '#1CB0F6' }, { p: 'music', t: 'Free Routine', c: '#CE82FF' }, { p: 'star', t: 'Acrobatic Routine', c: '#FF9600' }, { p: 'team', t: 'Free Combination', c: '#58CC02' }], say: 'Hay rutina técnica, rutina libre, rutina acrobática y la combinada libre, el famoso combo.' },
      { v: 'photo', yt: 'PZtv1lAdtOY', f: 'hq1', h: '…y Figures', tag: 'Figura Phoenix · Youth', say: 'Y la quinta: las figuras, que nadan las chicas de doce y menores y Youth.' },
      { v: 'vs', h: '¿Dónde se compite qué?', left: { p: 'olympic', t: 'Olímpicos', items: ['Equipo', 'Dueto de mujeres', 'Sin solos'] }, right: { p: 'world', t: 'Mundial', items: ['Equipo', 'Solos M y H', 'Duetos y Mixed Duet'] }, say: 'En Olímpicos solo hay equipo y dueto de mujeres. En el Mundial, de todo: solos de mujeres y hombres, duetos y dueto mixto.' },
      { v: 'photo', yt: 'Qbm-SXxzsSU', f: 'hq2', h: 'Mixed Duet', tag: 'una mujer + un hombre', say: 'Este es un dueto mixto: una mujer y un hombre. Existe en el Mundial, pero no en Olímpicos.' },
      { v: 'icons', h: 'Mundial Youth', cards: [{ p: 'music', t: 'Free Routine', c: '#CE82FF' }, { p: 'star', t: 'Acrobatic', c: '#FF9600' }, { p: 'swimmer', t: 'Figures', c: '#58CC02' }, { p: 'cross', t: 'Sin Technical', c: '#FF4B4B' }], say: 'En el Mundial Youth: rutinas libres, acrobática y figuras. Ahí no hay rutina técnica.' },
      { v: 'dolphin', h: 'Truco', items: ['Olímpicos = Equipo + Dueto de mujeres', 'Youth = sin Technical, con Figures'], joke: 'Yo en Olímpicos, de espectadora: no aceptan delfines.', say: 'Truco: Olímpicos, equipo y dueto de mujeres. Youth, sin técnica pero con figuras. Y yo, de espectadora.' }
    ],
    u01l2: [
      { v: 'title', h: 'Categorías de edad', mood: 'wink', say: 'Ahora las categorías de edad. Tranquila, yo no le pregunto la edad a nadie.' },
      { v: 'icons', h: 'Regla de oro', cards: [{ p: 'calendar', b: '31 dic', t: 'la edad se cuenta aquí', c: '#FF4B4B' }, { p: 'cake', t: 'no importa el día del cumpleaños', c: '#FF86C0' }], say: 'Regla de oro: la edad se cuenta al treinta y uno de diciembre del año de la competencia. No importa cuándo sea el cumpleaños.' },
      { v: 'photo', yt: 'QZzsOWmgKog', f: 'hq1', h: '12U', tag: '12 años o menos', say: 'Doce U: doce años o menos. Son las que nadan figuras como esta, Flamingo.' },
      { v: 'icons', h: 'Mujeres', cards: [{ n: '12', t: '12U · o menos', c: '#FF86C0' }, { n: '13-15', t: 'Youth', c: '#FFC800' }, { n: '15-19', t: 'Junior', c: '#58CC02' }, { n: '15+', t: 'Senior', c: '#1CB0F6' }], say: 'En mujeres: doce U, Youth de trece a quince, Junior de quince a diecinueve, y Senior de quince en adelante.' },
      { v: 'vs', h: 'Hombres: un año más', left: { p: 'youth', t: 'Youth', items: ['Mujeres 13-15', 'Hombres 13-16'] }, right: { p: 'trophy', t: 'Junior', items: ['Mujeres 15-19', 'Hombres 15-20'] }, say: 'En hombres, Youth y Junior duran un año más: Youth hasta dieciséis y Junior hasta veinte.' },
      { v: 'count', n: 15, suf: ' años', small: 'mínimo para Olímpicos, Mundial y Copa del Mundo', say: 'Y para Olímpicos, Mundial o Copa del Mundo: mínimo quince años.' }
    ],
    u01l3: [
      { v: 'title', h: '¿Cuántas nadan?', say: 'Ahora, ¿cuántas atletas forman cada rutina? Números cortitos que preguntan mucho.' },
      { v: 'clip', yt: 'axvM1nKElrc', h: 'Open Team', tag: 'de 4 a 8 atletas', say: 'Un equipo técnico o libre: de cuatro a ocho atletas.' },
      { v: 'icons', h: 'Composición', cards: [{ p: 'team', b: '4-8', t: 'Equipo', c: '#1CB0F6' }, { p: 'star', b: '4-8', t: 'Acrobatic (Youth 4-10)', c: '#FF9600' }, { p: 'team', b: '4-10', t: 'Free Combination', c: '#58CC02' }, { p: 'mixed', b: '1+1', t: 'Mixed Duet', c: '#CE82FF' }], say: 'Acrobática, de cuatro a ocho, y en Youth hasta diez. Combinada libre, de cuatro a diez. Dueto mixto, una mujer y un hombre.' },
      { v: 'icons', h: 'En cualquier equipo', cards: [{ p: 'mixed', b: 'máx. 2', t: 'hombres', c: '#1CB0F6' }, { p: 'minus', b: '−2', t: 'por cada atleta que falte para 8', c: '#FF9600' }], say: 'Máximo dos hombres por equipo. Y si son menos de ocho, menos dos puntos por cada atleta que falte.' },
      { v: 'icons', h: 'Cambios de atletas', cards: [{ p: 'clock', b: '2 h', t: 'antes, por escrito al Referee', c: '#FF9600' }, { p: 'cross', t: 'sin avisar = descalificación', c: '#FF4B4B' }], say: 'Los cambios se avisan por escrito al Árbitro dos horas antes. Si no se avisa: descalificación.' },
      { v: 'dolphin', h: '¡Listo!', items: ['Equipo: 4 a 8, máx. 2 hombres', 'Combo: 4 a 10'], joke: 'Como en las fiestas: si cambias de invitada, avisa.', say: 'Resumen: equipo de cuatro a ocho, combo de cuatro a diez. Como en las fiestas: si cambias de invitada, avisa. ¡A practicar!' }
    ],
    u02l1: [
      { v: 'title', h: '¿Cuánto dura?', say: 'Hoy, los tiempos. Saca el cronómetro de tu memoria.' },
      { v: 'ill', ill: 'timeline', h: 'Las partes', say: 'Primero la caminata, que se mide aparte. Con la música arranca el tiempo. La rutina siempre termina en el agua.' },
      { v: 'icons', h: 'Antes y en la orilla', cards: [{ p: 'clock', b: '20 s', t: 'Walk-on solos y dueto de mujeres', c: '#FFC800' }, { p: 'clock', b: '30 s', t: 'Walk-on los demás', c: '#FF9600' }, { p: 'swimmer', b: '10 s', t: 'deck movements máximo', c: '#FF86C0' }], say: 'Caminata: veinte segundos para solos y dueto de mujeres; treinta para los demás. Y máximo diez segundos en la orilla.' },
      { v: 'clip', yt: 'Q29iZYVmYoU', h: 'Solo', tag: 'Technical 2:00 · Free 2:10', say: 'Solo: técnica dos minutos, libre dos diez.' },
      { v: 'clip', yt: 'X1vEmcb0w5w', h: 'Dueto de mujeres', tag: 'Technical 2:20 · Free 2:25', say: 'Dueto de mujeres: técnica dos veinte, libre dos veinticinco.' },
      { v: 'clip', yt: 'Qbm-SXxzsSU', h: 'Mixed Duet', tag: 'Technical 2:20 · Free 2:45', say: 'Dueto mixto: técnica dos veinte, libre dos cuarenta y cinco.' },
      { v: 'clip', yt: 'PBhFYIv4FXs', h: 'Equipo', tag: 'Technical 2:50 · Free 3:10 · Acrobatic 3:00', say: 'Equipo: técnica dos cincuenta, libre tres diez, y acrobática tres minutos.' },
      { v: 'count', n: 5, suf: ' s', small: 'de tolerancia, más o menos. Fuera de eso: −8 puntos', say: 'Tolerancia: cinco segundos de más o de menos. Fuera de eso, ocho puntos menos.' }
    ],
    u02l2: [
      { v: 'title', h: 'Tiempos por edad', say: 'Las categorías menores tienen sus propios tiempos.' },
      { v: 'icons', h: '12U y Youth (Art. 10.4.1)', cards: [{ p: 'solo', b: '2:00', t: 'Solo', c: '#FF86C0' }, { p: 'duet', b: '2:30', t: 'Duetos', c: '#CE82FF' }, { p: 'team', b: '3:00', t: 'Equipo', c: '#1CB0F6' }, { p: 'star', b: '3:00', t: 'Combo', c: '#58CC02' }], say: 'Doce U y Youth: solo dos minutos, duetos dos treinta, equipo tres, y combo tres.' },
      { v: 'icons', h: 'Junior Free Routine', cards: [{ p: 'solo', b: '2:15', t: 'Solo', c: '#FF86C0' }, { p: 'duet', b: '2:45', t: 'Duetos', c: '#CE82FF' }, { p: 'team', b: '3:30', t: 'Equipo', c: '#1CB0F6' }, { p: 'star', b: '3:00', t: 'Acrobatic', c: '#FF9600' }], say: 'Junior libre: solo dos quince, duetos dos cuarenta y cinco, equipo tres treinta, acrobática tres.' },
      { v: 'icons', h: 'Junior Technical = Senior', cards: [{ p: 'check', t: 'Solo 2:00 · Duetos 2:20 · Equipo 2:50', c: '#58CC02' }], say: 'Y la técnica Junior dura igual que la Senior.' },
      { v: 'dolphin', h: '¡Ojo con el libro!', mood: 'think', items: ['El Apéndice 3 trae otros tiempos para 12U y Youth', 'Pregunta en tu curso cuál usarán'], joke: 'Hasta los reglamentos se hacen bolas.', say: 'Ojo: el apéndice tres trae otros tiempos para doce U y Youth. Pregunta en tu curso cuál usarán. Hasta los reglamentos se hacen bolas.' }
    ],
    u02l3: [
      { v: 'title', h: 'Preliminares y finales', say: 'Ahora, ¿cuándo hay preliminares y quién nada primero?' },
      { v: 'count', n: 13, suf: '+', small: 'inscripciones = hay preliminares', say: 'Con trece o más inscripciones hay preliminares. Con doce o menos, directo a la final.' },
      { v: 'icons', h: 'A la final pasan…', cards: [{ p: 'trophy', b: '12', t: 'las mejores', c: '#FFC800' }, { p: 'team', b: '14', t: 'si hubo más de 35 (no en Mundial)', c: '#1CB0F6' }], say: 'Pasan las doce mejores. Si hubo más de treinta y cinco, catorce, salvo en el Mundial.' },
      { v: 'vs', h: 'Orden de salida', left: { p: 'flag', t: 'Preliminar', items: ['Sin ranking: primero', 'N.º 1 del mundo: al final'] }, right: { p: 'trophy', t: 'Final', items: ['Orden inverso', 'La 1.ª: nada al último'] }, say: 'En la preliminar nadan primero las que no tienen ranking, y la número uno del mundo al final. En la final, orden inverso: la mejor nada al último.' },
      { v: 'icons', h: 'El sorteo a mano', cards: [{ p: 'clock', b: '18 h', t: 'antes, mínimo', c: '#FF9600' }, { p: 'eye', b: '24 h', t: 'se anuncia, en público', c: '#1CB0F6' }], say: 'Si el sorteo es manual: al menos dieciocho horas antes, anunciado con veinticuatro, y en público.' }
    ],
    u03l1: [
      { v: 'title', h: '¿Quién califica?', say: 'Biridiana, esta es tuya, futura jueza: ¿quién se sienta dónde?' },
      { v: 'ill', ill: 'panels', h: 'Alrededor de la alberca', say: 'Dos paneles de cinco juezas en lados opuestos, tres controladoras de dificultad, dos de sincronía y el Árbitro.' },
      { v: 'vs', h: 'Los dos paneles', left: { p: 'judge', t: 'Elementos', items: ['5 juezas', '1 nota por elemento', 'Execution'] }, right: { p: 'music', t: 'Artistic Impression', items: ['5 juezas', '3 notas por rutina'] }, say: 'El panel de elementos da una nota por cada elemento. El de impresión artística, tres notas por rutina.' },
      { v: 'icons', h: 'Controladoras técnicas', cards: [{ p: 'card', b: '3', t: 'de Dificultad: revisan la Coach Card', c: '#FF9600' }, { p: 'eye', b: '2', t: 'de Sincronía: cuentan errores', c: '#58CC02' }], say: 'Tres controladoras de dificultad comparan lo nadado con la Coach Card. Dos de sincronía cuentan errores.' },
      { v: 'icons', h: 'Revisión en video', cards: [{ p: 'video', b: '1', t: 'revisión por elemento', c: '#FF4B4B' }, { p: 'check', b: '2 de 3', t: 'para Base Mark o cero', c: '#58CC02' }], say: 'Una revisión de video por elemento, y para poner Marca Base o cero, deben coincidir dos de las tres.' }
    ],
    u03l2: [
      { v: 'title', h: 'El Árbitro (Referee)', say: 'Si las juezas son el jurado, el Árbitro es el director de orquesta.' },
      { v: 'icons', h: 'El Referee…', cards: [{ p: 'music', t: 'da la señal de la música', c: '#CE82FF' }, { p: 'whistle', t: 'puede descalificar', c: '#FF4B4B' }, { p: 'check', t: 'aprueba penalizaciones', c: '#58CC02' }, { p: 'card', t: 'firma los resultados', c: '#1CB0F6' }], say: 'Da la señal de la música, puede descalificar, aprueba penalizaciones y firma los resultados.' },
      { v: 'icons', h: 'Las calificaciones', cards: [{ p: 'cross', t: 'publicadas: ya NO se cambian', c: '#FF4B4B' }, { p: 'card', t: 'oficiales al firmar el Referee', c: '#1CB0F6' }], say: 'Ya publicadas, no se cambian. Son oficiales cuando el Árbitro firma al final de la sesión.' },
      { v: 'icons', h: 'Otros oficiales', cards: [{ n: 2, t: 'cronometristas', c: '#FF9600' }, { p: 'music', t: 'encargado de música', c: '#CE82FF' }, { p: 'video', t: 'cámara subacuática', c: '#FF4B4B' }, { p: 'judge', t: '1-2 evaluadores', c: '#1CB0F6' }], say: 'Además: dos cronometristas, encargado de música, cámara subacuática y uno o dos evaluadores.' },
      { v: 'dolphin', h: 'Para ti, jueza', items: ['Llegar 1 día antes', 'Capacitación en línea'], joke: 'Y lleva suéter: las gradas siempre están heladas.', say: 'Las juezas llegan un día antes y hacen la capacitación en línea. Y lleva suéter.' }
    ],
    u04l1: [
      { v: 'title', h: 'La escala', say: 'Ahora sí, el corazón del trabajo de una jueza: la escala.' },
      { v: 'ill', ill: 'scale', h: 'Del 0 al 10', say: 'Del cero al diez, cada rango con su nombre y su color.' },
      { v: 'vs', h: '¿De cuánto en cuánto?', left: { p: 'music', t: 'Rutinas', items: ['de 0.25 en 0.25', '7.25 · 7.5 · 7.75'] }, right: { p: 'swimmer', t: 'Figures', items: ['de 0.1 en 0.1', '7.1 · 7.2 · 7.3'] }, say: 'En rutinas se califica de cuarto en cuarto de punto. En figuras, de décima en décima.' },
      { v: 'icons', h: 'Truco: cada número, un nombre', cards: [{ n: 8, t: 'Very good', c: '#58CC02' }, { n: 7, t: 'Good', c: '#9BD000' }, { n: 6, t: 'Competent', c: '#C5D90A' }, { n: 5, t: 'Satisfactory', c: '#FFC800' }], say: 'Ocho, muy bueno. Siete, bueno. Seis, competente. Cinco, satisfactorio.' },
      { v: 'icons', h: 'Los extremos', cards: [{ n: 10, t: 'Perfect', c: '#CE82FF' }, { n: '9.5', t: 'Near perfect', c: '#1CB0F6' }, { n: 0, t: 'completamente fallado', c: '#FF4B4B' }], say: 'Diez, perfecto. Nueve y medio para arriba, casi perfecto. Y cero, completamente fallado.' }
    ],
    u04l2: [
      { v: 'title', h: '¿Qué califica cada panel?', say: 'Ya sabes que hay dos paneles. ¿Qué mira cada uno?' },
      { v: 'clip', yt: 'te8yRoHr0qE', h: 'Elementos', tag: 'una nota por elemento', say: 'El panel de elementos da una nota de ejecución por cada elemento: técnicos, híbridos y acrobacias.' },
      { v: 'icons', h: 'Artistic Impression: 3 notas', cards: [{ p: 'music', t: 'Coreografía y Musicalidad', c: '#CE82FF' }, { p: 'star', t: 'Performance', c: '#FFC800' }, { p: 'swimmer', t: 'Transitions', c: '#1CB0F6' }], say: 'Impresión artística da tres notas: coreografía y musicalidad, interpretación y transiciones.' },
      { v: 'photo', yt: 'PBhFYIv4FXs', f: 'hq3', h: 'Coreografía y Musicalidad', tag: 'creatividad · música · toda la alberca', say: 'Coreografía: creatividad, cómo usan toda la alberca y cómo expresan la música.' },
      { v: 'photo', yt: 'uwgyrGub9d4', f: 'hq2', h: 'Performance', tag: 'actitud · confianza · caminata', say: 'Interpretación: cómo se presentan, con fuerza y confianza, incluida la caminata.' },
      { v: 'photo', yt: 'axvM1nKElrc', f: 'hq1', h: 'Transitions', tag: 'lo que une los elementos', say: 'Transiciones: lo que une los elementos, como brazadas, eggbeater o ballet legs. Se miran por igual ejecución y complejidad.' }
    ],
    u04l3: [
      { v: 'title', h: 'La fórmula', say: 'Vamos con las fórmulas, paso a paso.' },
      { v: 'ill', ill: 'cards', h: '5 juezas, 5 tarjetas', say: 'Cinco juezas, cinco tarjetas. Se tachan la más alta y la más baja.' },
      { v: 'icons', h: 'Un ELEMENTO', cards: [{ n: 1, t: 'quita alta y baja', c: '#FF4B4B' }, { n: 2, t: 'suma las 3', c: '#FF9600' }, { n: 3, t: 'divide entre 3', c: '#1CB0F6' }, { n: 4, t: '× DD', c: '#58CC02' }], say: 'Para un elemento: quitas la más alta y la más baja, sumas las tres, divides entre tres y multiplicas por el grado de dificultad.' },
      { v: 'calc', h: 'Ejemplo', lines: ['7.5 + 8.0 + 7.75 = 23.25', '23.25 ÷ 3 = 7.75', '7.75 × DD 2.5 = 19.375'], say: 'Siete y medio, más ocho, más siete setenta y cinco: veintitrés veinticinco. Entre tres: siete setenta y cinco. Por dos y medio: diecinueve punto tres siete cinco.' },
      { v: 'vs', h: 'Artistic Impression', left: { p: 'cross', t: 'NO', items: ['dividir entre 3'], c: '#FF4B4B' }, right: { p: 'check', t: 'SÍ', items: ['quitar alta y baja', 'sumar las 3'], c: '#58CC02' }, say: 'En impresión artística: quitas alta y baja y sumas las tres. ¡No se divide!' },
      { v: 'icons', h: 'La rutina', cards: [{ p: 'judge', t: 'Elementos − sincronía', c: '#1CB0F6' }, { p: 'music', t: '+ Artistic Impression', c: '#CE82FF' }, { p: 'minus', t: '− penalizaciones', c: '#FF9600' }], say: 'Rutina: elementos menos sincronía, más impresión artística, menos penalizaciones.' }
    ],
    u04l4: [
      { v: 'title', h: 'Resultado final y empates', say: '¿Quién gana el evento, y si hay empate?' },
      { v: 'icons', h: 'Resultado final', cards: [{ p: 'trophy', t: 'se suman las sesiones', c: '#FFC800' }, { p: 'check', t: 'la final reemplaza a la preliminar', c: '#58CC02' }], say: 'Se suman las sesiones del evento, y la calificación de la final reemplaza a la de la preliminar.' },
      { v: 'icons', h: 'Desempate', cards: [{ n: 1, t: 'mayor Elementos', c: '#1CB0F6' }, { n: 2, t: 'mayor Coreografía y Musicalidad', c: '#CE82FF' }, { n: 3, t: 'mayor DD total', c: '#58CC02' }], say: 'Si hay empate: primero gana más elementos, luego más coreografía y musicalidad, luego más grado de dificultad total.' },
      { v: 'vs', h: 'Resultados especiales', left: { p: 'flag', t: 'DNS', items: ['no se presentó'] }, right: { p: 'whistle', t: 'DSQ', items: ['descalificada'], c: '#FF4B4B' }, say: 'DNS, no se presentó. DSQ, descalificada. Las dos van al final de la lista.' }
    ]
  };
  for (const u of SINCRO.units) for (const L of u.lessons) if (V[L.id]) L.video = V[L.id];
})();
