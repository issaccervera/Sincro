/* Unidad 7 — Posiciones Básicas (Apéndice 1A). Imágenes: diagramas oficiales del reglamento. */
SINCRO.units.push({
  id: 'u07', color: '#F2A541', title: 'Posiciones básicas',
  desc: 'Las 19 posiciones del Apéndice 1A, con dibujos',
  lessons: [
    {
      id: 'u07l1', title: 'Layouts y Ballet Leg', min: 4,
      video: [
        { v: 'title', h: 'Posiciones básicas I', say: 'Biridiana, tú conoces estas posiciones de memoria como entrenadora. Aquí vamos a repasar cómo las define exactamente el reglamento, con los dibujos oficiales.' },
        { v: 'bullets', h: 'En TODAS las posiciones', items: ['Los brazos son opcionales', 'Puntas de pie estiradas, tobillos extendidos', 'Piernas, tronco y cuello extendidos', 'Los dibujos son solo una guía'], say: 'Primero, lo que aplica en todas: los brazos son opcionales, las puntas de los pies estiradas y los tobillos extendidos, las piernas, el tronco y el cuello extendidos, salvo que se diga otra cosa, y los dibujos son solo una guía. Manda lo escrito.' },
        { v: 'img', img: 'p01_back_layout', h: '1 · Back Layout (de espalda)', cap: 'Cara, pecho, muslos y pies en la superficie. Orejas, cadera y tobillos alineados.', say: 'Posición uno, Back Layout, extendida de espalda: cara, pecho, muslos y pies en la superficie, con orejas, cadera y tobillos en línea horizontal.' },
        { v: 'img', img: 'p02_front_layout', h: '2 · Front Layout (de frente)', cap: 'Cabeza, espalda alta, glúteos y talones en la superficie. Cara dentro o fuera.', say: 'Posición dos, Front Layout, extendida boca abajo: cabeza, espalda alta, glúteos y talones en la superficie. La cara puede estar dentro o fuera del agua.' },
        { v: 'img', img: 'p03_ballet_leg', h: '3 · Ballet Leg', cap: 'En Back Layout, una pierna perpendicular a la superficie. Sumergida: nivel del agua entre rodilla y tobillo.', say: 'Posición tres, Ballet Leg: el cuerpo en back layout con una pierna perpendicular a la superficie. En la versión sumergida, cabeza, tronco y pierna horizontal paralelos a la superficie, y el agua queda entre la rodilla y el tobillo de la pierna vertical.' },
        { v: 'img', img: 'p04_flamingo', h: '4 · Flamingo', cap: 'Una pierna vertical; la otra doblada con media pantorrilla frente a la vertical. Pie, espinilla y rodilla en la superficie.', say: 'Posición cuatro, Flamingo: una pierna vertical, y la otra doblada, con la mitad de la pantorrilla frente a la pierna vertical. El pie, la espinilla y la rodilla quedan en la superficie, paralelos a ella.' },
        { v: 'img', img: 'p05_bl_double', h: '5 · Ballet Leg Double', cap: 'Piernas juntas, perpendiculares a la superficie. Cara en la superficie.', say: 'Posición cinco, Ballet Leg Doble: las dos piernas juntas y perpendiculares a la superficie, la cabeza alineada con el tronco y la cara en la superficie. Sumergida, con noventa grados entre tronco y piernas.' }
      ],
      quiz: [
        { t: 'img', img: 'p03_ballet_leg', q: '¿Qué posición es esta?', o: ['Flamingo', 'Ballet Leg', 'Crane', 'Fishtail'], a: 1, x: 'Ballet Leg (BP 3): de espalda, una pierna perpendicular a la superficie.', r: 'Ap. 1A, BP3' },
        { t: 'img', img: 'p04_flamingo', q: '¿Qué posición es esta?', o: ['Ballet Leg Double', 'Tub', 'Flamingo', 'Bent Knee'], a: 2, x: 'Flamingo (BP 4): una pierna vertical y la otra doblada con la espinilla en la superficie.', r: 'Ap. 1A, BP4' },
        { t: 'tf', q: 'En todas las posiciones básicas, los brazos son opcionales.', a: true, x: 'Las posiciones de brazos son opcionales en todas las posiciones básicas.', r: 'Ap. 1A' },
        { t: 'mc', q: 'En el Ballet Leg SUMERGIDO, ¿dónde queda el nivel del agua?', o: ['En la cadera', 'Entre la rodilla y el tobillo', 'En los dedos del pie', 'A media pantorrilla'], a: 1, x: 'Nivel del agua entre la rodilla y el tobillo de la pierna vertical.', r: 'Ap. 1A, BP3b' },
        { t: 'mc', q: 'En el Back Layout, ¿qué debe estar en alineación horizontal?', o: ['Hombros y rodillas', 'Orejas, cadera y tobillos', 'Manos y pies', 'Cabeza y manos'], a: 1, x: 'Cabeza (orejas), cadera y tobillos en alineación horizontal.', r: 'Ap. 1A, BP1' },
        { t: 'tf', q: 'En el Front Layout la cara siempre debe estar fuera del agua.', a: false, x: 'A menos que se especifique otra cosa, la cara puede estar dentro o fuera del agua.', r: 'Ap. 1A, BP2' },
        { t: 'img', img: 'p05_bl_double', q: '¿Qué posición es esta?', o: ['Ballet Leg Double', 'Vertical', 'Back Pike', 'Ballet Leg'], a: 0, x: 'Ballet Leg Double (BP 5): piernas juntas perpendiculares a la superficie.', r: 'Ap. 1A, BP5' }
      ]
    },
    {
      id: 'u07l2', title: 'Vertical, Crane, Fishtail y Pikes', min: 4,
      video: [
        { v: 'title', h: 'Posiciones básicas II', say: 'Seguimos con las posiciones de cabeza abajo y las carpas.' },
        { v: 'img', img: 'p06_vertical', h: '6 · Vertical', cap: 'Cuerpo perpendicular a la superficie, piernas juntas, cabeza abajo. Orejas, cadera y tobillos en línea.', say: 'Posición seis, Vertical: el cuerpo extendido y perpendicular a la superficie, piernas juntas y cabeza hacia abajo, con orejas, cadera y tobillos en línea.' },
        { v: 'img', img: 'p07_crane', h: '7 · Crane', cap: 'Vertical con una pierna hacia adelante a 90° del cuerpo.', say: 'Posición siete, Crane, la grulla: en vertical, con una pierna extendida hacia adelante formando noventa grados con el cuerpo.' },
        { v: 'img', img: 'p08_fishtail', h: '8 · Fishtail', cap: 'Vertical con una pierna adelante; el PIE de esa pierna en la superficie, sin importar la altura de la cadera.', say: 'Posición ocho, Fishtail, cola de pez: en vertical con una pierna hacia adelante, pero aquí lo que importa es que el pie de esa pierna esté en la superficie, sin importar la altura de la cadera. Esa es la diferencia con el Crane.' },
        { v: 'img', img: 'p19_side_fishtail', h: '19 · Side Fishtail', cap: 'Igual que Fishtail, pero la pierna va hacia un lado.', say: 'Y la posición diecinueve, Side Fishtail, es igual pero con la pierna hacia un lado, con el pie en la superficie.' },
        { v: 'img', img: 'p09_tuck', h: '9 · Tuck (bolita)', cap: 'Lo más compacto posible: espalda redonda, piernas juntas, talones cerca de glúteos, cabeza cerca de rodillas.', say: 'Posición nueve, Tuck: el cuerpo lo más compacto posible, espalda redondeada, piernas juntas, talones cerca de los glúteos y la cabeza cerca de las rodillas.' },
        { v: 'img', img: 'p10_front_pike', h: '10 · Front Pike', cap: 'Cuerpo doblado en la cadera a 90°. Piernas juntas y extendidas, espalda recta.', say: 'Posición diez, Front Pike, carpa al frente: el cuerpo doblado en la cadera a noventa grados exactos, piernas extendidas y juntas, y la espalda recta con la cabeza en línea.' },
        { v: 'img', img: 'p11_back_pike', h: '11 · Back Pike', cap: 'Doblado en la cadera a 45° o menos (ángulo agudo).', say: 'Posición once, Back Pike, carpa atrás: doblada en la cadera en un ángulo agudo de cuarenta y cinco grados o menos. Recuerda: front pike noventa, back pike cuarenta y cinco o menos. Y la posición doce está en blanco a propósito.' }
      ],
      quiz: [
        { t: 'mc', q: '¿Cuál es la diferencia principal entre Crane y Fishtail?', o: ['En Crane la pierna va atrás', 'En Crane la pierna está a 90° del cuerpo; en Fishtail el pie está en la superficie sin importar la altura de la cadera', 'No hay diferencia', 'Fishtail es de espalda'], a: 1, x: 'Crane: pierna a 90° del cuerpo. Fishtail: el pie de la pierna adelantada en la superficie, sin importar la altura de cadera.', r: 'Ap. 1A, BP7-8' },
        { t: 'mc', q: '¿Qué ángulo tiene el Front Pike?', o: ['45° o menos', '90°', '120°', '180°'], a: 1, x: 'Front Pike: 90° en la cadera. Back Pike: 45° o menos.', r: 'Ap. 1A, BP10' },
        { t: 'mc', q: '¿Qué ángulo tiene el Back Pike?', o: ['Exactamente 90°', '45° o menos', 'Más de 90°', '180°'], a: 1, x: 'Back Pike: ángulo agudo de 45° o menos.', r: 'Ap. 1A, BP11' },
        { t: 'img', img: 'p07_crane', q: '¿Qué posición es esta?', o: ['Fishtail', 'Knight', 'Crane', 'Vertical'], a: 2, x: 'Crane (BP 7): vertical con una pierna adelante a 90°.', r: 'Ap. 1A, BP7' },
        { t: 'img', img: 'p09_tuck', q: '¿Qué posición es esta?', o: ['Tub', 'Tuck', 'Back Pike', 'Front Pike'], a: 1, x: 'Tuck (BP 9): cuerpo lo más compacto posible.', r: 'Ap. 1A, BP9' },
        { t: 'img', img: 'p10_front_pike', q: '¿Qué posición es esta?', o: ['Front Pike', 'Back Pike', 'Surface Arch', 'Crane'], a: 0, x: 'Front Pike (BP 10): doblada a 90° en la cadera.', r: 'Ap. 1A, BP10' },
        { t: 'tf', q: 'La posición número 12 (BP 12) se dejó en blanco a propósito.', a: true, x: 'El reglamento dice "Intentionally left blank".', r: 'Ap. 1A' },
        { t: 'match', q: 'Une cada posición con su número', p: [['Vertical', 'BP 6'], ['Crane', 'BP 7'], ['Fishtail', 'BP 8'], ['Side Fishtail', 'BP 19']] }
      ]
    },
    {
      id: 'u07l3', title: 'Arcos, Split y Knight', min: 4,
      video: [
        { v: 'title', h: 'Posiciones básicas III', say: 'Terminamos las posiciones con los arcos, las rodillas dobladas, el split y el knight.' },
        { v: 'img', img: 'p13_surface_arch', h: '13 · Surface Arch', cap: 'Espalda baja arqueada; cadera, hombros y cabeza en línea vertical. Piernas juntas en la superficie.', say: 'Posición trece, Surface Arch, arco de superficie: la espalda baja arqueada, con cadera, hombros y cabeza en una línea vertical, y las piernas juntas en la superficie.' },
        { v: 'img', img: 'p14c_bk_vertical', h: '14 · Bent Knee (rodilla doblada)', cap: 'Una pierna doblada con la punta tocando la pierna extendida a la altura de la rodilla o más arriba.', say: 'Posición catorce, Bent Knee, rodilla doblada. Puede ser en front layout, back layout, vertical o arco. Una pierna doblada, con la punta del pie tocando por dentro la pierna extendida, a la altura de la rodilla o más arriba. En vertical, el muslo queda paralelo a la superficie. En layout y arco, el muslo queda perpendicular.' },
        { v: 'img', img: 'p15_tub', h: '15 · Tub', cap: 'Piernas dobladas y juntas; pies y espinillas en la superficie; muslos perpendiculares.', say: 'Posición quince, Tub, la tina: piernas dobladas y juntas, pies y espinillas en la superficie y paralelos a ella, con los muslos perpendiculares. Cara en la superficie.' },
        { v: 'img', img: 'p16a_split_surface', h: '16 · Split', cap: 'Piernas abiertas adelante y atrás, a 180° (flat split). Arco con cadera, hombros y cabeza en vertical.', say: 'Posición dieciséis, Split: piernas abiertas por igual adelante y atrás, paralelas a la superficie, con ciento ochenta grados entre ellas, el famoso split plano. Espalda baja arqueada con cadera, hombros y cabeza en vertical. En superficie, las piernas quedan secas en la superficie; en el split aéreo, airborne, quedan arriba del agua.' },
        { v: 'img', img: 'p17_knight', h: '17 · Knight', cap: 'Arco; una pierna vertical, la otra hacia atrás en la superficie lo más horizontal posible.', say: 'Posición diecisiete, Knight, el caballero: espalda arqueada con cadera, hombros y cabeza en vertical, una pierna vertical, y la otra extendida hacia atrás en la superficie, lo más horizontal posible.' },
        { v: 'img', img: 'p18_knight_variant', h: '18 · Knight Variant', cap: 'Como Knight, pero la pierna de atrás doblada a 90° o menos, muslo y espinilla paralelos a la superficie.', say: 'Y la dieciocho, Knight Variant: igual, pero la pierna de atrás va doblada a noventa grados o menos, con muslo y espinilla paralelos a la superficie.' }
      ],
      quiz: [
        { t: 'img', img: 'p17_knight', q: '¿Qué posición es esta?', o: ['Split', 'Knight', 'Fishtail', 'Surface Arch'], a: 1, x: 'Knight (BP 17): arco, una pierna vertical y la otra atrás en la superficie.', r: 'Ap. 1A, BP17' },
        { t: 'img', img: 'p15_tub', q: '¿Qué posición es esta?', o: ['Tuck', 'Flamingo', 'Tub', 'Bent Knee Back Layout'], a: 2, x: 'Tub (BP 15): piernas dobladas y juntas, espinillas en la superficie.', r: 'Ap. 1A, BP15' },
        { t: 'mc', q: 'En la posición Bent Knee, ¿dónde toca la punta del pie de la pierna doblada?', o: ['El tobillo', 'La rodilla de la pierna extendida o más arriba', 'La cadera', 'Debajo de la rodilla'], a: 1, x: 'La punta toca la parte interna de la pierna extendida, a la altura de la rodilla o más arriba.', r: 'Ap. 1A, BP14' },
        { t: 'mc', q: '¿Cuántos grados hay entre las piernas en un Split?', o: ['90°', '135°', '180°', '45°'], a: 2, x: '180° entre las piernas (flat split).', r: 'Ap. 1A, BP16' },
        { t: 'tf', q: 'En el Airborne Split las piernas están arriba de la superficie del agua.', a: true, x: 'Surface Split: piernas secas en la superficie. Airborne Split: piernas arriba de la superficie.', r: 'Ap. 1A, BP16' },
        { t: 'mc', q: '¿Qué distingue al Knight Variant del Knight?', o: ['La pierna vertical va doblada', 'La pierna de atrás va doblada a 90° o menos', 'No tiene arco', 'Es de espalda'], a: 1, x: 'Knight Variant: la pierna de atrás doblada a 90° o menos, muslo y espinilla paralelos a la superficie.', r: 'Ap. 1A, BP18' },
        { t: 'img', img: 'p13_surface_arch', q: '¿Qué posición es esta?', o: ['Surface Arch', 'Back Pike', 'Front Layout', 'Knight'], a: 0, x: 'Surface Arch (BP 13): espalda baja arqueada, piernas juntas en la superficie.', r: 'Ap. 1A, BP13' },
        { t: 'tf', q: 'En el Bent Knee VERTICAL, el muslo de la pierna doblada queda paralelo a la superficie.', a: true, x: 'En vertical el muslo queda paralelo; en back/front layout y arco, el muslo queda perpendicular.', r: 'Ap. 1A, BP14c' }
      ]
    }
  ]
});
