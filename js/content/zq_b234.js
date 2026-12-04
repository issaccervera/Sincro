/* Bloques 2, 3 y 4: preguntas nuevas de práctica tipo examen ("tú eres la jueza").
   Se agregan al final de cada lección para no mover el avance guardado. Fuente: Reglamento Parte 7. */
(function () {
  const A = {
    u05l1: [
      { t: 'mc', c: 'Mundial, Equipo Técnico. La caminata (walk-on) desde el punto de salida hasta que la última atleta queda quieta dura 33 segundos.', q: '¿Qué aplicas?', o: ['−8 de la rutina', 'Nada: el límite es 35 s', '−2 de la rutina', '−8 de Elementos'], a: 0, x: 'Equipo, Dueto Mixto, Combinada y Acrobática: walk-on de máximo 30 s. Solos y Dueto de mujeres: 20 s. Pasarse: −8 de la rutina.', r: '6.3.3 · 6.10.2' },
      { t: 'mc', c: 'Solo Libre de mujeres. Los movimientos en la orilla (deck movements) duran 12 segundos.', q: '¿Qué pasa?', o: ['−8 de la rutina', '−2 de la rutina', 'Nada: el máximo es 15 s', 'Descalificación'], a: 0, x: 'Los deck movements tienen máximo 10 s en todas las rutinas. Pasarse: −8 de la rutina.', r: '6.3.1 · 6.11.2' },
      { t: 'tf', c: 'Estás con las cronometristas (Timers).', q: 'El tiempo de la rutina empieza cuando la primera atleta pasa el punto de salida.', a: false, x: 'Eso es el inicio del walk-on. El tiempo de la rutina empieza con la música y termina al terminar la música.', r: '6.3.5' }
    ],
    u05l2: [
      { t: 'mc', c: 'Dueto Técnico de mujeres: hacen una transición viendo hacia lados distintos (no es la entrada al agua ni una acrobacia).', q: '¿Qué aplica el panel de Dificultad?', o: ['−2 de Elementos por violar el Requisito General #6', 'Error mayor de sincronía (3.0)', 'Marca Base', 'Nada: las transiciones son libres'], a: 0, x: 'En Dueto de mujeres y Equipo Técnico, los TRE, híbridos y transiciones van simultáneos y viendo al mismo lado (salvo orilla, entrada al agua, círculo y acrobacias). Cada violación: −2 de Elementos. Sincronía solo marca pequeño u obvio si además hubo diferencia de tiempo.', r: '6.10.13–6.10.14 · Ap. 8' },
      { t: 'mc', c: 'Dueto Mixto Técnico: al entrar y salir de un TRE la pareja va en direcciones distintas, pero el TRE en sí lo hacen juntos y al mismo lado.', q: '¿Hay penalización?', o: ['No: en Mixto solo el TRE debe ser simultáneo y al mismo lado', '−2 de Elementos', 'Error obvio de sincronía', '−8 de la rutina'], a: 0, x: 'En Dueto Mixto Técnico, la orilla, entrada al agua, híbridos, entradas y salidas de los TRE, transiciones y acrobacias de pareja pueden ser libres.', r: 'Ap. 8 · Dueto Mixto' }
    ],
    u05l3: [
      { t: 'mc', c: 'Equipo Libre: a la mitad, las atletas dejan de nadar porque se apagó el sonido por una falla técnica.', q: '¿Qué puede decidir el Árbitro?', o: ['Que fue fuera de su control y permitir repetir la rutina en la sesión', 'Descalificar sin opción', '−8 de la rutina', 'Calificar solo lo que nadaron'], a: 0, x: 'Dejar de nadar = descalificación, pero el Árbitro evalúa si fue por algo fuera del control de las atletas y puede permitir que la naden otra vez en la sesión.', r: '6.10.6' },
      { t: 'mc', c: 'Dueto de mujeres: cambiaron a una atleta por la reserva y no se lo avisaron al Árbitro.', q: '¿Qué pasa?', o: ['Descalificación del dueto', '−2 de la rutina', '−8 de la rutina', 'Nada, la reserva estaba inscrita'], a: 0, x: 'Los cambios se entregan por escrito al Árbitro al menos 2 horas antes de la sesión. No avisar un cambio: descalificación.', r: '6.1.6.1' },
      { t: 'mc', c: 'Hay 3 Difficulty Technical Controllers. Una quiere aplicar Marca Base a un híbrido; las otras dos no.', q: '¿Se aplica la Marca Base?', o: ['No: deben estar de acuerdo 2 de las 3', 'Sí: basta con una', 'Decide el Árbitro solo', 'Se promedia y se aplica la mitad'], a: 0, x: 'Para aplicar Marca Base, un cero o errores mayores (o descartar la revisión) deben estar de acuerdo 2 de las 3 Difficulty Technical Controllers.', r: '6.5.3.1' }
    ],
    u06l1: [
      { t: 'mc', c: 'Equipo Libre: hacen acciones en espejo con tiempo perfecto, pero es claro que una atleta usó la pierna contraria por error.', q: 'Si hay certeza de que fue error de ejecución, ¿qué puede marcarse?', o: ['Error pequeño u obvio, según el tiempo', 'Error mayor (3.0)', 'Nada: en Libre todo espejo vale', 'Marca Base'], a: 0, x: 'En rutinas libres, el espejo bien sincronizado puede ser coreografía. Si es claramente un error, es pequeño u obvio según el tiempo. No es mayor, a menos que falte un movimiento.', r: 'Ap. 8' },
      { t: 'mc', c: 'Las Synchronisation Technical Controllers marcaron un error mayor, pero en la revisión de video se descarta.', q: '¿Qué pasa con ese error?', o: ['Se reclasifica como obvio (0.5) o pequeño (0.1)', 'Se borra por completo', 'Se queda como mayor', 'Se convierte en Marca Base'], a: 0, x: 'Cuando un error mayor se descarta en la revisión, se reclasifica como obvio (0.5) o pequeño (0.1).', r: '6.5.3.1' },
      { t: 'tf', c: 'Panel de sincronía.', q: 'El valor final de los errores de sincronía es el promedio de las 2 Synchronisation Technical Controllers.', a: true, x: 'Todos los valores de errores de sincronía, incluidos los mayores, se determinan con el promedio de las 2 controladoras.', r: '6.5.3.1' }
    ],
    u06l2: [
      { t: 'mc', c: 'El equipo hace movimientos muy rápidos, como 4 por segundo.', q: 'Por el sistema de validación, ¿cada cuánto puede registrar un error cada controladora, aproximadamente?', o: ['Cada 0.5 segundos', 'Cada segundo', 'Cada 2 segundos', 'Sin límite de tiempo'], a: 0, x: 'Las controladoras pueden registrar una acción desigual aproximadamente cada 0.5 segundos.', r: 'Ap. 8, 1.1' },
      { t: 'num', c: 'Un dueto 12U tiene 2.5 puntos en Elementos antes de restar sincronía. Las controladoras promedian 1 error mayor.', q: '¿Con cuántos puntos queda Elementos?', a: 0, x: 'Un error mayor resta 3.0. Pero la sincronía puede bajar Elementos solo hasta 0, nunca a negativo.', r: '6.10.18.2' }
    ],
    u07l1: [
      { t: 'mc', c: 'Juzgas una posición: cara, pecho, muslos y pies en la superficie.', q: '¿Qué posición es?', o: ['Back Layout', 'Front Layout', 'Surface Arch', 'Ballet Leg Double'], a: 0, x: 'Back Layout (BP 1): cara, pecho, muslos y pies en la superficie, con orejas, cadera y tobillos alineados.', r: 'Ap. 1A, BP1' },
      { t: 'mc', c: 'Juzgas una posición: cabeza, espalda alta, glúteos y talones en la superficie.', q: '¿Qué posición es?', o: ['Front Layout', 'Back Layout', 'Front Pike', 'Tub'], a: 0, x: 'Front Layout (BP 2): cabeza, espalda alta, glúteos y talones en la superficie. La cara puede ir dentro o fuera.', r: 'Ap. 1A, BP2' }
    ],
    u07l2: [
      { t: 'mc', c: 'En una figura, la atleta está en vertical con una pierna adelante; el pie de esa pierna está en la superficie aunque la cadera no está muy alta.', q: '¿Qué posición es?', o: ['Fishtail', 'Crane', 'Knight', 'Side Fishtail'], a: 0, x: 'Fishtail (BP 8): lo que importa es que el PIE de la pierna adelante esté en la superficie, sin importar la altura de la cadera. En Crane la pierna va a 90° del cuerpo.', r: 'Ap. 1A, BP8' },
      { t: 'mc', c: 'La atleta está doblada en la cadera en un ángulo agudo, de unos 40°.', q: '¿Qué posición es?', o: ['Back Pike', 'Front Pike', 'Tuck', 'Tub'], a: 0, x: 'Back Pike (BP 11): doblada en la cadera a 45° o menos. Front Pike (BP 10): 90°.', r: 'Ap. 1A, BP11' }
    ],
    u07l3: [
      { t: 'mc', c: 'La atleta tiene la espalda arqueada, una pierna vertical y la otra hacia atrás en la superficie, lo más horizontal posible.', q: '¿Qué posición es?', o: ['Knight', 'Knight Variant', 'Split', 'Surface Arch'], a: 0, x: 'Knight (BP 17). Si la pierna de atrás va doblada a 90° o menos, es Knight Variant (BP 18).', r: 'Ap. 1A, BP17' },
      { t: 'mc', c: 'Piernas dobladas y juntas, pies y espinillas en la superficie y los muslos perpendiculares.', q: '¿Qué posición es?', o: ['Tub', 'Tuck', 'Flamingo', 'Bent Knee'], a: 0, x: 'Tub (BP 15), la tina.', r: 'Ap. 1A, BP15' }
    ],
    u08l1: [
      { t: 'mc', c: 'En Ariana (figura 12U), después de llegar a Split…', q: '¿Qué hace la cadera?', o: ['Rota 180° manteniendo la posición de las piernas', 'Sube a Vertical', 'Hace un Twist', 'Se queda quieta'], a: 0, x: 'Ariana: desde Surface Arch, una pierna hace un arco de 180° a Split; manteniendo las piernas, la cadera rota 180°. Termina con Walkout Front.', r: 'Ap. 1B' }
    ],
    u08l2: [
      { t: 'mc', c: 'Figura Youth: Barracuda Airborne Split Catch Spinning 360°.', q: '¿Qué tiene que demostrar el Catch?', o: ['Control con una pausa de mínimo 1 s en Vertical máxima', 'Velocidad sin pausa', 'Un giro de 180°', 'Bajar hasta los tobillos'], a: 0, x: 'Catch: momento controlado después del Airborne Split; se detiene en la Vertical sostenida más alta con una pausa de al menos 1 segundo.', r: 'Ap. 1A, BM19' },
      { t: 'mc', c: 'Barracuda Spin Up 180° (12U).', q: '¿A qué tempo va el Vertical Descent después del Thrust?', o: ['Al mismo tempo que el Thrust', 'Lo más lento posible', 'Más rápido que el Thrust', 'No importa'], a: 0, x: 'Después del Thrust se hace un Vertical Descent al mismo tempo que el Thrust, hasta los tobillos; luego el Spin Up rápido de 180° y otro Vertical Descent al tempo del Thrust.', r: 'Ap. 1B' }
    ],
    u08l3: [
      { t: 'img', img: 'm17_helicopter', c: 'Dibujo oficial de los movimientos básicos.', q: '¿Qué movimiento muestra?', o: ['Helicopter', 'Fouetté', 'Twist', 'Catalina'], a: 0, x: 'Helicopter Rotation: desde Fishtail, la pierna horizontal sube y se cierra con la vertical durante una rotación descendente, que termina cuando los tobillos llegan a la superficie. Aparece en Albatross Helicopter (Dueto Mixto) y Fouetté 540° Helicopter (Equipo).', r: 'Ap. 1A, BM17' },
      { t: 'img', img: 'm18_fouette', c: 'Dibujo oficial de los movimientos básicos.', q: '¿Qué movimiento muestra?', o: ['Fouetté', 'Helicopter', 'Ariana', 'Walkout Front'], a: 0, x: 'Fouetté Rotation: desde Fishtail, rotación rápida de 180° mientras la pierna de adelante se dobla a Bent Knee Vertical y luego se extiende de nuevo a Fishtail.', r: 'Ap. 1A, BM18' }
    ],
    u09l1: [
      { t: 'mc', c: 'Competencia de clubes (no es evento de World Aquatics ni campeonato continental).', q: '¿Quién puede escoger las figuras?', o: ['Las federaciones o clubes participantes, de común acuerdo, según el nivel', 'Solo World Aquatics', 'El Árbitro sin consultar', 'Cada atleta la que quiera'], a: 0, x: 'Fuera de eventos de World Aquatics, el Mundial Youth y continentales, los participantes pueden escoger figuras del Apéndice 1 de común acuerdo.', r: '5.1.2' },
      { t: 'mc', c: 'Sesión de Figuras: la atleta terminó y las juezas ya tienen su nota.', q: '¿Cuándo la muestran?', o: ['Todas al mismo tiempo, a la señal del Árbitro', 'Cada una cuando quiera', 'Al final de la sesión', 'Cuando la atleta sale del agua'], a: 0, x: 'A la señal del Árbitro (o Árbitro auxiliar designado) todas las juezas muestran su calificación al mismo tiempo.', r: '5.4.2' }
    ],
    u09l2: [
      { t: 'num', c: 'Panel de 5 juezas en una figura: 6.5, 7.0, 7.2, 7.4 y 8.0.', q: '¿Qué calificación lleva la figura antes de multiplicar por el DD?', a: 7.2, x: 'Con 5 juezas se quitan la más alta (8.0) y la más baja (6.5) y se promedian las 3 restantes: (7.0 + 7.2 + 7.4) ÷ 3 = 7.2.', r: '5.7.1.2' },
      { t: 'mc', c: 'Dueto Youth: después de preliminares, una atleta se lesiona y no puede nadar la sesión de Figuras.', q: '¿Qué calificación de figuras se usa?', o: ['La de la atleta reserva', 'Cero para el dueto', 'Solo la de la otra atleta', 'El promedio del panel'], a: 0, x: 'En dueto se usa la calificación de figuras de la atleta reserva.', r: '5.7.7.4.1' },
      { t: 'tf', c: 'Comparando escalas.', q: 'En Figuras se califica con décimas (0.1); en rutinas, con intervalos de 0.25.', a: true, x: 'Figuras: de 0 a 10 con décimas. Rutinas: de 0 a 10 en intervalos de 0.25.', r: '5.5.1 · 6.6.1' }
    ],
    u09l3: [
      { t: 'mc', c: 'Lista de figuras Youth.', q: '¿Cuál tiene el DD más bajo?', o: ['Barracuda Bent Knee Twirl Spin 180°', 'Phoenix', 'Whip Combined Spin 360°', 'Spiral Twirl Twist'], a: 0, x: 'Barracuda Bent Knee Twirl Spin 180°: 2.3. Phoenix 3.6, Whip 3.4, Spiral Twirl Twist 3.1.', r: 'Ap. 1B' },
      { t: 'mc', c: 'Lista de figuras 12U.', q: '¿Cuál tiene el DD más bajo?', o: ['Swanita Spinning 360°', 'Swordfish', 'Porpoise Half Twist', 'Barracuda Spin Up 180°'], a: 0, x: 'Swanita Spinning 360°: 2.0. Swordfish 2.1, Porpoise Half Twist 2.2, Barracuda Spin Up 180° 2.4.', r: 'Ap. 1B' }
    ],
    u10l1: [
      { t: 'mc', c: 'Una entrenadora pregunta cómo acomodar los TRE en su rutina técnica.', q: '¿Qué recomienda el reglamento para que se juzguen con claridad?', o: ['Separar los TRE con otro contenido', 'Nadarlos todos seguidos', 'Hacerlos en orden de DD', 'Hacerlos siempre al centro'], a: 0, x: 'Se recomienda mucho separar los Elementos #1–#5 (o #1–#3 en Mixto) con otro contenido.', r: 'Ap. 2, Req. general 10' },
      { t: 'mc', c: 'Rutina técnica en curso.', q: '¿Quién verifica en tiempo real que los TRE se hagan como se declararon?', o: ['Las Difficulty Technical Controllers', 'Las juezas de Impresión Artística', 'Las Synchronisation Technical Controllers', 'El Music Manager'], a: 0, x: 'Las Difficulty Technical Controllers verifican TRE, híbridos y acrobacias en tiempo real, y detectan los errores técnicos.', r: '6.5.3.2' }
    ],
    u10l2: [
      { t: 'mc', c: 'Equipo Técnico.', q: '¿Qué TRE tiene el DD más alto?', o: ['Elaris Pattern Change Combined Spin 720°', 'Cyclone Full Twist', 'Rocket Split Spin 360°', 'Thrust Spin 360°'], a: 0, x: 'Elaris 720°: 3.4. Cyclone Full Twist 2.8, Rocket Split Spin 360° 2.4, Thrust Spin 360° 2.1.', r: 'Ap. 2' },
      { t: 'mc', c: 'Solo Técnico de hombres.', q: '¿Cuál es el TRE #3A?', o: ['Triton Full Twist', 'Poseidon Full Twist', 'Sylpha Spinning 360°', 'Atlas Continuous Spin 1080°'], a: 0, x: 'Hombres: 1 Thrust Continuous Spin, 2 Poseidon, 3 Triton, 4 Sylpha, 5 Atlas.', r: 'Ap. 2' }
    ],
    u10l3: [
      { t: 'mc', c: 'Equipo Técnico: no hicieron el segundo híbrido adicional (el que lleva cadencia).', q: '¿Penalización?', o: ['−8 de Elementos', '−2 de Elementos', 'Marca Base', '−8 de la rutina'], a: 0, x: 'Requisito adicional #6 del Equipo Técnico: 2 híbridos adicionales, uno con cadencia. Violación: −8 de Elementos.', r: '6.10.15.1' },
      { t: 'mc', c: 'Equipo Técnico: ninguna acrobacia la hacen todas las integrantes.', q: '¿Penalización?', o: ['−8 de Elementos', 'Marca Base', '−2 de Elementos', 'Nada'], a: 0, x: 'Requisito adicional #7: una acrobacia la hacen todas las integrantes del equipo. Violación: −8 de Elementos.', r: '6.10.15.2' }
    ],
    u11l1: [
      { t: 'mc', c: 'Mundial Senior, Dueto Mixto Libre. La música dura 2:51.', q: '¿Hay penalización?', o: ['Sí: −8 de la rutina (límite 2:45 ± 5 s)', 'No, está dentro de la tolerancia', 'Sí: −2 de la rutina', 'No: el límite es 3:00'], a: 0, x: 'Dueto Mixto Libre: 2:45 con tolerancia de ± 5 s, o sea hasta 2:50. 2:51 se pasa: −8 de la rutina.', r: '6.3.1–6.3.2' },
      { t: 'mc', c: 'Equipo Libre Senior.', q: '¿Cuál es su tiempo límite?', o: ['3:10', '2:50', '3:00', '2:45'], a: 0, x: 'Equipo Libre 3:10; Equipo Técnico 2:50; Acrobática 3:00 (incluyen 10 s de orilla).', r: '6.3.1' }
    ],
    u11l3: [
      { t: 'mc', c: 'Rutina Acrobática Senior: hicieron solo 6 acrobacias y ninguna del Grupo P.', q: '¿Qué se aplica?', o: ['−8 de Elementos por no cumplir el Elemento Requerido #1', 'Marca Base', '−2 de Elementos', 'Nada'], a: 0, x: 'Senior/Junior: 7 acrobacias, una de cada grupo (A, B, C, P) y 3 libres. No cumplirlo: −8 de Elementos.', r: '6.15.12' },
      { t: 'mc', c: 'Rutina Acrobática: repiten la misma construcción en dos acrobacias del Grupo C.', q: '¿Qué pasa?', o: ['Marca Base a la repetida', '−8 de Elementos', '−2 de Elementos', 'Nada: el Grupo C sí permite repetir'], a: 0, x: 'Grupo C: no se puede repetir la misma construcción. La repetida va a Marca Base.', r: '6.15.13.3' },
      { t: 'mc', c: 'Rutina Acrobática YOUTH.', q: '¿Cuántas atletas puede tener como máximo?', o: ['10', '8', '12', '6'], a: 0, x: 'Youth: de 4 a 10 atletas (máx. 2 hombres). Senior y Junior: de 4 a 8.', r: '6.1.4' }
    ],
    u11l4: [
      { t: 'mc', c: 'Combinada Libre con 3 hombres en el equipo.', q: '¿Es válido?', o: ['No: máximo 2 hombres', 'Sí, no hay límite', 'Sí, si son 10 atletas', 'No: máximo 1 hombre'], a: 0, x: 'Combinada Libre: de 4 a 10 atletas, con máximo 2 hombres.', r: '6.1.3' },
      { t: 'tf', c: 'Combinada Libre y Acrobática.', q: 'El número de atletas puede cambiar entre la preliminar y la final.', a: false, x: 'En Combinada Libre y Acrobática el número de atletas no puede cambiar entre preliminar y final.', r: '6.1.5' }
    ],
    u12l1: [
      { t: 'mc', c: 'Las controladoras ven diferencias entre lo que dice la Coach Card y lo que se nada en el agua.', q: '¿Cómo se llaman esas diferencias?', o: ['Errores técnicos (technical errors)', 'Errores de sincronía', 'Errores mayores', 'Penalizaciones de rutina'], a: 0, x: 'Las diferencias entre lo declarado y lo nadado, o los errores en un TRE, son "technical errors" y las detectan las Difficulty Technical Controllers.', r: '6.5.3.2' }
    ],
    u12l2: [
      { t: 'mc', c: 'Un híbrido declara la misma técnica 3 veces.', q: '¿Qué pasa?', o: ['Marca Base al híbrido (máximo 2 por técnica)', '−2 de Elementos', 'Nada', 'Solo cuentan 2'], a: 0, x: 'Máximos de un híbrido: 5 por familia, 2 por técnica, 10 códigos con factor (5 × 0.5 y 5 × 0.3). Pasarse: Marca Base.', r: '6.10.19' },
      { t: 'mc', c: 'Un híbrido está en el máximo de factores (factoring).', q: '¿Cuántas revisiones de video pueden usar las controladoras?', o: ['2: la normal y una adicional', '1', '3', 'Ninguna'], a: 0, x: 'Una revisión por elemento (puede ser en cámara lenta) y una adicional si el híbrido está en el máximo de factores.', r: '6.5.3.1' }
    ],
    u12l4: [
      { t: 'mc', c: 'Antes de la sesión.', q: '¿Quién se asegura de que las Coach Cards lleguen a las Technical Controllers?', o: ['El Árbitro', 'La entrenadora', 'El Music Manager', 'El anunciador'], a: 0, x: 'El Árbitro asegura que las Coach Cards estén disponibles para las Technical Controllers, y recibe y distribuye los cambios.', r: '8.3.3 · 8.3.5' }
    ],
    u13l1: [
      { t: 'mc', c: 'Rutina con dos acrobacias del Grupo P que usan el mismo tipo de agarre (grip).', q: '¿Qué pasa?', o: ['Marca Base a la repetida', 'Nada si cambian la posición', '−2 de Elementos', '−8 de la rutina'], a: 0, x: 'Grupo P: no se repite la construcción, ni el tipo de agarre, ni las posiciones (salvo el bono de tercera posición), ni los bonos.', r: '6.15.13.4' }
    ],
    u13l3: [
      { t: 'mc', c: 'Grupo B en una rutina.', q: '¿Qué NO pueden repetir?', o: ['La misma construcción ni el mismo tipo de agarre', 'La misma música', 'La misma destacada (flyer)', 'El mismo lado de la alberca'], a: 0, x: 'Grupo B: no se repite la misma construcción ni el mismo tipo de conexión (grip).', r: '6.15.13.2' }
    ],
    u14l1: [
      { t: 'mc', c: 'Mundial. El medidor de sonido revisa la música.', q: '¿Cuál es el pico MOMENTÁNEO máximo permitido?', o: ['100 decibeles', '90 decibeles', '110 decibeles', '120 decibeles'], a: 0, x: 'Promedio máximo 90 dB (rms) y picos momentáneos de máximo 100 dB.', r: '6.4.4' },
      { t: 'tf', c: 'Licencias de la música.', q: 'Desde el 1 de enero de 2026, World Aquatics puede impedir competir a quien no tenga las licencias de su música.', a: true, x: 'Cada federación sube su música y las licencias a la plataforma; sin licencias correctas, World Aquatics puede impedir que compitan.', r: '6.4.1.3' }
    ],
    u14l2: [
      { t: 'tf', c: 'Revisando trajes antes de la rutina.', q: 'El traje puede representar un personaje o el tema de la rutina.', a: true, x: 'El traje debe ser digno y apropiado, y puede representar un personaje o el tema.', r: '11.1.2' }
    ],
    u14l3: [
      { t: 'mc', c: 'Durante el evento hay 3 salvavidas.', q: '¿Dónde va uno de ellos?', o: ['Junto a la entrenadora de las atletas que compiten', 'En la tribuna de jueces', 'En la alberca de calentamiento', 'En la mesa del Árbitro'], a: 0, x: 'Uno junto a la entrenadora para reaccionar de inmediato; los otros dos en lados distintos de la alberca.', r: '13.1.2.1' },
      { t: 'num', c: 'Alberca de calentamiento.', q: '¿Cuántos salvavidas se requieren como mínimo?', a: 2, x: 'Mínimo 2 salvavidas en la alberca de calentamiento.', r: '13.1.2.2' }
    ],
    u15l2: [
      { t: 'mc', c: 'Preliminares de Dueto Técnico: 18 duetos con ranking mundial y 12 sin ranking.', q: '¿Quiénes nadan primero?', o: ['Los 12 sin ranking, en orden sorteado', 'Los mejores del ranking', 'Los 18 con ranking, del mejor al peor', 'Todos por sorteo libre'], a: 0, x: 'Primero los que no tienen ranking (sorteo). Después los rankeados en orden inverso: el mejor nada al último.', r: '6.2.1' }
    ],
    u16l1: [
      { t: 'mc', c: 'Final de Solo. La atleta que quedó 1.ª en preliminares…', q: '¿En qué lugar nada la final?', o: ['Al último', 'Primero', 'A la mitad', 'Por sorteo'], a: 0, x: 'En finales se nada en orden inverso a la preliminar: la mejor al último.', r: '6.2.2.2' },
      { t: 'mc', c: 'Competencia internacional (no es Mundial) con 40 duetos en preliminares.', q: '¿Cuántos pasan a la final?', o: ['14', '12', '10', '16'], a: 0, x: 'Normalmente pasan 12; si hay más de 35 participantes, pasan 14 (en el Mundial siguen siendo 12 en Técnica, Libre y Acrobática).', r: '6.2.2.1' },
      { t: 'mc', c: 'Dos equipos empatan en el total, calculado a 4 decimales.', q: '¿Qué desempata primero?', o: ['La calificación de Elementos más alta', 'La de coreografía y musicalidad', 'El DD total declarado', 'Un sorteo'], a: 0, x: 'Orden: 1) Elementos, 2) coreografía y musicalidad, 3) DD total verificado.', r: '7.3' },
      { t: 'mc', c: 'Una solista inscrita no se presenta en la cámara de llamado a su hora.', q: '¿Cómo aparece en los resultados?', o: ['DNS (no se presentó), debajo de todas', 'DSQ (descalificada)', 'Último lugar con 0 puntos', 'No aparece'], a: 0, x: 'DNS ("did not start"), debajo de todas las que compitieron y recibieron calificación oficial.', r: '7.4' }
    ],
    u16l2: [
      { t: 'num', c: 'Elemento con DD 2.5. Juezas de Elementos: 7.0, 7.25, 7.5, 7.75 y 8.0.', q: '¿Cuánto vale el elemento?', a: 18.75, x: 'Se quitan 7.0 y 8.0; promedio de 7.25, 7.5 y 7.75 = 7.5; por DD 2.5 = 18.75.', r: '6.17.3' },
      { t: 'num', c: 'Impresión Artística, nota de coreografía y musicalidad: 7.0, 7.25, 7.25, 7.5 y 8.0.', q: '¿Cuánto aporta esta nota?', a: 22, x: 'En Impresión Artística se quitan la más alta y la más baja y se SUMAN las 3 restantes (no se divide): 7.25 + 7.25 + 7.5 = 22.0.', r: '6.17.4' },
      { t: 'num', c: 'Una jueza de rutina se enferma y no califica. Las otras 4 dieron 7.0, 7.5, 7.5 y 8.0.', q: '¿Qué calificación se pone en lugar de la que falta?', a: 7.5, x: 'Se usa el promedio de las demás, al 0.25 más cercano: (7.0 + 7.5 + 7.5 + 8.0) ÷ 4 = 7.5.', r: '6.5.4.1' }
    ]
  };
  for (const u of SINCRO.units) for (const L of u.lessons) if (A[L.id]) L.quiz.push(...A[L.id]);
})();
