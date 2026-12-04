# Sincro — app de estudio del reglamento de natación artística

App web para que Biridiana estudie la **Parte 7 del Reglamento de Competencia de World Aquatics** (Natación Artística, vigente desde noviembre de 2026), con Delfi, la delfín guía.

## Qué tiene

- **16 unidades, 48 lecciones, 326 ejercicios**: eventos, edades, tiempos, oficiales, calificación, penalizaciones, sincronía, posiciones y movimientos básicos (con los dibujos oficiales), figuras, rutinas técnicas, libres, acrobática, combinada, híbridos, acrobacias, organización y alberca, Masters y Ranking, y casos prácticos.
- **Video por lección**: escenas animadas con la voz de Delfi (Kokoro, español latino), subtítulos que se pueden quitar, pausa, velocidad y música suave.
- **8 tipos de ejercicio**: opción múltiple, verdadero/falso, completar, unir parejas, ordenar pasos, escribir números (cálculos), identificar dibujos, y casos con los videos oficiales de World Aquatics.
- **Juego**: corazones (si se acaban, repasa las ideas clave y los recupera: reintentos infinitos), estrellas, racha, medallas, meta de 2 lecciones al día y cuenta regresiva al examen (12 de diciembre).
- **Repasar**: mis errores (repetición espaciada), repaso rápido, glosario inglés-español, videos oficiales y la lista de puntos donde el libro se contradice.
- **Simulacro**: examen de 30 o 15 preguntas con reloj, calificación sobre 10 y revisión de respuestas.
- **Yo**: avance, medallas, letra Grande o Muy grande, lectura automática, velocidad de voz, recordatorios en Google Calendar (8:00 y 20:00), enviar avance y comentarios por WhatsApp.
- **Funciona sin internet** cuando se publica en GitHub Pages (service worker), y se instala como app en Android.

## Publicarla gratis en GitHub Pages (recomendado)

1. En GitHub, crea un repositorio **público** vacío, por ejemplo `sincro`.
2. Sube todo el contenido de esta carpeta (o pídele a Claude que lo suba si el repositorio está conectado a la sesión).
3. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
4. En 1-2 minutos la app queda en `https://TU-USUARIO.github.io/sincro/`.
5. En la tableta, abre ese enlace en Chrome → menú ⋮ → **Agregar a la pantalla principal**.
6. En la pestaña **Yo**, toca **Descargar todas las voces** para usarla sin internet.

## Corregir contenido

Cada unidad vive en `js/content/uNN.js` y los nombres en español de los términos en `js/terms.js`. Además:

- `js/content/videos_b1.js` y `videos_b234.js`: los videos visuales de cada lección.
- `js/content/zq_b234.js`: preguntas extra tipo examen de las unidades 5 a 16 (se agregan al final de cada lección).
- `js/content/vcases.js`: "Juzga con video", 36 casos con los videos oficiales (figuras 12U/Youth y TRE) y su generador de preguntas.
- El plan intensivo (`examPlan` en `js/app.js`) reparte las lecciones pendientes entre los días que faltan al examen, en el orden de `PRIORITY`. Al cambiar un texto hablado, vuelve a generar su voz (requiere `pip install kokoro-onnx soundfile num2words` y los archivos `kokoro-v1.0.onnx` y `voices-v1.0.bin` en `tools/kokoro/`):

```
node tools/extract.js . tools/texts.json
python3 tools/tts_build.py tools/texts.json audio
python3 tools/pack.py tools/texts.json audio
```

(Solo se generan los audios nuevos; luego se empacan por unidad en `audio/packs/`. Los `.mp3` sueltos no se suben al repositorio.)

## Aviso

App de estudio personal. No es un documento oficial de World Aquatics ni de la Federación Mexicana de Natación. Los videos oficiales son enlaces a YouTube publicados en el propio reglamento.
