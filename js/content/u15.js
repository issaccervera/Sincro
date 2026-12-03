/* Unidad 15 — Masters (Parte 8, Art. 6) y Ranking Mundial (Apéndice 9). */
SINCRO.units.push({
  id: 'u15', color: '#A0522D', title: 'Masters y Ranking',
  desc: 'Reglas de Masters y cómo funciona el Ranking Mundial',
  lessons: [
    {
      id: 'u15l1', title: 'Natación artística Masters', min: 4,
      video: [
        { v: 'title', h: 'Natación artística Masters', say: 'El libro que estudias incluye también las reglas de Masters. Veamos lo que cambia respecto a la parte siete.' },
        { v: 'table', h: 'Grupos de edad (Parte 8, Art. 6.3)', rows: [['Solos y Duetos', '25-29 · 30-39 · 40-49 · 50-59 · 60-69 · 70-79 · 80+'], ['Equipo Técnica y Libre', '25-34 · 35-49 · 50-64 · 65+'], ['Combinada Libre', '25-39 · 40-64 · 65+']], say: 'En Masters, los solos y duetos se dividen en grupos de edad: veinticinco a veintinueve, y luego por décadas hasta ochenta y más. Los equipos: veinticinco a treinta y cuatro, treinta y cinco a cuarenta y nueve, cincuenta a sesenta y cuatro, y sesenta y cinco o más. La combinada: veinticinco a treinta y nueve, cuarenta a sesenta y cuatro, y sesenta y cinco o más.' },
        { v: 'calc', h: 'Edad de duetos y equipos', lines: ['Se suman las edades (al 31 de dic), sin reservas', 'Se divide entre el número de participantes', 'Se QUITAN los decimales (hacia abajo)', 'Ej.: promedio 49.833 → equipo de 35-49'], say: 'En duetos y equipos se usa la edad promedio: se suman las edades al treinta y uno de diciembre, sin contar reservas, se divide entre el número de participantes, y se quitan los decimales hacia abajo. Por ejemplo, un promedio de cuarenta y nueve punto ocho tres tres nada en el grupo de treinta y cinco a cuarenta y nueve.' },
        { v: 'bullets', h: 'Diferencias de Masters', items: ['Combinada Libre: 4:00 minutos', 'Zona profunda: 12 × 12 m de 2.5 m (resto 2.0 m)', 'Goggles y pinza permitidos en CUALQUIER rutina', 'Duetos y equipos: todas del mismo club', 'Libres: sin elementos requeridos'], say: 'Diferencias: la combinada libre dura cuatro minutos. La zona profunda puede ser de dos metros y medio. Se permiten goggles y pinza de nariz en cualquier rutina. En duetos y equipos todas deben ser del mismo club. Y las rutinas libres no tienen elementos requeridos.' },
        { v: 'table', h: 'Elementos de la Técnica Masters', rows: [['1-5 (en orden declarado)', 'Fishtail · Split · Spinning 180° · Ballet Leg viajando · Barracuda Bent Knee'], ['6 (cuando sea)', 'Dos propulsiones, incluyendo Eggbeater'], ['7 (duetos y equipos)', 'Acción unida (Joined Action)'], ['8 y 9 (equipos)', 'Cadencia · Patrones: uno circular y uno no circular']], say: 'La rutina técnica Masters tiene elementos sencillos: uno, fishtail. Dos, split. Tres, spinning ciento ochenta. Cuatro, combinación de ballet leg viajando. Cinco, barracuda bent knee. Estos cinco, en el orden declarado. El seis, dos formas de propulsión incluyendo eggbeater, cuando sea. Los duetos agregan una acción unida, y los equipos una cadencia y patrones, uno circular y otro no circular.' }
      ],
      quiz: [
        { t: 'mc', q: 'Un equipo Masters tiene edad promedio de 49.833. ¿En qué grupo nada?', o: ['50-64', '35-49', '25-34', 'Se redondea a 50'], a: 1, x: 'Se quitan los decimales (hacia abajo): 49 → grupo 35-49.', r: 'P8, 6.3.5.2.2' },
        { t: 'mc', q: '¿Cuánto dura la Combinada Libre en Masters?', o: ['3:00', '3:30', '4:00', '4:30'], a: 2, x: 'En Masters la Combinada Libre dura 4:00 minutos.', r: 'P8, 6.5.1' },
        { t: 'tf', q: 'En Masters se permiten goggles en cualquier rutina.', a: true, x: 'Goggles y pinza de nariz se pueden usar en cualquier rutina Masters.', r: 'P8, 6.7' },
        { t: 'mc', q: '¿Cuál es la profundidad mínima de la zona de 12 × 12 m en Masters?', o: ['2.0 m', '2.5 m', '3.0 m', '1.8 m'], a: 1, x: 'Masters: 12 × 12 m de al menos 2.5 m; resto mínimo 2.0 m.', r: 'P8, 6.6.2' },
        { t: 'mc', q: 'En la Técnica Masters, ¿qué elemento se puede hacer en cualquier momento?', o: ['Fishtail', 'Split', 'Dos formas de propulsión con Eggbeater', 'Barracuda Bent Knee'], a: 2, x: 'Los elementos 1 a 5 van en el orden declarado; el 6 (propulsiones) en cualquier momento.', r: 'P8, 6.9.2.2' },
        { t: 'tf', q: 'En Masters, las integrantes de un dueto pueden ser de clubes distintos.', a: false, x: 'Deben representar al mismo Club.', r: 'P8, 6.4.6' }
      ]
    },
    {
      id: 'u15l2', title: 'El Ranking Mundial', min: 3,
      video: [
        { v: 'title', h: 'El Ranking Mundial', say: 'Último tema del reglamento: el Ranking Mundial, que sirve para el orden de salida.' },
        { v: 'bullets', h: '¿Para qué sirve? (Ap. 9)', items: ['Ordenar a atletas, duetos y equipos por su nivel', 'Definir el orden de salida', 'Ayudar a las federaciones a seleccionar', 'A futuro: criterio de clasificación'], say: 'El Ranking Mundial representa el nivel y la constancia de atletas, duetos y equipos. Sirve para definir el orden de salida, ayudar a las federaciones a elegir sus equipos, y en el futuro, para clasificar.' },
        { v: 'bullets', h: 'Cómo se calcula', items: ['Ventana de 24 meses', 'Cuentan las 2 mejores actuaciones', 'Los eventos más recientes valen más (hasta −25%)', 'Hay un ranking por cada evento'], say: 'Se calcula con los últimos veinticuatro meses, tomando las dos mejores actuaciones. Las competencias más recientes valen más: las viejas pierden hasta veinticinco por ciento. Y hay un ranking por cada evento.' },
        { v: 'table', h: 'Valor de cada competencia', rows: [['Tier 1: Olímpicos y Mundial', '100'], ['Tier 2: Copa del Mundo', '90'], ['Tier 3: Continentales', '60'], ['Mundial Junior y Youth', 'No cuentan']], say: 'Las competencias valen distinto: los Olímpicos y el Mundial, cien. La Copa del Mundo, noventa. Las continentales, sesenta. Y los mundiales Junior y Youth no cuentan para el ranking.' },
        { v: 'bullets', h: 'Detalles', items: ['Solo: el ranking es de la atleta', 'Dueto: de las dos atletas', 'Equipo: de la federación (1 por país)', 'DSQ, DNS o DNF: esa competencia no cuenta'], say: 'En solo, el ranking pertenece a la atleta. En dueto, a las dos atletas que lo forman. En equipo, a la federación, y solo hay un equipo por país. Y si alguien es descalificado o no se presenta, esa competencia no cuenta.' }
      ],
      quiz: [
        { t: 'num', q: '¿De cuántos meses es la ventana del Ranking Mundial?', a: 24, x: 'Se consideran los últimos 24 meses, con las 2 mejores actuaciones.', r: 'Ap. 9, 3.1' },
        { t: 'mc', q: '¿Cuántas actuaciones cuentan para el Ranking Mundial?', o: ['La mejor', 'Las 2 mejores', 'Las 3 mejores', 'Todas'], a: 1, x: 'Las 2 mejores dentro de los 24 meses.', r: 'Ap. 9, 3.1' },
        { t: 'match', q: 'Une cada competencia con su valor', p: [['Olímpicos / Mundial', '100'], ['Copa del Mundo', '90'], ['Continentales', '60']] },
        { t: 'tf', q: 'El Mundial Junior cuenta para el Ranking Mundial.', a: false, x: 'Los mundiales Junior y Youth no se consideran.', r: 'Ap. 9, 3.2' },
        { t: 'mc', q: 'En equipos, ¿a quién pertenece el ranking?', o: ['A las atletas', 'A la entrenadora', 'A la federación nacional', 'Al club'], a: 2, x: 'El ranking de equipo pertenece a la federación, sin importar quiénes lo integren; solo 1 por país.', r: 'Ap. 9, 2' }
      ]
    }
  ]
});
