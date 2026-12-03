/* Unidad 9 — Figuras (Art. 5 y Apéndice 1B). Videos oficiales en YouTube (links del reglamento). */
SINCRO.units.push({
  id: 'u09', color: '#C0392B', title: 'Figuras',
  desc: 'Sesión de figuras, cálculo y lista oficial',
  lessons: [
    {
      id: 'u09l1', title: 'La sesión de Figuras', min: 4,
      video: [
        { v: 'title', h: 'La sesión de Figuras', say: 'Biridiana, las figuras son tu terreno como entrenadora de niveles. Vamos a ver cómo las regula World Aquatics.' },
        { v: 'bullets', h: 'Quién las nada', items: ['12U: 2 figuras (por sorteo)', 'Youth: un grupo de 2 figuras (por sorteo)', 'En Solo, Dueto, Dueto Mixto y Equipo', 'Solo UNA sesión de figuras por competencia'], say: 'Las figuras son para doce y menores y para Youth. En doce y menores cada atleta hace dos figuras sorteadas, y en Youth un grupo de dos figuras sorteado. Las nadan todas las atletas de solo, dueto, dueto mixto y equipo. Y en cada competencia hay una sola sesión de figuras.' },
        { v: 'bullets', h: 'El sorteo (Art. 5.1.4)', items: ['Entre 18 y 72 horas antes', 'Anunciado con 24 h, en público', 'Primero se sortean las figuras, luego el orden'], say: 'El sorteo se hace entre dieciocho y setenta y dos horas antes de la sesión, se anuncia con veinticuatro horas, y es público, incluso por redes sociales. Primero se sortean las figuras y después el orden de participación.' },
        { v: 'bullets', h: 'El uniforme (Art. 5.2)', items: ['Traje NEGRO y gorra BLANCA', 'Sí se permiten goggles y pinza de nariz'], say: 'En figuras se usa traje de baño negro y gorra blanca. Y a diferencia de las rutinas, sí se permiten goggles y pinza de nariz.' },
        { v: 'bullets', h: 'Los paneles (Art. 5.3)', items: ['1, 2 o 4 paneles de 4 a 6 jueces', 'Jueces elevados, con vista de PERFIL', 'Todo empieza con la señal del Árbitro', 'Las calificaciones se muestran al mismo tiempo'], say: 'Las figuras se juzgan con uno, dos o cuatro paneles de cuatro a seis jueces. Las juezas se sientan en un lugar elevado con vista de perfil de la atleta. Todo empieza con una señal del Árbitro, y a su señal todas muestran su calificación al mismo tiempo.' },
        { v: 'bullets', h: 'Cómo se juzga (Art. 5.5)', items: ['De 0 a 10 con décimas', 'Desde el punto de vista de la perfección', 'Diseño y control', 'Cada transición tiene un valor (NVT)'], say: 'Se califica de cero a diez con décimas, desde el punto de vista de la perfección, considerando diseño y control. Cada transición de la figura tiene un valor numérico según su dificultad, que se llama NVT.' }
      ],
      quiz: [
        { t: 'mc', q: '¿Qué uniforme se usa en la sesión de Figuras?', o: ['El traje de la rutina', 'Traje negro y gorra blanca', 'Traje blanco y gorra negra', 'Libre'], a: 1, x: 'Traje negro y gorra blanca; se permiten goggles y pinza de nariz.', r: '5.2' },
        { t: 'tf', q: 'En la sesión de Figuras se permiten goggles.', a: true, x: 'Sí: en Figuras se permiten goggles y pinza de nariz.', r: '5.2' },
        { t: 'mc', q: '¿Cuándo se hace el sorteo de figuras?', o: ['El mismo día', 'Entre 18 y 72 horas antes', 'Una semana antes', 'Entre 6 y 12 horas antes'], a: 1, x: 'Entre 18 y 72 horas antes, anunciado con 24 horas, en público.', r: '5.1.4.1' },
        { t: 'mc', q: '¿Desde dónde observan las juezas de figuras?', o: ['Desde abajo del agua', 'Elevadas, con vista de perfil', 'De frente, a nivel del agua', 'Desde el marcador'], a: 1, x: 'Posición elevada con vista de perfil de la atleta.', r: '5.4' },
        { t: 'mc', q: '¿Cuántos jueces tiene cada panel de figuras?', o: ['3 a 5', '4 a 6', '5 exactos', '6 a 8'], a: 1, x: '1, 2 o 4 paneles, cada uno de 4 a 6 jueces.', r: '5.3' },
        { t: 'num', q: '¿Cuántas figuras hace cada atleta de 12U?', a: 2, x: '12U: 2 figuras sorteadas. Youth: un grupo de 2 figuras sorteado.', r: '5.1.3.1' },
        { t: 'tf', q: 'En una competencia puede haber dos sesiones de figuras.', a: false, x: 'Solo se celebra una sesión de figuras por competencia.', r: '5.1.1' }
      ]
    },
    {
      id: 'u09l2', title: 'Penalizaciones y cálculo', min: 5,
      video: [
        { v: 'title', h: 'Penalizaciones y cálculo de Figuras', say: 'Ahora lo que más se pregunta de figuras: qué pasa si se equivocan de figura, y cómo se calcula el resultado.' },
        { v: 'bullets', h: 'Figura incorrecta', items: ['YOUTH: figura incorrecta o incompleta → 0', '12U: se permite repetirla con 1 punto de penalización', '12U: si falla otra vez → 0'], say: 'En Youth, si la atleta no hace la figura correcta, o le falta algo, o no la hace como dice la descripción, el resultado es cero. En doce y menores es más amable: se le permite repetir la figura con un punto de penalización. Si vuelve a fallar, ahí sí es cero.' },
        { v: 'bullets', h: 'Revisión del cero (Art. 5.6.2)', items: ['El Árbitro revisa con 2 Evaluadores o Jueces', 'De 3 federaciones distintas', '1 revisión (puede ser en cámara lenta)', 'Si hay duda: a favor de la atleta', 'Las juezas califican ANTES de la revisión'], say: 'Si la figura recibe cero, el Árbitro puede revisar el video con dos evaluadores o jueces, de manera que haya tres federaciones distintas. Se permite una revisión, que puede ser en cámara lenta. Si no hay decisión clara, se resuelve a favor de la atleta. Por eso todas las juezas califican antes de la revisión, por si se anula el cero.' },
        { v: 'table', h: 'Paso 1: según el número de juezas', rows: [['4 juezas', 'Su promedio se agrega como 5.ª nota; se quitan alta y baja; promedio de 3'], ['5 juezas', 'Se quitan alta y baja; promedio de 3'], ['6 juezas', 'Se quitan alta y baja; promedio de 4']], say: 'Primer paso: con cuatro juezas, su promedio se agrega como quinta calificación; se quitan la más alta y la más baja, y se promedian las tres que quedan. Con cinco juezas, se quitan alta y baja y se promedian tres. Con seis juezas, se quitan alta y baja y se promedian cuatro.' },
        { v: 'calc', h: 'Pasos 2 a 6 (Art. 5.7)', lines: ['2. Cada figura × su DD', '3. Se suman las figuras', '4. Se divide entre la suma de los DD', '5. Se multiplica por 10', '6. Se restan las penalizaciones'], say: 'Después: cada figura se multiplica por su grado de dificultad. Se suman. Se divide entre la suma de los grados de dificultad. Se multiplica por diez. Y se restan las penalizaciones.' },
        { v: 'calc', h: 'Ejemplo', lines: ['Figura A: 7.0 × DD 2.5 = 17.5', 'Figura B: 8.0 × DD 2.0 = 16.0', 'Suma: 33.5 ÷ (2.5 + 2.0 = 4.5) = 7.4444', '× 10 = 74.4444'], say: 'Ejemplo: figura A con siete, por dos y medio, da diecisiete punto cinco. Figura B con ocho, por dos, da dieciséis. Suman treinta y tres punto cinco. Divido entre cuatro punto cinco, que es la suma de dificultades, y da siete punto cuatro cuatro cuatro cuatro. Por diez: setenta y cuatro punto cuatro cuatro cuatro cuatro.' },
        { v: 'bullets', h: 'Duetos y equipos', items: ['Se suman los resultados de cada atleta', 'Se divide entre el número de atletas', 'Redondeado a 4 decimales'], say: 'En duetos y equipos, se suman los resultados de figuras de cada atleta y se divide entre el número de atletas, redondeando a cuatro decimales.' }
      ],
      quiz: [
        { t: 'mc', q: 'Una atleta YOUTH hace una figura distinta a la sorteada. ¿Qué pasa?', o: ['Repite con 1 punto de penalización', 'Su resultado en esa figura es 0', '−2 puntos', 'Se califica normal'], a: 1, x: 'En Youth la figura incorrecta da 0. En 12U se permite repetir con 1 punto de penalización.', r: '5.6.1' },
        { t: 'mc', q: 'Una atleta 12U hace la figura equivocada. ¿Qué pasa?', o: ['0 de inmediato', 'Puede repetirla con 1 punto de penalización', 'Descalificación', 'Se califica normal'], a: 1, x: '12U: puede repetir con 1 punto de penalización; si falla otra vez, 0.', r: '5.6.3' },
        { t: 'tf', q: 'Si en la revisión del video del cero no hay una decisión clara, se resuelve a favor de la atleta.', a: true, x: 'Con una sola revisión permitida, si no hay decisión definitiva, se da a favor de la atleta.', r: '5.6.2' },
        { t: 'mc', q: 'Con un panel de 6 juezas en figuras, ¿cuántas calificaciones se promedian?', o: ['3', '4', '5', '6'], a: 1, x: 'Con 6 juezas: se quitan la más alta y la más baja y se promedian 4.', r: '5.7.1.3' },
        { t: 'mc', q: 'Con un panel de 4 juezas en figuras, ¿qué se hace primero?', o: ['Se promedian las 4', 'Se agrega su promedio como 5.ª calificación', 'Se quita la más baja', 'Se pide otra jueza'], a: 1, x: 'El promedio de las 4 se agrega como 5.ª nota; luego se quitan alta y baja y se promedian 3.', r: '5.7.1.1' },
        { t: 'order', q: 'Ordena los pasos del cálculo de Figuras (después de promediar)', o: ['Multiplicar cada figura por su DD', 'Sumar las figuras', 'Dividir entre la suma de los DD', 'Multiplicar por 10', 'Restar penalizaciones'], x: 'Así lo indica el artículo 5.7.', r: '5.7' },
        { t: 'num', q: 'Figura A: 6.0 con DD 2.0. Figura B: 8.0 con DD 2.0. ¿Cuál es el resultado de figuras (sin penalizaciones)?', a: 70, tol: 0.001, x: '6×2=12 y 8×2=16 → 28. 28 ÷ 4 = 7.0. × 10 = 70.', r: '5.7' },
        { t: 'num', q: 'En un dueto, una atleta saca 72.0000 en figuras y la otra 68.0000. ¿Cuál es el resultado de figuras del dueto?', a: 70, tol: 0.001, x: 'Se suman y se dividen entre 2: (72 + 68) ÷ 2 = 70.', r: '5.7.7.2' }
      ]
    },
    {
      id: 'u09l3', title: 'La lista de figuras', min: 5,
      video: [
        { v: 'title', h: 'Las figuras oficiales', say: 'Por último, las figuras oficiales de doce y menores y de Youth, con su grado de dificultad. Al final de la lección puedes ver los videos oficiales.' },
        { v: 'table', h: 'Figuras 12U (Ap. 1B)', rows: [['Obligatorias', 'Flamingo Bent Knee Cont. Spin 360° (140k) · 2.5', ''], ['', 'Ariana (423) · 2.5', ''], ['Grupo 1', 'Barracuda Spin Up 180° (301h) · 2.4', 'Lighthouse (365) · 2.6'], ['Grupo 2', 'Windmill Spinning 180° (366) · 2.6', 'Swanita Spinning 360° (227e) · 2.0'], ['Grupo 3', 'Porpoise Half Twist (355a) · 2.2', 'Swordfish (401) · 2.1']], say: 'En doce y menores hay dos obligatorias: flamingo bent knee continuous spin trescientos sesenta, dos punto cinco, y ariana, dos punto cinco. Y tres grupos opcionales: grupo uno, barracuda spin up ciento ochenta, dos punto cuatro, y lighthouse, dos punto seis. Grupo dos, windmill spinning ciento ochenta, dos punto seis, y swanita spinning trescientos sesenta, dos punto cero. Grupo tres: porpoise half twist, dos punto dos, y swordfish, dos punto uno.' },
        { v: 'table', h: 'Figuras Youth (Ap. 1B)', rows: [['Grupo 1', 'Whip Combined Spin 360° · 3.4', 'Swordfish Straight Leg Ariana Rot. · 2.6'], ['Grupo 2', 'Phoenix · 3.6', 'Barracuda Bent Knee Twirl Spin 180° · 2.3'], ['Grupo 3', 'Flamingo Continuous Spin 720° · 2.9', 'Universe · 2.8'], ['Grupo 4', 'Spiral Twirl Twist · 3.1', 'Barracuda Airborne Split Catch Spinning 360° · 2.6']], say: 'En Youth hay cuatro grupos de dos. Grupo uno: whip combined spin trescientos sesenta, tres punto cuatro, y swordfish straight leg ariana rotation, dos punto seis. Grupo dos: phoenix, tres punto seis, la más difícil, y barracuda bent knee twirl spin ciento ochenta, dos punto tres. Grupo tres: flamingo continuous spin setecientos veinte, dos punto nueve, y universe, dos punto ocho. Grupo cuatro: spiral twirl twist, tres punto uno, y barracuda airborne split catch spinning trescientos sesenta, dos punto seis.' },
        { v: 'bullets', h: 'Para recordar', items: ['La más difícil de Youth: Phoenix (3.6)', 'La más fácil de 12U: Swanita Spinning 360° (2.0)', 'El Catch ya aparece en figuras Youth'], say: 'Para recordar: la figura más difícil de Youth es Phoenix, con tres punto seis. La más fácil de doce y menores es Swanita spinning trescientos sesenta, con dos punto cero. ¡Y ahora practica con los videos oficiales!' }
      ],
      quiz: [
        { t: 'mc', q: '¿Cuáles son las dos figuras OBLIGATORIAS de 12U?', o: ['Ariana y Swordfish', 'Flamingo Bent Knee Continuous Spin 360° y Ariana', 'Barracuda y Lighthouse', 'Porpoise y Windmill'], a: 1, x: 'Obligatorias 12U: Flamingo Bent Knee Continuous Spin 360° (2.5) y Ariana (2.5).', r: 'Ap. 1B' },
        { t: 'mc', q: '¿Qué DD tiene Phoenix (Youth)?', o: ['2.8', '3.1', '3.4', '3.6'], a: 3, x: 'Phoenix: 3.6, la figura de mayor dificultad de Youth.', r: 'Ap. 1B' },
        { t: 'match', q: 'Une cada figura 12U con su DD', p: [['Ariana', '2.5'], ['Barracuda Spin Up 180°', '2.4'], ['Swanita Spinning 360°', '2.0'], ['Swordfish', '2.1']] },
        { t: 'mc', q: '¿Qué DD tiene la figura Lighthouse (12U)?', o: ['2.2', '2.4', '2.6', '3.0'], a: 2, x: 'Lighthouse: 2.6 (Grupo 1 de 12U, junto con Barracuda Spin Up 180°).', r: 'Ap. 1B' },
        { t: 'yt', yt: '3_stvgYx0SE', q: 'Mira el video oficial. ¿Qué figura es? Pista: Surface Arch, arco de una pierna a Split, rotación de cadera 180° y Walkout Front.', o: ['Swordfish', 'Ariana', 'Lighthouse', 'Porpoise Half Twist'], a: 1, x: 'Ariana (423, DD 2.5): Surface Arch → Split → rotación Ariana 180° → Walkout Front.', r: 'Ap. 1B' },
        { t: 'mc', q: '¿En qué grupo de Youth están Spiral Twirl Twist y Barracuda Airborne Split Catch Spinning 360°?', o: ['Grupo 1', 'Grupo 2', 'Grupo 3', 'Grupo 4'], a: 3, x: 'Grupo 4 de Youth: Spiral Twirl Twist (3.1) y Barracuda Airborne Split Catch Spinning 360° (2.6).', r: 'Ap. 1B' },
        { t: 'mc', q: 'La figura Porpoise Half Twist (12U) termina con…', o: ['Un Walkout Front', 'Un Vertical Descent', 'Un Continuous Spin', 'Un Catch'], a: 1, x: 'Front Pike → piernas a Vertical → Half Twist → Vertical Descent. DD 2.2.', r: 'Ap. 1B' }
      ],
      videos: [
        { yt: 'QZzsOWmgKog', t: 'Flamingo Bent Knee Continuous Spin 360° (12U)' },
        { yt: '3_stvgYx0SE', t: 'Ariana (12U)' },
        { yt: 'YzpZ_0MVJZw', t: 'Barracuda Spin Up 180° (12U)' },
        { yt: 'jgvgvKVp5R8', t: 'Lighthouse (12U)' },
        { yt: 'W-xUfQXQncA', t: 'Windmill Spinning 180° (12U)' },
        { yt: '79pYyRbmVzo', t: 'Swanita Spinning 360° (12U)' },
        { yt: 'UUz7nB4SRXg', t: 'Porpoise Half Twist (12U)' },
        { yt: 'eFj3L5D7w1M', t: 'Swordfish (12U)' },
        { yt: 'sPLsoJAGQ2I', t: 'Whip Combined Spin 360° (Youth)' },
        { yt: 'aRxBk8xbRC0', t: 'Swordfish Straight Leg Ariana Rotation (Youth)' },
        { yt: 'PZtv1lAdtOY', t: 'Phoenix (Youth)' },
        { yt: 'PKgSqMYI_ao', t: 'Barracuda Bent Knee Twirl Spin 180° (Youth)' },
        { yt: 'SBDD1bzoPww', t: 'Flamingo Continuous Spin 720° (Youth)' },
        { yt: 'FsESDhh26vg', t: 'Universe (Youth)' },
        { yt: 'LNu8TM3vhak', t: 'Spiral Twirl Twist (Youth)' },
        { yt: 'YF180Zoqm6k', t: 'Barracuda Airborne Split Catch Spinning 360° (Youth)' }
      ]
    }
  ]
});
