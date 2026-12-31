# CLAUDE.md · FAVO Mi marca

App de la marca personal de Fabian (FAVO). Fabian escribe en español rioplatense con voseo: respondé igual.

## Dónde está cada cosa

- `src/data/semana.json` — plan semanal de historias. Un objeto por día (`id`: lunes…domingo, `dia`, `enfoque`) con `secuencias` (`id` = `<dia>-<n>`, `titulo`, `tipo`: VENTA | VALOR | CONEXIÓN | MARCA PERSONAL, `estructura`, `historias`: `{visual, texto, sticker}`).
- `src/data/guiones.json` — guiones de reels (`id` g01…, `titulo`, `duracion`, `guion`: lista de párrafos dichos palabra por palabra, `produccion`, `estado` inicial).
- `src/data/publicados.json` — publicaciones ya hechas (`fecha` AAAA-MM-DD, `tipo`: Reel | Carrusel | Historias | Video pautado, `titulo`, `link`, `notas`).
- `src/data/casos.json` — casos de éxito reales (Mateo, Javier). Nunca inventar resultados ni números.
- Lo que Fabian marca en la app vive en `localStorage` (`favo-marca:v1`, ver `src/store.ts`). No cambies la clave ni la forma sin migrar los datos.

## Reglas al editar contenido

- Guiones palabra por palabra, no esquemas. Notas de producción separadas del guion.
- Historias: portada con intriga → desarrollo (video de 10–15 s) → cierre con encuesta, caja de preguntas o palabra clave que lleve a un DM.
- No inventar datos de clientes: lo que falta va entre [corchetes] para completar.
- Mantener los `id` existentes (el progreso guardado en el celu depende de ellos). Para agregar, usá ids nuevos.
- Después de editar: `npm run build` para validar, commit en español, push a `main` (se publica solo).
