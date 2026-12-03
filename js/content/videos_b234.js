/* Bloques 2, 3 y 4 (unidades 5-16) — videos visuales con ritmo: escenas cortas, fotos reales, mini-clips, dibujos oficiales y tarjetas. */
(function () {
  const V = {
    /* ---------- Unidad 5 · Penalizaciones ---------- */
    u05l1: [
      { v: 'title', h: 'Las de 8 puntos', mood: 'wow', say: 'Las penalizaciones grandes: ocho puntos. Hay que saber cuánto y de dónde se resta.' },
      { v: 'ill', ill: 'board', h: 'Se resta de un lugar preciso', say: 'Cada penalización se resta de un lugar: de la rutina, de elementos, de impresión artística o del total.' },
      { v: 'icons', h: '−8 de la RUTINA', cards: [{ p: 'clock', t: 'Walk-on pasada de tiempo', c: '#FF9600' }, { p: 'swimmer', t: 'más de 10 s en la orilla', c: '#FF86C0' }, { p: 'clock', t: 'tiempo fuera de ± 5 s', c: '#FF4B4B' }, { p: 'card', t: 'sin tema en la Coach Card', c: '#1CB0F6' }], say: 'Menos ocho a la rutina: caminata pasada de tiempo, más de diez segundos en la orilla, tiempo fuera de tolerancia, o no declarar el tema.' },
      { v: 'vs', h: 'El fondo de la alberca', left: { p: 'cross', t: '−8 rutina', items: ['para impulsarse', 'para ayudar a otra'], c: '#FF4B4B' }, right: { p: 'check', t: 'Sin castigo', items: ['si fue para protegerse de un golpe'], c: '#58CC02' }, say: 'Usar el fondo para impulsarse o ayudar a otra: ocho puntos. Pero si fue para protegerse de un golpe, no hay penalización.' },
      { v: 'icons', h: '−8 de ELEMENTOS', cards: [{ p: 'star', t: 'Free Routine sin una familia de Hybrid', c: '#CE82FF' }, { p: 'card', t: 'falta un requisito de la Technical Routine', c: '#1CB0F6' }, { p: 'team', t: 'Acrobatic sin sus 7 acros', c: '#FF9600' }], say: 'Y menos ocho a elementos: rutina libre sin una familia de híbridos, técnica sin un requisito adicional, o acrobática sin sus siete acrobacias.' },
      { v: 'dolphin', h: 'Ojo', items: ['En Solo, la familia de Conexiones no se exige'], joke: '¿Con quién se va a conectar? ¿Con el árbitro?', say: 'Ojo: en solo no se exige la familia de conexiones. ¿Con quién se conecta, con el árbitro?' }
    ],
    u05l2: [
      { v: 'title', h: 'Las de 2 puntos', say: 'Ahora las de dos puntos: más chiquitas, pero hay que saber de dónde salen.' },
      { v: 'icons', h: '−2 puntos', cards: [{ p: 'flag', b: 'rutina', t: 'nueva salida', c: '#FF9600' }, { p: 'star', b: 'elementos', t: 'cada elemento de más', c: '#CE82FF' }, { p: 'team', b: 'total', t: 'cada atleta menos de 8', c: '#1CB0F6' }], say: 'Nueva salida: dos de la rutina. Cada elemento de más: dos de elementos. Cada atleta que falte para ocho: dos del total.' },
      { v: 'clip', yt: 'X1vEmcb0w5w', h: 'Equipo y Dueto Technical', tag: 'todo al mismo tiempo y hacia el mismo lado', say: 'En técnica de equipo y dueto de mujeres, todo va al mismo tiempo y viendo hacia el mismo lado. Cada violación: dos de elementos.' },
      { v: 'clip', yt: 'Qbm-SXxzsSU', h: 'Mixed Duet Technical', tag: 'solo los TRE van iguales', say: 'En el dueto mixto técnico, solo los elementos técnicos tienen que ir iguales. Lo demás puede ser libre.' },
      { v: 'icons', h: 'Más de 2 puntos', cards: [{ p: 'pool', t: 'Team Technical: más de 1 círculo', c: '#1CB0F6' }, { p: 'mixed', b: 'Impresión', t: 'Mixed Duet Free: falta una SuCon', c: '#CE82FF' }], say: 'Equipo técnico con más de un círculo: dos de elementos. Y en dueto mixto libre, si falta una conexión en superficie, dos de impresión artística. Es la única de ahí.' }
    ],
    u05l3: [
      { v: 'title', h: 'Cero, Base Mark y descalificación', mood: 'think', say: 'Tres consecuencias distintas: valer cero, bajar a Marca Base o quedar descalificada.' },
      { v: 'vs', h: '¿Cero o Base Mark?', left: { p: 'cross', t: 'DD = 0', items: ['TRE incompleto o mal hecho', 'TRE fuera de orden'], c: '#FF4B4B' }, right: { p: 'minus', t: 'Base Mark', items: ['Hybrid o acro distinto a lo declarado'], c: '#FF9600' }, say: 'Un elemento técnico mal hecho o fuera de orden vale cero. Un híbrido o una acrobacia distintos a lo declarado bajan a Marca Base.' },
      { v: 'icons', h: '¿Cuánto vale la Base Mark?', cards: [{ n: '0.5', t: 'Hybrid', c: '#CE82FF' }, { n: '0.5', t: 'acro de equipo', c: '#FF9600' }, { n: '0.1', t: 'acro de pareja', c: '#1CB0F6' }], say: 'Marca Base: cero punto cinco en híbridos y acrobacias de equipo; cero punto uno en acrobacias de pareja.' },
      { v: 'icons', h: 'También van a Base Mark', cards: [{ p: 'minus', t: 'pasarse de los máximos del Hybrid', c: '#FF9600' }, { p: 'cross', t: 'repetir una acrobacia', c: '#FF4B4B' }, { p: 'flag', t: 'código reservado de otro país', c: '#1CB0F6' }, { p: 'youth', t: 'pasar el límite de seguridad', c: '#FFC800' }], say: 'También bajan a Marca Base: pasarse de los máximos del híbrido, repetir una acrobacia, usar un código reservado de otro país, o pasar el límite de seguridad.' },
      { v: 'icons', h: 'Descalificación', cards: [{ p: 'whistle', t: 'dejar de nadar o usar la pared', c: '#FF4B4B' }, { p: 'card', t: 'no avisar cambio de atleta', c: '#FF9600' }], say: 'Descalificación: dejar de nadar o agarrarse de la pared, aunque el Árbitro puede dejar repetir si fue algo ajeno, o no avisar un cambio de atleta.' }
    ],
    /* ---------- Unidad 6 · Sincronía ---------- */
    u06l1: [
      { v: 'title', h: 'Errores de sincronía', say: 'Hoy, los errores de sincronía: lo que cuentan las dos controladoras en duetos y equipos.' },
      { v: 'clip', yt: 'PBhFYIv4FXs', h: 'Sincronía', tag: 'todo al mismo tiempo', say: 'Sincronía es que todo pase exactamente al mismo tiempo.' },
      { v: 'ill', ill: 'sync', h: 'Los 3 errores', say: 'Pequeño, cero punto uno: un poquito tarde. Obvio, cero punto cinco: se ven dos movimientos. Mayor, tres puntos: a alguien le falta el movimiento.' },
      { v: 'vs', h: '¿Es error Mayor?', left: { p: 'check', t: 'SÍ', items: ['se le olvidó una brazada'], c: '#FF4B4B' }, right: { p: 'cross', t: 'NO', items: ['acomodarse la pinza de nariz', 'acomodarse el traje'], c: '#58CC02' }, say: 'Si a una atleta le falta un movimiento, aunque sea una brazada, es mayor. Acomodarse la pinza o el traje, no.' },
      { v: 'icons', h: 'Se restan de…', cards: [{ p: 'judge', t: 'la calificación de Elementos', c: '#1CB0F6' }, { n: 0, t: 'mínimo: nunca negativo', c: '#FF9600' }], say: 'Se restan de elementos, y pueden dejarlos en cero, pero nunca en negativo.' }
    ],
    u06l2: [
      { v: 'title', h: '¿Cómo se cuentan?', say: 'Ya sabes los tipos de error. Ahora, ¿cómo se cuentan?' },
      { v: 'icons', h: 'Reglas del conteo', cards: [{ p: 'music', t: 'desde que empieza la música', c: '#CE82FF' }, { p: 'star', t: 'sin límite de errores', c: '#FFC800' }, { p: 'clock', b: '0.5 s', t: 'uno cada medio segundo', c: '#FF9600' }], say: 'Se cuenta desde que empieza la música, sin límite, y el aparato registra uno cada medio segundo.' },
      { v: 'clip', yt: 'SBDD1bzoPww', h: 'Spin 720° desfasado', tag: 'hasta 4 errores', say: 'Cada media vuelta es un movimiento. Si van desfasadas en un giro de setecientos veinte, son hasta cuatro errores.' },
      { v: 'icons', h: 'El aparato', cards: [{ p: 'check', t: 'verde = pequeño', c: '#58CC02' }, { p: 'minus', t: 'amarillo = obvio', c: '#FFC800' }, { p: 'cross', t: 'rojo = mayor', c: '#FF4B4B' }], say: 'Cada controladora tiene tres botones: verde pequeño, amarillo obvio y rojo mayor.' },
      { v: 'calc', h: 'Ejemplo del reglamento', lines: ['STC 1: 14 pequeños · 3 obvios', 'STC 2: 16 pequeños · 4 obvios', 'Promedio: 15 y 3.5', '15 × 0.1 + 3.5 × 0.5 = 3.25'], say: 'Ejemplo: una cuenta catorce pequeños y tres obvios; la otra dieciséis y cuatro. Promedio: quince y tres y medio. Se restan tres punto veinticinco.' },
      { v: 'dolphin', h: 'Casos especiales', items: ['Espejo bien sincronizado en Free: no es error', 'Mixed Duet: mucho desfase a propósito'], joke: 'Como bailar en pareja: a veces el chiste es no hacer lo mismo.', say: 'En rutinas libres, el espejo a tiempo no es error. Y el dueto mixto tiene mucho desfase a propósito.' }
    ],
    /* ---------- Unidad 7 · Posiciones ---------- */
    u07l1: [
      { v: 'title', h: 'Posiciones básicas I', say: 'Tú las conoces de memoria; aquí vemos cómo las define el reglamento, con sus dibujos.' },
      { v: 'icons', h: 'En TODAS las posiciones', cards: [{ p: 'check', t: 'brazos opcionales', c: '#58CC02' }, { p: 'swimmer', t: 'puntas y tobillos estirados', c: '#FF86C0' }, { p: 'eye', t: 'el dibujo es solo guía', c: '#1CB0F6' }], say: 'En todas: brazos opcionales, puntas y tobillos estirados, y el dibujo es solo una guía: manda lo escrito.' },
      { v: 'img', img: 'p01_back_layout', h: 'Back Layout', cap: 'cara, pecho, muslos y pies en la superficie', say: 'Back layout: boca arriba, con cara, pecho, muslos y pies en la superficie.' },
      { v: 'img', img: 'p02_front_layout', h: 'Front Layout', cap: 'cabeza, espalda alta, glúteos y talones en la superficie', say: 'Front layout: boca abajo. La cara puede ir dentro o fuera del agua.' },
      { v: 'img', img: 'p03_ballet_leg', h: 'Ballet Leg', cap: 'UNA pierna perpendicular', say: 'Ballet leg: una pierna perpendicular. Sumergido, el agua queda entre rodilla y tobillo.' },
      { v: 'photo', yt: 'QZzsOWmgKog', f: 'hq1', h: 'Flamingo', tag: 'espinilla en la superficie', say: 'Flamingo: una pierna vertical y la otra doblada, con la espinilla en la superficie. Mírala en esta figura real.' },
      { v: 'img', img: 'p05_bl_double', h: 'Ballet Leg Double', cap: 'las DOS piernas perpendiculares', say: 'Ballet leg doble: las dos piernas juntas y perpendiculares.' }
    ],
    u07l2: [
      { v: 'title', h: 'Posiciones básicas II', say: 'Ahora las de cabeza abajo y las carpas.' },
      { v: 'img', img: 'p06_vertical', h: 'Vertical Position', cap: 'orejas, cadera y tobillos en línea', say: 'Vertical: cuerpo perpendicular, cabeza abajo, orejas, cadera y tobillos en línea.' },
      { v: 'vs', h: 'Crane vs Fishtail', left: { p: 'star', t: 'Crane', items: ['pierna a 90° del cuerpo'] }, right: { p: 'swimmer', t: 'Fishtail', items: ['el PIE en la superficie', 'sin importar la cadera'] }, say: 'Crane: la pierna a noventa grados del cuerpo. Fishtail: lo que importa es que el pie esté en la superficie.' },
      { v: 'img', img: 'p08_fishtail', h: 'Fishtail', cap: 'y Side Fishtail: la pierna de lado', say: 'Así se ve el fishtail. Y el side fishtail es igual, pero con la pierna de lado.' },
      { v: 'img', img: 'p09_tuck', h: 'Tuck', cap: 'lo más compacto posible', say: 'Tuck, la bolita: lo más compacta posible.' },
      { v: 'vs', h: 'Las carpas', left: { p: 'number', t: 'Front Pike', items: ['90° en la cadera'] }, right: { p: 'number', t: 'Back Pike', items: ['45° o menos'] }, say: 'Front pike: noventa grados en la cadera. Back pike: cuarenta y cinco o menos, más cerrada.' },
      { v: 'dolphin', h: 'Dato curioso', items: ['La posición 12 está en blanco a propósito'], joke: 'Como la mesa 13 en algunos restaurantes.', say: 'Dato curioso: la posición doce está en blanco a propósito.' }
    ],
    u07l3: [
      { v: 'title', h: 'Arcos, Split y Knight', say: 'Terminamos posiciones con arcos, splits y caballeros.' },
      { v: 'img', img: 'p13_surface_arch', h: 'Surface Arch', cap: 'espalda baja arqueada, piernas en superficie', say: 'Surface arch: espalda baja arqueada, con cadera, hombros y cabeza en vertical.' },
      { v: 'img', img: 'p14c_bk_vertical', h: 'Bent Knee', cap: 'punta del pie en la rodilla o más arriba', say: 'Bent knee: la punta del pie toca la otra pierna en la rodilla o más arriba. En vertical, el muslo queda paralelo a la superficie.' },
      { v: 'img', img: 'p15_tub', h: 'Tub', cap: 'espinillas en la superficie', say: 'Tub, la tina: piernas dobladas y juntas, espinillas en la superficie.' },
      { v: 'photo', yt: '3_stvgYx0SE', f: 'hq2', h: 'Split', tag: '180° · Ariana', say: 'Split: piernas abiertas a ciento ochenta grados. En superficie, las piernas en el agua; aéreo, arriba del agua.' },
      { v: 'img', img: 'p17_knight', h: 'Knight', cap: 'una vertical, la otra atrás horizontal', say: 'Knight, el caballero: una pierna vertical y la otra atrás, horizontal.' },
      { v: 'img', img: 'p18_knight_variant', h: 'Knight Variant', cap: 'la de atrás doblada a 90° o menos', say: 'Y el knight variante: la de atrás doblada a noventa grados o menos.' }
    ],
    /* ---------- Unidad 8 · Movimientos ---------- */
    u08l1: [
      { v: 'title', h: 'Movimientos básicos I', say: 'Ahora los movimientos que unen las posiciones. Primero, los de superficie.' },
      { v: 'img', img: 'm01_ballet_leg', h: 'Asumir un Ballet Leg', cap: 'el pie sube por la pierna y se estira sin mover el muslo', say: 'Asumir un ballet leg: el pie sube por la otra pierna a bent knee, y se estira sin mover el muslo.' },
      { v: 'vs', h: 'Catalina', left: { p: 'swimmer', t: 'Catalina', items: ['de Ballet Leg', 'a Fishtail'] }, right: { p: 'swimmer', t: 'Catalina Reverse', items: ['de Fishtail', 'a Ballet Leg'] }, say: 'La Catalina va de ballet leg a fishtail girando, con el pie horizontal en la superficie todo el tiempo. La Catalina reversa, al revés.' },
      { v: 'clip', yt: '3_stvgYx0SE', h: 'Ariana', tag: 'desde Split, la cadera gira 180°', say: 'Ariana: desde split, la cadera gira ciento ochenta grados, con las piernas en la superficie.' },
      { v: 'vs', h: 'Walkouts', left: { p: 'flag', t: 'Walkout Front', items: ['la pierna de ADELANTE hace el arco'] }, right: { p: 'flag', t: 'Walkout Back', items: ['la de ATRÁS hace el arco'] }, say: 'En el walkout front, la pierna de adelante hace un arco de ciento ochenta grados. En el walkout back, la de atrás.' }
    ],
    u08l2: [
      { v: 'title', h: 'El Thrust', mood: 'wow', say: 'Ahora los explosivos: el thrust y sus parientes.' },
      { v: 'clip', yt: 'te8yRoHr0qE', h: 'Thrust', tag: 'de Back Pike a Vertical, ¡máxima altura!', say: 'Thrust: desde back pike sumergido, piernas y cadera suben rápido a vertical. Máxima altura.' },
      { v: 'icons', h: 'Tolerancia del Thrust', cards: [{ b: '15°', p: 'check', t: 'sin descuento', c: '#58CC02' }, { b: '−0.2', p: 'minus', t: '16° a 30°', c: '#FFC800' }, { b: '−0.5', p: 'minus', t: '31° a 45°', c: '#FF9600' }, { b: '−1.0', p: 'cross', t: 'más de 45°', c: '#FF4B4B' }], say: 'Hasta quince grados, nada. De dieciséis a treinta, cero punto dos. De treinta y uno a cuarenta y cinco, cero punto cinco. Más de cuarenta y cinco, uno.' },
      { v: 'img', img: 'm10_vdescent', h: 'Vertical Descent', cap: 'baja hasta que se hunden los dedos', say: 'Descenso vertical: baja recto hasta que se hunden los dedos de los pies.' },
      { v: 'clip', yt: 'g3w7eV8Mo8E', h: 'Rocket Split', tag: 'Thrust → split aéreo → se juntan', say: 'Rocket split: thrust, arriba se abren a split aéreo, se juntan, y descienden al mismo tempo.' },
      { v: 'clip', yt: 'YF180Zoqm6k', h: 'Catch', tag: 'pausa de 1 segundo arriba', say: 'Y el catch: después del split aéreo, una pausa de control de al menos un segundo arriba.' }
    ],
    u08l3: [
      { v: 'title', h: 'Twists y Spins', say: 'La última de movimientos: twists y spins, con sus tolerancias.' },
      { v: 'vs', h: 'Twist vs Spin', left: { p: 'clock', t: 'Twist', items: ['altura FIJA'] }, right: { p: 'swimmer', t: 'Spin', items: ['va BAJANDO (o subiendo)'] }, say: 'Twist: gira a altura fija. Spin: gira mientras baja, o sube en el spin up.' },
      { v: 'icons', h: 'Los Twists', cards: [{ n: 180, t: 'Half Twist', c: '#1CB0F6' }, { n: 360, t: 'Full Twist', c: '#CE82FF' }, { n: 180, t: 'Twirl ¡rápido!', c: '#FF9600' }], say: 'Half twist, ciento ochenta. Full twist, trescientos sesenta. Y twirl: ciento ochenta, pero rápido. Tolerancia: un cuarto.' },
      { v: 'clip', yt: 'SBDD1bzoPww', h: 'Continuous Spin', tag: 'rápido y sigue hasta hundirse', say: 'Continuous spin: rápido, de una a cuatro vueltas, y sigue hasta hundirse.' },
      { v: 'clip', yt: 'sPLsoJAGQ2I', h: 'Combined Spin', tag: 'baja y sube lo mismo', say: 'Combined spin: baja girando y, sin pausa, sube lo mismo en la misma dirección.' },
      { v: 'icons', h: 'Tolerancias de Spin', cards: [{ b: '±180°', p: 'check', t: 'Continuous Spin', c: '#58CC02' }, { b: '± ¼', p: 'minus', t: 'los demás spins', c: '#FFC800' }, { b: '0', p: 'cross', t: 'Combined Spin', c: '#FF4B4B' }], say: 'Continuous spin: ciento ochenta de tolerancia. Los demás spins, un cuarto. Y el combined, ninguna.' },
      { v: 'clip', yt: 'axvM1nKElrc', h: 'Fouetté y Helicopter', tag: 'desde Fishtail', say: 'Y desde fishtail: el fouetté gira rápido doblando la pierna, y el helicóptero junta la pierna mientras baja girando.' }
    ],
    /* ---------- Unidad 9 · Figuras ---------- */
    u09l1: [
      { v: 'title', h: 'La sesión de Figuras', say: 'Las figuras son tu terreno como entrenadora. Veamos cómo las regula World Aquatics.' },
      { v: 'photo', yt: 'UUz7nB4SRXg', f: 'hq2', h: 'Figures', tag: '12U y Youth', say: 'Las figuras son para doce U y Youth: cada atleta hace dos, sorteadas.' },
      { v: 'icons', h: 'El uniforme', cards: [{ p: 'swimmer', t: 'traje NEGRO, gorra BLANCA', c: '#3C3C3C' }, { p: 'check', t: 'goggles y pinza permitidos', c: '#58CC02' }], say: 'Traje negro y gorra blanca. Y aquí sí se permiten goggles y pinza de nariz.' },
      { v: 'icons', h: 'El sorteo', cards: [{ p: 'clock', b: '18-72 h', t: 'antes de la sesión', c: '#FF9600' }, { p: 'eye', b: '24 h', t: 'se anuncia, en público', c: '#1CB0F6' }], say: 'El sorteo se hace entre dieciocho y setenta y dos horas antes, anunciado con veinticuatro y en público.' },
      { v: 'icons', h: 'Los paneles', cards: [{ p: 'judge', b: '4-6', t: 'juezas por panel', c: '#1CB0F6' }, { p: 'eye', t: 'elevadas, de PERFIL', c: '#CE82FF' }, { p: 'number', b: '0.1', t: 'se califica en décimas', c: '#58CC02' }], say: 'Paneles de cuatro a seis juezas, elevadas y viendo de perfil. Se califica en décimas.' }
    ],
    u09l2: [
      { v: 'title', h: 'Penalizaciones y cálculo', mood: 'think', say: 'Qué pasa si se equivocan de figura, y cómo se calcula el resultado.' },
      { v: 'vs', h: 'Figura equivocada', left: { p: 'youth', t: 'Youth', items: ['vale 0'], c: '#FF4B4B' }, right: { p: 'star', t: '12U', items: ['la repite con −1', 'si falla otra vez: 0'], c: '#58CC02' }, say: 'En Youth, figura equivocada: cero. En doce U la repite con un punto menos, y si falla otra vez, cero.' },
      { v: 'icons', h: 'Revisión del cero', cards: [{ p: 'video', b: '1', t: 'revisión, puede ser lenta', c: '#FF4B4B' }, { p: 'judge', b: '3', t: 'federaciones distintas', c: '#1CB0F6' }, { p: 'check', t: 'si hay duda: a favor de la atleta', c: '#58CC02' }], say: 'El cero se revisa una vez en video, con tres federaciones distintas. Si hay duda, gana la atleta.' },
      { v: 'icons', h: 'Según cuántas juezas', cards: [{ n: 4, t: 'su promedio se suma como 5.ª', c: '#FF9600' }, { n: 5, t: 'quita alta y baja → promedio de 3', c: '#1CB0F6' }, { n: 6, t: 'quita alta y baja → promedio de 4', c: '#CE82FF' }], say: 'Con cuatro juezas, su promedio se agrega como quinta nota. Con cinco, se quitan alta y baja y se promedian tres. Con seis, se promedian cuatro.' },
      { v: 'calc', h: 'Después…', lines: ['Cada figura × su DD', 'Se suman', '÷ suma de los DD', '× 10', '− penalizaciones'], say: 'Después: cada figura por su dificultad, se suman, se divide entre la suma de dificultades, por diez, y menos penalizaciones.' }
    ],
    u09l3: [
      { v: 'title', h: 'Las figuras oficiales', say: 'Las figuras oficiales de doce U y Youth, con fotos de los videos oficiales.' },
      { v: 'clip', yt: 'QZzsOWmgKog', h: 'Flamingo Bent Knee Continuous Spin 360°', tag: '12U · obligatoria · 2.5', say: 'Doce U, obligatoria: flamingo bent knee continuous spin trescientos sesenta, dos punto cinco.' },
      { v: 'clip', yt: '3_stvgYx0SE', h: 'Ariana', tag: '12U · obligatoria · 2.5', say: 'La otra obligatoria: Ariana, dos punto cinco.' },
      { v: 'icons', h: '12U · grupos', cards: [{ b: '2.4 · 2.6', t: 'G1: Barracuda Spin Up 180° · Lighthouse', c: '#1CB0F6' }, { b: '2.6 · 2.0', t: 'G2: Windmill · Swanita', c: '#CE82FF' }, { b: '2.2 · 2.1', t: 'G3: Porpoise Half Twist · Swordfish', c: '#58CC02' }], say: 'Grupo uno: barracuda spin up y lighthouse. Grupo dos: windmill y swanita. Grupo tres: porpoise half twist y swordfish.' },
      { v: 'clip', yt: 'PZtv1lAdtOY', h: 'Phoenix', tag: 'Youth · la más difícil · 3.6', say: 'En Youth, la más difícil: Phoenix, tres punto seis.' },
      { v: 'icons', h: 'Youth · grupos', cards: [{ b: '3.4 · 2.6', t: 'G1: Whip · Swordfish Ariana', c: '#1CB0F6' }, { b: '3.6 · 2.3', t: 'G2: Phoenix · Barracuda Twirl', c: '#CE82FF' }, { b: '2.9 · 2.8', t: 'G3: Flamingo 720° · Universe', c: '#58CC02' }, { b: '3.1 · 2.6', t: 'G4: Spiral · Barracuda Catch', c: '#FF9600' }], say: 'Youth tiene cuatro grupos de dos figuras. Al final de la lección puedes ver todos los videos oficiales.' }
    ],
    /* ---------- Unidad 10 · Técnicas ---------- */
    u10l1: [
      { v: 'title', h: 'La Technical Routine', say: 'Rutinas técnicas: lo más importante son los elementos técnicos requeridos, los TRE.' },
      { v: 'icons', h: '¿Qué lleva?', cards: [{ p: 'card', t: 'Technical Required Elements', c: '#1CB0F6' }, { p: 'star', t: 'Hybrids y acros en número fijo', c: '#CE82FF' }, { p: 'music', t: 'Transitions libres', c: '#58CC02' }], say: 'Lleva los elementos técnicos requeridos, híbridos y acrobacias en número fijo, y transiciones libres.' },
      { v: 'vs', h: 'Versión A o B', left: { p: 'star', t: 'A', items: ['más difícil', 'mayor DD'] }, right: { p: 'check', t: 'B', items: ['más sencilla', 'menor DD'] }, say: 'Casi todos tienen versión A, más difícil, y B. Se declaran como TRE uno A, TRE uno B.' },
      { v: 'icons', h: 'El orden', cards: [{ p: 'card', t: 'cualquier orden… el DECLARADO', c: '#1CB0F6' }, { p: 'cross', b: '0', t: 'si va fuera de orden', c: '#FF4B4B' }, { p: 'swimmer', t: 'antes y después: "breath to breath" sin DD', c: '#58CC02' }], say: 'Cualquier orden, pero el declarado; fuera de orden vale cero. Y lo que agregues justo antes y después no suma dificultad.' }
    ],
    u10l2: [
      { v: 'title', h: 'Los TRE de cada evento', say: 'Los elementos técnicos de cada evento, con fotos reales.' },
      { v: 'clip', yt: 'Q29iZYVmYoU', h: 'Solo mujeres · Clepsydra', tag: 'TRE 2 · única · 3.5', say: 'Solo de mujeres: el TRE dos, Clepsydra, solo tiene una versión: tres punto cinco.' },
      { v: 'clip', yt: '1Y_kr-Ru7Hw', h: 'Solo mujeres · Pacific Closing 360°', tag: 'TRE 4A · 3.6', say: 'Y el de mayor dificultad del solo: Pacific closing trescientos sesenta, tres punto seis.' },
      { v: 'clip', yt: 'X1vEmcb0w5w', h: 'Dueto · Sundial', tag: 'TRE 3 · única · 3.6', say: 'Dueto de mujeres: Sundial, sin versión B, tres punto seis.' },
      { v: 'icons', h: 'Mixed Duet: ¡solo 3!', cards: [{ n: 1, t: 'Albatross Helicopter', c: '#1CB0F6' }, { n: 2, t: 'Osprey', c: '#CE82FF' }, { n: 3, t: 'Seraphin', c: '#FF86C0' }], say: 'El dueto mixto solo tiene tres: Albatross helicopter, Osprey y Seraphin.' },
      { v: 'clip', yt: 'PBhFYIv4FXs', h: 'Equipo · Elaris', tag: 'TRE 5 · Pattern Change', say: 'Equipo: el TRE cinco, Elaris, con un cambio de formación claro, todas viendo al mismo lado.' },
      { v: 'clip', yt: 'c_Vkr10guUk', h: 'Solo hombres · Triton', tag: 'TRE 3A · 3.2', say: 'Y en solo de hombres: Poseidon, Tritón, Sylpha y Atlas. Aquí, Tritón full twist.' }
    ],
    u10l3: [
      { v: 'title', h: '¿Cuántos elementos?', say: 'Además de los TRE, cada técnica lleva otros elementos obligatorios.' },
      { v: 'icons', h: 'Technical Senior', cards: [{ b: '6', p: 'solo', t: 'Solo: 5 TRE + 1 Hybrid', c: '#FF86C0' }, { b: '7', p: 'duet', t: 'Dueto: 5 TRE + 1 Hybrid + 1 acro', c: '#CE82FF' }, { b: '7', p: 'mixed', t: 'Mixto: 3 TRE + 2 Hybrid + 2 acros', c: '#1CB0F6' }, { b: '8', p: 'team', t: 'Equipo: 5 TRE + 1 Hybrid + 2 acros', c: '#58CC02' }], say: 'Solo: seis. Dueto: siete. Mixto: siete, con tres técnicos. Equipo: ocho.' },
      { v: 'icons', h: 'Requisitos especiales', cards: [{ p: 'team', t: 'Equipo: Hybrid con Cadence', c: '#1CB0F6' }, { p: 'star', t: 'Equipo: 2 acros de grupos distintos', c: '#FF9600' }, { p: 'mixed', t: 'Mixto: Hybrid con 1 Thrust + 2 conexiones', c: '#CE82FF' }], say: 'Equipo: híbrido con cadencia y dos acrobacias de grupos distintos. Mixto: un híbrido requerido con un thrust y dos conexiones diferentes.' },
      { v: 'vs', h: 'Si falta o se pasa', left: { p: 'minus', t: '−8 Elementos', items: ['falta el Hybrid adicional', 'falta la acro de pareja'], c: '#FF4B4B' }, right: { p: 'minus', t: 'Base Mark', items: ['acro de equipo > 3.00', 'repetir acro de pareja'], c: '#FF9600' }, say: 'Si falta el híbrido adicional o la acrobacia: ocho de elementos. Si la acrobacia de equipo pasa de tres, o se repite la de pareja: Marca Base.' }
    ],
    /* ---------- Unidad 11 · Libres, Acrobática, Combo ---------- */
    u11l1: [
      { v: 'title', h: 'Las Free Routine', say: 'Las rutinas libres: sin elementos técnicos, pero con híbridos y acrobacias en número fijo.' },
      { v: 'icons', h: 'Free Senior', cards: [{ b: '5', p: 'solo', t: 'Solo: 4 Hybrid + 1 coreográfico', c: '#FF86C0' }, { b: '6', p: 'duet', t: 'Dueto: 4 Hybrid + 2 acros', c: '#CE82FF' }, { b: '7', p: 'mixed', t: 'Mixto: 3 + 1 coreo + 3 acros', c: '#1CB0F6' }, { b: '8', p: 'team', t: 'Equipo: 5 Hybrid + 3 acros', c: '#58CC02' }], say: 'Solo: cinco. Dueto: seis. Mixto: siete. Equipo: ocho elementos.' },
      { v: 'count', n: 1, suf: '.0', small: 'DD fijo del Choreography Hybrid', say: 'El híbrido coreográfico tiene dificultad fija de uno punto cero.' },
      { v: 'ill', ill: 'hybrid', h: 'Una de cada familia', say: 'Los híbridos de la rutina libre deben incluir una habilidad de cada familia: thrust, spin, twist, peso aéreo, flexibilidad y conexión. En solo, sin conexiones.' }
    ],
    u11l2: [
      { v: 'title', h: '12U y Youth', say: 'Las chicas tienen sus tablas, y algo importantísimo: los límites de seguridad.' },
      { v: 'icons', h: 'Free 12U y Youth', cards: [{ b: '4', p: 'solo', t: 'Solo: 4 Hybrid', c: '#FF86C0' }, { b: '5', p: 'duet', t: 'Dueto: 4 + 1 acro', c: '#CE82FF' }, { b: '6', p: 'mixed', t: 'Mixto: 3 + 1 coreo + 2 acros', c: '#1CB0F6' }, { b: '7', p: 'team', t: 'Equipo: 4 + 3 acros', c: '#58CC02' }], say: 'Solo: cuatro híbridos. Dueto: cuatro y una acrobacia. Mixto: tres, uno coreográfico y dos acrobacias. Equipo: cuatro y tres acrobacias.' },
      { v: 'ill', ill: 'acro', h: 'Los 4 grupos', say: 'Recuerda los cuatro grupos de acrobacias: A en el aire, B balance, P plataforma y C combinado.' },
      { v: 'icons', h: 'Límite de seguridad Youth', cards: [{ b: '2.7', t: 'Grupo A', c: '#1CB0F6' }, { b: '2.8', t: 'Grupo B', c: '#CE82FF' }, { b: '2.8', t: 'Grupo C', c: '#FF9600' }, { b: '3.0', t: 'Grupo P', c: '#58CC02' }], say: 'Youth: A dos siete, B y C dos ocho, P tres. Incluyendo la Marca Base.' },
      { v: 'icons', h: '12U: dos décimas menos', cards: [{ b: '2.5', t: 'Grupo A', c: '#1CB0F6' }, { b: '2.6', t: 'Grupo B', c: '#CE82FF' }, { b: '2.6', t: 'Grupo C', c: '#FF9600' }, { b: '2.8', t: 'Grupo P', c: '#58CC02' }], say: 'Doce U: dos décimas menos en cada grupo. Si se pasan: Marca Base.' }
    ],
    u11l3: [
      { v: 'title', h: 'La Acrobatic Routine', mood: 'wow', say: 'La rutina acrobática: puras acrobacias de equipo.' },
      { v: 'count', n: 7, suf: ' acros', small: 'Senior/Junior: una de cada grupo + 3 libres', say: 'Senior y Junior: siete acrobacias, una de cada grupo y tres libres.' },
      { v: 'icons', h: 'Reglas', cards: [{ b: 'máx. 2', p: 'star', t: 'del mismo grupo', c: '#FF9600' }, { p: 'cross', t: 'no repetir', c: '#FF4B4B' }, { p: 'card', t: 'con tema declarado', c: '#1CB0F6' }], say: 'Máximo dos del mismo grupo, sin repetir, y con un tema declarado.' },
      { v: 'count', n: 5, suf: ' acros', small: 'Youth: una de A, B y P + 2 libres (C opcional)', say: 'En Youth son cinco: una de A, una de B, una de P, y dos libres. El grupo C es opcional.' },
      { v: 'vs', h: 'Penalizaciones', left: { p: 'minus', t: 'Base Mark', items: ['3.ª del mismo grupo', 'acro repetida'], c: '#FF9600' }, right: { p: 'cross', t: '−8', items: ['Elementos: no completar las 7', 'Rutina: sin tema'], c: '#FF4B4B' }, say: 'Una tercera del mismo grupo o una repetida: Marca Base. No completar las siete: ocho de elementos. Sin tema: ocho de la rutina.' }
    ],
    u11l4: [
      { v: 'title', h: 'La Free Combination', say: 'La combo: solos, duetos y equipo en una misma rutina. Hoy es para doce U.' },
      { v: 'icons', h: 'Requisitos generales', cards: [{ b: '4-10', p: 'team', t: 'atletas', c: '#1CB0F6' }, { p: 'pool', t: 'partes siguientes inician en el agua', c: '#58CC02' }, { p: 'flag', t: 'cada parte, muy cerca de la anterior', c: '#FF9600' }], say: 'De cuatro a diez atletas; las partes siguientes empiezan en el agua y muy cerca de la anterior. Si no: ocho de la rutina.' },
      { v: 'vs', h: 'Elemento #1', left: { p: 'duet', t: '≥ 2 partes', items: ['con menos de 3 atletas'] }, right: { p: 'team', t: '≥ 2 partes', items: ['con TODAS'] }, say: 'Al menos dos partes con menos de tres atletas y dos con todas. Si no: dos de elementos.' },
      { v: 'icons', h: '12U lleva…', cards: [{ b: '3', p: 'star', t: 'acros con límite', c: '#FF9600' }, { p: 'solo', t: '1 Hybrid de solo', c: '#FF86C0' }, { p: 'duet', t: '1 Hybrid de dueto', c: '#CE82FF' }, { p: 'team', t: 'Hybrids de equipo (mín. 4)', c: '#1CB0F6' }], say: 'Doce U lleva tres acrobacias con límite, un híbrido de solo, uno de dueto, e híbridos de equipo con mínimo cuatro atletas, más uno coreográfico.' }
    ],
    /* ---------- Unidad 12 · Híbridos ---------- */
    u12l1: [
      { v: 'title', h: '¿Qué es un Hybrid?', say: 'El híbrido es la estrella de la natación artística moderna.' },
      { v: 'clip', yt: 'i5TCQwqP6xQ', h: 'Hybrid', tag: '5+ movimientos de piernas, cabeza abajo', say: 'Un híbrido es una combinación de cinco o más movimientos de piernas con apnea intencional: la cabeza abajo, por debajo de la cadera.' },
      { v: 'vs', h: '¿Hybrid o transición?', left: { p: 'check', t: 'Hybrid', items: ['5 o más movimientos', 'cabeza abajo'] }, right: { p: 'cross', t: 'Transición', items: ['4 o menos', 'rodar o patear en superficie'] }, say: 'Cuatro movimientos o menos, o rodar y patear en la superficie, es transición.' },
      { v: 'icons', h: '¿Cómo se cuenta?', cards: [{ b: '180°', p: 'clock', t: '= 1 movimiento en giros', c: '#1CB0F6' }, { p: 'cross', t: 'bajo el agua no cuenta', c: '#FF4B4B' }, { p: 'team', t: 'Cadence: cuenta 1, no por atleta', c: '#58CC02' }], say: 'Cada media vuelta cuenta uno, lo que pasa bajo el agua no cuenta, y en cadencia cada movimiento cuenta una vez.' },
      { v: 'icons', h: 'Las 6 familias', cards: [{ b: 'T', t: 'Thrusts', c: '#FF4B4B' }, { b: 'S', t: 'Spins', c: '#1CB0F6' }, { b: 'R', t: 'Twists', c: '#CE82FF' }, { b: 'A', t: 'Airborne', c: '#FF9600' }, { b: 'F', t: 'Flexibilidad', c: '#58CC02' }, { b: 'C', t: 'Conexiones', c: '#00C2D1' }], say: 'Seis familias: T thrusts, S spins, R twists, A peso aéreo, F flexibilidad y C conexiones.' }
    ],
    u12l2: [
      { v: 'title', h: 'El DD de un Hybrid', say: 'El grado de dificultad de un híbrido se arma como una torre.' },
      { v: 'ill', ill: 'hybrid', h: 'Base Mark + familias + bonos', say: 'Marca Base de cero punto cinco, más cada código, más bonos. Por ejemplo, dos punto quince.' },
      { v: 'icons', h: 'Pattern Change', cards: [{ b: '+0.20', p: 'team', t: 'cada uno', c: '#58CC02' }, { b: 'máx. 6', p: 'star', t: 'por Hybrid', c: '#FFC800' }, { p: 'cross', t: 'solo equipos', c: '#FF4B4B' }], say: 'Cambio de formación: cero punto veinte cada uno, máximo seis por híbrido, y solo en equipos.' },
      { v: 'icons', h: 'Los máximos', cards: [{ b: '5', t: 'por familia', c: '#1CB0F6' }, { b: '2', t: 'por técnica', c: '#CE82FF' }, { b: '10', t: 'códigos factoreados', c: '#FF9600' }], say: 'Máximo cinco por familia, dos por técnica y diez códigos factoreados. Si se pasan: Marca Base.' },
      { v: 'vs', h: 'Factoring', left: { p: 'team', t: '× 0.5', items: ['lo hace la mitad'] }, right: { p: 'duet', t: '× 0.3', items: ['menos de la mitad'] }, say: 'Si un código no lo hacen todas: por cero punto cinco si lo hace la mitad, por cero punto tres si menos.' }
    ],
    u12l3: [
      { v: 'title', h: 'Las familias por dentro', say: 'Las reglas clave que revisan las controladoras en cada familia.' },
      { v: 'clip', yt: 'te8yRoHr0qE', h: 'Thrusts', tag: 'mínimo 3.5: arriba de las rodillas', say: 'Thrusts: altura mínima tres punto cinco, arriba de las rodillas. Los spins después bajan gradualmente.' },
      { v: 'icons', h: 'Spins y Twists en Hybrids', cards: [{ p: 'cross', t: 'sin tolerancia: completar el giro', c: '#FF4B4B' }, { p: 'check', t: 'girar de más sí se vale', c: '#58CC02' }, { p: 'minus', t: 'Twist que baja 2 niveles → Base Mark', c: '#FF9600' }], say: 'En híbridos no hay tolerancia: se completa el giro. Girar de más sí se vale. Y un twist que baja dos niveles de altura va a Marca Base.' },
      { v: 'icons', h: 'Airborne y Flexibilidad', cards: [{ b: '3 s', p: 'clock', t: '"sostenido"', c: '#FF9600' }, { b: '15-45°', p: 'swimmer', t: '"desequilibrado"', c: '#CE82FF' }, { b: '5.5', p: 'eye', t: 'Knight: rótula visible', c: '#58CC02' }], say: 'Sostenido: tres segundos. Desequilibrado: quince a cuarenta y cinco grados. Y el knight necesita la rótula visible.' },
      { v: 'icons', h: 'Conexiones', cards: [{ p: 'duet', t: 'unidas con 1 o 2 piernas', c: '#00C2D1' }, { b: '+0.10', p: 'team', t: 'grupos de 4-10 (código +)', c: '#58CC02' }], say: 'Conexiones: unidas con las piernas. En grupos de cuatro a diez llevan signo más y suman cero punto diez.' }
    ],
    u12l4: [
      { v: 'title', h: 'La Coach Card', say: 'La Coach Card y la regla de oro: haz lo que declaras.' },
      { v: 'icons', h: '¿Qué se declara?', cards: [{ p: 'card', t: 'TRE, Hybrids y acros en orden', c: '#1CB0F6' }, { p: 'flag', t: 'el tema, en inglés', c: '#58CC02' }, { p: 'clock', b: '18:00', t: 'cambios: el día anterior', c: '#FF9600' }], say: 'Se declaran elementos técnicos, híbridos y acrobacias en orden, y el tema en inglés. Cambios hasta las seis de la tarde del día anterior.' },
      { v: 'ill', ill: 'hybrid', h: 'Declaré S4… hice S3', say: 'Si declaraste un spin de mil cuatrocientos cuarenta y haces uno de mil ochenta, todo el híbrido baja a cero punto cinco.' },
      { v: 'dolphin', h: 'Do what you declare', items: ['Basta con que UNA atleta no lo haga', 'También si el orden es distinto'], joke: 'Como en las dietas: lo que declaras, lo cumples.', say: 'Basta con que una sola atleta no lo haga, o que el orden sea distinto. Haz lo que declaras.' }
    ],
    /* ---------- Unidad 13 · Acrobacias ---------- */
    u13l1: [
      { v: 'title', h: 'Acrobacias de equipo', mood: 'wow', say: 'Las acrobacias: espectaculares, y con su propio catálogo.' },
      { v: 'icons', h: '¿Qué es?', cards: [{ b: '4+', p: 'team', t: 'atletas', c: '#1CB0F6' }, { p: 'pool', t: 'empieza y termina en el agua', c: '#58CC02' }, { b: '≤ 3', p: 'duet', t: '= acro de pareja', c: '#CE82FF' }], say: 'Una acrobacia de equipo es con cuatro atletas o más, empieza y termina en el agua. Con tres o menos, es de pareja.' },
      { v: 'icons', h: 'Los roles', cards: [{ p: 'team', t: 'Base: empuja o levanta', c: '#1CB0F6' }, { p: 'solo', t: 'Soporte: en medio', c: '#58CC02' }, { p: 'star', t: 'Volante (flyer): arriba o en el aire', c: '#FF86C0' }, { p: 'check', t: 'Spotter: ayudante', c: '#FF9600' }], say: 'Base, soporte, la volante o flyer que hace la acrobacia, y la ayudante.' },
      { v: 'ill', ill: 'acro', h: 'Los 4 grupos', say: 'A, en el aire. B, balance. P, plataforma. Y C, combinado.' },
      { v: 'icons', h: 'Declaración mínima', cards: [{ b: 'A · C', t: 'Construcción + Dirección + Posición 1', c: '#1CB0F6' }, { b: 'B · P', t: 'Construcción + Conexión + Posición 1', c: '#CE82FF' }], say: 'En A y C se declara construcción, dirección y posición uno. En B y P, construcción, conexión y posición uno. Si falta: Marca Base.' }
    ],
    u13l2: [
      { v: 'title', h: 'Posiciones, giros y bonos', say: 'Lo que revisan las controladoras en una acrobacia.' },
      { v: 'icons', h: 'Altura de las posiciones', cards: [{ p: 'youth', t: 'cabeza arriba: sobre las RODILLAS', c: '#58CC02' }, { p: 'swimmer', t: 'cabeza abajo: sobre la CINTURA', c: '#1CB0F6' }, { b: '45°', p: 'check', t: 'de tolerancia', c: '#FFC800' }], say: 'Cabeza arriba: más alto que las rodillas. Cabeza abajo: más alto que la cintura. Y cuarenta y cinco grados de tolerancia.' },
      { v: 'icons', h: 'Reglas de posiciones', cards: [{ b: '2 s', p: 'clock', t: 'sostenida sin declarar → Base Mark', c: '#FF4B4B' }, { p: 'cross', t: 'Posición 2 ≠ Posición 1', c: '#FF9600' }], say: 'Una posición sostenida dos segundos sin declarar: Marca Base. Y la posición dos debe ser diferente de la uno.' },
      { v: 'icons', h: 'Tolerancias de giro', cards: [{ b: '−180°', t: 'Twist 360°+', c: '#1CB0F6' }, { b: '0', t: 'Twist 180°', c: '#FF4B4B' }, { b: '−90°', t: 'Somersault', c: '#CE82FF' }, { b: '−45°', t: 'giro de plataforma', c: '#58CC02' }], say: 'Twist de trescientos sesenta o más: si faltan ciento ochenta, Marca Base. El de ciento ochenta no tiene tolerancia. Mortal: noventa. Plataforma: cuarenta y cinco.' },
      { v: 'vs', h: 'Bonos y dobles', left: { p: 'star', t: 'Bonos', items: ['máx. 2 diferentes'] }, right: { p: 'cross', t: '2 acros distintas a la vez', items: ['Base Mark a las dos'], c: '#FF4B4B' }, say: 'Máximo dos bonos diferentes. Y si se hacen dos acrobacias distintas al mismo tiempo, las dos van a Marca Base.' }
    ],
    u13l3: [
      { v: 'title', h: 'No repetir · acros de pareja', say: 'La regla de no repetir y las acrobacias de los duetos.' },
      { v: 'icons', h: '"No repetir" significa…', cards: [{ b: 'A', t: 'posiciones', c: '#1CB0F6' }, { b: 'B', t: 'construcción y agarre', c: '#CE82FF' }, { b: 'C', t: 'construcción', c: '#FF9600' }, { b: 'P', t: 'construcción, agarre, posiciones y bonos', c: '#58CC02' }], say: 'En A no se repiten posiciones. En B, construcción ni agarre. En C, construcción. En P, todo eso y los bonos.' },
      { v: 'clip', yt: 'X1vEmcb0w5w', h: 'Pair Acrobatic', tag: 'solo duetos', say: 'Las acrobacias de pareja son para duetos y duetos mixtos.' },
      { v: 'icons', h: 'Tipos', cards: [{ b: 'L', p: 'duet', t: 'Lift: levanta', c: '#1CB0F6' }, { b: 'W', p: 'star', t: 'Throw: lanza', c: '#FF9600' }, { b: 'J', p: 'swimmer', t: 'Jump: salta', c: '#58CC02' }, { b: '0.1', p: 'minus', t: 'Base Mark', c: '#FF4B4B' }], say: 'L levantamiento, W lanzamiento, J salto. Su Marca Base es cero punto uno, y no se repite el mismo código.' },
      { v: 'vs', h: '¿Acro o transición?', left: { p: 'star', t: 'Acro de pareja', items: ['la volante se levanta'] }, right: { p: 'swimmer', t: 'Acción asistida', items: ['se queda en la superficie', '= Transition'] }, say: 'Si la volante se queda cerca de la superficie, es acción asistida: cuenta como transición, en impresión artística.' }
    ],
    /* ---------- Unidad 14 · Organización ---------- */
    u14l1: [
      { v: 'title', h: 'Inscripciones y música', say: 'Plazos de inscripción y reglas de la música.' },
      { v: 'count', n: 4, suf: ' semanas', small: 'antes: inscripciones, hojas de música y la música', say: 'Cuatro semanas antes: inscripciones, hojas de música y la música.' },
      { v: 'icons', h: 'Cambios tarde', cards: [{ p: 'check', t: 'solo por razón médica', c: '#58CC02' }, { b: '500', p: 'minus', t: 'dólares de multa si no', c: '#FF4B4B' }], say: 'Después, solo por razón médica comprobada. Si no, quinientos dólares de multa.' },
      { v: 'icons', h: 'La música', cards: [{ p: 'clock', t: 'se declara el tiempo de la MÚSICA', c: '#1CB0F6' }, { p: 'card', t: 'licencias desde 2026', c: '#CE82FF' }, { b: '90 dB', p: 'music', t: 'promedio máx. (picos 100)', c: '#FF9600' }], say: 'Se declara el tiempo de la música, se necesitan licencias, y el volumen promedio no pasa de noventa decibeles.' },
      { v: 'icons', h: 'Reservas y gala', cards: [{ b: '1', p: 'duet', t: 'reserva en dueto', c: '#FF86C0' }, { b: '2', p: 'mixed', t: 'en mixto y equipos', c: '#1CB0F6' }, { b: '60-90 s', p: 'star', t: 'rutina de gala', c: '#FFC800' }], say: 'Una reserva en dueto, dos en mixto y equipos. Y la gala: rutina nueva de sesenta a noventa segundos.' }
    ],
    u14l2: [
      { v: 'title', h: 'Traje y accesorios', say: '¿Qué se puede usar en una rutina?' },
      { v: 'vs', h: 'En rutinas', left: { p: 'check', t: 'SÍ', items: ['pinza de nariz', 'aretes pequeños', 'maquillaje natural'], c: '#58CC02' }, right: { p: 'cross', t: 'NO', items: ['maquillaje teatral', 'goggles', 'accesorios'], c: '#FF4B4B' }, say: 'Sí: pinza de nariz, aretes pequeños y maquillaje natural. No: maquillaje teatral, goggles ni accesorios.' },
      { v: 'icons', h: 'Aparatos', cards: [{ p: 'check', t: 'solo recolectar datos', c: '#58CC02' }, { p: 'cross', t: 'nada que transmita o ayude', c: '#FF4B4B' }], say: 'Un aparato que solo recolecta datos se vale, si no transmite nada ni ayuda.' },
      { v: 'dolphin', h: 'Si no cumple', items: ['El Referee no la deja competir hasta que cumpla'], joke: 'Ni con lentejuelas de contrabando.', say: 'Si no cumple, el Árbitro no la deja competir hasta que cumpla.' }
    ],
    u14l3: [
      { v: 'title', h: 'La alberca', say: 'Medidas de la alberca, luz y seguridad.' },
      { v: 'ill', ill: 'pool', h: 'Alberca de competencia', say: 'Mínimo quince por veinticinco metros, con una zona de doce por doce de tres metros, y el resto de dos.' },
      { v: 'icons', h: 'Agua y luz', cards: [{ b: '27 °C', p: 'pool', t: 'mínimo', c: '#1CB0F6' }, { b: '600 lux', p: 'star', t: 'general', c: '#FFC800' }, { b: '1500 lux', p: 'olympic', t: 'Olímpicos y Mundial', c: '#FF9600' }], say: 'Agua de al menos veintisiete grados. Luz: seiscientos lux, y mil quinientos en Olímpicos y Mundial.' },
      { v: 'icons', h: 'Plataformas', cards: [{ b: '1.0 m', p: 'flag', t: 'salida (mín. 0.5)', c: '#58CC02' }, { b: '0.6 m', p: 'judge', t: 'oficiales, a ≤ 2 m', c: '#1CB0F6' }, { p: 'check', t: 'entrada al centro', c: '#FF9600' }], say: 'Plataforma de salida de un metro, mínimo medio. La de oficiales, sesenta centímetros. Y la entrada, siempre al centro.' },
      { v: 'icons', h: 'Seguridad', cards: [{ b: '3', p: 'swimmer', t: 'salvavidas en eventos', c: '#FF4B4B' }, { b: '2', p: 'swimmer', t: 'en calentamiento', c: '#FF9600' }], say: 'Tres salvavidas en eventos, uno junto a la entrenadora. Dos en el calentamiento.' }
    ],
    /* ---------- Unidad 15 · Masters y Ranking ---------- */
    u15l1: [
      { v: 'title', h: 'Masters', say: 'Lo que cambia en Masters.' },
      { v: 'icons', h: 'Grupos de edad', cards: [{ b: '25-29…80+', t: 'solos y duetos', c: '#1CB0F6' }, { b: '25-34 · 35-49…', t: 'equipos', c: '#CE82FF' }, { b: '25-39 · 40-64…', t: 'combo', c: '#58CC02' }], say: 'Solos y duetos por décadas desde veinticinco. Equipos y combo, en grupos más amplios.' },
      { v: 'calc', h: 'Edad de un equipo', lines: ['Suma de edades ÷ número de atletas', 'Sin reservas', 'Se quitan los decimales', '49.833 → grupo 35-49'], say: 'Se promedia la edad sin reservas y se quitan los decimales: cuarenta y nueve punto ocho nada en treinta y cinco a cuarenta y nueve.' },
      { v: 'icons', h: 'Diferencias', cards: [{ b: '4:00', p: 'clock', t: 'Combo', c: '#FF9600' }, { b: '2.5 m', p: 'pool', t: 'zona profunda', c: '#1CB0F6' }, { p: 'check', t: 'goggles en todas', c: '#58CC02' }, { p: 'team', t: 'mismo club', c: '#CE82FF' }], say: 'Combo de cuatro minutos, zona profunda de dos y medio, goggles en todas las rutinas, y todas del mismo club.' }
    ],
    u15l2: [
      { v: 'title', h: 'El Ranking Mundial', say: 'El Ranking Mundial define el orden de salida.' },
      { v: 'icons', h: '¿Cómo se calcula?', cards: [{ b: '24', p: 'calendar', t: 'meses', c: '#FF4B4B' }, { b: '2', p: 'trophy', t: 'mejores actuaciones', c: '#FFC800' }], say: 'Ventana de veinticuatro meses y las dos mejores actuaciones.' },
      { v: 'icons', h: 'Valor de cada competencia', cards: [{ b: '100', p: 'olympic', t: 'Olímpicos y Mundial', c: '#1CB0F6' }, { b: '90', p: 'world', t: 'Copa del Mundo', c: '#58CC02' }, { b: '60', p: 'flag', t: 'Continentales', c: '#FF9600' }, { p: 'cross', t: 'Junior y Youth: no cuentan', c: '#FF4B4B' }], say: 'Olímpicos y Mundial, cien. Copa del Mundo, noventa. Continentales, sesenta. Junior y Youth no cuentan.' },
      { v: 'vs', h: '¿De quién es el ranking?', left: { p: 'solo', t: 'Solo y Dueto', items: ['de las atletas'] }, right: { p: 'flag', t: 'Equipo', items: ['de la federación'] }, say: 'En solo y dueto, el ranking es de las atletas. En equipo, de la federación.' }
    ],
    /* ---------- Unidad 16 · Casos ---------- */
    u16l1: [
      { v: 'title', h: 'Tú eres la jueza', mood: 'wink', say: '¡La parte más divertida! Ahora tú eres la jueza.' },
      { v: 'icons', h: 'Cómo pensar un caso', cards: [{ n: 1, t: '¿qué evento y categoría?', c: '#1CB0F6' }, { n: 2, t: '¿qué regla aplica?', c: '#CE82FF' }, { n: 3, t: '¿cuánto se resta?', c: '#FF9600' }, { n: 4, t: '¿de dónde se resta?', c: '#58CC02' }], say: 'Cuatro pasos: qué evento, qué regla, cuánto se resta y de dónde.' },
      { v: 'clip', yt: 'PBhFYIv4FXs', h: 'Caso: Equipo Free de 7', tag: 'música de 3:17', say: 'Caso: equipo libre senior de siete atletas, con música de tres diecisiete.' },
      { v: 'calc', h: 'Resolución', lines: ['Límite 3:10 + 5 s = 3:15 → se pasó', '−8 de la rutina', 'Faltó 1 atleta para 8', '−2 del total'], say: 'Límite tres diez más cinco segundos: tres quince. Se pasó: ocho de la rutina. Y como son siete, dos del total. ¡Ahora tú!' }
    ],
    u16l2: [
      { v: 'title', h: 'Calcula una rutina', say: 'Calculemos una rutina de principio a fin.' },
      { v: 'calc', h: 'Elementos', lines: ['8.0 × DD 2.0 = 16.0', '7.0 × DD 3.0 = 21.0', 'Suma: 37.0', 'Sincronía: −2.0', 'Elementos = 35.0'], say: 'Elementos: dieciséis más veintiuno, treinta y siete. Menos dos de sincronía: treinta y cinco.' },
      { v: 'calc', h: 'Artistic Impression', lines: ['Coreografía 24.0', 'Performance 23.25', 'Transitions 22.5', '= 69.75'], say: 'Impresión artística: veinticuatro, más veintitrés veinticinco, más veintidós y medio: sesenta y nueve setenta y cinco.' },
      { v: 'ill', ill: 'board', h: 'La rutina', say: 'Sumas elementos e impresión, y restas penalizaciones, como en este marcador.' }
    ],
    u16l3: [
      { v: 'title', h: 'Mira y reconoce', say: 'En tu examen te ponen rutinas en video. Practiquemos con los videos oficiales.' },
      { v: 'icons', h: 'Cómo ver como jueza', cards: [{ p: 'eye', t: 'mírala completa primero', c: '#1CB0F6' }, { p: 'swimmer', t: 'fíjate en la posición inicial', c: '#FF86C0' }, { p: 'clock', t: 'cuenta giros de pared a pared', c: '#FF9600' }, { p: 'flag', t: '¿cómo termina?', c: '#58CC02' }], say: 'Mírala completa primero, fíjate en la posición inicial, cuenta los giros de pared a pared, y observa cómo termina.' },
      { v: 'clip', yt: 'te8yRoHr0qE', h: '¿Qué ves aquí?', tag: 'Thrust + Spin', say: 'Por ejemplo, aquí: thrust y luego un giro. ¿De cuántos grados? Lo vas a descubrir en las preguntas.' }
    ]
  };
  for (const u of SINCRO.units) for (const L of u.lessons) if (V[L.id]) L.video = V[L.id];
})();
