/* Unidad 8 — Movimientos Básicos (Apéndice 1A, BM). */
SINCRO.units.push({
  id: 'u08', color: '#3D9970', title: 'Movimientos básicos',
  desc: 'Thrust, giros, twists y sus tolerancias',
  lessons: [
    {
      id: 'u08l1', title: 'Ballet Leg, Catalina y Walkouts', min: 4,
      video: [
        { v: 'title', h: 'Movimientos básicos I', say: 'Ahora los movimientos básicos, que son los que unen las posiciones. Empezamos por los de superficie.' },
        { v: 'img', img: 'm01_ballet_leg', h: 'BM 1 · Asumir un Ballet Leg', cap: 'De Back Layout, el pie sube por dentro de la pierna extendida a Bent Knee, y se estira sin mover el muslo.', say: 'Movimiento uno, asumir un ballet leg: desde back layout, el pie se desliza por dentro de la pierna extendida hasta bent knee, y luego se estira sin mover el muslo. Existe también el ballet leg recto, donde la pierna sube estirada directamente.' },
        { v: 'img', img: 'm03_front_pike', h: 'BM 3 · Asumir Front Pike', cap: 'De Front Layout, el tronco baja; glúteos, piernas y pies viajan por la superficie hasta que la cadera ocupa el lugar de la cabeza.', say: 'Movimiento tres, asumir un front pike: desde front layout con la cara en el agua, el tronco baja, y glúteos, piernas y pies viajan por la superficie hasta que la cadera ocupa el lugar donde empezó la cabeza.' },
        { v: 'bullets', h: 'Catalina (BM 7 y 8)', items: ['Catalina: de Ballet Leg a Fishtail rotando', 'Cabeza, hombros y tronco inician la rotación', 'La pierna vertical se mantiene vertical', 'El pie horizontal se mantiene en la superficie', 'Catalina Reverse: de Fishtail a Ballet Leg'], say: 'La Catalina va de ballet leg a fishtail con una rotación del cuerpo. Cabeza, hombros y tronco empiezan a rotar en la superficie y bajan sin movimiento lateral. La pierna vertical se queda vertical, y el pie de la pierna horizontal se queda en la superficie todo el tiempo. La Catalina reversa hace lo contrario: de fishtail a ballet leg.' },
        { v: 'bullets', h: 'Walkouts y Ariana', items: ['Walkout Front: la pierna de adelante hace un arco de 180° → Surface Arch → Back Layout', 'Walkout Back: la pierna de atrás hace el arco → Front Pike → Front Layout', 'Ariana (BM 16): desde Split, la cadera rota 180°'], say: 'Los walkouts empiezan en split, con la cadera quieta, y una pierna hace un arco de ciento ochenta grados sobre la superficie. En el walkout front se levanta la pierna de adelante y se termina en back layout. En el walkout back, la de atrás y se termina en front layout. Y la rotación Ariana: desde split, manteniendo las piernas en la superficie, la cadera rota ciento ochenta grados.' }
      ],
      quiz: [
        { t: 'mc', q: 'En una Catalina, ¿de qué posición a qué posición se va?', o: ['De Fishtail a Ballet Leg', 'De Ballet Leg a Fishtail', 'De Vertical a Split', 'De Front Pike a Vertical'], a: 1, x: 'Catalina: de Ballet Leg a Fishtail. Catalina Reverse: de Fishtail a Ballet Leg.', r: 'Ap. 1A, BM7' },
        { t: 'tf', q: 'Durante la Catalina, el pie de la pierna horizontal se queda en la superficie todo el tiempo.', a: true, x: 'Y la pierna vertical se mantiene perpendicular a la superficie.', r: 'Ap. 1A, BM7' },
        { t: 'mc', q: 'La rotación Ariana se hace desde la posición…', o: ['Vertical', 'Split', 'Ballet Leg', 'Front Pike'], a: 1, x: 'Ariana: desde Split, la cadera rota 180° manteniendo las piernas en la superficie.', r: 'Ap. 1A, BM16' },
        { t: 'mc', q: 'En un Walkout Front, ¿qué pierna hace el arco?', o: ['La de atrás', 'La de adelante', 'Las dos', 'Ninguna'], a: 1, x: 'Walkout Front: la pierna de adelante hace un arco de 180°. Walkout Back: la de atrás.', r: 'Ap. 1A, BM6' },
        { t: 'img', img: 'm01_ballet_leg', q: '¿Qué movimiento muestra la secuencia?', o: ['Bajar un Ballet Leg', 'Asumir un Ballet Leg', 'Catalina', 'Thrust'], a: 1, x: 'BM 1: de Back Layout, se dobla a Bent Knee y se estira a Ballet Leg sin mover el muslo.', r: 'Ap. 1A, BM1' },
        { t: 'order', q: 'Ordena los pasos para ASUMIR un Ballet Leg', o: ['Back Layout', 'El pie sube por dentro de la pierna extendida', 'Bent Knee Back Layout', 'Se estira la pierna sin mover el muslo'], x: 'Así se describe el BM 1.', r: 'Ap. 1A, BM1' }
      ]
    },
    {
      id: 'u08l2', title: 'Thrust, Rocket Split y Catch', min: 4,
      video: [
        { v: 'title', h: 'Movimientos básicos II: el Thrust', say: 'Ahora los movimientos explosivos: el thrust y sus parientes.' },
        { v: 'img', img: 'm09_thrust', h: 'BM 9 · Thrust', cap: 'Desde Back Pike sumergido, con las piernas perpendiculares, piernas y cadera suben rápido mientras el cuerpo se desenrolla a Vertical. ¡Máxima altura!', say: 'El thrust: desde un back pike sumergido con las piernas perpendiculares a la superficie, las piernas y la cadera suben rápidamente mientras el cuerpo se desenrolla a la posición vertical. Se busca la máxima altura.' },
        { v: 'table', h: 'Tolerancia del Thrust', rows: [['Hasta 15° fuera de vertical', 'Sin deducción'], ['16° – 30° (pequeña)', '−0.2'], ['31° – 45° (obvia)', '−0.5'], ['Más de 45° (mayor)', '−1.0']], say: 'El thrust tiene una tolerancia especial: las piernas pueden desviarse hasta quince grados de la vertical sin problema. De dieciséis a treinta grados es una desviación pequeña que resta cero punto dos. De treinta y uno a cuarenta y cinco, obvia, resta cero punto cinco. Y más de cuarenta y cinco, mayor, resta uno.' },
        { v: 'img', img: 'm10_vdescent', h: 'BM 10 · Vertical Descent', cap: 'Manteniendo la Vertical, el cuerpo baja por su eje largo hasta que se hunden los dedos de los pies.', say: 'El descenso vertical: manteniendo la posición vertical, el cuerpo baja por su eje longitudinal hasta que los dedos de los pies se sumergen.' },
        { v: 'bullets', h: 'Rocket Split y Catch', items: ['Rocket Split: Thrust → split aéreo rápido → se juntan → descenso', 'El descenso va al mismo tempo que el Thrust', 'Catch: tras el split aéreo, pausa en Vertical máxima', '…al menos 1 segundo de control'], say: 'El rocket split: se hace un thrust, a máxima altura las piernas se abren rápido a split aéreo y se vuelven a juntar en vertical, seguido de un descenso vertical al mismo tempo que el thrust. Y el catch, que es nuevo: después del split aéreo, el movimiento se detiene en la vertical máxima, con una pausa de control de al menos un segundo.' }
      ],
      quiz: [
        { t: 'mc', q: '¿Desde qué posición se ejecuta el Thrust?', o: ['Front Pike en superficie', 'Back Pike sumergido con piernas perpendiculares', 'Tuck', 'Vertical'], a: 1, x: 'Thrust: desde un Back Pike sumergido con las piernas perpendiculares a la superficie.', r: 'Ap. 1A, BM9' },
        { t: 'mc', q: 'En un Thrust, las piernas se desvían 25° de la vertical. ¿Cuánto se deduce?', o: ['Nada', '0.2', '0.5', '1.0'], a: 1, x: '16°–30° es desviación pequeña: −0.2. Hasta 15° no hay deducción.', r: 'Ap. 1A, BM9' },
        { t: 'mc', q: 'En un Thrust, las piernas se desvían 40° de la vertical. ¿Cuánto se deduce?', o: ['0.2', '0.5', '1.0', 'Nada'], a: 1, x: '31°–45° es desviación obvia: −0.5.', r: 'Ap. 1A, BM9' },
        { t: 'num', q: '¿Cuántos grados se pueden desviar las piernas en un Thrust SIN deducción?', a: 15, unit: '°', x: 'La tolerancia del Thrust permite hasta 15° adicionales fuera de la vertical.', r: 'Ap. 1A, BM9' },
        { t: 'num', q: '¿Cuántos segundos como mínimo dura la pausa de un Catch?', a: 1, unit: 's', x: 'El Catch demuestra control con una pausa de al menos 1 segundo en la vertical máxima.', r: 'Ap. 1A, BM19' },
        { t: 'tf', q: 'En el Rocket Split, el descenso vertical se hace al mismo tempo que el Thrust.', a: true, x: 'Así lo indica la descripción del BM 11.', r: 'Ap. 1A, BM11' },
        { t: 'mc', q: '¿Hasta dónde baja un Vertical Descent?', o: ['Hasta las rodillas', 'Hasta que se sumergen los dedos de los pies', 'Hasta los tobillos', 'Hasta la cadera'], a: 1, x: 'Hasta que los dedos de los pies quedan sumergidos.', r: 'Ap. 1A, BM10' }
      ]
    },
    {
      id: 'u08l3', title: 'Twists y Spins', min: 5,
      video: [
        { v: 'title', h: 'Twists y Spins', say: 'Y la última de movimientos: los twists y los spins. Aquí hay muchos números de tolerancia que preguntan.' },
        { v: 'img', img: 'm12_twist', h: 'BM 12 · Twist', cap: 'Rotación a altura SOSTENIDA, sobre el eje largo.', say: 'Un twist es una rotación a altura sostenida: el cuerpo no sube ni baja, y se queda sobre su eje longitudinal.' },
        { v: 'table', h: 'Tipos de Twist', rows: [['Half Twist', '180°'], ['Full Twist', '360°'], ['Twirl', '180° RÁPIDO'], ['Tolerancia', '¼ de menos o de más']], say: 'Half twist, medio giro: ciento ochenta grados. Full twist: trescientos sesenta. Y twirl es un giro rápido de ciento ochenta. La tolerancia para todos es de un cuarto de giro de menos o de más.' },
        { v: 'img', img: 'm13_spin', h: 'BM 13 · Spin', cap: 'Rotación en Vertical que DESCIENDE (o asciende). Termina con descenso vertical al mismo tempo.', say: 'Un spin es una rotación en vertical mientras se baja o se sube. El spin que desciende empieza a la altura de la vertical y termina cuando los tobillos llegan a la superficie, seguido de un descenso vertical al mismo tempo.' },
        { v: 'bullets', h: 'Tipos de Spin', items: ['180° y 360°: descendentes', 'Continuous Spin: rápido 360°–1440°, sigue hasta sumergirse', 'Spin Up: ascendente (desde tobillos hasta entre rodilla y cadera)', 'Combined: baja ≥360° y sube lo mismo, sin pausa, misma dirección'], say: 'Spins descendentes de ciento ochenta y trescientos sesenta. El continuous spin es un giro rápido de una a cuatro vueltas, que termina cuando los tobillos llegan a la superficie y sigue hasta sumergirse. El spin up asciende desde los tobillos hasta que el agua queda entre rodillas y cadera. Y el combined spin baja al menos trescientos sesenta y sube lo mismo, sin pausa y en la misma dirección.' },
        { v: 'table', h: 'Tolerancias de Spin', rows: [['Continuous Spin', '± 180°'], ['Otros spins (180°, 360°, Spin Up, Twist Spin…)', '± ¼'], ['Combined Spin', 'SIN tolerancia']], say: 'Tolerancias: en el continuous spin, hasta ciento ochenta grados de menos o de más. En los demás spins, un cuarto. Y el combined spin no tiene tolerancia.' },
        { v: 'bullets', h: 'Helicopter y Fouetté', items: ['Helicopter: de Fishtail, la pierna horizontal se junta a Vertical mientras gira descendiendo', 'Fouetté: de Fishtail, rotación rápida de 180°, la pierna se dobla a Bent Knee y se re-extiende a Fishtail'], say: 'Y dos más: el helicopter, que desde fishtail junta la pierna horizontal a la vertical mientras gira descendiendo. Y el fouetté, una rotación rápida de ciento ochenta grados desde fishtail, donde la pierna de adelante se dobla a bent knee y se vuelve a extender a fishtail.' }
      ],
      quiz: [
        { t: 'mc', q: '¿Qué es un Twirl?', o: ['Un spin descendente de 360°', 'Un twist RÁPIDO de 180°', 'Un twist de 360°', 'Un giro en superficie'], a: 1, x: 'Twirl: un twist rápido de 180°.', r: 'Ap. 1A, BM12' },
        { t: 'mc', q: '¿Cuál es la diferencia principal entre Twist y Spin?', o: ['El twist es más rápido', 'El twist es a altura sostenida; el spin sube o baja', 'El spin es en superficie', 'No hay diferencia'], a: 1, x: 'Twist: rotación a altura sostenida. Spin: rotación en vertical que desciende o asciende.', r: 'Ap. 1A, BM12-13' },
        { t: 'mc', q: '¿Cuál es la tolerancia de un Continuous Spin?', o: ['¼ de giro', '180° de menos o de más', 'No tiene', '90°'], a: 1, x: 'Continuous Spin: hasta 180° de menos o de más.', r: 'Ap. 1A, BM13' },
        { t: 'tf', q: 'El Combined Spin tiene una tolerancia de ¼ de giro.', a: false, x: 'No hay tolerancia para el Combined Spin.', r: 'Ap. 1A, BM13' },
        { t: 'mc', q: 'Un Full Twist es una rotación de…', o: ['180°', '360°', '540°', '720°'], a: 1, x: 'Half Twist 180°, Full Twist 360°.', r: 'Ap. 1A, BM12' },
        { t: 'mc', q: 'En un Spin Up (ascendente), ¿hasta dónde se sube?', o: ['Hasta los tobillos', 'Hasta que el agua queda entre rodillas y cadera', 'Hasta la cintura', 'Hasta las rodillas'], a: 1, x: 'Empieza con el agua en los tobillos y sube hasta que el nivel del agua queda entre rodillas y cadera.', r: 'Ap. 1A, BM13' },
        { t: 'match', q: 'Une cada movimiento con su tolerancia', p: [['Twist / Twirl', '¼ de giro'], ['Continuous Spin', '180°'], ['Combined Spin', 'Sin tolerancia']] },
        { t: 'tf', q: 'En el Combined Spin, la parte que sube va en la misma dirección que la que baja.', a: true, x: 'Desciende al menos 360° y, sin pausa, asciende lo mismo en la misma dirección, hasta la altura donde empezó.', r: 'Ap. 1A, BM13g' }
      ]
    }
  ]
});
