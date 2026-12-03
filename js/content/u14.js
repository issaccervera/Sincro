/* Unidad 14 — Inscripciones, música, trajes, instalaciones y seguridad (Arts. 4, 6.4, 9, 11, 12, 13). */
SINCRO.units.push({
  id: 'u14', color: '#5D6D7E', title: 'Organización y alberca',
  desc: 'Inscripciones, música, trajes, alberca y seguridad',
  lessons: [
    {
      id: 'u14l1', title: 'Inscripciones y música', min: 4,
      video: [
        { v: 'title', h: 'Inscripciones y música', say: 'Vamos con la parte de organización: plazos de inscripción y reglas de la música.' },
        { v: 'big', big: '4 semanas antes', small: 'Inscripciones, hojas de música y la música', say: 'Al menos cuatro semanas antes de la competencia, cada federación debe inscribir a sus atletas en cada evento, con sus hojas de información de música, y subir la música.' },
        { v: 'bullets', h: 'Cambios después del plazo', items: ['Solo por razones médicas comprobadas', 'Con informe médico a World Aquatics', 'Por otras razones: multa de 500 USD'], say: 'Después de ese plazo, solo se aceptan cambios por razones médicas comprobadas, con un informe médico. Si se hace un cambio por cualquier otra razón, la federación paga una multa de quinientos dólares.' },
        { v: 'bullets', h: 'Reglas de la música (Art. 6.4)', items: ['Se declara el tiempo exacto de la MÚSICA, no del nado', 'Licencias: desde el 1 de enero de 2026 pueden impedir competir sin ellas', 'Prohibido lenguaje ofensivo, vulgar o discriminatorio', 'Sonido: promedio máx. 90 dB, picos máx. 100 dB'], say: 'En la música, se declara el tiempo exacto de la música, no del nado. Se deben subir las licencias de la música; desde el primero de enero de dos mil veintiséis, World Aquatics puede impedir competir a quien no tenga las licencias correctas. Se prohíbe música con lenguaje ofensivo, vulgar o discriminatorio. Y el volumen no debe pasar de noventa decibeles en promedio ni de cien en picos.' },
        { v: 'bullets', h: 'Reservas permitidas (Art. 4.10)', items: ['Solo: 1 reserva', 'Dueto de mujeres: máximo 1 reserva', 'Dueto Mixto: máximo 2 reservas', 'Equipos: máximo 2 reservas'], say: 'En cuanto a reservas: en solo, una. En dueto de mujeres, máximo una. En dueto mixto, máximo dos. Y en equipos, combinada y acrobática, máximo dos reservas.' },
        { v: 'bullets', h: 'Gala de exhibición (Art. 9.1.14)', items: ['Al final de la competencia', 'Rutina NUEVA de 60 a 90 segundos', 'Se permiten vestuario, maquillaje, accesorios e iluminación'], say: 'Y un dato curioso: al final de la competencia, el comité organizador organiza una gala de exhibición, con rutinas nuevas de sesenta a noventa segundos, donde sí se permiten vestuario, maquillaje, accesorios e iluminación.' }
      ],
      quiz: [
        { t: 'mc', q: '¿Con cuánta anticipación se envían las inscripciones y la música?', o: ['1 semana', '2 semanas', '4 semanas', '8 semanas'], a: 2, x: 'Al menos 4 semanas antes del inicio de la competencia.', r: '4.9; 6.4.1.1' },
        { t: 'num', q: '¿De cuántos dólares (USD) es la multa por cambiar una inscripción después del plazo sin razón médica?', a: 500, x: 'Multa de 500 USD.', r: '4.9.2' },
        { t: 'tf', q: 'En el registro de la música se declara el tiempo de nado de la rutina.', a: false, x: 'Se declara el tiempo exacto de la MÚSICA, no el tiempo de nado.', r: '6.4.1.2' },
        { t: 'mc', q: '¿Cuál es el nivel de sonido PROMEDIO máximo permitido?', o: ['80 dB', '90 dB', '100 dB', '110 dB'], a: 1, x: 'Promedio máximo 90 dB (rms) y picos de 100 dB.', r: '6.4.4' },
        { t: 'mc', q: '¿Cuántas reservas puede tener un Dueto Mixto?', o: ['0', '1', '2', '3'], a: 2, x: 'Dueto de mujeres: máximo 1. Dueto Mixto: máximo 2.', r: '4.10.2' },
        { t: 'mc', q: '¿Cuánto dura una rutina de la gala de exhibición?', o: ['30 a 60 s', '60 a 90 s', '90 a 120 s', 'Libre'], a: 1, x: 'Rutina nueva de 60 a 90 segundos; se permiten vestuario, maquillaje, accesorios e iluminación.', r: '9.1.14' }
      ]
    },
    {
      id: 'u14l2', title: 'Traje, maquillaje y accesorios', min: 3,
      video: [
        { v: 'title', h: 'Traje, maquillaje y accesorios', say: 'Ahora lo que las atletas pueden y no pueden usar en una rutina.' },
        { v: 'bullets', h: 'Traje de baño (Art. 11.1)', items: ['Digno y apropiado para competir', 'Sin efecto de desnudez excesiva', 'Puede representar al personaje o el tema'], say: 'El traje de baño debe ser digno y apropiado para una competencia deportiva, sin dar efecto de desnudez excesiva. Puede representar un personaje o el tema de la rutina.' },
        { v: 'table', h: 'En rutinas…', rows: [['Pinza de nariz', 'Sí'], ['Aretes pequeños de broquel', 'Sí'], ['Maquillaje natural', 'Sí'], ['Maquillaje teatral', 'No'], ['Goggles', 'No (salvo razón médica aprobada)'], ['Ropa o accesorios extra', 'No']], say: 'En las rutinas, sí se permite la pinza de nariz, aretes pequeños de broquel, y maquillaje natural que represente la personalidad o el tema. No se permite maquillaje teatral, goggles, ni ropa o accesorios adicionales, salvo por razones médicas aprobadas.' },
        { v: 'bullets', h: 'Aparatos', items: ['Nada que ayude a velocidad, flotación o resistencia', 'Sí: aparato que solo recolecta datos', '…siempre que no transmita nada a la atleta'], say: 'Tampoco se puede usar nada que ayude a la velocidad, la flotación o la resistencia. Sí se permite un aparato que solo recolecte datos, siempre que no pueda transmitir datos, sonidos ni señales a la atleta.' },
        { v: 'bullets', h: 'Si no cumple (Art. 11.3)', items: ['El Árbitro no la deja competir hasta que cumpla'], say: 'Si el Árbitro considera que una atleta no cumple, no la deja competir hasta que cumpla.' }
      ],
      quiz: [
        { t: 'tf', q: 'En una rutina se puede usar maquillaje teatral.', a: false, x: 'No se permite maquillaje teatral; sí maquillaje natural que represente la personalidad o el tema.', r: '11.1.4' },
        { t: 'mc', q: '¿Cuál de estos SÍ se permite en una rutina?', o: ['Goggles', 'Pinza de nariz', 'Guantes', 'Maquillaje teatral'], a: 1, x: 'Se permiten pinza de nariz (o tapones) y aretes pequeños de broquel.', r: '11.1.3' },
        { t: 'tf', q: 'Una atleta puede usar un reloj que solo recolecta datos y no transmite nada.', a: true, x: 'Se permite un aparato automático de recolección de datos que no pueda transmitir ni ayudar al rendimiento.', r: '11.2' },
        { t: 'mc', q: 'Si una atleta no cumple las reglas de traje, ¿qué hace el Árbitro?', o: ['La penaliza con 2 puntos', 'No la deja competir hasta que cumpla', 'La descalifica directamente', 'Nada'], a: 1, x: 'No le permite competir hasta que cumpla con el artículo 11.', r: '11.3' },
        { t: 'mc', q: '¿En qué sesión SÍ se permiten goggles?', o: ['En la Técnica', 'En la Libre', 'En Figuras', 'En ninguna'], a: 2, x: 'En Figuras se permiten goggles y pinza de nariz (art. 5.2). En rutinas solo con razón médica aprobada.', r: '5.2' }
      ]
    },
    {
      id: 'u14l3', title: 'La alberca y la seguridad', min: 4,
      video: [
        { v: 'title', h: 'La alberca y la seguridad', say: 'Por último en esta unidad: las medidas de la alberca, la luz, la plataforma y la seguridad.' },
        { v: 'table', h: 'Alberca general (Art. 12.1)', rows: [['Área mínima', '15 m × 25 m'], ['Zona profunda', '12 m × 12 m de 3.0 m'], ['Resto', 'mínimo 2.0 m'], ['Agua', 'mínimo 27 °C'], ['Luz', 'mínimo 600 lux']], say: 'Una alberca de competencia mide como mínimo quince por veinticinco metros, con una zona de doce por doce metros de al menos tres metros de profundidad, y el resto mínimo dos metros. El agua debe estar al menos a veintisiete grados, y la luz debe ser de al menos seiscientos lux a un metro sobre el agua.' },
        { v: 'table', h: 'Olímpicos y Mundial (Art. 12.2)', rows: [['Alberca de rutinas', '30 m × 20 m × 3.0 m'], ['Luz', 'mínimo 1500 lux'], ['Calentamiento', '25 × 25 m (o 30 × 20) × 3 m']], say: 'En Olímpicos y Mundial, la alberca de rutinas es de mínimo treinta por veinte metros y tres metros de profundidad, con mil quinientos lux, y la de calentamiento de veinticinco por veinticinco o treinta por veinte, también de tres metros.' },
        { v: 'table', h: 'Plataformas', rows: [['Plataforma de salida', '1.0 m ideal (mín. 0.5 m)'], ['Olímpicos/Mundial', 'mín. 0.7 m'], ['Plataforma de oficiales', 'mín. 0.6 m, a no más de 2 m de la orilla'], ['Entrada de las atletas', 'Siempre al centro']], say: 'La plataforma de salida debería medir un metro de alto, y nunca menos de medio metro; en Olímpicos y Mundial, mínimo setenta centímetros, con superficie antiderrapante. La plataforma de oficiales mide mínimo sesenta centímetros y está a no más de dos metros de la orilla. Y la entrada de las atletas siempre es al centro.' },
        { v: 'bullets', h: 'Equipo y seguridad', items: ['4 bocinas subacuáticas en la alberca + 4 en calentamiento', '3 salvavidas en eventos (1 junto a la entrenadora)', '2 salvavidas en calentamiento', 'Estación médica cerca de la plataforma de salida'], say: 'El comité organizador pone cuatro bocinas subacuáticas en la alberca de competencia y cuatro en la de calentamiento. Durante los eventos se necesitan tres salvavidas: uno junto a la entrenadora y dos en lados distintos. En el calentamiento, mínimo dos. Y la estación médica va cerca de la plataforma de salida y de la salida de atletas.' }
      ],
      quiz: [
        { t: 'mc', q: '¿Cuál es el área mínima de una alberca de competencia (general)?', o: ['12 × 12 m', '15 × 25 m', '20 × 30 m', '25 × 25 m'], a: 1, x: '15 m × 25 m, con una zona de 12 × 12 m de al menos 3 m de profundidad.', r: '12.1.1' },
        { t: 'num', q: '¿Cuál es la temperatura MÍNIMA del agua en °C?', a: 27, unit: '°C', x: 'No menos de 27 °C.', r: '12.1.4' },
        { t: 'mc', q: '¿Cuánta luz mínima se necesita en Olímpicos y Mundial?', o: ['600 lux', '1000 lux', '1500 lux', '2000 lux'], a: 2, x: 'General: 600 lux. Olímpicos y Mundial: 1500 lux.', r: '12.2.3' },
        { t: 'num', q: '¿Cuántos salvavidas se requieren durante los eventos?', a: 3, x: '3: uno junto a la entrenadora y dos en distintos lados. En calentamiento, mínimo 2.', r: '13.1.2.1' },
        { t: 'mc', q: '¿Cuál es la altura mínima de la plataforma de salida (general)?', o: ['0.3 m', '0.5 m', '0.7 m', '1.0 m'], a: 1, x: 'Debería ser 1.0 m y nunca menos de 0.5 m (en Olímpicos/Mundial, mínimo 0.7 m).', r: '12.1.6' },
        { t: 'mc', q: 'En una alberca general, fuera de la zona de 12 × 12 m, ¿cuál es la profundidad mínima?', o: ['1.5 m', '1.8 m', '2.0 m', '3.0 m'], a: 2, x: 'El resto del área: no menos de 2.0 m.', r: '12.1.1' },
        { t: 'tf', q: 'La entrada de las atletas siempre debe ser al centro.', a: true, x: '"The Athlete\'s entrance should always be centre-stage."', r: '12.1.7' }
      ]
    }
  ]
});
