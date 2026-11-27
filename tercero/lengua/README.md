# Lengua Castellana y Literatura · 3.º de Primaria

Abre [la página de Lengua](index.html) en el navegador. El selector **Todos / Tema 1 / Tema 2** filtra juegos, dictados, talleres y logros. Los temas tienen colores y etiquetas propios. Puedes enlazar directamente a `index.html#tema-2`. La página funciona con archivos estáticos y los audios se incluyen localmente. Los enlaces a fuentes llevan a páginas externas.

## Actividades

- **Tema 1.** Diez juegos sobre mb/mp, sílabas, división al final de línea, familias de palabras, frases y palabras simples y compuestas. Incluye dos dictados.
- **Tema 2.** Trece juegos con 100 retos, dos dictados y cuatro talleres. Incluye un cuento original ambientado en Molina de Segura, con audio y texto, y fichas de Año Nuevo de España, Italia, Japón, Etiopía y Hong Kong.

Los juegos dan explicaciones al comprobar las respuestas. Se pueden repetir sin cronómetro. Los dictados tienen un modo manual y dos ritmos automáticos. Cada fragmento se lee dos veces, con 1,7 segundos entre repeticiones. El Tema 2 anuncia las comas y los puntos durante el dictado por fragmentos. En el modo de escritura en pantalla, la comparación cuenta palabras y tildes. Para revisar mayúsculas y puntuación se usa el modelo. Los talleres se pueden hacer en papel o en pantalla y se cierran con una lista de revisión. Los mejores resultados, filtros y borradores se guardan en el navegador cuando el almacenamiento está disponible.

**Repasar mis fallos** vuelve a mostrar los retos que quedaron pendientes. Al terminar un juego puedes repasar los de ese juego. También puedes acceder desde la portada y repasar los pendientes del tema seleccionado. Se guardan en el navegador y se retiran al acertarlos. El repaso conserva la puntuación de la partida. En los dictados con teclado, la corrección permite volver a escuchar los fragmentos que contienen palabras incorrectas, añadidas u omitidas.

«Coplas con ritmo» y «Tu primera copla» incluyen un desplegable con las definiciones de poema, verso y estrofa y un ejemplo contado por versos y estrofas.

## Relación con el currículo de Murcia

El Tema 2 parte de las fotos del libro facilitadas por la familia, páginas 39 a 53. Los juegos usan textos, preguntas, ejemplos y audios originales. Las fotos quedan fuera del sitio. En noviembre de 2026, la referencia curricular consultada para 3.º es el anexo III del Decreto 209/2022, Lengua Castellana y Literatura, segundo ciclo de Primaria. [Decreto 209/2022 (BORM)](https://www.carm.es/web/descarga?ALIAS=ARCH&ARCHIVO=Decreto+209-2022+Educacion+Primaria.pdf&IDCONTENIDO=180807&IDTIPO=60&RASTRO=c1655%24m3993%2C21259) · [Normativa curricular de la CARM](https://www.carm.es/web/pagina?IDCONTENIDO=21259&IDTIPO=100&RASTRO=c1635%24m3993) · [Real Decreto 157/2022 (BOE)](https://www.boe.es/eli/es/rd/2022/03/01/157/con)

| Práctica del Tema 2 | Relación con los criterios del segundo ciclo |
| --- | --- |
| Leer o escuchar el cuento, localizar información e inferir cómo se sienten los personajes | 2.1, 4.1 |
| Leer una entrevista, preparar preguntas, escuchar y resumir una conversación familiar | 3.1, 3.2, 4.1, 4.2 |
| Comparar tradiciones, identificar las fuentes y buscar información de la biblioteca de Molina | 4.2, 6.1, 6.2 |
| Leer, recitar y crear coplas | 8.1, 8.2 |
| Ordenar palabras, usar palabras guía, distinguir significados y elegir sinónimos en contexto | 4.1, 9.1 y saberes del bloque D |
| Usar coma y punto, transformar plurales, practicar las terminaciones, dividir y clasificar sílabas e identificar la tónica | 5.1, 9.1, 9.2 y saberes de comunicación y reflexión sobre la lengua |
| Planear y revisar una postal de propósitos o la descripción de una celebración | 5.1, 9.2 |

Las fichas enlazan a sus fuentes y la actividad de biblioteca a la red municipal. Las variantes en **-y** e **-i** se contrastaron con el [Diccionario panhispánico de dudas](https://www.rae.es/dpd/y).

## Mantenimiento

- `assets/content.js` y `assets/tema-2.js` contienen las actividades de cada tema.
- `assets/app.js` gestiona la navegación, la corrección y el almacenamiento. `assets/style.css` aplica los estilos de Lengua encima de `../assets/style.css`.
- `assets/audio` contiene 44 WAV en castellano (Microsoft Helena). `tools/audio-manifest.json` contiene el texto de cada audio. Si cambia un texto, actualiza el manifiesto y vuelve a generar los WAV con `tools/generar-audios.ps1` en Windows PowerShell 5.1 con una voz es-ES instalada.
- `node tools/verificar.cjs` comprueba el contenido, la corrección de dictados, el orden alfabético y la correspondencia entre los textos y el manifiesto de audios.
- [Ilustración de portada](assets/aventura-ano-nuevo.webp), generada con la herramienta integrada ImageGen.

<details>
<summary>Encargo de la ilustración</summary>

> Use case: illustration-story. Asset: wide rounded-rectangle hero banner for an original Spanish primary school language game about New Year traditions, reading and interviewing. Create a warm, playful editorial picture-book illustration in a wide 3:2 framing. At winter twilight a glowing open book in the foreground becomes a paper landscape with the Segura river, a small stone bridge, a few warm village windows, suspended festive paper lanterns and golden stars. Two delighted 8-year-old children in winter scarves, one holding a reporter's microphone, sit near the open book. Warm apricot and honey accents with deep teal and purple night sky, artfully layered matte paper-cut textures, strong central composition, readable at small size. Full-bleed, no text, letters, numbers, logos or watermark. Original artwork, no existing textbook or character references.

</details>
