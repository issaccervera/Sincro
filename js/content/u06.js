/* Unidad 6 — Sincronización (Apéndice 8). */
SINCRO.units.push({
  id: 'u06', color: '#1B998B', title: 'Errores de sincronía',
  desc: 'Pequeño, obvio y mayor: cómo se cuentan',
  lessons: [
    {
      id: 'u06l1', title: 'Pequeño, obvio y mayor', min: 4,
      video: [
        { v: 'title', h: 'Los errores de sincronía', say: 'Hoy vamos con los errores de sincronía. Son los que cuentan los dos Controladores de Sincronización en duetos y equipos.' },
        { v: 'big', big: 'Sincronía', small: 'Precisión de los movimientos al unísono, al mismo tiempo', say: 'Sincronía es la precisión de los movimientos al unísono: que las acciones pasen exactamente al mismo tiempo.' },
        { v: 'table', h: 'Tipos de error (Ap. 8)', rows: [['Pequeño (Small)', '−0.1'], ['Obvio (Obvious)', '−0.5'], ['Mayor (Major)', '−3.0']], say: 'Hay tres tipos: pequeño, que resta cero punto uno; obvio, que resta cero punto cinco; y mayor, que resta tres puntos.' },
        { v: 'bullets', h: '¿Cómo distinguirlos?', items: ['Pequeño: ligera diferencia de tiempo; parece un solo movimiento', 'Obvio: parecen dos movimientos, uno después del otro', 'Mayor: se altera el contenido; a una atleta le falta un movimiento'], say: 'Pequeño: una ligera diferencia de tiempo que no llega a parecer dos movimientos, pero rompe la imagen perfecta. Obvio: se ve como dos movimientos, uno después del otro. Mayor: se altera el contenido de la rutina, porque una o más atletas no hacen un movimiento. Aunque sea una sola brazada que falte, ya es mayor.' },
        { v: 'bullets', h: 'NO es error mayor…', items: ['Acomodarse la pinza de nariz', 'Acomodar el tocado o el traje'], say: 'Pero no cuenta como error mayor agregar un movimiento para acomodarse la pinza de la nariz, el tocado o el traje de baño.' },
        { v: 'bullets', h: 'Dónde se restan', items: ['Se restan de la calificación de ELEMENTOS', 'Pueden dejarla en cero…', '…pero nunca en negativo'], say: 'La suma de los errores de sincronía se resta de la calificación de elementos. Puede llegar a dejarla en cero, pero nunca en negativo.' },
        { v: 'dolphin', h: 'Ojo con la velocidad', items: ['Rutinas rápidas: más fácil que un error se vea Obvio', 'Rutinas lentas: se necesita más diferencia para Obvio'], say: 'Un detalle: en rutinas muy rápidas, como de cuatro movimientos por segundo, es más fácil que un error se vea obvio. En rutinas lentas, de un movimiento por segundo, se necesita casi un segundo de diferencia para que parezcan dos movimientos.' }
      ],
      quiz: [
        { t: 'match', q: 'Une cada tipo de error con su descuento', p: [['Pequeño', '0.1'], ['Obvio', '0.5'], ['Mayor', '3.0']] },
        { t: 'mc', q: 'Una atleta del equipo se olvida de hacer una brazada que las demás sí hacen. ¿Qué error es?', o: ['Pequeño', 'Obvio', 'Mayor', 'No es error'], a: 2, x: 'Cualquier movimiento que falte altera el contenido: es error Mayor (3.0), aunque sea una sola brazada.', r: 'Ap. 8, 1.1' },
        { t: 'mc', q: 'Dos atletas levantan la pierna y se ve claramente que una lo hace después de la otra. ¿Qué error es?', o: ['Pequeño', 'Obvio', 'Mayor', 'Ninguno'], a: 1, x: 'Si se ve como dos movimientos, uno tras otro, es Obvio (0.5).', r: 'Ap. 8, 1.1' },
        { t: 'tf', q: 'Si una atleta agrega un movimiento para acomodarse la pinza de la nariz, es error mayor.', a: false, x: 'Acomodarse la pinza, el tocado o el traje NO es error mayor.', r: 'Ap. 8, 1.1' },
        { t: 'mc', q: '¿De qué calificación se restan los errores de sincronía?', o: ['Impresión Artística', 'Elementos', 'Del total final', 'Desempeño'], a: 1, x: 'Se restan de Elementos, y pueden dejarla en cero pero no en negativo.', r: '6.8.14' },
        { t: 'tf', q: 'Los errores de sincronía pueden dejar la calificación de Elementos en números negativos.', a: false, x: 'La deducción máxima puede dejar Elementos en 0, nunca en negativo.', r: '6.8.14.2' },
        { t: 'mc', q: 'Una diferencia de tiempo muy ligera que no parece dos movimientos, pero rompe la imagen perfecta, es…', o: ['Pequeño', 'Obvio', 'Mayor', 'No se cuenta'], a: 0, x: 'Es la definición de error Pequeño (0.1).', r: 'Ap. 8, 1.1' }
      ]
    },
    {
      id: 'u06l2', title: 'Cómo se cuentan', min: 4,
      video: [
        { v: 'title', h: '¿Cómo se cuentan los errores?', say: 'Ya sabes los tipos de error. Ahora, ¿cómo se cuentan y cómo se calcula el descuento?' },
        { v: 'bullets', h: 'Reglas del conteo', items: ['Se empieza a contar cuando empieza la música', 'No hay límite de errores', 'Uno cada ~0.5 segundos como máximo', 'Cada giro de 180° = 1 movimiento'], say: 'Se empieza a contar cuando empieza la música. No hay límite: se cuentan todos los que se vean. Por el sistema, se puede registrar más o menos uno cada medio segundo. Y cada giro de ciento ochenta grados cuenta como un movimiento.' },
        { v: 'big', big: 'Spin 720° = hasta 4 errores', small: 'Un desfase durante todo el giro', say: 'Por eso, si en un giro de setecientos veinte grados las atletas van desfasadas de principio a fin, se pueden acumular hasta cuatro errores, pequeños u obvios.' },
        { v: 'calc', h: 'Ejemplo (Ap. 8, Rutina A)', lines: ['STC-1: 14 pequeños · 3 obvios · 0 mayores', 'STC-2: 16 pequeños · 4 obvios · 0 mayores', 'Promedio: 15 pequeños · 3.5 obvios', '15 × 0.1 = 1.5    3.5 × 0.5 = 1.75', 'Total a restar: 3.25'], say: 'Veamos el ejemplo del reglamento. La controladora uno cuenta catorce pequeños y tres obvios. La dos cuenta dieciséis pequeños y cuatro obvios. Se promedia: quince pequeños y tres punto cinco obvios. Quince por cero punto uno es uno punto cinco. Tres punto cinco por cero punto cinco es uno punto setenta y cinco. En total se restan tres punto veinticinco de elementos.' },
        { v: 'bullets', h: 'El aparato', items: ['Verde = pequeño', 'Amarillo = obvio', 'Rojo = mayor', 'Sin aparato: papel y lápiz con 3 columnas'], say: 'Cada controladora usa una tableta o un aparato con tres botones: verde para pequeño, amarillo para obvio, y rojo para mayor. Si no hay aparato, se usa papel y lápiz con tres columnas.' },
        { v: 'bullets', h: 'Casos especiales', items: ['Acciones en espejo en rutina libre: si están a tiempo, no hay error', 'Dueto Mixto: mucha asincronía intencional', 'Libre y Acrobática: no contar lo que es intencional', 'Combinada: atender la parte que termina y luego la que empieza'], say: 'Casos especiales: en rutinas libres, las acciones en espejo bien sincronizadas no son error. El dueto mixto tiene muchas acciones desfasadas a propósito, sobre todo en transiciones. En libre y acrobática no se cuentan las secuencias desfasadas intencionales. Y en la combinada, cuando una parte termina y otra empieza, primero se atiende la que termina y luego la que empieza.' }
      ],
      quiz: [
        { t: 'num', q: 'STC-1 cuenta 10 pequeños y 2 obvios. STC-2 cuenta 12 pequeños y 2 obvios. ¿Cuánto se resta?', a: 2.1, tol: 0.001, x: 'Promedio: 11 pequeños y 2 obvios. 11 × 0.1 = 1.1 y 2 × 0.5 = 1.0. Total: 2.1.', r: 'Ap. 8, 1.3' },
        { t: 'num', q: 'Durante un spin de 720° dos atletas van desfasadas todo el giro. ¿Cuántos errores como máximo se pueden contar?', a: 4, x: 'Cada 180° es un movimiento: 720 ÷ 180 = 4 errores (pequeños u obvios).', r: 'Ap. 8, 1.1' },
        { t: 'mc', q: '¿Cuándo empiezan a contar errores los Controladores de Sincronización?', o: ['Al empezar la caminata', 'Cuando empieza la música', 'Cuando la primera atleta entra al agua', 'Desde el primer híbrido'], a: 1, x: 'Empiezan a contar acciones desiguales cuando comienza el acompañamiento musical.', r: 'Ap. 8, 1.1' },
        { t: 'match', q: 'Une cada botón con su error', p: [['Verde', 'Pequeño'], ['Amarillo', 'Obvio'], ['Rojo', 'Mayor']] },
        { t: 'tf', q: 'Hay un límite máximo de errores de sincronía que se pueden contar en una rutina.', a: false, x: 'No hay límite: se cuentan todos los observados (uno cada ~0.5 s como máximo por el sistema).', r: 'Ap. 8, 1.1' },
        { t: 'mc', q: '¿En qué rutinas opera el panel de sincronización?', o: ['En todas, incluidos solos', 'Solo en duetos y equipos (incluidas Combinada y Acrobática)', 'Solo en técnicas', 'Solo en finales'], a: 1, x: 'Opera en duetos y equipos: Equipo Técnica, Libre, Combinada y Acrobática, y duetos. No en solos.', r: 'Ap. 8' },
        { t: 'tf', q: 'En una rutina libre, unas acciones en espejo bien sincronizadas no son error.', a: true, x: 'Pueden ser coreografía. Solo sería error si se nota que es una falla de ejecución.', r: 'Ap. 8' }
      ]
    }
  ]
});
