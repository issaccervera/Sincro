/* Unidad 10 — Rutinas Técnicas (Apéndices 2 y 3). */
SINCRO.units.push({
  id: 'u10', color: '#2E86AB', title: 'Rutinas técnicas',
  desc: 'Elementos técnicos requeridos (TRE) y sus reglas',
  lessons: [
    {
      id: 'u10l1', title: 'Reglas de la Técnica', min: 4,
      video: [
        { v: 'title', h: 'La Rutina Técnica', say: 'Ahora entramos a las rutinas técnicas. Lo más importante son los elementos técnicos requeridos, que se abrevian TRE.' },
        { v: 'bullets', h: '¿Qué lleva una Técnica? (Art. 2.2)', items: ['Elementos Técnicos Requeridos (TRE)', 'Un número fijo de híbridos y acrobacias', 'Transiciones de libre elección', 'Con música'], say: 'Una rutina técnica lleva los elementos técnicos requeridos, un número predeterminado de híbridos y acrobacias, y transiciones de libre elección, todo con música.' },
        { v: 'bullets', h: 'Versión A o B', items: ['Casi todos los TRE tienen versión A (más difícil) y B', 'Cada una con su DD fijo', 'Se declaran en la Coach Card: TRE1a, TRE1b…', 'Si solo hay una versión: "TRE3", sin letra'], say: 'Casi todos los elementos técnicos tienen una versión A, más difícil, y una versión B, cada una con su grado de dificultad fijo. En la Coach Card se declaran como TRE uno A, TRE uno B, y así. Cuando solo hay una versión, se escribe sin letra, por ejemplo TRE tres.' },
        { v: 'bullets', h: 'El orden (Req. Generales 3 y 4)', items: ['Se pueden nadar en CUALQUIER orden…', '…pero en el orden DECLARADO en la Coach Card', 'Fuera de orden → DD = 0 en ese elemento', 'Se recomienda separarlos con otro contenido'], say: 'Los elementos se pueden hacer en cualquier orden, pero ese orden se declara en la Coach Card antes de la competencia, y hay que respetarlo. Si se nadan fuera del orden declarado, ese elemento vale cero. Y se recomienda separar los elementos con otro contenido para que se puedan juzgar claramente.' },
        { v: 'bullets', h: 'Antes y después (Req. General 8)', items: ['Se pueden agregar movimientos justo antes y después', '"De respiración a respiración" (breath to breath)', 'No suman dificultad', 'No cuentan como híbridos adicionales'], say: 'Se pueden agregar movimientos justo antes y justo después de un elemento técnico, de respiración a respiración. Esos movimientos no suman dificultad, no cuentan como híbrido adicional, y no se escriben en la Coach Card.' },
        { v: 'bullets', h: 'Simultáneo y mismo lado', items: ['Equipo y Dueto de mujeres: TRE, híbridos y transiciones simultáneos y hacia el mismo lado', 'Excepto: orilla, entrada al agua, círculo (equipo), acrobacias', 'Dueto Mixto: SOLO los TRE'], say: 'En equipo y dueto de mujeres, los elementos técnicos, los híbridos y las transiciones deben hacerse al mismo tiempo y viendo hacia el mismo lado, excepto la orilla, la entrada al agua, entrar y salir del círculo, y las acrobacias. En el dueto mixto, solo los elementos técnicos tienen esa restricción.' }
      ],
      quiz: [
        { t: 'tf', q: 'Los Elementos Técnicos Requeridos se pueden nadar en cualquier orden, siempre que sea el orden declarado en la Coach Card.', a: true, x: 'Cualquier orden, pero el declarado. Fuera de orden: DD 0.', r: 'Ap. 2, Req. 3-4' },
        { t: 'mc', q: '¿Cómo se declara en la Coach Card un TRE que solo tiene una versión?', o: ['TRE3a', 'TRE3', 'TRE3-única', 'No se declara'], a: 1, x: 'Sin letra, por ejemplo "TRE3".', r: 'Ap. 6, 7' },
        { t: 'mc', q: 'Los movimientos agregados justo antes y después de un TRE ("breath to breath")…', o: ['Suman dificultad', 'Cuentan como híbrido adicional', 'No suman dificultad ni cuentan como híbrido', 'Están prohibidos'], a: 2, x: 'No agregan dificultad, no son híbridos adicionales y no se ponen en la Coach Card.', r: 'Ap. 2, Req. 8' },
        { t: 'tf', q: 'En el Dueto Mixto Técnica, las transiciones deben ser simultáneas y hacia el mismo lado.', a: false, x: 'En el Mixto, solo los TRE deben ser simultáneos y hacia el mismo lado.', r: 'Ap. 2, Req. 7' },
        { t: 'mc', q: 'En un Equipo Técnica, ¿cuál de estas partes NO necesita ser simultánea y hacia el mismo lado?', o: ['Los híbridos', 'Las transiciones', 'Entrar y salir del círculo', 'Los TRE'], a: 2, x: 'Excepciones: orilla, entrada al agua, entrar/salir del círculo y acrobacias.', r: 'Ap. 2, Req. 6' },
        { t: 'mc', q: 'Los TRE versión A comparados con la versión B suelen ser…', o: ['Más fáciles', 'Más difíciles, con mayor DD', 'Iguales', 'Opcionales'], a: 1, x: 'La versión A tiene mayor DD (más rotación, más giros).', r: 'Ap. 2' }
      ]
    },
    {
      id: 'u10l2', title: 'Los TRE de cada evento', min: 5,
      video: [
        { v: 'title', h: 'Los TRE de cada evento', say: 'Ahora sí, los elementos técnicos de cada evento con su grado de dificultad. Te los muestro y luego los practicamos.' },
        { v: 'table', h: 'Solo Técnica MUJERES', rows: [['1', 'Thrust Cont. Spin 720° (A 2.7) / 360° (B 2.0)'], ['2', 'Clepsydra (única, 3.5)'], ['3', 'Porpoise Two Directions Spin Up 720° (A 3.1) / 360° (B 2.6)'], ['4', 'Pacific Closing 360° (A 3.6) / Pacific (B 3.5)'], ['5', 'Rocket Split Spin 720° (A 2.5) / 360° (B 2.2)']], say: 'Solo técnica de mujeres: uno, thrust continuous spin. Dos, Clepsydra, que solo tiene una versión y vale tres punto cinco. Tres, porpoise two directions spin up. Cuatro, Pacific closing trescientos sesenta, que es el de mayor dificultad con tres punto seis. Cinco, rocket split spin.' },
        { v: 'table', h: 'Solo Técnica HOMBRES', rows: [['1', 'Thrust Cont. Spin 720° (2.7) / 360° (2.0)'], ['2', 'Poseidon Full Twist (2.4) / Half Twist (1.9)'], ['3', 'Triton Full Twist (3.2) / Half Twist (3.0)'], ['4', 'Sylpha Spinning 360° (2.2) / 180° (2.1)'], ['5', 'Atlas Cont. Spin 1080° (2.6) / 360° (1.9)']], say: 'Solo técnica de hombres: thrust continuous spin, Poseidon, Tritón, Sylpha y Atlas, cada uno con versión A y B.' },
        { v: 'table', h: 'Dueto Técnica MUJERES', rows: [['1', 'Thrust Bent Knee Twirl Spin 360° (2.3) / 180° (2.1)'], ['2', 'Rocket Split Catch Spin 360° (2.5) / 180° (2.4)'], ['3', 'Sundial (única, 3.6)'], ['4', 'Swan Half Twist (3.4) / Swan (2.9)'], ['5', 'Mercury Cont. Spin 720° (2.7) / 360° (2.5)']], say: 'Dueto técnica de mujeres: thrust bent knee twirl spin, rocket split catch spin, Sundial que es única con tres punto seis, Swan, y Mercury.' },
        { v: 'table', h: 'Dueto Mixto Técnica (¡solo 3!)', rows: [['1', 'Albatross Helicopter Cont. Spin 720° (3.1) / 360° (2.9)'], ['2', 'Osprey Rotation 180° (2.3) / Osprey (2.2)'], ['3', 'Seraphin Twirl (3.2) / Seraphin (2.9)']], say: 'El dueto mixto técnica solo tiene tres elementos técnicos: Albatross helicopter, Osprey y Seraphin.' },
        { v: 'table', h: 'Equipo Técnica', rows: [['1', 'Fouetté 540° Helicopter (2.2) / 360° (1.9)'], ['2', 'Cyclone Full Twist (2.8) / Half Twist (2.6)'], ['3', 'Thrust Spin 360° (2.1) / 180° (1.9)'], ['4', 'Rocket Split Spin 360° (2.4) / 180° (2.3)'], ['5', 'Elaris Pattern Change Combined Spin 720° (3.4) / 360° (3.2)']], say: 'Y equipo técnica: Fouetté helicopter, Cyclone, thrust spin, rocket split spin, y Elaris pattern change combined spin, donde todas deben hacer un cambio de figura claro, viendo hacia el mismo lado, con traslado obvio.' }
      ],
      quiz: [
        { t: 'mc', q: '¿Qué Elemento Técnico del Solo de mujeres tiene una sola versión?', o: ['Pacific', 'Clepsydra', 'Rocket Split Spin', 'Porpoise Two Directions'], a: 1, x: 'TRE 2 de Solo mujeres: Clepsydra, sin versión B (DD 3.5).', r: 'Ap. 2' },
        { t: 'mc', q: '¿Qué Elemento Técnico del Dueto de mujeres tiene una sola versión?', o: ['Swan', 'Mercury', 'Sundial', 'Rocket Split Catch Spin'], a: 2, x: 'TRE 3 del Dueto: Sundial, DD 3.6, sin versión B.', r: 'Ap. 2' },
        { t: 'num', q: '¿Cuántos Elementos Técnicos Requeridos tiene el Dueto Mixto Técnica?', a: 3, x: 'El Mixto tiene 3 TRE: Albatross Helicopter, Osprey y Seraphin. Los demás eventos tienen 5.', r: 'Ap. 2' },
        { t: 'match', q: 'Une cada TRE con su evento', p: [['Clepsydra', 'Solo Técnica mujeres'], ['Triton', 'Solo Técnica hombres'], ['Sundial', 'Dueto Técnica mujeres'], ['Elaris', 'Equipo Técnica']] },
        { t: 'mc', q: '¿Cuál es el DD de Pacific Closing 360° (Solo mujeres, TRE 4A)?', o: ['3.1', '3.4', '3.5', '3.6'], a: 3, x: 'Pacific Closing 360° (4A): 3.6. Pacific (4B): 3.5.', r: 'Ap. 2' },
        { t: 'mc', q: 'En el Elaris Pattern Change (Equipo TRE 5), durante el cambio de figura las atletas…', o: ['Pueden ver hacia distintos lados', 'Deben ver hacia el mismo lado, pero no tienen que viajar en la misma dirección', 'No deben moverse', 'Deben hacer un círculo'], a: 1, x: 'Mismo lado, pero no necesariamente la misma dirección de traslado; todas deben mostrar un traslado obvio.', r: 'Ap. 2, Elaris' },
        { t: 'match', q: 'Une cada TRE del Dueto Mixto con su número', p: [['Albatross Helicopter', 'TRE 1'], ['Osprey', 'TRE 2'], ['Seraphin', 'TRE 3']] },
        { t: 'yt', yt: 'Q29iZYVmYoU', q: 'Mira el video oficial. Es un TRE de Solo mujeres sin versión B. ¿Cuál es?', o: ['Pacific', 'Clepsydra', 'Sundial', 'Swan'], a: 1, x: 'Clepsydra (TRE 2 Solo mujeres, DD 3.5).', r: 'Ap. 2' }
      ],
      videos: [
        { yt: 'Iq3NWms5ZGo', t: 'Solo M · TRE 1A Thrust Continuous Spin 720°' },
        { yt: 'Q29iZYVmYoU', t: 'Solo M · TRE 2 Clepsydra' },
        { yt: '_LQN5o6HVso', t: 'Solo M · TRE 3A Porpoise Two Directions Spin Up 720°' },
        { yt: '1Y_kr-Ru7Hw', t: 'Solo M · TRE 4A Pacific Closing 360°' },
        { yt: 'jmn5GmJvuXs', t: 'Solo M · TRE 5A Rocket Split Spin 720°' },
        { yt: 'yLQS63i4_h8', t: 'Dueto · TRE 1A Thrust Bent Knee Twirl Spin 360°' },
        { yt: 'F93NdUL8iwQ', t: 'Dueto · TRE 2A Rocket Split Catch Spin 360°' },
        { yt: 'X1vEmcb0w5w', t: 'Dueto · TRE 3 Sundial' },
        { yt: 'uwgyrGub9d4', t: 'Dueto · TRE 4A Swan Half Twist' },
        { yt: '9WYScxulPHc', t: 'Dueto · TRE 5A Mercury Continuous Spin 720°' },
        { yt: 'Qbm-SXxzsSU', t: 'Mixto · TRE 1A Albatross Helicopter 720°' },
        { yt: 'mMIuYvptqd8', t: 'Mixto · TRE 2A Osprey Rotation 180°' },
        { yt: 'cTq3mFM4PHc', t: 'Mixto · TRE 3A Seraphin Twirl' },
        { yt: 'axvM1nKElrc', t: 'Equipo · TRE 1A Fouetté 540° Helicopter' },
        { yt: 'i5TCQwqP6xQ', t: 'Equipo · TRE 2A Cyclone Full Twist' },
        { yt: 'te8yRoHr0qE', t: 'Equipo · TRE 3A Thrust Spin 360°' },
        { yt: 'g3w7eV8Mo8E', t: 'Equipo · TRE 4A Rocket Split Spin 360°' },
        { yt: 'PBhFYIv4FXs', t: 'Equipo · TRE 5A Elaris Pattern Change 720°' },
        { yt: 'c_Vkr10guUk', t: 'Solo H · TRE 3A Triton Full Twist' },
        { yt: 'ysOotIP4jD0', t: 'Solo H · TRE 5A Atlas Continuous Spin 1080°' }
      ]
    },
    {
      id: 'u10l3', title: 'Cuántos elementos lleva', min: 4,
      video: [
        { v: 'title', h: '¿Cuántos elementos lleva cada técnica?', say: 'Además de los elementos técnicos, cada rutina técnica lleva otros elementos obligatorios. Esto viene en el apéndice tres.' },
        { v: 'table', h: 'Técnicas Senior/Junior (Ap. 3)', rows: [['Solo (M y H) · 2:00', '6 = 5 TRE + 1 híbrido'], ['Dueto mujeres · 2:20', '7 = 5 TRE + 1 híbrido + 1 acro de pareja'], ['Dueto Mixto · 2:20', '7 = 3 TRE + 2 híbridos + 2 acros de pareja'], ['Equipo · 2:50', '8 = 5 TRE + 1 híbrido + 2 acros de equipo']], say: 'El solo técnico lleva seis elementos: cinco técnicos y un híbrido. El dueto de mujeres siete: cinco técnicos, un híbrido y una acrobacia de pareja. El dueto mixto siete: tres técnicos, dos híbridos y dos acrobacias de pareja. Y el equipo ocho: cinco técnicos, un híbrido y dos acrobacias de equipo.' },
        { v: 'bullets', h: 'Requisitos especiales', items: ['Equipo: el híbrido debe incluir una CADENCIA', 'Equipo: las 2 acros de grupos principales DIFERENTES', 'Equipo: máximo 1 círculo', 'Mixto: 1 híbrido requerido con 1 Thrust y 2 Conexiones diferentes (ej. T8 C3 C4)', 'Mixto: 3 conexiones en superficie (SuCon) y no repetir acros'], say: 'Requisitos especiales: en equipo, el híbrido debe incluir una acción en cadencia, las dos acrobacias deben ser de dos grupos principales diferentes, y máximo un círculo. En el dueto mixto, uno de los híbridos es requerido: debe llevar solo una declaración de thrust y dos conexiones diferentes. Además tres conexiones sostenidas en superficie, y no se repiten acrobacias.' },
        { v: 'bullets', h: 'Si faltan…', items: ['Falta el híbrido adicional o la acro requerida → −8 de Elementos', 'Equipo: acro que pasa de 3.00 de DD → Marca Base', 'Mixto: híbrido requerido con más de 1 Thrust o 2 Conexiones → Marca Base', 'Mixto: repetir la acro de pareja → Marca Base'], say: 'Si falta el híbrido adicional o la acrobacia requerida, son ocho puntos de elementos. En equipo técnica, la acrobacia no puede pasar de tres punto cero de dificultad, incluida la marca base, o va a marca base. Y en el mixto, si el híbrido requerido lleva más de un thrust o más de dos conexiones, o si se repite una acrobacia de pareja, va a marca base.' }
      ],
      quiz: [
        { t: 'num', q: '¿Cuántos elementos en total lleva un Solo Técnica?', a: 6, x: '5 TRE + 1 híbrido con DD = 6 elementos.', r: 'Ap. 3' },
        { t: 'num', q: '¿Cuántos elementos en total lleva un Equipo Técnica?', a: 8, x: '5 TRE + 1 híbrido + 2 acrobacias de equipo = 8.', r: 'Ap. 3' },
        { t: 'mc', q: '¿Qué debe incluir el híbrido del Equipo Técnica?', o: ['Un Thrust', 'Una acción en cadencia', 'Una conexión', 'Un Split'], a: 1, x: 'El híbrido del Equipo Técnica debe incluir una acción en cadencia (cadence).', r: 'Ap. 3' },
        { t: 'mc', q: 'El híbrido REQUERIDO del Dueto Mixto Técnica debe tener…', o: ['2 Thrusts y 1 Conexión', 'Solo 1 Thrust y 2 Conexiones diferentes', '3 Conexiones', 'Un spin de 720°'], a: 1, x: 'Solo una declaración de Thrust y dos Conexiones diferentes (ej. T8 C3 C4).', r: 'Ap. 3; 6.9.13.2' },
        { t: 'mc', q: 'En el Equipo Técnica, las 2 acrobacias deben ser…', o: ['Del mismo grupo', 'De dos grupos principales diferentes', 'Solo del Grupo A', 'Libres'], a: 1, x: 'Dos acrobacias de equipo de dos grupos principales diferentes.', r: 'Ap. 3' },
        { t: 'mc', q: 'Un Dueto Técnica de mujeres no hizo su acrobacia de pareja. ¿Penalización?', o: ['Marca Base', '−2 de Elementos', '−8 de Elementos', '−8 de la rutina'], a: 2, x: 'Requisito adicional #7 (1 acrobacia de pareja) no cumplido: −8 de Elementos.', r: '6.8.13' },
        { t: 'tf', q: 'En el Equipo Técnica la acrobacia no puede pasar de 3.00 de DD (incluida la Marca Base de 0.5).', a: true, x: 'Si la excede, se aplica Marca Base (art. 6.10.16).', r: '6.10.16' }
      ]
    }
  ]
});
