# Test Holland — Inventario de Preferencias Vocacionales

Cuestionarios web (un solo archivo HTML cada uno, sin instalación) para aplicar el Inventario de Preferencias Vocacionales de John L. Holland (RIASEC) en orientación vocacional.

## Archivos

| Archivo | Qué es |
|---|---|
| `cuestionario_holland_completo.html` | **Protocolo completo**: Actividades (66), Habilidades (66), Ocupaciones (160), Autoevaluación 1 y 2 (nota 1–7). Calcula la hoja de respuestas, los lugares ×3/×2/×1 y el código Holland. |
| `cuestionario_holland.html` | Versión original: sólo el listado de 160 ocupaciones (14 puntuadas por dimensión). |
| `explorador-riasec.html` | Explorador de referencia de los códigos RIASEC. |
| `HollandQuestionnaire.jsx` | Componente React del cuestionario original. |

Ambos cuestionarios guardan el avance en el navegador (localStorage), permiten descargar un `.txt` con el detalle y enviar los resultados por correo (EmailJS).

## Cómo puntúa el protocolo completo

1. **Puntaje por parte y dimensión**: en Actividades, Habilidades y Ocupaciones, número de ítems marcados SÍ; en las Autoevaluaciones, la nota 1–7 asignada a cada área.
2. **Lugares**: en cada una de las cinco filas se destacan los tres puntajes más altos. Regla de empate: los puntajes iguales comparten lugar (1º, 2º y 3º corresponden a los tres valores distintos más altos). Un puntaje 0 no obtiene lugar.
3. **Suma**: primeros lugares ×3, segundos ×2, terceros ×1. Máximo 15 por dimensión.
4. **Código Holland**: las tres dimensiones con mayor suma. Si hay empate se muestran todas las combinaciones equivalentes.

La pantalla de resultados muestra además el código de cada parte por separado y cuántos ítems se marcaron SÍ en cada una (nivel de respaldo), útil para leer perfiles con muy pocas marcas.

## Notas técnicas

- En Ocupaciones se mantiene la lista de 160 del cuestionario original; sólo 84 puntúan (ítems 11–146, 14 por dimensión). Los demás ítems se muestran pero no suman.
- Los ítems de Actividades y Habilidades provienen del protocolo en Word y se presentan en un orden fijo mezclado (no agrupados por dimensión).
- Dependencias cargadas por CDN: React 18, Babel standalone, Tailwind CSS, EmailJS.
