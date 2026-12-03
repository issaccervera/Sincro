/* Unidad 16 — Casos prácticos: "Tú eres la jueza". Integra todo el reglamento. */
SINCRO.units.push({
  id: 'u16', color: '#B8336A', title: 'Tú eres la jueza',
  desc: 'Casos prácticos y videos oficiales, como en el examen',
  lessons: [
    {
      id: 'u16l1', title: 'Casos de la competencia', min: 5,
      video: [
        { v: 'title', h: 'Tú eres la jueza', say: '¡Llegamos a la parte más divertida, Biridiana! Ahora tú eres la jueza. Te voy a contar situaciones reales de competencia, y tú decides qué dice el reglamento.' },
        { v: 'bullets', h: 'Cómo pensar un caso', items: ['1. ¿Qué evento y categoría es?', '2. ¿Qué regla aplica?', '3. ¿Cuánto se resta?', '4. ¿De dónde: Rutina, Elementos, Impresión o Total?'], say: 'Para cada caso, piensa en cuatro pasos: qué evento y categoría es, qué regla aplica, cuánto se resta, y de dónde se resta: de la rutina, de elementos, de impresión artística o del total.' },
        { v: 'calc', h: 'Ejemplo', lines: ['Equipo Libre Senior de 7 atletas', 'Su música dura 3:17', 'Límite 3:10 + 5 s = 3:15 → se pasó', '−8 de la rutina (tiempo) y −2 del total (falta 1 atleta)'], say: 'Ejemplo: un equipo libre senior de siete atletas, con una música de tres diecisiete. El límite es tres diez, más cinco segundos de tolerancia, tres quince. Se pasó, así que son ocho puntos menos de la rutina. Y como son siete en lugar de ocho, otros dos puntos menos del total. ¡Ahora tú!' }
      ],
      quiz: [
        { t: 'mc', q: 'Solo Libre Senior de mujeres. La rutina dura 2:16. ¿Hay penalización?', o: ['No, está dentro de tolerancia', 'Sí, −8 de la rutina', 'Sí, −2 de la rutina', 'Sí, descalificación'], a: 1, x: 'Límite 2:10 ± 5 s → máximo 2:15. Con 2:16 se pasa: −8 de la rutina.', r: '6.11.4' },
        { t: 'mc', q: 'Dueto Técnica Senior de mujeres. La rutina dura 2:16. ¿Hay penalización?', o: ['No, está dentro de tolerancia', 'Sí, −8 de la rutina', 'Sí, −2', 'Descalificación'], a: 0, x: 'Límite 2:20 ± 5 s → entre 2:15 y 2:25. 2:16 está bien.', r: '6.3' },
        { t: 'mc', q: 'Equipo Técnica de 5 atletas. ¿Qué penalización tiene solo por el número de atletas?', o: ['Ninguna', '−2 del total', '−6 del total', '−8 de la rutina'], a: 2, x: '−2 por cada atleta menos de 8: faltan 3 → −6 del total.', r: '6.10.1' },
        { t: 'mc', q: 'Equipo Libre: una atleta se queda parada en el fondo y empuja a la flyer para ayudarla a subir. ¿Qué pasa?', o: ['−2 de Elementos', '−8 de la rutina', 'Marca Base a la acrobacia', 'Nada'], a: 1, x: 'Uso deliberado del fondo para ayudar a otra atleta: −8 de la rutina.', r: '6.14.8' },
        { t: 'mc', q: 'Dueto Técnica de mujeres: durante un híbrido, una atleta lo hace hacia el lado contrario (en espejo). ¿Qué aplica el panel de Dificultad?', o: ['Nada', '−2 de Elementos (Req. General #6)', 'Error mayor de sincronía', '−8 de la rutina'], a: 1, x: 'Req. General #6: híbridos simultáneos y hacia el mismo lado → −2 de Elementos por violación. Sincronía solo cuenta si hubo diferencia de tiempo, no es error mayor.', r: '6.8.12; Ap. 8' },
        { t: 'mc', q: 'Equipo Libre YOUTH declara una acrobacia del Grupo A con DD total de 2.8. ¿Qué pasa?', o: ['Nada, está permitida', 'Se le aplica Marca Base', '−2 de Elementos', '−8 de la rutina'], a: 1, x: 'El límite de seguridad Youth del Grupo A es 2.7 (incluida la Marca Base). La excede: Marca Base.', r: '6.14.12' },
        { t: 'mc', q: 'Solo Técnica: la atleta se cansa, se detiene y se agarra de la pared. ¿Qué decide el Árbitro?', o: ['−8 de la rutina', 'Descalificación, salvo que la causa haya sido ajena a ella (entonces puede repetir)', 'Nada', '−2 de la rutina'], a: 1, x: 'Detenerse o usar claramente la pared = descalificación. El Árbitro evalúa si fue por algo fuera de su control.', r: '6.7.5' },
        { t: 'mc', q: 'Dueto Mixto Libre Youth declara 2 conexiones en superficie (SuCon). ¿Qué pasa?', o: ['Nada, el mínimo es 2', '−2 de Impresión Artística', '−8 de Elementos', 'Marca Base'], a: 1, x: 'Youth/12U: mínimo 3 SuCon. Le falta 1: −2 de Impresión Artística.', r: '6.13.11' }
      ]
    },
    {
      id: 'u16l2', title: 'Calcula una rutina completa', min: 6,
      video: [
        { v: 'title', h: 'Calcula una rutina completa', say: 'Ahora vamos a calcular una rutina de principio a fin, con números pequeños para que sea fácil.' },
        { v: 'calc', h: 'Elementos', lines: ['Elemento 1: promedio 8.0 × DD 2.0 = 16.0', 'Elemento 2: promedio 7.0 × DD 3.0 = 21.0', 'Suma de elementos: 37.0', 'Sincronía: 10 pequeños (1.0) + 2 obvios (1.0) = 2.0', 'Elementos = 37.0 − 2.0 = 35.0'], say: 'Primero elementos. Elemento uno: promedio ocho, por dificultad dos, da dieciséis. Elemento dos: siete por tres, veintiuno. Suman treinta y siete. Se restan los errores de sincronía: diez pequeños son uno, dos obvios son uno, total dos. Elementos queda en treinta y cinco.' },
        { v: 'calc', h: 'Impresión Artística', lines: ['Coreografía: suma de las 3 del centro = 24.0', 'Desempeño: 23.25', 'Transiciones: 22.5', 'Impresión Artística = 69.75'], say: 'Impresión artística: coreografía y musicalidad, la suma de las tres del centro, veinticuatro. Desempeño, veintitrés punto veinticinco. Transiciones, veintidós punto cinco. Total: sesenta y nueve punto setenta y cinco.' },
        { v: 'calc', h: 'La rutina', lines: ['35.0 + 69.75 = 104.75', 'Caminata pasada de tiempo: −8', 'Calificación de la rutina = 96.75'], say: 'La rutina: treinta y cinco más sesenta y nueve punto setenta y cinco, ciento cuatro punto setenta y cinco. Si además se pasaron en la caminata, menos ocho: noventa y seis punto setenta y cinco. ¡Ahora practica tú!' }
      ],
      quiz: [
        { t: 'num', q: 'Juezas de un elemento: 7.0, 7.5, 7.25, 6.5, 8.0. DD = 2.0. ¿Cuánto vale el elemento?', a: 14.5, tol: 0.001, x: 'Quito 8.0 y 6.5. Sumo 7.0 + 7.5 + 7.25 = 21.75. ÷ 3 = 7.25. × 2.0 = 14.5.', r: '6.17.3' },
        { t: 'num', q: 'Suma de elementos: 50.0. Sincronía: 20 pequeños y 4 obvios. ¿Cuál es la calificación de Elementos?', a: 46, tol: 0.001, x: '20 × 0.1 = 2.0; 4 × 0.5 = 2.0; total 4.0. 50.0 − 4.0 = 46.0.', r: '6.17.1.1' },
        { t: 'num', q: 'Coreografía 24.0, Desempeño 24.75, Transiciones 23.25. ¿Cuál es la Impresión Artística?', a: 72, tol: 0.001, x: '24.0 + 24.75 + 23.25 = 72.0.', r: '6.17.1.2' },
        { t: 'num', q: 'Elementos 60.5 e Impresión Artística 70.25. No hay penalizaciones. ¿Cuál es la calificación de la rutina?', a: 130.75, tol: 0.001, x: '60.5 + 70.25 = 130.75.', r: '6.17.1.3' },
        { t: 'num', q: 'Un híbrido declara T5 (0.90), S1 (0.40) y F3 (0.30). ¿Cuál es su DD?', a: 2.1, tol: 0.001, x: '0.5 (Marca Base) + 0.90 + 0.40 + 0.30 = 2.10.', r: 'Ap. 6' },
        { t: 'num', q: 'Ese mismo híbrido (DD 2.1) no se hizo como se declaró. ¿Qué DD recibe?', a: 0.5, tol: 0.001, x: 'Va a Marca Base: 0.5.', r: 'Ap. 6, 7' },
        { t: 'num', q: 'Un equipo hace un híbrido con 0.5 + 1.5 de familias y 3 cambios de patrón. ¿Cuál es su DD?', a: 2.6, tol: 0.001, x: '0.5 + 1.5 + (3 × 0.20 = 0.60) = 2.60.', r: 'Ap. 6, 4' }
      ]
    },
    {
      id: 'u16l3', title: 'Mira y reconoce', min: 6,
      video: [
        { v: 'title', h: 'Mira y reconoce', say: 'En tu examen te van a poner rutinas en video. Así que vamos a practicar reconociendo elementos en los videos oficiales de World Aquatics.' },
        { v: 'bullets', h: 'Cómo ver un video como jueza', items: ['Mira primero completo, sin pausar', 'Luego fíjate en la POSICIÓN inicial', 'Cuenta las rotaciones de pared a pared', 'Observa cómo termina (descenso, spin, walkout)'], say: 'Consejo: primero mira el video completo, sin pausar. Luego fíjate en la posición inicial, cuenta las rotaciones de pared a pared, y observa cómo termina: con descenso vertical, con spin, o con walkout.' },
        { v: 'dolphin', h: '¡A practicar!', items: ['Toca "Ver video" en cada pregunta', 'Se abre YouTube; luego regresa a Sincro'], say: 'En cada pregunta toca el botón ver video. Se abrirá el video oficial; cuando termines, regresa a Sincro y contesta. ¡Tú puedes!' }
      ],
      quiz: [
        { t: 'yt', yt: 'X1vEmcb0w5w', q: 'Mira el video. Es el único TRE sin versión B del Dueto de mujeres. ¿Cuál es y cuánto vale?', o: ['Swan · 2.9', 'Sundial · 3.6', 'Mercury · 2.7', 'Clepsydra · 3.5'], a: 1, x: 'Sundial (TRE 3 del Dueto de mujeres), DD 3.6.', r: 'Ap. 2' },
        { t: 'yt', yt: 'te8yRoHr0qE', q: 'Mira el video (Equipo TRE 3A). Después del Thrust, ¿qué giro se hace?', o: ['Spin 180°', 'Spin 360°', 'Continuous Spin 720°', 'Half Twist'], a: 1, x: 'TRE 3A Equipo: Thrust Spin 360° (DD 2.1). La versión B es Spin 180° (DD 1.9).', r: 'Ap. 2' },
        { t: 'yt', yt: 'UUz7nB4SRXg', q: 'Mira el video. ¿Qué figura 12U es?', o: ['Swordfish', 'Porpoise Half Twist', 'Lighthouse', 'Barracuda Spin Up 180°'], a: 1, x: 'Porpoise Half Twist (355a, DD 2.2): Front Pike → Vertical → Half Twist → Vertical Descent.', r: 'Ap. 1B' },
        { t: 'yt', yt: 'PZtv1lAdtOY', q: 'Mira el video. Es la figura Youth de mayor DD. ¿Cuál es?', o: ['Universe', 'Phoenix', 'Whip Combined Spin 360°', 'Spiral Twirl Twist'], a: 1, x: 'Phoenix (368), DD 3.6.', r: 'Ap. 1B' },
        { t: 'yt', yt: 'g3w7eV8Mo8E', q: 'Mira el video (Equipo TRE 4A). ¿Qué pasa después del Thrust?', o: ['Split aéreo, se juntan a Vertical y Spin 360°', 'Un Twirl', 'Un Catch de 1 s', 'Walkout Front'], a: 0, x: 'Rocket Split Spin 360°: Thrust → Airborne Split → join a Vertical → Spin 360° → Vertical Descent. DD 2.4.', r: 'Ap. 2' },
        { t: 'yt', yt: 'YF180Zoqm6k', q: 'Mira el video (figura Youth). ¿Qué movimiento demuestra control con una pausa de al menos 1 segundo?', o: ['El Thrust', 'El Catch', 'El Spin', 'El Back Pike'], a: 1, x: 'Barracuda Airborne Split Catch Spinning 360°: el Catch es la pausa de control de mínimo 1 s.', r: 'Ap. 1A, BM19' }
      ]
    }
  ]
});
