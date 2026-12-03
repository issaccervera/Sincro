/* Unidad 11 — Rutinas Libres, Acrobática y Combinada (Apéndices 3, 4 y 5). */
SINCRO.units.push({
  id: 'u11', color: '#8E44AD', title: 'Libres, Acrobática y Combinada',
  desc: 'Qué elementos lleva cada rutina libre',
  lessons: [
    {
      id: 'u11l1', title: 'Rutinas Libres Senior/Junior', min: 4,
      video: [
        { v: 'title', h: 'Las Rutinas Libres', say: 'Las rutinas libres no tienen elementos técnicos, pero sí un número fijo de híbridos y acrobacias. Vamos a verlo.' },
        { v: 'table', h: 'Libres Senior/Junior (Ap. 3)', rows: [['Solo (M y H) · 2:10', '5 = 4 híbridos + 1 híbrido coreográfico'], ['Dueto mujeres · 2:25', '6 = 4 híbridos + 2 acros de pareja'], ['Dueto Mixto · 2:45', '7 = 3 híbridos + 1 coreográfico + 3 acros de pareja'], ['Equipo · 3:10', '8 = 5 híbridos + 3 acros de equipo']], say: 'Solo libre: cinco elementos, cuatro híbridos con dificultad y un híbrido coreográfico. Dueto libre de mujeres: seis, cuatro híbridos y dos acrobacias de pareja. Dueto mixto libre: siete, tres híbridos, uno coreográfico y tres acrobacias de pareja. Y equipo libre: ocho, cinco híbridos y tres acrobacias de equipo.' },
        { v: 'big', big: 'Híbrido coreográfico = DD 1.0', small: 'Choreography Hybrid: dificultad fija', say: 'El híbrido coreográfico tiene un grado de dificultad fijo de uno punto cero. Se califica su ejecución, pero no suma dificultad declarada.' },
        { v: 'bullets', h: 'Una habilidad de cada familia', items: ['Los híbridos deben incluir una declaración de cada familia', 'Thrust, Spin, Twist, Airborne, Flexibilidad, Conexión', 'En Solo: excepto Conexiones', 'Todas las atletas en la misma declaración (sin factorear)', 'Si falta → −8 de Elementos'], say: 'En toda rutina libre, los híbridos deben incluir una declaración de cada familia: thrust, spin, twist, airborne o peso aéreo, flexibilidad y conexiones. En solo se exceptúan las conexiones. En duetos y equipos, todas las atletas deben hacer esa habilidad en la misma declaración, sin factorear. Si falta una familia, son ocho puntos menos de elementos.' },
        { v: 'bullets', h: 'Acrobacias en libres', items: ['No repetir la misma acrobacia', 'Dueto y Mixto: no repetir el mismo código de pareja', 'Repetir → Marca Base'], say: 'Y en las acrobacias de rutinas libres no se puede repetir la misma acrobacia. En duetos, no se repite el mismo código de acrobacia de pareja. Si se repite, va a marca base.' }
      ],
      quiz: [
        { t: 'num', q: '¿Cuántos elementos lleva un Equipo Libre Senior?', a: 8, x: '5 híbridos + 3 acrobacias de equipo = 8.', r: 'Ap. 3' },
        { t: 'mc', q: '¿Qué DD tiene un Híbrido Coreográfico?', o: ['0.5', '1.0', '1.5', 'El que se declare'], a: 1, x: 'El Híbrido Coreográfico tiene DD fijo de 1.0.', r: 'Ap. 3' },
        { t: 'mc', q: '¿Cuántas acrobacias de pareja lleva un Dueto Mixto Libre Senior?', o: ['1', '2', '3', '4'], a: 2, x: 'Dueto Mixto Libre: 3 híbridos + 1 coreográfico + 3 acros de pareja = 7.', r: 'Ap. 3' },
        { t: 'match', q: 'Une cada rutina libre Senior con su número de elementos', p: [['Solo Libre', '5'], ['Dueto Libre', '6'], ['Dueto Mixto Libre', '7'], ['Equipo Libre', '8']] },
        { t: 'tf', q: 'En el Solo Libre se debe incluir una declaración de la familia de Conexiones.', a: false, x: 'En Solo se exceptúan las Conexiones.', r: 'Ap. 3; 6.11.9' },
        { t: 'mc', q: 'En un Dueto Libre, la habilidad que cubre una familia debe…', o: ['Hacerla solo una atleta', 'Hacerla ambas en la misma declaración (sin factorear)', 'Hacerla en cadencia obligatoria', 'Declararse dos veces'], a: 1, x: 'Todas las atletas de la rutina deben hacer esa habilidad en la misma declaración, sin factorear (puede ser en cadencia).', r: '6.12.10' }
      ]
    },
    {
      id: 'u11l2', title: '12U y Youth libres', min: 4,
      video: [
        { v: 'title', h: 'Rutinas libres 12U y Youth', say: 'Las categorías de doce y menores y Youth tienen sus propias tablas, y un tema muy importante: los límites de seguridad de las acrobacias.' },
        { v: 'table', h: '12U / Youth (Ap. 3)', rows: [['Solo Libre', '4 híbridos'], ['Dueto Libre', '4 híbridos + 1 acro de pareja'], ['Dueto Mixto Libre', '3 híbridos + 1 coreográfico + 2 acros de pareja'], ['Equipo Libre', '4 híbridos + 3 acros (con límite de seguridad)']], say: 'En doce y menores y Youth: solo libre, cuatro híbridos. Dueto libre, cuatro híbridos y una acrobacia de pareja. Dueto mixto libre, tres híbridos, uno coreográfico y dos acrobacias de pareja, con tres conexiones en superficie. Y equipo libre: cuatro híbridos y tres acrobacias con límite de seguridad.' },
        { v: 'table', h: 'Límite de seguridad (DD máximo con Marca Base)', rows: [['Grupo', 'Youth', '12U'], ['A', '2.7', '2.5'], ['B', '2.8', '2.6'], ['C', '2.8', '2.6'], ['P', '3.0', '2.8']], say: 'El límite de seguridad es la dificultad máxima de una acrobacia, incluyendo la marca base de cero punto cinco. En Youth: grupo A dos punto siete, B y C dos punto ocho, y P tres punto cero. En doce y menores es dos décimas menos: A dos punto cinco, B y C dos punto seis, y P dos punto ocho.' },
        { v: 'big', big: 'Se pasa del límite → Marca Base', small: 'Por cada acrobacia que exceda', say: 'Si una acrobacia se pasa del límite de seguridad, se le aplica marca base.' },
        { v: 'dolphin', h: 'Truco', items: ['Youth: 2.7 · 2.8 · 2.8 · 3.0', '12U: 0.2 menos en cada grupo', 'P siempre es el más alto'], say: 'Truco: Youth, dos siete, dos ocho, dos ocho, tres. Doce y menores, dos décimas menos en cada grupo. Y el grupo P, las plataformas, siempre tiene el límite más alto.' }
      ],
      quiz: [
        { t: 'mc', q: '¿Cuál es el límite de seguridad del Grupo A en YOUTH (incluida Marca Base)?', o: ['2.5', '2.7', '2.8', '3.0'], a: 1, x: 'Youth: A 2.7, B 2.8, C 2.8, P 3.0.', r: '6.14.12' },
        { t: 'mc', q: '¿Cuál es el límite de seguridad del Grupo P en 12U?', o: ['2.5', '2.6', '2.8', '3.0'], a: 2, x: '12U: A 2.5, B 2.6, C 2.6, P 2.8.', r: '6.14.13' },
        { t: 'tf', q: 'Los límites de seguridad incluyen la Marca Base de 0.5.', a: true, x: 'Todos los límites de DD son inclusivos de la Marca Base de 0.5.', r: '6.14.12' },
        { t: 'mc', q: 'Un Equipo Libre Youth declara una acrobacia del Grupo B con DD total 2.9. ¿Qué pasa?', o: ['Nada', '−2 puntos', 'Se le aplica Marca Base', 'Descalificación'], a: 2, x: 'Excede el límite del Grupo B en Youth (2.8): Marca Base.', r: '6.14.12' },
        { t: 'match', q: 'Une cada grupo con su límite YOUTH', p: [['Grupo A', '2.7'], ['Grupo B', '2.8'], ['Grupo P', '3.0']] },
        { t: 'num', q: '¿Cuántos híbridos lleva un Solo Libre 12U/Youth?', a: 4, x: 'Solo Libre 12U/Youth: 4 híbridos con DD, con una declaración de cada familia (excepto conexiones).', r: 'Ap. 3' }
      ]
    },
    {
      id: 'u11l3', title: 'Rutina Acrobática', min: 4,
      video: [
        { v: 'title', h: 'La Rutina Acrobática', say: 'La rutina acrobática es un evento de equipo hecho casi solo de acrobacias. Veamos sus reglas.' },
        { v: 'bullets', h: 'Senior y Junior (Ap. 4)', items: ['7 acrobacias', 'Una de cada grupo: A, B, C y P', '+ 3 de libre elección', 'Máximo 2 del mismo grupo', 'Sin repetir'], say: 'En Senior y Junior, la acrobática lleva siete acrobacias: una de cada grupo, A, B, C y P, más tres de libre elección. Máximo dos del mismo grupo, y sin repetir.' },
        { v: 'bullets', h: 'Youth', items: ['5 acrobacias, con límite de seguridad', 'Una de A, B y P (C es opcional)', '+ 2 de libre elección', 'Tiempo 2:30 (Ap. 3)'], say: 'En Youth son cinco acrobacias con límite de seguridad: una del grupo A, una del B y una del P, más dos libres. El grupo C es opcional.' },
        { v: 'bullets', h: 'Penalizaciones', items: ['Tercera del mismo grupo → Marca Base', 'Acrobacia repetida → Marca Base', 'No cumplir las 7 (o 5) → −8 de Elementos', 'Sin tema declarado → −8 de la rutina'], say: 'Si se hace una tercera acrobacia del mismo grupo, esa va a marca base. Si se repite una acrobacia, marca base. Si no se cumple el elemento requerido de las siete acrobacias, son ocho puntos de elementos. Y la rutina debe representar un tema declarado en la Coach Card: si no, ocho puntos de la rutina.' },
        { v: 'bullets', h: '¿Qué es una acrobacia?', items: ['Saltos, lanzamientos, levantamientos, pilas, plataformas', 'Hazañas gimnásticas espectaculares y/o arriesgadas', 'Casi siempre con ayuda de otras atletas', 'Inicio en orilla, agua o combinado'], say: 'Una acrobacia es un término general para saltos, lanzamientos, levantamientos, pilas y plataformas: hazañas gimnásticas espectaculares o arriesgadas, casi siempre logradas con ayuda de otras atletas.' }
      ],
      quiz: [
        { t: 'num', q: '¿Cuántas acrobacias lleva una Rutina Acrobática SENIOR?', a: 7, x: '7: una de cada grupo (A, B, C, P) + 3 libres; máximo 2 por grupo.', r: 'Ap. 4' },
        { t: 'num', q: '¿Cuántas acrobacias lleva una Rutina Acrobática YOUTH?', a: 5, x: '5: una de A, B y P + 2 libres; C es opcional.', r: '6.15.12.1' },
        { t: 'mc', q: 'En la Acrobática Senior, ¿cuántas acrobacias como máximo puede haber del mismo grupo?', o: ['1', '2', '3', 'Sin límite'], a: 1, x: 'Máximo 2 del mismo grupo; una tercera va a Marca Base.', r: '6.15.10.1' },
        { t: 'mc', q: 'En la Acrobática Youth, ¿qué grupo es opcional?', o: ['A', 'B', 'C', 'P'], a: 2, x: 'En Youth el Grupo C es opcional.', r: '6.15.12.1' },
        { t: 'mc', q: 'Un equipo hace 3 acrobacias del Grupo B en su Acrobática. ¿Qué pasa con la tercera?', o: ['Nada', 'Va a Marca Base', '−8 de Elementos', 'Descalificación'], a: 1, x: 'La tercera del mismo grupo va a Marca Base (Req. General #4).', r: '6.15.10.1' },
        { t: 'tf', q: 'La Rutina Acrobática debe representar un tema que se declara en la Coach Card.', a: true, x: 'Requisito General #6; si no se declara: −8 de la rutina.', r: '6.15.11' }
      ]
    },
    {
      id: 'u11l4', title: 'Combinada Libre', min: 4,
      video: [
        { v: 'title', h: 'La Combinada Libre', say: 'La combinada libre, Open Free Combination, es una rutina por partes: solos, duetos y equipo en una misma rutina. Hoy es para doce y menores.' },
        { v: 'bullets', h: 'Requisitos generales (Ap. 5)', items: ['4 a 10 atletas', 'Inicio en orilla, agua o ambos', 'Las partes siguientes empiezan en el agua', 'Cada parte empieza muy cerca de la anterior', 'Tema declarado en la Coach Card'], say: 'Lleva de cuatro a diez atletas. Puede empezar en la orilla, en el agua o combinado, pero todas las partes siguientes empiezan en el agua, y cada parte nueva empieza muy cerca de la anterior. Debe tener un tema declarado. Violar estos requisitos cuesta ocho puntos de la rutina.' },
        { v: 'bullets', h: 'Elemento #1', items: ['Al menos 2 partes con MENOS de 3 atletas', 'Al menos 2 partes con TODAS las atletas', 'Violación → −2 de Elementos'], say: 'Elemento uno: al menos dos partes con menos de tres atletas, y al menos dos partes con todas las atletas. Cada violación, dos puntos de elementos.' },
        { v: 'bullets', h: '12U (Ap. 5, Elemento #3)', items: ['3 acros de equipo con límite de seguridad', '1 híbrido de solo y 1 de dueto con DD', 'Híbridos de equipo con DD (mínimo 4 atletas)', '1 híbrido coreográfico de equipo (DD 1.0, mín. 4)', 'Las partes no pueden ser simultáneas'], say: 'En doce y menores lleva: tres acrobacias de equipo con límite de seguridad, un híbrido de solo y uno de dueto con dificultad, híbridos de equipo con dificultad hechos con mínimo cuatro atletas, y un híbrido coreográfico de equipo con dificultad uno, también con mínimo cuatro. Y las partes no pueden pasar al mismo tiempo: por ejemplo, no puede empezar el solo mientras está la acrobacia.' },
        { v: 'bullets', h: 'Detalles', items: ['Tiempo: 3:00 (art. 10.4) — el Ap. 3 dice 2:45', 'La familia de cada híbrido se puede cubrir entre solo, dueto y equipo', 'Equipo de 6 que hace híbrido con 4 → factor 0.5', 'Ojo: Ap. 3 dice 1 híbrido de equipo; Ap. 5 dice 2'], say: 'Detalles: aquí, la regla de una habilidad de cada familia se puede cubrir sumando el solo, el dueto y los híbridos de equipo. Si un equipo de seis hace un híbrido de equipo con solo cuatro, lo declarado se factorea por cero punto cinco. Y cuidado: el reglamento tiene diferencias entre apéndices en el tiempo y en el número de híbridos de equipo; confirma con tu curso cuál te van a preguntar.' }
      ],
      quiz: [
        { t: 'mc', q: '¿Cuántas atletas puede tener una Combinada Libre?', o: ['4 a 8', '4 a 10', '6 a 10', '8 a 10'], a: 1, x: 'De 4 a 10 atletas, máximo 2 hombres.', r: '6.1.3' },
        { t: 'mc', q: 'En la Combinada Libre, ¿cuántas partes deben tener menos de 3 atletas como mínimo?', o: ['1', '2', '3', '4'], a: 1, x: 'Al menos 2 partes con menos de 3 atletas y al menos 2 partes con todas.', r: 'Ap. 5, Elem. 1' },
        { t: 'tf', q: 'En la Combinada Libre, todas las partes después de la primera deben empezar en el agua.', a: true, x: 'Requisito General #3; violarlo: −8 de la rutina.', r: '6.16.10.2' },
        { t: 'mc', q: 'En la Combinada 12U, ¿cuántas acrobacias de equipo se requieren?', o: ['2', '3', '4', '5'], a: 1, x: '12U: 3 acrobacias de equipo con límite de seguridad.', r: '6.16.13.1' },
        { t: 'mc', q: 'El híbrido coreográfico de equipo en la Combinada debe hacerse con…', o: ['Todas las atletas', 'Mínimo 4 atletas', 'Mínimo 2 atletas', 'Solo 3 atletas'], a: 1, x: 'Mínimo 4 atletas; DD fijo de 1.0.', r: '6.16.13.5' },
        { t: 'mc', q: 'Un equipo de 6 en la Combinada hace un híbrido de equipo con solo 4 atletas. ¿Qué factor se aplica?', o: ['Ninguno', '0.5', '0.3', '0.8'], a: 1, x: 'Ejemplo del Apéndice 6: con 4 de 6 atletas, lo declarado se multiplica por 0.5.', r: 'Ap. 6, 5e' }
      ]
    }
  ]
});
