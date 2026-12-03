/* Unidad 1 — Eventos, categorías y composición. Reglamento World Aquatics, Parte 7 (nov. 2026). Bloque 1 revisado. */
SINCRO.units.push({
  id: 'u01', color: '#1CB0F6', title: 'El mapa de la competencia',
  desc: 'Eventos, categorías de edad y cuántas nadan',
  lessons: [
    {
      id: 'u01l1', title: 'Los eventos', min: 3,
      video: [
        { v: 'title', h: '¿Qué se compite en natación artística?', say: '¡Hola, Biridiana! Soy Delfi, tu compañera de estudio. Ya sé que tú de natación artística sabes muchísimo; aquí vamos a ver cómo lo escribe el reglamento de World Aquatics, con sus nombres oficiales en inglés, para que en el examen nada te tome por sorpresa.' },
        { v: 'bullets', h: 'Las 5 sesiones del reglamento (Art. 2)', items: ['Technical Routine', 'Free Routine', 'Acrobatic Routine', 'Open Free Combination', 'Figures'], say: 'El reglamento tiene cinco tipos de sesión: la rutina técnica, la rutina libre, la rutina acrobática, la combinada libre, que en México le dicen combo, y las figuras. Fíjate en el nombre en inglés, porque así aparece en las hojas oficiales y en el examen.' },
        { v: 'table', h: 'Juegos Olímpicos (Art. 1.2)', rows: [['Equipo (Open Team)', 'Technical · Free · Acrobatic'], ['Dueto de mujeres', 'Technical · Free'], ['Solos', 'No hay'], ['Mixed Duet', 'No hay']], say: 'En los Juegos Olímpicos solo hay dos tipos de evento. El equipo, que hace rutina técnica, libre y acrobática. Y el dueto de mujeres, con técnica y libre. No hay solos ni dueto mixto en Olímpicos.' },
        { v: 'table', h: 'Campeonato Mundial (Art. 1.3)', rows: [['Equipo (Open Team)', 'Technical · Free · Acrobatic'], ['Mujeres', 'Solo y Dueto: Technical y Free'], ['Hombres', 'Solo: Technical y Free'], ['Mixed Duet', 'Technical y Free']], say: 'En el Campeonato Mundial, y también en el Mundial Junior, ya hay de todo: equipos, solos y duetos de mujeres, solos de hombres, y el dueto mixto, que es una mujer y un hombre.' },
        { v: 'table', h: 'Mundial Youth (Art. 1.4)', rows: [['Solos y Duetos', 'Solo Free Routine'], ['Equipo', 'Free y Acrobatic'], ['¡Además!', 'Figures'], ['Technical Routine', 'No hay']], say: 'Y en el Mundial Youth, para las de trece a quince años, solo hay rutinas libres, equipo acrobático, y además se compiten figuras. Ahí no hay rutinas técnicas.' },
        { v: 'dolphin', h: 'Truco para recordar', items: ['Olímpicos: solo Equipo y Dueto de mujeres', 'Youth: sin Technical Routine, pero con Figures'], joke: 'Y yo en los Olímpicos… de espectadora. Todavía no aceptan delfines.', say: 'Truco: en Olímpicos solo hay equipo y dueto de mujeres. En Youth no hay técnica, pero sí figuras. Y yo, en los Olímpicos, de espectadora: todavía no aceptan delfines. ¡Vamos a practicar!' }
      ],
      quiz: [
        { t: 'mc', c: 'Juegos Olímpicos (Art. 1.2).', q: '¿Cuál de estos eventos NO se compite en los Juegos Olímpicos?', o: ['Equipo – Acrobatic Routine', 'Dueto de mujeres – Technical Routine', 'Solo de mujeres – Free Routine', 'Equipo – Free Routine'], a: 2, x: 'En Olímpicos solo hay Equipo (técnica, libre y acrobática) y Dueto de mujeres (técnica y libre). No hay solos.', r: '1.2' },
        { t: 'tf', c: 'Composición de un Mixed Duet.', q: 'Un Mixed Duet lo forman una mujer y un hombre.', a: true, x: 'Correcto: el dueto mixto es siempre una atleta mujer y un atleta hombre.', r: '6.1.1' },
        { t: 'tf', c: 'Piensa en el Mundial Youth (13 a 15 años).', q: 'En el Mundial Youth se compite la Technical Routine.', a: false, x: 'En el Mundial Youth solo hay rutinas libres, Equipo acrobático y Figures. No hay rutina técnica.', r: '1.4' },
        { t: 'match', q: 'Une cada nombre oficial en inglés con su nombre en español', p: [['Free Routine', 'Rutina libre'], ['Technical Routine', 'Rutina técnica'], ['Acrobatic Routine', 'Rutina acrobática'], ['Open Free Combination', 'Combinada libre (combo)']] },
        { t: 'mc', c: 'Las Figures son para las categorías chicas.', q: '¿En cuál de estas competencias SÍ hay sesión de Figures?', o: ['Juegos Olímpicos', 'Mundial Youth', 'Campeonato Mundial (Senior)', 'Copa del Mundo'], a: 1, x: 'El Mundial Youth incluye Figures. Las figuras se nadan en 12U y Youth.', r: '1.4' },
        { t: 'mc', c: 'Campeonato Mundial (Art. 1.3).', q: '¿Qué pueden competir los HOMBRES en un Campeonato Mundial?', o: ['Solo Technical, Solo Free, Mixed Duet y formar parte del Equipo', 'Nada, es solo para mujeres', 'Solo el Equipo', 'Solo el Mixed Duet'], a: 0, x: 'Los hombres tienen Solo técnico y libre, el Dueto Mixto y pueden integrar el Equipo (máximo 2 por equipo).', r: '1.3' },
        { t: 'fill', c: 'Los equipos se llaman "Open" porque admiten mujeres y hombres.', q: 'Un Open Team puede tener como máximo ___ hombres.', o: ['1', '2', '4', '8'], a: 1, x: 'Máximo 2 atletas hombres en cualquier equipo abierto.', r: '6.1.2' }
      ]
    },
    {
      id: 'u01l2', title: 'Categorías de edad', min: 3,
      video: [
        { v: 'title', h: 'Categorías de edad', say: 'Ahora las categorías de edad. Esto sale muchísimo en los exámenes, así que pon atención… y no te preocupes, que yo no pregunto la edad de nadie.' },
        { v: 'big', big: '31 de diciembre', small: 'La edad se cuenta al 31 de diciembre del año en que empieza la competencia', say: 'Regla de oro: la edad siempre se cuenta al treinta y uno de diciembre del año en que empieza la competencia. No importa el día del cumpleaños.' },
        { v: 'ill', ill: 'ages', h: 'Mujeres (Art. 10.2)', cap: '12U: 12 o menos · Youth: 13-15 · Junior: 15-19 · Senior: 15 o más', say: 'Para mujeres: doce y menores, que se escribe doce U. Youth, de trece a quince. Junior, de quince a diecinueve. Y Senior, de quince en adelante. Fíjate que se enciman: una chica de quince puede nadar Youth, Junior o Senior.' },
        { v: 'table', h: 'Hombres (Art. 10.3)', rows: [['12U', '12 o menos'], ['Youth', '13 a 16'], ['Junior', '15 a 20'], ['Senior', '15 o más']], say: 'Para hombres es casi igual, pero Youth llega hasta los dieciséis y Junior hasta los veinte. Esa diferencia es la que suelen preguntar.' },
        { v: 'big', big: '15 años', small: 'Edad mínima para Olímpicos, Mundial y Copa del Mundo', say: 'Y para competir en Olímpicos, Campeonato Mundial o Copa del Mundo, se necesitan al menos quince años al treinta y uno de diciembre.' }
      ],
      quiz: [
        { t: 'mc', c: 'Categorías de MUJERES (Art. 10.2).', q: '¿Qué edades abarca la categoría Youth en mujeres?', o: ['12 a 14 años', '13 a 15 años', '13 a 16 años', '15 a 19 años'], a: 1, x: 'Youth femenil: 13, 14 o 15 años al 31 de diciembre.', r: '10.2.2', ill: 'ages' },
        { t: 'mc', c: 'Categorías de HOMBRES (Art. 10.3).', q: '¿Qué edades abarca la categoría Youth en hombres?', o: ['13 a 15 años', '13 a 16 años', '14 a 17 años', '15 a 20 años'], a: 1, x: 'Youth varonil: 13 a 16 años; un año más que en mujeres.', r: '10.3.2' },
        { t: 'tf', c: 'Cómo se cuenta la edad.', q: 'La edad de la atleta se cuenta el día de la competencia.', a: false, x: 'Se cuenta al 31 de diciembre del año en que empieza la competencia.', r: '10.1' },
        { t: 'mc', c: 'Categoría Junior.', q: 'En mujeres, Junior va de 15 hasta los ___ años.', o: ['18', '19', '20', '21'], a: 1, x: 'Junior femenil: 15 a 19. Junior varonil: 15 a 20.', r: '10.2.3' },
        { t: 'num', c: 'Olímpicos, Mundial y Copa del Mundo.', q: '¿Cuál es la edad mínima, en años, para competir ahí?', a: 15, x: 'Al menos 15 años al 31 de diciembre del año de la competencia.', r: '10.1' },
        { t: 'match', q: 'Une cada categoría de MUJERES con sus edades', p: [['12U', '12 o menos'], ['Youth', '13 a 15'], ['Junior', '15 a 19'], ['Senior', '15 o más']] },
        { t: 'mc', c: 'Una nadadora cumple 13 años el 20 de diciembre. La competencia es en marzo de ese mismo año.', q: '¿En qué categoría le toca nadar?', o: ['12U, porque en marzo todavía tiene 12', 'Youth, porque al 31 de diciembre tendrá 13', 'Solo puede nadar Senior', 'No puede competir'], a: 1, x: 'Cuenta la edad al 31 de diciembre: tendrá 13, así que ya es Youth.', r: '10.2.2' }
      ]
    },
    {
      id: 'u01l3', title: '¿Cuántas nadan?', min: 3,
      video: [
        { v: 'title', h: '¿Cuántas atletas en cada rutina?', say: 'Ahora veamos cuántas atletas forman cada rutina. Son números cortitos, pero preguntan mucho.' },
        { v: 'ill', ill: 'team', h: 'El equipo (Art. 6.1.2)', cap: 'De 4 a 8 atletas · máximo 2 hombres', say: 'Un equipo técnico o libre lleva de cuatro a ocho atletas, con un máximo de dos hombres. Si son menos de ocho, se restan dos puntos por cada atleta que falte.' },
        { v: 'table', h: 'Composición (Art. 6.1)', rows: [['Open Team (Technical / Free)', '4 a 8'], ['Acrobatic Routine', '4 a 8 (Youth: 4 a 10)'], ['Open Free Combination', '4 a 10'], ['Mixed Duet', '1 mujer + 1 hombre']], say: 'La acrobática también es de cuatro a ocho, pero en Youth puede ser de cuatro a diez. La combinada libre es de cuatro a diez. Y el dueto mixto es una mujer y un hombre.' },
        { v: 'bullets', h: 'Olímpicos (Art. 4.8.1)', items: ['Se inscriben hasta 9', 'Nadan 8 y 1 es reserva', 'Máximo 2 hombres'], say: 'En Olímpicos el equipo nada con ocho. La federación inscribe hasta nueve: ocho y una reserva, con máximo dos hombres.' },
        { v: 'dolphin', h: 'Cambios de atletas', items: ['El número de atletas no cambia entre preliminar y final', 'Cambios por escrito al Referee 2 horas antes', 'Si no avisan: descalificación'], joke: 'Como en las fiestas: si cambias de invitada, avisa con tiempo.', say: 'El número de atletas no puede cambiar entre preliminar y final. Los cambios de nombres se entregan por escrito al Árbitro dos horas antes de la sesión, y si no se avisa, el equipo queda descalificado. Como en las fiestas: si cambias de invitada, avisa con tiempo.' }
      ],
      quiz: [
        { t: 'mc', c: 'Composición del equipo (Art. 6.1.2).', q: '¿Cuántas atletas puede tener un Open Team en Free Routine?', o: ['De 2 a 8', 'De 4 a 8', 'De 4 a 10', 'Exactamente 8'], a: 1, x: 'Equipo técnico y libre: mínimo 4, máximo 8 atletas.', r: '6.1.2' },
        { t: 'mc', c: 'La combinada libre (combo).', q: '¿Cuántas atletas puede tener la Open Free Combination?', o: ['4 a 8', '4 a 10', '6 a 10', '8 a 10'], a: 1, x: 'La combinada libre es de 4 a 10 atletas, máximo 2 hombres.', r: '6.1.3' },
        { t: 'num', c: 'Un equipo nada su Technical Routine con 6 atletas.', q: '¿Cuántos puntos se le restan del total por tener menos de 8?', a: 4, x: 'Se restan 2 puntos por cada atleta menos de 8: faltan 2 → 2 × 2 = 4 puntos.', r: '6.10.1' },
        { t: 'tf', c: 'Un equipo nada la preliminar con 8 atletas.', q: '¿Puede nadar la final con 7?', a: false, x: 'El número de atletas de un equipo no puede cambiar entre preliminar y final.', r: '6.1.2' },
        { t: 'mc', c: 'Cambio de una atleta del equipo por la reserva.', q: '¿Con cuánto tiempo se entrega por escrito al Referee?', o: ['30 minutos antes', '1 hora antes', '2 horas antes de la sesión', '24 horas antes'], a: 2, x: 'Al menos 2 horas antes de la hora publicada de inicio de la sesión.', r: '6.1.6.1.1' },
        { t: 'mc', c: 'Una federación cambia a una atleta y NO le avisa al Referee.', q: '¿Qué le pasa al equipo?', o: ['Se le restan 2 puntos', 'Se le restan 8 puntos', 'Lo descalifican', 'Nada'], a: 2, x: 'No notificar un cambio de atletas = descalificación del equipo.', r: '6.1.6.1.2' },
        { t: 'mc', c: 'Acrobatic Routine en categoría Youth.', q: '¿Cuántas atletas puede tener?', o: ['4 a 8', '4 a 10', '6 a 10', '8 exactas'], a: 1, x: 'Senior y Junior: 4 a 8. Youth: 4 a 10. Siempre máximo 2 hombres.', r: '6.1.4' }
      ]
    }
  ]
});
