# GeoArcade

[**Jugar ahora en GitHub Pages →**](https://javicanton.github.io/arcade_europa_pol/)

Juego arcade para estudiar países y capitales (mapas políticos): se incluyen Europa, Asia, África y América, así como las provincias de España (a nivel de 2.º ESO). Se publica en GitHub Pages con `index.html`, el manifiesto, el service worker, la fuente y los iconos. No hace falta compilar.

## Cómo se juega

En el menú se elige el mapa: **España**, **Europa**, **América**, **Asia** o **África**.

- **España** pregunta por las 50 provincias y su comunidad autónoma. Canarias aparece en un recuadro. Ceuta y Melilla se dibujan, pero no se preguntan.
- **Europa** pregunta por 50 países: los de la ONU con capital en Europa, más Chipre, Kosovo, Turquía, Georgia, Armenia y Azerbaiyán.
- **América** pregunta por 32 países. Cuando la pregunta es de Centroamérica o del Caribe, el mapa cambia a una vista de detalle para que el país se vea bien. En esa vista no aparecen Martinica, Guadalupe, Santa Lucía, San Vicente y las Granadinas ni Granada. Las islas más pequeñas se marcan con un círculo.
- **Asia** pregunta por 42 países. Rusia, Turquía, Chipre y el Cáucaso se dibujan como contexto porque se estudian en Europa.
- **África** pregunta por 54 países.

Cada partida tiene 4 niveles de 10 preguntas y 5 vidas:
1. ¿Qué país es? (o ¿qué provincia es?)
2. ¿Cuál es su capital? (en España, ¿de qué comunidad es?)
3. Localiza el país o la provincia en el mapa
4. Localiza a partir de la capital

- Acierto: 100 puntos + hasta 200 por rapidez + bonus de racha, multiplicado por el nivel (x1 a x4).
- Fallo o tiempo agotado: -50 por nivel y una vida menos.
- **Estudiar el mapa**: elige un mapa y toca un país o una provincia para ver su nombre y su capital.
- El botón ♪ silencia la música durante el juego.
- Ajustes rápidos en `index.html`: `VIDAS`, `PREGUNTAS` y el tiempo de cada nivel en `LEVELS`.

Los mapas usan Natural Earth (dominio público) y, para España, es-atlas (IGN/CNIG).

## Instalar y jugar sin conexión

La primera visita tiene que ser con internet.

- **Chrome, Edge o Android:** en el menú del juego pulsa **INSTALAR LA APP**, o usa la opción Instalar aplicación del navegador.
- **iPhone o iPad:** en Safari, Compartir → Añadir a pantalla de inicio.

Después de esa primera visita, la app instalada puede abrirse sin conexión. El ranking de la clase necesita internet; si no hay red, la puntuación se guarda en ese dispositivo.

## Ranking

Cada mapa tiene su ranking:
- Europa: `scores` (las puntuaciones antiguas de Europa siguen valiendo)
- España: `scoresEspana`
- América: `scoresAmerica`
- Asia: `scoresAsia`
- África: `scoresAfrica`

Las rutas nuevas necesitan las mismas reglas de lectura y escritura que `scores`, con índice en `score`. Si no se añaden, ese ranking se guarda solo en cada navegador.
