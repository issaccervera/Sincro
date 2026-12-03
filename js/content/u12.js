/* Unidad 12 — Híbridos (Apéndice 6). */
SINCRO.units.push({
  id: 'u12', color: '#D35400', title: 'Híbridos',
  desc: 'Qué es un híbrido, familias, Marca Base y factoreo',
  lessons: [
    {
      id: 'u12l1', title: '¿Qué es un híbrido?', min: 4,
      video: [
        { v: 'title', h: '¿Qué es un Híbrido?', say: 'El híbrido es el elemento estrella de la natación artística moderna. Vamos a entender exactamente qué es, según el apéndice seis.' },
        { v: 'big', big: '5 o más movimientos', small: 'de piernas, con apnea intencional (cabeza abajo, más baja que la cadera)', say: 'Un híbrido libre es una combinación de cinco o más movimientos hechos con las piernas, con apnea intencional, es decir, con la cabeza abajo, por debajo del nivel de la cadera.' },
        { v: 'bullets', h: 'NO es híbrido, es transición', items: ['4 movimientos o menos', 'Movimientos horizontales en superficie con apnea "de consecuencia" (rodar, patear…)'], say: 'Si son cuatro movimientos o menos, con o sin apnea, o si son movimientos horizontales en la superficie donde la apnea es solo consecuencia, como rodar o patear, no es híbrido: es transición.' },
        { v: 'bullets', h: '¿Qué es UN movimiento?', items: ['Un cambio definido en la posición o dirección de las piernas', 'Front pike: doblarse a pike es el movimiento 1', 'Bajo el agua NO se cuenta nada', 'Spins y twists: cada ½ vuelta (180°) = 1', 'Cadencia: cada movimiento cuenta 1 (no por atleta)'], say: 'Un movimiento es un cambio definido en la posición o la dirección de las piernas, marcado por la coreografía. En un front pike, doblarse a pike es el movimiento uno. Lo que pasa completamente bajo el agua no se cuenta. En giros, cada media vuelta cuenta como un movimiento. Y en una cadencia, cada movimiento cuenta uno, no se cuenta por cada atleta.' },
        { v: 'bullets', h: 'Las 6 familias', items: ['T · Thrusts', 'S · Spins', 'R · Twists (incluye Twirls y Swirls)', 'F · Flexibilidad', 'A · Peso aéreo (Airborne Weight)', 'C · Conexiones'], say: 'Las dificultades de un híbrido se agrupan en seis familias: T de thrusts, S de spins, R de twists, que incluye twirls y swirls, F de flexibilidad, A de peso aéreo, y C de conexiones. Cada familia empieza en un nivel básico, B, y sube del uno al diez.' }
      ],
      quiz: [
        { t: 'num', q: '¿Cuántos movimientos de piernas como mínimo necesita un híbrido libre?', a: 5, x: '5 o más movimientos con apnea intencional. 4 o menos = transición.', r: 'Ap. 6, 2' },
        { t: 'mc', q: '¿Qué significa "apnea intencional" en la definición de híbrido?', o: ['Aguantar la respiración en superficie', 'Cabeza abajo, por debajo del nivel de la cadera', 'Nadar bajo el agua', 'Ojos cerrados'], a: 1, x: 'Intentional apnea = head down under hips level.', r: 'Ap. 6, 2' },
        { t: 'mc', q: 'En un spin de 720° dentro de un híbrido, ¿cuántos movimientos se cuentan?', o: ['1', '2', '4', '7'], a: 2, x: 'Cada ½ vuelta (180°) = 1 movimiento: 720 ÷ 180 = 4.', r: 'Ap. 6, 2e' },
        { t: 'tf', q: 'Los movimientos que se hacen completamente bajo el agua también se cuentan en el híbrido.', a: false, x: 'No se cuenta ningún movimiento bajo el agua.', r: 'Ap. 6, 2d' },
        { t: 'match', q: 'Une cada letra con su familia', p: [['T', 'Thrusts'], ['R', 'Twists / Twirls / Swirls'], ['A', 'Peso aéreo (Airborne)'], ['C', 'Conexiones']] },
        { t: 'mc', q: 'Un movimiento corto de 4 movimientos de piernas con la cabeza abajo es…', o: ['Un híbrido', 'Una transición', 'Una acrobacia', 'Un error'], a: 1, x: '4 movimientos o menos se consideran transición.', r: 'Ap. 6, 2' },
        { t: 'tf', q: 'En una cadencia, cada movimiento cuenta 1, sin multiplicar por el número de atletas.', a: true, x: 'Todas hacen la misma acción en su propio tiempo; se cuenta una vez cada movimiento.', r: 'Ap. 6, 2i' }
      ]
    },
    {
      id: 'u12l2', title: 'Marca Base, bonos y límites', min: 5,
      video: [
        { v: 'title', h: 'Cómo se calcula el DD de un híbrido', say: 'Ahora el cálculo. El grado de dificultad de un híbrido se arma como un rompecabezas.' },
        { v: 'calc', h: 'La fórmula (Ap. 6)', lines: ['DD del híbrido = Marca Base (0.5)', '+ los movimientos de las familias', '+ bonos (solo equipos)', 'Ej.: 0.5 + T3 (0.65) + S2 (0.90) = 2.05'], say: 'El grado de dificultad total de un híbrido es la marca base de cero punto cinco, más el valor de cada movimiento de las familias, más los bonos, que solo tienen los equipos. Por ejemplo: cero punto cinco, más un thrust nivel tres de cero punto sesenta y cinco, más un spin de setecientos veinte de cero punto noventa: dos punto cero cinco.' },
        { v: 'bullets', h: 'Bono: Cambio de Patrón (PC)', items: ['Solo Equipo Técnica, Equipo Libre y Combinada', '+0.20 por cada cambio de patrón', 'Máximo 6 por híbrido', 'Viajar todas juntas manteniendo el patrón NO cuenta', 'Si no se reconoce el nuevo patrón → Marca Base'], say: 'El bono es el cambio de patrón, pattern change. Solo en equipo técnica, equipo libre y combinada. Vale cero punto veinte cada uno, máximo seis por híbrido. Viajar todas en la misma dirección manteniendo la figura no es cambio de patrón. Y si el nuevo patrón no se reconoce, el híbrido va a marca base.' },
        { v: 'bullets', h: 'Los máximos', items: ['Máximo 5 declaraciones por familia por híbrido', 'Máximo 2 veces la misma técnica', 'Factoreo: máximo 10 códigos (5 a ×0.5 y 5 a ×0.3)', 'Pasarse → Marca Base'], say: 'Los máximos: en un híbrido, máximo cinco declaraciones por familia, y máximo dos veces la misma técnica. Y en factoreo, máximo diez códigos: cinco a cero punto cinco y cinco a cero punto tres. Si se pasan, el híbrido va a marca base.' },
        { v: 'bullets', h: 'Factoreo (duetos y equipos)', items: ['Si NO todas hacen un código:', '×0.5 si lo hace la mitad', '×0.3 si lo hacen menos de la mitad', 'No aplica a cadencias ni al bono de patrón', 'Solo se usa si hacen códigos distintos'], say: 'El factoreo: en duetos y equipos, cuando un código no lo hacen todas las atletas, su valor se multiplica por cero punto cinco si lo hace la mitad, o por cero punto tres si lo hacen menos de la mitad. No aplica en las cadencias, que se declaran una sola vez, ni al bono de patrón.' },
        { v: 'bullets', h: 'Simultáneos', items: ['Si dos movimientos de familias distintas pasan al mismo tiempo, se declara solo UNO', 'Ej.: RO1 (abrir a split girando) y F1a (split rápido) → solo uno'], say: 'Y si dos movimientos de familias diferentes pasan al mismo tiempo, solo se puede declarar uno de los dos.' }
      ],
      quiz: [
        { t: 'num', q: 'Un híbrido declara T3 (0.65) y S2 (0.90). ¿Cuál es su DD total, con la Marca Base?', a: 2.05, tol: 0.001, x: '0.5 + 0.65 + 0.90 = 2.05.', r: 'Ap. 6, 2' },
        { t: 'mc', q: '¿Cuánto vale cada Cambio de Patrón (Pattern Change)?', o: ['0.10', '0.20', '0.30', '0.50'], a: 1, x: '0.20 cada uno, máximo 6 por híbrido.', r: 'Ap. 6, 4' },
        { t: 'num', q: '¿Cuántos cambios de patrón como máximo se pueden declarar por híbrido?', a: 6, x: 'Máximo 6 (= 1.20 de bono).', r: 'Ap. 6, 4' },
        { t: 'mc', q: '¿Cuántas declaraciones como máximo por FAMILIA en un híbrido?', o: ['2', '3', '5', '10'], a: 2, x: 'Máximo 5 por familia y 2 por técnica.', r: 'Ap. 6, 5c' },
        { t: 'mc', q: 'En un equipo de 8, un código lo hacen solo 3 atletas. ¿Qué factor se aplica?', o: ['×1', '×0.5', '×0.3', 'No se puede declarar'], a: 2, x: 'Menos de la mitad: ×0.3. La mitad: ×0.5.', r: 'Ap. 6, 5e' },
        { t: 'tf', q: 'El bono de Cambio de Patrón existe también en los Duetos.', a: false, x: 'Solo en Equipo Técnica, Equipo Libre y Combinada Libre.', r: 'Ap. 6, 4' },
        { t: 'tf', q: 'Todas las atletas que viajan juntas en la misma dirección manteniendo la figura hacen un Cambio de Patrón.', a: false, x: 'Viajar manteniendo el patrón no es cambio de patrón.', r: 'Ap. 6, 4a' },
        { t: 'mc', q: 'Si 8 atletas hacen un S1 una por una (cadencia), ¿cómo se declara?', o: ['S1 ×8', 'S1 una sola vez', 'S1 ×0.3', 'No se declara'], a: 1, x: 'En cadencia se declara el código completo una vez; no se factorea.', r: 'Ap. 6, 5f' }
      ]
    },
    {
      id: 'u12l3', title: 'Las familias por dentro', min: 5,
      video: [
        { v: 'title', h: 'Las familias por dentro', say: 'Ahora veamos las reglas clave de cada familia que los controladores revisan.' },
        { v: 'bullets', h: 'Thrusts (T)', items: ['"Thrust" = dos piernas; si no, dice "una pierna"', 'Altura mínima 3.5 (arriba de las rodillas)', 'Spins después de thrust: bajar GRADUALMENTE', 'T9b: "catching" estable 1 s o más'], say: 'Thrusts: cuando dice thrust significa dos piernas; si es una, lo dice. La altura mínima es tres punto cinco, arriba de las rodillas, o va a marca base. Los spins después del thrust deben bajar gradualmente. Y el catching debe mostrar altura estable al menos un segundo.' },
        { v: 'bullets', h: 'Spins (S)', items: ['Ascendente o descendente: mismo código', 'Cambio de al menos 2 niveles de altura', 'Las tolerancias de BM NO aplican en híbridos', 'Se cuenta de pared a pared; girar de más sí, de menos → MB', 'Desde S3: con dos piernas'], say: 'Spins: ascendente o descendente tienen el mismo código. Deben cambiar al menos dos niveles de altura. Ojo, las tolerancias de los movimientos básicos no aplican en híbridos: hay que completar la rotación declarada, contada de pared a pared. Girar de más está bien; de menos, marca base. Y desde el nivel tres, con dos piernas.' },
        { v: 'bullets', h: 'Twists (R)', items: ['Rotación a altura SOSTENIDA', 'Bajar 2 niveles de altura → Marca Base', 'Bajar 1 nivel → se juzga en ejecución', 'Altura mínima 3.5', 'Swirl: rotando en pike o arco'], say: 'Twists: son a altura sostenida. Si la altura baja dos niveles, por ejemplo de arriba de la rodilla a abajo de la rodilla, es marca base. Si baja un nivel, se juzga en ejecución. Altura mínima tres punto cinco. Y el swirl es un giro con el cuerpo en pike o arco.' },
        { v: 'bullets', h: 'Peso aéreo (A) y Flexibilidad (F)', items: ['A: "sostenido" = 3 segundos o más', 'A: altura mínima 3.5', 'Desequilibrado: 15° a 45° fuera de la vertical', 'F: Knight con rótula visible (5.5), máx. 30° de desviación', 'F: Split mínimo "tijeras" 90°'], say: 'Peso aéreo: cuando dice sostenido, son tres segundos o más, con altura mínima tres punto cinco. Desequilibrado significa entre quince y cuarenta y cinco grados fuera de la vertical. Flexibilidad: el knight necesita la rótula visible, altura cinco punto cinco, con máximo treinta grados de desviación. Y el split debe mostrar al menos tijeras de noventa grados.' },
        { v: 'bullets', h: 'Conexiones (C)', items: ['Atletas unidas con 1 o 2 piernas', 'Grupos de 4-10 conectadas: código "+" y +0.10', 'C4 y C4+ son la misma técnica', 'Misma conexión seguida: deben separarse', 'No se declara un ascenso junto con una conexión'], say: 'Conexiones: las atletas se unen con una o dos piernas. Cuando se conectan grupos de cuatro a diez, se agrega el signo más y suma cero punto diez. C cuatro y C cuatro más son la misma técnica. Si se repite la misma conexión seguida, deben desconectarse entre una y otra.' }
      ],
      quiz: [
        { t: 'mc', q: '¿Cuál es la altura mínima para que se acepte un Thrust en un híbrido?', o: ['2.5 (tobillos)', '3.5 (arriba de las rodillas)', '6.5', '8.5 (cintura)'], a: 1, x: 'Altura dinámica mínima 3.5, arriba de las rodillas; si no, Marca Base.', r: 'Ap. 6, 3 Thrusts b' },
        { t: 'tf', q: 'En los híbridos se aplican las mismas tolerancias de giro que en los movimientos básicos (¼ de vuelta).', a: false, x: 'En híbridos no aplican: hay que completar la rotación declarada; girar de menos = Marca Base.', r: 'Ap. 6, Spins e' },
        { t: 'mc', q: 'En un twist declarado, la atleta baja de arriba de la rodilla (6.5) a abajo de la rodilla (4.5). ¿Qué pasa?', o: ['Nada', 'Se juzga en ejecución', 'Marca Base', '−2 puntos'], a: 2, x: 'Bajar 2 niveles de altura en un twist = Marca Base. Bajar 1 nivel = ejecución.', r: 'Ap. 6, Twists a' },
        { t: 'num', q: 'En Peso Aéreo, ¿cuántos segundos como mínimo significa "sostenido"?', a: 3, unit: 's', x: 'Sustained height = 3 segundos o más.', r: 'Ap. 6, Airborne a' },
        { t: 'mc', q: '¿Cuánto se suma a una conexión hecha por un grupo de 4 a 10 atletas (código +)?', o: ['0.05', '0.10', '0.20', '0.50'], a: 1, x: 'Las conexiones de 4-10 atletas llevan "+" y suman 0.10.', r: 'Ap. 6, Connections b' },
        { t: 'mc', q: '"Desequilibrado" (unbalanced) significa piernas fuera de la vertical entre…', o: ['0° y 15°', '15° y 45°', '45° y 90°', 'Más de 90°'], a: 1, x: '15°–45°: de 0 a 15 es demasiado recto; más de 45 sale de la definición de vertical.', r: 'Ap. 6, 5g' },
        { t: 'tf', q: 'En spins de híbrido, girar MÁS de lo declarado es aceptable.', a: true, x: 'Rotar de más es aceptable; rotar de menos lleva a Marca Base.', r: 'Ap. 6, Spins e' }
      ]
    },
    {
      id: 'u12l4', title: 'La Coach Card', min: 4,
      video: [
        { v: 'title', h: 'La Coach Card: ¡haz lo que declaras!', say: 'La Coach Card es la tarjeta donde la entrenadora declara toda la dificultad de la rutina. Y la regla de oro es: haz lo que declaras.' },
        { v: 'bullets', h: '¿Qué se declara?', items: ['Elementos Técnicos Requeridos (TRE1a, TRE1b…)', 'Híbridos con sus códigos en orden', 'Acrobacias con su código del catálogo', 'Transiciones (para seguir el orden)', 'El TEMA, en inglés'], say: 'En la Coach Card se declaran los elementos técnicos, los híbridos con sus códigos en orden, las acrobacias con su código del catálogo, las partes de transición para seguir el orden, y el tema de la rutina, en inglés.' },
        { v: 'bullets', h: 'Plazos (Art. 4.11)', items: ['Se envía antes del primer día oficial de entrenamiento', 'Cambios: antes de las 18:00 del día ANTERIOR a la sesión', 'Después: no se aceptan cambios'], say: 'Se envía electrónicamente antes del primer día oficial de entrenamiento. Se puede cambiar hasta las seis de la tarde, hora local, del día anterior a la sesión. Después ya no se aceptan cambios.' },
        { v: 'bullets', h: 'Si no hacen lo declarado', items: ['Híbrido diferente u omitido → Marca Base (0.5)', 'Orden distinto al declarado → Marca Base', 'Basta con que UNA atleta no lo haga', 'Acrobacia distinta → Marca Base de acrobacia', 'TRE omitido o mal → DD 0'], say: 'Si un híbrido no se hace como se declaró, o se omite algo, o se hace en otro orden, se le aplica solo la marca base. Por ejemplo, si declararon un spin de mil cuatrocientos cuarenta y hacen uno de mil ochenta, todo el híbrido baja a cero punto cinco. En duetos y equipos, basta con que una sola atleta no lo haga. En acrobacias también va a marca base. Y en elementos técnicos, el grado de dificultad es cero.' }
      ],
      quiz: [
        { t: 'mc', q: '¿Hasta cuándo se puede cambiar la Coach Card?', o: ['Hasta 2 horas antes de la sesión', 'Hasta las 18:00 del día anterior a la sesión', 'Hasta el primer día de entrenamiento', 'En cualquier momento'], a: 1, x: 'Antes de las 18:00 (hora local) del día previo a la sesión, salvo que World Aquatics indique otro plazo.', r: '4.11' },
        { t: 'mc', q: 'Declararon en un híbrido S4 (spin 1440°) pero hicieron S3 (spin 1080°). ¿Qué DD recibe el híbrido?', o: ['El DD con S3', '0', 'Solo la Marca Base (0.5)', 'El DD declarado'], a: 2, x: 'Si no se hace lo declarado, el híbrido baja a Marca Base: 0.5.', r: 'Ap. 6, 7' },
        { t: 'tf', q: 'En un equipo, si UNA sola atleta no hace el movimiento declarado, se aplica la deducción.', a: true, x: 'En duetos o equipos basta con que una atleta no lo haga.', r: 'Ap. 6, 7' },
        { t: 'mc', q: '¿En qué idioma se escribe el tema de la rutina en la Coach Card?', o: ['En el idioma del país', 'En inglés', 'En francés', 'No se escribe'], a: 1, x: 'El tema se menciona en inglés y debe reflejar lo que se nada.', r: '4.11' },
        { t: 'tf', q: 'Si los códigos de un híbrido se declaran en un orden distinto al que se nadan, se aplica Marca Base.', a: true, x: 'La declaración debe seguir el orden cronológico exacto del híbrido.', r: 'Ap. 6, 7' },
        { t: 'mc', q: '¿Cuál es el lema que da el reglamento sobre la Coach Card?', o: ['"Declara de más"', '"Do what you declare" — haz lo que declaras', '"Primero nada, luego declara"', '"Menos es más"'], a: 1, x: '"We strongly advise: Do what you declare!"', r: 'Ap. 6, 7' }
      ]
    }
  ]
});
