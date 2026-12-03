/* Unidad 4 — Cómo se califica una rutina. */
SINCRO.units.push({
  id: 'u04', color: '#58CC02', title: 'Cómo se califica',
  desc: 'La escala, los paneles y las fórmulas',
  lessons: [
    {
      id: 'u04l1', title: 'La escala de 0 a 10', min: 3,
      video: [
        { v: 'title', h: 'La escala de calificación', say: 'Ahora sí, Biridiana, el corazón del trabajo de una jueza: la escala de calificación.' },
        { v: 'ill', ill: 'scale', h: 'La escala de 0 a 10', cap: 'Rutinas: de 0.25 en 0.25 · Figuras: de décima en décima', say: 'Así se ve la escala: del cero al diez, con un nombre para cada rango. Los colores te ayudan a recordarla: rojo es muy débil, amarillo satisfactorio, verde muy bueno, y morado, ¡casi perfecto!' },
        { v: 'big', big: '0 a 10', small: 'en saltos de 0.25 (rutinas)', say: 'En las rutinas, cada jueza califica de cero a diez, en intervalos de un cuarto de punto: por ejemplo, siete, siete punto veinticinco, siete punto cinco, siete punto setenta y cinco.' },
        { v: 'table', h: 'Escala de rutinas (Art. 6.6.1)', rows: [['Perfecto (Perfect)', '10'], ['Casi perfecto (Near perfect)', '9.75 – 9.5'], ['Excelente (Excellent)', '9.25 – 9.0'], ['Muy bueno (Very good)', '8.75 – 8.0'], ['Bueno (Good)', '7.75 – 7.0'], ['Competente (Competent)', '6.75 – 6.0'], ['Satisfactorio (Satisfactory)', '5.75 – 5.0'], ['Deficiente (Deficient)', '4.75 – 4.0'], ['Débil (Weak)', '3.75 – 3.0'], ['Muy débil (Very weak)', '2.75 – 2.0'], ['Apenas reconocible', '1.75 – 0.25'], ['Fallado por completo', '0']], say: 'Cada rango tiene un nombre: diez es perfecto. Nueve setenta y cinco a nueve y medio, casi perfecto. Nueve veinticinco a nueve, excelente. De ocho a ocho setenta y cinco, muy bueno. De siete a siete setenta y cinco, bueno. De seis, competente. De cinco, satisfactorio. De cuatro, deficiente. De tres, débil. De dos, muy débil. Menos de dos, apenas reconocible. Y cero, completamente fallado.' },
        { v: 'big', big: '0 a 10', small: 'en décimas (Figuras)', say: 'En figuras la escala es igual en nombres, pero se califica con décimas: por ejemplo siete punto tres. En figuras, casi perfecto es nueve punto cinco a nueve punto nueve.' },
        { v: 'dolphin', h: 'Truco', items: ['Cada número entero empieza un nombre', '8 = Muy bueno · 7 = Bueno · 6 = Competente', '5 = Satisfactorio · 4 = Deficiente'], say: 'Un truco: cada número entero abre una palabra. Ocho, muy bueno. Siete, bueno. Seis, competente. Cinco, satisfactorio. Cuatro, deficiente. Tres, débil. Dos, muy débil.' }
      ],
      quiz: [
        { t: 'mc', c: 'Estás en el panel de una Free Routine.', ill: 'scale', q: '¿De cuánto en cuánto puedes calificar?', o: ['Décimas (0.1)', 'Cuartos de punto (0.25)', 'Medios puntos (0.5)', 'Puntos enteros'], a: 1, x: 'Rutinas: de 0 a 10 en intervalos de 0.25. Figuras: en décimas.', r: '6.6.1' },
        { t: 'mc', c: 'Una jueza da 8.5 a una rutina.', q: '¿Cómo se llama ese rango en la escala?', o: ['Excelente', 'Muy bueno', 'Bueno', 'Casi perfecto'], a: 1, x: 'De 8.0 a 8.75 es "Muy bueno" (Very good).', r: '6.6.1' },
        { t: 'mc', c: 'Una jueza da 6.25 a una rutina.', q: '¿Cómo se llama ese rango en la escala?', o: ['Satisfactorio', 'Bueno', 'Competente', 'Deficiente'], a: 2, x: 'De 6.0 a 6.75 es "Competente" (Competent).', r: '6.6.1' },
        { t: 'tf', c: 'Estás calificando una Technical Routine.', q: '¿Puedes poner 7.3?', a: false, x: 'En rutinas solo se usan cuartos de punto: 7.25 o 7.5. El 7.3 sí sería posible en Figuras.', r: '6.6.1' },
        { t: 'match', q: 'Une cada calificación con su nombre', p: [['9.25', 'Excelente'], ['7.5', 'Bueno'], ['5.0', 'Satisfactorio'], ['3.25', 'Débil']] },
        { t: 'mc', c: 'En Figures se califica con décimas.', q: '¿Qué rango es "Near perfect" en Figures?', o: ['9.9 – 9.5', '9.75 – 9.5', '9.4 – 9.0', '10'], a: 0, x: 'Figuras usan décimas: Casi perfecto = 9.9 a 9.5.', r: '5.5.1' },
        { t: 'mc', c: 'Una rutina casi no se pudo reconocer.', q: '¿Cómo se llama el rango de 1.75 a 0.25?', o: ['Muy débil', 'Apenas reconocible', 'Fallado por completo', 'Débil'], a: 1, x: 'Apenas reconocible (Hardly recognisable): 1.75 – 0.25. El 0 es "Fallado por completo".', r: '6.6.1' }
      ]
    },
    {
      id: 'u04l2', title: 'Qué califica cada panel', min: 4,
      video: [
        { v: 'title', h: '¿Qué califica cada panel?', say: 'Ya sabes que hay dos paneles. Ahora veamos qué califica cada uno.' },
        { v: 'bullets', h: 'Panel de Elementos (Art. 6.6.2)', items: ['1 calificación por CADA elemento', 'Elementos técnicos requeridos (TRE)', 'Híbridos y acrobacias', 'Se juzga la EJECUCIÓN'], say: 'Cada jueza del panel de elementos da una calificación por cada elemento: los elementos técnicos requeridos, los híbridos y las acrobacias. Lo que se juzga es la ejecución: qué tan bien se hacen esas habilidades tan especializadas.' },
        { v: 'bullets', h: 'Panel de Impresión Artística (Art. 6.6.3)', items: ['3 calificaciones por jueza:', '1. Coreografía y Musicalidad (CH/MU)', '2. Desempeño (Performance, EP)', '3. Transiciones (Tr)'], say: 'Cada jueza de impresión artística da tres calificaciones: coreografía y musicalidad, desempeño, y transiciones.' },
        { v: 'bullets', h: 'Coreografía y Musicalidad', items: ['Creatividad al componer la rutina', 'Variedad, creatividad e innovación', 'Uso de toda la alberca (pool coverage)', 'Expresar el ánimo y la estructura de la música'], say: 'En coreografía y musicalidad se considera la creatividad al combinar lo artístico y lo técnico, la variedad e innovación, cómo usan toda la alberca, y cómo expresan el ánimo y la estructura de la música, sincronizadas con ella.' },
        { v: 'bullets', h: 'Desempeño (Performance)', items: ['Cómo presentan la rutina al público', 'Incluye la caminata y los movimientos en orilla', 'Lenguaje corporal, poder físico y emocional', 'Confianza y dominio total'], say: 'En desempeño se considera cómo presentan la rutina al público, incluyendo la caminata y los movimientos en la orilla, el lenguaje corporal, la fuerza física y emocional, la confianza y el dominio total.' },
        { v: 'bullets', h: 'Transiciones', items: ['Ejecución y complejidad por igual', 'Propulsiones, brazadas, eggbeater', 'Combinaciones de ballet leg, flexibilidad', 'Cambios de patrón y acciones asistidas en pareja'], say: 'Y en transiciones se considera por igual la ejecución y la complejidad de los movimientos que unen los elementos: propulsiones, brazadas, el eggbeater o batidora, combinaciones de ballet leg, flexibilidad en superficie, cambios de figura del grupo, y acciones asistidas en pareja.' }
      ],
      quiz: [
        { t: 'mc', c: 'Te toca el panel de Artistic Impression.', q: '¿Cuántas calificaciones das por cada rutina?', o: ['1', '2', '3', 'Una por elemento'], a: 2, x: 'Tres: Coreografía y Musicalidad, Desempeño y Transiciones.', r: '6.6.3' },
        { t: 'mc', c: 'Te toca el panel de Elementos.', q: '¿Cuántas calificaciones das por cada rutina?', o: ['Una sola', 'Tres', 'Una por cada elemento', 'Dos'], a: 2, x: 'Una calificación de ejecución por cada elemento (técnicos, híbridos y acrobacias).', r: '6.6.2' },
        { t: 'mc', c: 'Un equipo hizo una caminata de entrada espectacular, con mucha actitud.', q: '¿En qué calificación lo premias?', o: ['Transiciones', 'Desempeño (Performance)', 'Coreografía y Musicalidad', 'Elementos'], a: 1, x: 'El Desempeño considera la presentación, incluida la caminata y los movimientos en la orilla.', r: '6.6.3.2' },
        { t: 'mc', c: 'El dueto recorrió toda la alberca de punta a punta (pool coverage).', q: '¿En qué calificación se considera?', o: ['Coreografía y Musicalidad', 'Desempeño', 'Transiciones', 'Ejecución de elementos'], a: 0, x: 'La cobertura de la alberca es parte de Coreografía y Musicalidad.', r: '6.6.3.1' },
        { t: 'mc', c: 'En un dueto, una atleta impulsa a la otra cerca de la superficie (acción asistida en pareja).', q: '¿Dónde se califica eso?', o: ['Como acrobacias', 'En Transiciones', 'En Desempeño', 'No se califican'], a: 1, x: 'Las acciones asistidas en pareja forman parte de las Transiciones.', r: '6.6.3.3' },
        { t: 'match', q: 'Une cada aspecto con su calificación', p: [['Expresar el ánimo de la música', 'Coreografía y Musicalidad'], ['Confianza y lenguaje corporal', 'Desempeño'], ['Eggbeater y brazadas', 'Transiciones'], ['Qué tan bien se hace un híbrido', 'Elementos']] },
        { t: 'tf', q: 'En Transiciones se consideran por igual la ejecución y la complejidad.', a: true, x: 'El artículo 6.6.3.3 dice que se consideran "equally": ejecución y complejidad.', r: '6.6.3.3' }
      ]
    },
    {
      id: 'u04l3', title: 'La fórmula', min: 5,
      video: [
        { v: 'title', h: 'La fórmula de la calificación', say: 'Vamos con las fórmulas. No te preocupes, lo vamos a hacer paso a paso, con un ejemplo.' },
        { v: 'ill', ill: 'cards', h: 'Las 5 juezas califican un elemento', cap: 'Se tachan la más alta y la más baja', say: 'Mira las cinco tarjetas: siete y medio, ocho, siete setenta y cinco, ocho veinticinco y siete. Tachamos la más alta, ocho veinticinco, y la más baja, siete. Quedan tres.' },
        { v: 'calc', h: 'Calificación de un Elemento (Art. 6.17.3)', lines: ['5 juezas: 7.5 · 8.0 · 7.75 · 8.25 · 7.0', 'Quito la más alta (8.25) y la más baja (7.0)', 'Sumo: 7.5 + 8.0 + 7.75 = 23.25', 'Divido entre 3: 23.25 ÷ 3 = 7.75', 'Multiplico por la dificultad (DD 2.5): 7.75 × 2.5 = 19.375'], say: 'Para cada elemento: las cinco juezas dan su calificación. Se quita la más alta y la más baja. Se suman las tres que quedan. Se divide entre tres. Y el resultado se multiplica por el grado de dificultad del elemento, que se escribe DD.' },
        { v: 'calc', h: 'Impresión Artística (Art. 6.17.4)', lines: ['Coreografía: 8.0 · 8.25 · 7.75 · 8.5 · 8.0', 'Quito la más alta (8.5) y la más baja (7.75)', 'Sumo las 3 que quedan: 8.0 + 8.25 + 8.0 = 24.25', '¡NO se divide entre 3!'], say: 'En impresión artística es casi igual: se quitan la más alta y la más baja, y se suman las tres que quedan. Pero ojo, aquí no se divide entre tres. Se queda la suma.' },
        { v: 'calc', h: 'Las fórmulas (Art. 6.17.1)', lines: ['Elementos = Σ (DD × Ejecución) − sincronía − penalizaciones', 'Impresión Artística = CH/MU + Desempeño + Transiciones − penalizaciones', 'Rutina = Elementos + Impresión Artística − penalizaciones'], say: 'La calificación de elementos es la suma de cada dificultad por su ejecución, menos los errores de sincronía y otras penalizaciones. La impresión artística es coreografía y musicalidad, más desempeño, más transiciones. Y la calificación de la rutina es elementos más impresión artística, menos penalizaciones.' },
        { v: 'bullets', h: '¿Qué es el DD?', items: ['DD = Degree of Difficulty (Grado de Dificultad)', 'Elementos técnicos: DD fijo de la tabla', 'Elementos libres: Marca Base + componentes + bonos'], say: 'El DD, grado de dificultad, en los elementos técnicos requeridos es un valor fijo de la tabla. En los elementos libres, como los híbridos y acrobacias, es la marca base más el valor de cada componente, más los bonos.' },
        { v: 'dolphin', h: 'Recuerda', items: ['Elementos: quita alta y baja → suma → ÷ 3 → × DD', 'Impresión: quita alta y baja → suma (sin dividir)'], say: 'Recuerda: en elementos se divide entre tres y se multiplica por la dificultad. En impresión artística solo se suman las tres del centro. ¡Vamos a practicar con números!' }
      ],
      quiz: [
        { t: 'order', q: 'Ordena los pasos para calcular la calificación de un ELEMENTO', o: ['Quitar la calificación más alta y la más baja', 'Sumar las 3 que quedan', 'Dividir entre 3', 'Multiplicar por el DD'], x: 'Así lo indica el artículo 6.17.3.', r: '6.17.3' },
        { t: 'num', c: 'Las 5 juezas de Elementos dan: 8.0 · 8.5 · 7.5 · 8.0 · 9.0', hint: 'cards', cap: 'Así se hace (con otros números): se quitan la más alta y la más baja', q: '¿Cuál es el promedio de las 3 que quedan? (antes de multiplicar por el DD)', a: 8.1667, tol: 0.01, x: 'Quito 9.0 y 7.5. Quedan 8.0 + 8.5 + 8.0 = 24.5. 24.5 ÷ 3 = 8.1667 (aprox. 8.17).', r: '6.17.3' },
        { t: 'num', c: 'Un elemento tiene promedio de Execution 8.0 y Degree of Difficulty 2.5.', q: '¿Cuánto vale ese elemento?', a: 20, tol: 0.001, x: '8.0 × 2.5 = 20.', r: '6.17.3.4' },
        { t: 'num', c: 'Panel de Artistic Impression, calificación de Performance: 7.0 · 7.5 · 7.25 · 8.0 · 7.5', q: '¿Cuál es el resultado de ese aspecto?', a: 22.25, tol: 0.001, x: 'Quito 8.0 y 7.0. Sumo 7.5 + 7.25 + 7.5 = 22.25. En Impresión Artística NO se divide entre 3.', r: '6.17.4' },
        { t: 'tf', q: 'En Impresión Artística, después de quitar la más alta y la más baja, se divide la suma entre 3.', a: false, x: 'No: en Impresión Artística solo se suman las 3 que quedan.', r: '6.17.4' },
        { t: 'mc', q: '¿De qué calificación se restan los errores de sincronía?', o: ['De la Impresión Artística', 'De la calificación de Elementos', 'Del total final', 'De Transiciones'], a: 1, x: 'Elementos = Σ(DD × Ejecución) − errores de sincronía − otras penalizaciones.', r: '6.17.1.1' },
        { t: 'mc', q: 'La calificación de la rutina es…', o: ['Elementos + Impresión Artística − penalizaciones', 'Elementos × Impresión Artística', 'El promedio de los dos paneles', 'Solo la calificación de Elementos'], a: 0, x: 'Rutina = Elementos + Impresión Artística − otras penalizaciones.', r: '6.17.1.3' }
      ]
    },
    {
      id: 'u04l4', title: 'Resultado final y empates', min: 3,
      video: [
        { v: 'title', h: 'Resultado final y empates', say: 'Ya calificamos rutinas. Ahora, ¿cómo se decide quién gana el evento? Y si hay empate, ¿qué pasa?' },
        { v: 'bullets', h: 'Resultado final (Art. 7.2)', items: ['Se suman las sesiones del evento', 'Si hay preliminar y final: cuenta la FINAL', '2 sesiones: Figuras + Libre, o Técnica + Libre', '3 sesiones: Técnica + Libre + Acrobática'], say: 'El resultado final se obtiene sumando las sesiones que forman el evento. Si hubo preliminar y final, la calificación de la final reemplaza a la de la preliminar. Hay eventos de una sesión, de dos sesiones, como figuras más libre o técnica más libre, y de tres sesiones: técnica, libre y acrobática.' },
        { v: 'calc', h: 'Desempate (Art. 7.3)', lines: ['Empate calculado con 4 decimales', '1.º Mayor calificación de Elementos', '2.º Mayor Coreografía y Musicalidad', '3.º Mayor DD total verificado', 'Eventos combinados: luego mayor rutina Libre, etc.'], say: 'Si hay empate, calculado con cuatro decimales, se desempata así: primero, gana quien tenga más alta la calificación de elementos. Si sigue el empate, la coreografía y musicalidad más alta. Después, el mayor grado de dificultad total verificado. Y en eventos combinados se sigue con la rutina libre más alta, sus elementos, su coreografía, y al final los elementos de la técnica.' },
        { v: 'table', h: 'Resultados especiales', rows: [['DNS', 'No se presentó (did not start)'], ['DSQ', 'Descalificada']], say: 'Si una atleta inscrita no está en la cámara de llamado a la hora, se registra como DNS, no se presentó. Si la descalifican, se registra como DSQ. En ambos casos va abajo de todas las que sí tuvieron calificación.' }
      ],
      quiz: [
        { t: 'order', q: 'Ordena los criterios de desempate (art. 7.3), del primero al último', o: ['Mayor calificación de Elementos', 'Mayor Coreografía y Musicalidad', 'Mayor DD total verificado'], x: 'Primero Elementos, luego Coreografía y Musicalidad, luego DD total verificado.', r: '7.3' },
        { t: 'mc', q: 'Si hubo preliminar y final, ¿qué calificación cuenta para el resultado final?', o: ['La suma de las dos', 'El promedio', 'La de la final', 'La más alta'], a: 2, x: 'La calificación de la final reemplaza a la de la preliminar.', r: '7.2' },
        { t: 'num', q: '¿Con cuántos decimales se calcula si hay un empate?', a: 4, x: 'Las calificaciones se comparan calculadas a 4 decimales.', r: '7.3' },
        { t: 'mc', q: '¿Qué significa DNS en los resultados?', o: ['Descalificada', 'No se presentó (did not start)', 'No terminó', 'Sin ranking'], a: 1, x: 'DNS = did not start, también llamado "scratched".', r: '7.4' },
        { t: 'tf', q: 'Si el Árbitro ve personalmente una infracción a las reglas, descalifica a la atleta, dueto o equipo.', a: true, x: 'Si el Árbitro lo observa personalmente, descalifica. Si lo reporta otro oficial, el Árbitro PUEDE descalificar.', r: '7.5' },
        { t: 'mc', q: 'Un evento que incluye Técnica, Libre y Acrobática tiene…', o: ['1 sesión', '2 sesiones', '3 sesiones', '4 sesiones'], a: 2, x: 'Eventos de 3 sesiones: Técnica + Libre + Acrobática; se suman las tres.', r: '7.2.3' }
      ]
    }
  ]
});
