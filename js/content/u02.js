/* Unidad 2 — Tiempos, caminata, preliminares y finales. Bloque 1 revisado. */
SINCRO.units.push({
  id: 'u02', color: '#FF9600', title: 'Tiempos y orden de salida',
  desc: 'Cuánto dura cada rutina, la caminata, preliminares y finales',
  lessons: [
    {
      id: 'u02l1', title: 'Tiempos Senior', min: 4,
      video: [
        { v: 'title', h: '¿Cuánto dura cada rutina?', say: 'Hoy vamos con los tiempos. Como jueza, necesitas saber cuánto puede durar cada rutina para saber cuándo hay penalización. Sácale el cronómetro a tu memoria.' },
        { v: 'ill', ill: 'timeline', h: 'Las partes de una rutina', cap: 'La caminata se mide aparte. El tiempo de la rutina va de que empieza a que termina la música.', say: 'Primero la caminata, el walk-on, que se mide aparte y no cuenta en el tiempo de la rutina. Luego empieza la música: ahí arranca el tiempo. Hay hasta diez segundos de movimientos en la orilla, que sí están dentro del tiempo, y la rutina siempre termina en el agua, cuando termina la música.' },
        { v: 'table', h: 'Tiempos Senior (Art. 6.3.1)', rows: [['Solo Technical (M y H)', '2:00'], ['Solo Free (M y H)', '2:10'], ['Dueto Technical', '2:20'], ['Dueto Free', '2:25'], ['Mixed Duet Technical', '2:20'], ['Mixed Duet Free', '2:45'], ['Open Team Technical', '2:50'], ['Open Team Free', '3:10'], ['Acrobatic Routine', '3:00']], say: 'Solo técnica: dos minutos. Solo libre: dos diez. Dueto técnica: dos veinte. Dueto libre: dos veinticinco. Dueto mixto técnica: dos veinte, y mixto libre: dos cuarenta y cinco. Equipo técnica: dos cincuenta. Equipo libre: tres diez. Y acrobática: tres minutos.' },
        { v: 'big', big: '± 5 segundos', small: 'Tolerancia sobre el tiempo límite. Fuera de eso: −8 puntos', say: 'Hay una tolerancia de cinco segundos de más o de menos. Si la rutina se sale de esa tolerancia, son ocho puntos de penalización a la rutina.' },
        { v: 'table', h: 'La caminata (Walk-on) · Art. 6.3.3', rows: [['Solos y Dueto de mujeres', '20 segundos'], ['Mixed Duet, Equipos, Combinada y Acrobática', '30 segundos']], say: 'La caminata va desde el punto de salida hasta que quedan quietas en su posición inicial. Veinte segundos para solos y dueto de mujeres. Treinta para el dueto mixto, los equipos, la combinada y la acrobática.' },
        { v: 'dolphin', h: 'Truco', items: ['Technical siempre dura menos que Free', 'Caminata: 20 s (solos y dueto de mujeres) o 30 s (los demás)'], joke: 'Yo nado más rápido que todo eso… pero sin música.', say: 'Truco: la técnica siempre dura menos que la libre del mismo evento. Y la caminata: veinte segundos para solos y dueto de mujeres; treinta para todo lo demás.' }
      ],
      quiz: [
        { t: 'mc', c: 'Tiempos Senior (Art. 6.3.1).', q: '¿Cuánto dura un Dueto de mujeres en Free Routine?', o: ['2:10', '2:20', '2:25', '2:45'], a: 2, x: 'Dueto Free: 2:25. Dueto Technical: 2:20.', r: '6.3.1' },
        { t: 'mc', c: 'Tiempos Senior (Art. 6.3.1).', q: '¿Cuánto dura un Open Team en Free Routine?', o: ['2:50', '3:00', '3:10', '3:30'], a: 2, x: 'Equipo Free: 3:10. Equipo Technical: 2:50. Acrobatic: 3:00.', r: '6.3.1' },
        { t: 'mc', c: 'El tiempo límite de una rutina.', q: '¿Cuántos segundos de diferencia se permiten sin penalización?', o: ['± 3 segundos', '± 5 segundos', '± 10 segundos', 'Ninguno'], a: 1, x: 'Se permiten 5 segundos de menos o de más.', r: '6.3.2', ill: 'timeline' },
        { t: 'match', q: 'Une cada rutina Senior con su tiempo límite', p: [['Solo Technical', '2:00'], ['Solo Free', '2:10'], ['Mixed Duet Free', '2:45'], ['Acrobatic Routine', '3:00']] },
        { t: 'num', c: 'Un Dueto de mujeres camina desde el punto de salida hasta su posición inicial.', q: '¿Cuántos segundos como máximo puede durar esa Walk-on?', a: 20, unit: 's', x: 'Solos y Dueto de mujeres: 20 s. Mixed Duet, Equipos, Combinada y Acrobática: 30 s.', r: '6.3.3' },
        { t: 'tf', c: 'Dónde empieza y termina una rutina.', q: 'Una rutina puede empezar en la orilla, pero siempre debe terminar en el agua.', a: true, x: 'Pueden empezar en la orilla o en el agua, y deben terminar en el agua.', r: '6.3.6' },
        { t: 'mc', c: 'El cronometrista mide la rutina.', q: '¿En qué momento empieza a correr el tiempo de la rutina?', o: ['Cuando la primera atleta pasa el punto de salida', 'Cuando la primera atleta toca el agua', 'Cuando empieza la música', 'Cuando el Referee silba'], a: 2, x: 'El tiempo de la rutina va de que empieza a que termina la música. La caminata se mide aparte.', r: '6.3.5', ill: 'timeline' },
        { t: 'num', c: 'Los movimientos en la orilla (deck movements) están dentro del tiempo de la rutina.', q: '¿Cuántos segundos pueden durar como máximo?', a: 10, unit: 's', x: 'Máximo 10 segundos; si se pasan: −8 puntos a la rutina.', r: '6.3.1' }
      ]
    },
    {
      id: 'u02l2', title: 'Tiempos por edad', min: 3,
      video: [
        { v: 'title', h: 'Tiempos para 12U, Youth y Junior', say: 'Las categorías menores tienen sus propios tiempos. Vamos a verlos rapidito.' },
        { v: 'table', h: '12U y Youth (Art. 10.4.1)', rows: [['Solo', '2:00'], ['Dueto / Mixed Duet', '2:30'], ['Equipo', '3:00'], ['Open Free Combination', '3:00']], say: 'Para doce y menores y para Youth, según el artículo diez punto cuatro: solo, dos minutos. Dueto y dueto mixto, dos treinta. Equipo, tres minutos. Combinada libre, también tres minutos.' },
        { v: 'table', h: 'Junior · Free Routine (Art. 10.4.2)', rows: [['Solo', '2:15'], ['Dueto / Mixed Duet', '2:45'], ['Equipo', '3:30'], ['Acrobatic Routine', '3:00']], say: 'En Junior, las rutinas libres: solo, dos quince. Duetos, dos cuarenta y cinco. Equipo, tres treinta. Acrobática, tres minutos.' },
        { v: 'table', h: 'Junior · Technical Routine (Art. 10.4.3)', rows: [['Solo', '2:00'], ['Dueto / Mixed Duet', '2:20'], ['Equipo', '2:50']], say: 'Y las técnicas Junior son iguales que en Senior: solo dos minutos, duetos dos veinte y equipo dos cincuenta.' },
        { v: 'dolphin', h: '¡Ojo con el libro!', items: ['El Apéndice 3 da otros tiempos para 12U/Youth', 'Ej.: Dueto 2:10, Equipo 2:50, Combo 2:45', 'Pregunta en tu curso cuál tabla usarán'], mood: 'think', joke: 'Hasta los reglamentos se hacen bolas de vez en cuando.', say: 'Ojo: en el apéndice tres del mismo libro aparecen tiempos distintos para doce y menores y Youth, por ejemplo dueto dos diez y equipo dos cincuenta. El libro no es consistente; confirma en tu curso cuál te van a preguntar.' }
      ],
      quiz: [
        { t: 'mc', c: 'Según el artículo 10.4.1.', q: '¿Cuánto dura un Solo en 12U y Youth?', o: ['1:45', '2:00', '2:15', '2:30'], a: 1, x: 'Solo 12U y Youth: 2:00.', r: '10.4.1' },
        { t: 'mc', c: 'Según el artículo 10.4.1.', q: '¿Cuánto dura un Dueto en 12U y Youth?', o: ['2:20', '2:25', '2:30', '2:45'], a: 2, x: 'Dueto y Mixed Duet 12U/Youth: 2:30 (art. 10.4.1). El Apéndice 3 dice otra cosa: confírmalo en tu curso.', r: '10.4.1' },
        { t: 'mc', c: 'Categoría Junior.', q: '¿Cuánto dura un Equipo en Free Routine Junior?', o: ['3:00', '3:10', '3:30', '2:50'], a: 2, x: 'Equipo Free Junior: 3:30. En Senior es 3:10.', r: '10.4.2' },
        { t: 'tf', c: 'Comparando Junior con Senior.', q: 'Las Technical Routine Junior duran lo mismo que las Senior.', a: true, x: 'Solo 2:00, Duetos 2:20 y Equipo 2:50, igual que Senior.', r: '10.4.3' },
        { t: 'mc', c: 'Categoría Junior.', q: '¿Cuánto dura un Solo en Free Routine Junior?', o: ['2:00', '2:10', '2:15', '2:30'], a: 2, x: 'Solo Free Junior: 2:15 (Senior: 2:10).', r: '10.4.2' },
        { t: 'match', q: 'Une cada rutina JUNIOR en Free Routine con su tiempo', p: [['Solo', '2:15'], ['Dueto', '2:45'], ['Equipo', '3:30'], ['Acrobatic Routine', '3:00']] }
      ]
    },
    {
      id: 'u02l3', title: 'Preliminares, finales y sorteo', min: 4,
      video: [
        { v: 'title', h: 'Preliminares, finales y orden de salida', say: 'Ahora vamos a ver cuándo hay preliminares, quién pasa a la final y en qué orden se nada.' },
        { v: 'big', big: '13 o más', small: 'inscripciones = hay preliminares. Con 12 o menos: directo a la final', say: 'Si en un evento hay trece o más inscripciones, se hacen preliminares. Con doce o menos, se va directo a la final.' },
        { v: 'big', big: 'Las 12 mejores', small: 'pasan a la final (14 si hubo más de 35, salvo en el Mundial)', say: 'A la final pasan las doce mejores. Si en la preliminar hubo más de treinta y cinco, pasan catorce, excepto en el Campeonato Mundial, donde en técnica, libre y acrobática siempre pasan doce.' },
        { v: 'bullets', h: 'Orden de salida en la final', items: ['Orden inverso a la preliminar', 'La 1.ª lugar nada AL FINAL', 'La 12.ª lugar nada primero', 'Empate: el Referee hace un sorteo aparte'], say: 'En la final se nada en orden inverso: la que quedó primera en la preliminar nada al último, y la doce nada primero. Si hay empate, el Árbitro sortea entre las empatadas.' },
        { v: 'bullets', h: 'Sorteo de la preliminar (Art. 6.2)', items: ['Primero nadan las SIN ranking (sorteo al azar)', 'Después las del Ranking Mundial', 'De la peor rankeada a la mejor', 'La N.º 1 del mundo nada al último'], say: 'En la preliminar se usa el Ranking Mundial. Primero nadan las que no tienen ranking, en orden sorteado. Después las que sí tienen ranking, en orden inverso: la número uno del mundo nada hasta el final. Como en las fiestas: la estrella llega al último.' }
      ],
      quiz: [
        { t: 'mc', c: 'Preliminares (Art. 4.12).', q: '¿A partir de cuántas inscripciones se hacen preliminares?', o: ['10', '12', '13', '16'], a: 2, x: 'Con 13 o más hay preliminares; con 12 o menos, directo a la final.', r: '4.12.2' },
        { t: 'mc', c: 'Orden de salida de la final.', q: '¿Quién nada al ÚLTIMO en la final?', o: ['La que quedó en 12.º lugar en la preliminar', 'La que quedó en 1.er lugar en la preliminar', 'La que salga en un sorteo', 'La de menor ranking mundial'], a: 1, x: 'En la final se nada en orden inverso al resultado de la preliminar: la mejor nada al último.', r: '6.2.2.2' },
        { t: 'tf', c: 'Orden de la preliminar.', q: 'Las atletas SIN ranking mundial nadan primero.', a: true, x: 'Primero las no rankeadas (sorteo al azar) y luego las rankeadas en orden inverso al ranking.', r: '6.2.1.1' },
        { t: 'mc', c: 'Una preliminar (que NO es Mundial) tiene 40 participantes.', q: '¿Cuántas pasan a la final?', o: ['10', '12', '14', '16'], a: 2, x: 'Con más de 35 pasan 14 (en el Mundial, en Technical, Free y Acrobatic, siempre 12).', r: '6.2.2.1' },
        { t: 'order', c: 'El orden en que se sortean los eventos.', q: 'Ordénalos del primero al último', o: ['Equipos', 'Open Free Combination', 'Acrobatic Routine', 'Duetos', 'Solos'], x: 'Orden del sorteo: Equipos, Combinada, Acrobática, Duetos y Solos.', r: '6.2.1.4' },
        { t: 'mc', c: 'No hay sistema electrónico y el sorteo se hace a mano.', q: '¿Con cuánta anticipación, como mínimo, se hace el sorteo?', o: ['12 horas antes', '18 horas antes', '24 horas antes', '48 horas antes'], a: 1, x: 'Al menos 18 h antes; la hora y el lugar se anuncian con 24 h, y es público.', r: '6.2.1.3' }
      ]
    }
  ]
});
