# Guion visual: «The code that reached the Moon was woven by hand.» (3/12/2026)

Formato `explainer` (antes `versus`; cambiado el 1/12 con la dueña), categoría tecnología, longitud estándar (control), rol `variant` del experimento B3-time-slots, hora 00:30 del día siguiente de Madrid (18:30 NY). Reglas de impacto `impact-v1`, «sorpresa primero» y «respuesta al final».

## 1. Guion (≈165 palabras; ≈63 s; tope 210) — aprobado por ella el 1/12
1. The code that reached the Moon was woven by hand.
2. So how on Earth do you weave a computer program?
3. In a Massachusetts factory, workers, mostly women, sat with spools of copper wire and tiny magnetic rings.
4. They threaded that wire ring after ring, following the program step by step.
5. Finishing it took months. So why go to all that trouble?
6. Because once woven, the program was physically locked in. No crash could ever erase it, and no update could change it.
7. A program you could actually hold in your hands. That mattered, because Apollo's computer was tiny. It had about four kilobytes of working memory, around two million times less than a typical phone.
8. Yet that little machine, with its woven code, helped land astronauts on the Moon six times, starting with Apollo 11 in July 1969.
9. And the secret was the path of each wire. Through a ring meant one. Around it meant zero.
10. So those weavers couldn't afford a single slip, because
→ (bucle) «…couldn't afford a single slip, because / the code that reached the Moon was woven by hand.»

**Puente de bucle:** sin punto final. Cierre: `loop`.

## Revisión del guion (1/12)
- Ganchos: «Could your phone lose to Apollo 11's computer?» y «Your phone has two million times Apollo's memory» (formato duelo, no le convencía); **«The code that reached the Moon was woven by hand»** (10 palabras, elegido).
- Sorpresa en la primera frase: sí. Respuesta (a través = 1, alrededor = 0) solo en la frase 9: sí; antes no se muestran los dos anillos.

## 2. Verificación (verosimilitud 30/11)
- **AGC: 2.048 palabras de memoria borrable (≈4 KB) y 36.864 de fija (≈72 KB); reloj de 2,048 MHz; ≈32 kg:** NASA (history.nasa.gov, «Computers in Spaceflight»), MIT Instrumentation Lab / Draper, Smithsonian National Air and Space Museum. Decir «about four kilobytes of working memory» (la borrable).
- **8 GB de RAM en un móvil típico; ≈3 GHz, varios núcleos:** comprobar el día con una ficha técnica de un móvil de gama media/alta actual (Apple/Samsung) y una fuente de prensa; 8 GB / 4 KB ≈ 2 millones. Si el móvil típico tiene otra cifra, recalcular.
- **«Ticked about two million times a second»:** reloj de 2,048 MHz (NASA, MIT). Matiz: el reloj no es igual a instrucciones por segundo; el guion habla solo de «ticks», correcto.
- **Seis alunizajes tripulados con el AGC:** Apolo 11, 12, 14, 15, 16 y 17 (NASA).
- **Memoria de núcleos tejida a mano («core rope»), sobre todo mujeres, en Raytheon; a través = 1, alrededor = 0; meses de trabajo; no se podía borrar:** MIT News / Smithsonian Magazine / NASA. Comprobar que «through = 1, around = 0» está en las dos fuentes.
- **Fábrica en Massachusetts (Raytheon, Waltham):** comprobar en dos fuentes; si no, «In a factory».
- **«No crash could ever erase it, and no update could change it»; «following the program step by step»:** comprobar en las mismas fuentes.

## 3. Escenas
Zona segura: y 740-1370, nada a la derecha de x ≈ 880, ni abajo a la izquierda.

| # | Narración (frase) | Qué aparece | Ilustración | Movimiento |
|---|---|---|---|---|
| HOOK | 1 | Portada con rayos de tecnología, memoria tejida enorme, título WOVEN / CODE | `apollo_w49:rope_memory` | El hilo brilla a 0,2 s |
| 2 | 2 | Consola del Apolo con un «?» (código) | `apollo_w49:agc_console` | El «?» entra con golpe |
| 3 | 3 | Carrete de cobre grande; rótulo MASSACHUSETTS | `apollo_w49:copper_spool` | El hilo se desenrolla |
| 4 | 4 | Memoria tejida de cerca, sin enseñar los dos caminos | `apollo_w49:rope_memory` | Zoom lento |
| 5 | 5 | Calendario que pasa páginas | `week_w48:wall_calendar; apollo_w49:rope_memory` | Páginas rápidas |
| 6 | 6 | Memoria tejida con candado (código) | `apollo_w49:rope_memory` | Clic del candado |
| 7 | 7 | Consola y móvil; «4 KB» frente a «8 GB» | `apollo_w49:agc_console; wifi_objects:phone` | La barra del móvil se dispara |
| 8 | 8 | Módulo lunar en la Luna y seis marcas | `moon_items:lander; moon_items:moon_surface` | Un tic por marca |
| 9 | 9 | Dos anillos: por dentro «1», por fuera «0» | `apollo_w49:core_ring_through; apollo_w49:core_ring_around` | El hilo se dibuja con la voz |
| 10 puente | 10 | Carrete y vuelta a la portada, idéntica al fotograma 0 | `apollo_w49:copper_spool` → portada | Último fotograma = primero |

## 4. Inventario
- **Nuevo, hoja `apollo_w49`:** `agc_console`, `phone_chip`, `rope_memory`, `copper_spool`, `core_ring_through`, `core_ring_around`, `jeans_pocket`. 7 celdas.
- **De la biblioteca:** `wifi_objects:phone`, `moon_items:lander`, `moon_items:moon_surface`, `week_w48:wall_calendar`.
- **En código:** «?», candado, barras, marcas de alunizaje, hilo, «1/0».
- **Grandes (BIG):** `agc_console`, `rope_memory`.

## 5. Hoja para el script

```sheet
{
 "sheet": "apollo_w49",
 "tags": ["tech", "space", "apollo", "object", "illustration"],
 "cells": [
  {"name": "agc_console", "size": "BIG", "desc": "the Apollo Guidance Computer as a 1960s spacecraft unit: a grey metal box with a small control panel on top, a square keypad of blank buttons and three small green glowing displays with no numbers"},
  {"name": "phone_chip", "size": "BIG", "desc": "a modern square computer chip seen from above, dark grey, with gold pins on all four sides and six small glowing square cores on its surface, no text"},
  {"name": "rope_memory", "size": "BIG", "desc": "a hand-woven core rope memory panel: a rectangular frame holding a dense weave of thin copper wires threaded through rows of tiny dark rings"},
  {"name": "copper_spool", "desc": "a wooden spool of shiny copper wire with a long thin needle lying next to it"},
  {"name": "core_ring_through", "desc": "one dark grey magnetic ring, seen at a slight angle, with a single copper wire passing THROUGH the middle of the ring"},
  {"name": "core_ring_around", "desc": "one dark grey magnetic ring, seen at a slight angle, with a single copper wire bending AROUND the outside of the ring, not through it"},
  {"name": "jeans_pocket", "desc": "the back pocket of a pair of blue jeans with the top of a black smartphone sticking out of it"}
 ]
}
```
