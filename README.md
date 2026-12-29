# umh8260 · Álgebra lineal numérica para ciencia de datos

Laboratorios interactivos de apoyo a **Álgebra lineal numérica para ciencia de datos** (UMH 8260, obligatoria, 4,5 ECTS), Máster Universitario en Estadística Computacional y Ciencia de Datos para la Toma de Decisiones, Universidad Miguel Hernández de Elche. Un solo fichero (`index.html`): funciona en el navegador, sin cuenta, sin servidor y sin clave de IA.

**Usar la app:** https://campusia-mastercienciadatos.github.io/umh8260/

**Idiomas:** español (por defecto), inglés y portugués (`?lang=en`, `?lang=pt`). Un laboratorio se abre con `?lab=<id>` (`svd`, `pca`, `comp`, `lu`, `ajuste`, `condic`, `disp`, `rank`).

> *English summary.* Eight numerical linear algebra labs: deform a circle, rotate a cloud of points, compress an image, eliminate with few digits, fit without losing accuracy, measure how fragile a system is, reorder an almost empty matrix and rank web pages. First you predict, then you check, and then you practise with challenges marked by code. Works without an AI key.

## Qué hace

Cada laboratorio sigue el ciclo **predice** (pre-test; el simulador está bloqueado hasta entonces) → **experimenta** (con desafíos que comprueba el código) → **explica** → **practica** (retos generados y corregidos por código). El **simulacro** mezcla retos de todos los laboratorios.

| Laboratorio | Qué se hace | Retos de práctica | Desafíos |
|---|---|---|---|
| De círculo a elipse | Cambia los cuatro números de una matriz y mira qué le hace al círculo. | 4 tipos | 3 |
| La sombra más larga | Gira una recta hasta que la nube se vea lo más extendida posible. | 4 tipos | 3 |
| Una imagen por capas | Suma capas y decide cuándo ya basta. | 4 tipos | 3 |
| El pivote traicionero | Resuelve paso a paso con muy pocas cifras. | 4 tipos | 3 |
| Dos caminos al mismo ajuste | Compara las ecuaciones normales y QR cuando faltan cifras. | 4 tipos | 3 |
| Un empujón de nada | Mueve un dato un 1 % y mira cuánto salta la solución. | 4 tipos | 3 |
| Casi todo son ceros | Cambia el orden de las filas y evita que se llene. | 4 tipos | 3 |
| Quién manda en la red | Pon y quita enlaces, y multiplica hasta que se estabilice. | 4 tipos | 3 |

Además: ruta adaptativa explicada (BKT con olvido), repaso espaciado e intercalado (Leitner), progreso con ganancia de Hake, código equivalente en Python o R, panel del profesorado (`labs.json` validado y análisis de registros anónimos) y ejemplo de demostración.

## Relación con la guía docente

Los resultados de aprendizaje se copian literalmente de la guía de la UMH (validada el 29/06/2026, curso 2026-27); la traducción al portugués es del equipo. **Los temas, textos, retos, pistas y parámetros son propuestas pendientes de revisión por el profesorado**, y la app lo indica en pantalla.

- La guía enumera catorce resultados de aprendizaje para solo tres unidades; los ocho laboratorios se reparten entre las tres.
- Cinco resultados empiezan por «comprender» o «entender», que no son observables; la app los concreta en acciones que se pueden comprobar.
- Dos resultados piden resolver casos con datos reales o realistas, pero la guía no dice cuáles: conviene fijarlos. La app usa datos simulados.
- La bibliografía es un solo libro de álgebra general, sin ningún texto de cálculo numérico: convendría añadir alguno.
- El examen pesa un 60 % y los trabajos un 40 %, sin criterios de valoración para los trabajos en la guía.

## Límites

- Las matrices son pequeñas para que se vean; los tiempos y la memoria de las grandes se calculan, no se miden.
- No ejecuta Python ni MATLAB: los algoritmos están escritos para la app y el código de NumPy y SciPy se muestra para copiarlo.
- La precisión reducida se simula redondeando cada operación.
- No trata tensores, cálculo en paralelo ni tarjetas gráficas.
- La detección de conceptos busca palabras; no evalúa si el razonamiento es correcto. El filtro del tutor reduce, no elimina, el riesgo de que revele la respuesta.
- No se ha probado con una clave de IA real ni con estudiantes: no hay datos sobre su efecto en el aprendizaje.

## IA y privacidad

La IA es opcional. Con la clave propia del estudiante (OpenAI, Google Gemini o Anthropic Claude) se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6): recibe la solución para orientar y el código quita las frases que la revelen. No pone notas. Todo lo demás se queda en el navegador; antes del primer envío se muestra lo que sale, con correos, teléfonos e identificadores enmascarados (no los nombres propios). El registro para investigación es voluntario y anónimo; publicar resultados exige la aprobación del órgano de ética, consentimiento informado y RGPD.

## Desarrollo

`python3 build.py` monta `index.html`; `node tests/retos_test.cjs` y `node tests/dominio_test.cjs` prueban la lógica. Para adaptarla: `app.json`, `src/curriculum.js` y `src/labs.js`.

## Autoría, licencia y cita

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- Rubén Caballero Toro ([0000-0002-5327-705X](https://orcid.org/0000-0002-5327-705X)), Universidad Miguel Hernández de Elche

Licencia MIT (`LICENSE`). Cita: Borrás Rocher, F., Caballero Toro, R. (2026). *umh8260: interactive labs for Numerical linear algebra for data science (UMH Master's Degree in Computational Statistics and Data Science for Decision Making)* (versión 1.0.0) [Software]. https://doi.org/10.5281/zenodo.25769695 Metadatos en `CITATION.cff`.
