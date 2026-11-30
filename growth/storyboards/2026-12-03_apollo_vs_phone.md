# Guion visual: «Your phone vs Apollo 11's computer: who really wins?» (3/12/2026)

Formato `versus`, categoría tecnología, longitud estándar (control), rol `variant` del experimento B3-time-slots (se publica a las 00:30 de Madrid del día siguiente = 18:30 NY). Reglas de impacto `impact-v1`. Escrito por el plan semanal del 30/11/2026; no ha gastado créditos.

**Por qué se enviaría:** todo el mundo lleva el teléfono en la mano; «tu móvil tiene dos millones de veces más memoria y aun así no ha ido a la Luna», más la memoria tejida a mano por mujeres, es de esos datos que se reenvían.
**Dato más fuerte (abre el vídeo):** el fotograma 0 muestra la pelea: el ordenador del Apolo frente al móvil, con «4 KB vs 8 GB» en código.

## 1. Guion (≈176 palabras; ≈68 s; tope 210)
1. Your phone vs Apollo 11's computer: who really wins?
2. Round one: memory. The Apollo Guidance Computer had about four kilobytes of working memory.
3. A typical phone today has eight gigabytes. That's about two million times more. Phone wins.
4. Round two: speed. Apollo's clock ticked about two million times a second.
5. A phone's ticks about three billion times a second, on several cores at once. Phone again.
6. Round three: trips to the Moon. Apollo's computer helped land astronauts there six times, starting with Apollo 11 in July 1969.
7. Your phone? Zero. Apollo takes this one.
8. Now the twist: Apollo's programs weren't saved on a chip. They were woven by hand.
9. Workers, mostly women, threaded copper wire through or around tiny magnetic rings. Through meant one. Around meant zero.
9b. Engineers even nicknamed it LOL memory: little old lady memory.
10. Weaving the software took months, and once it was woven, no crash could ever erase it.
11. Final score: two to one for your phone.
12. Two million times the memory, and it still hasn't left your pocket. So tell me:
→ (bucle) «…So tell me: / Your phone vs Apollo 11's computer: who really wins?»

**Puente de bucle:** sin punto final tras «tell me:». Cierre: `loop (mind_blown)`.

## 2. Verificación (verosimilitud 30/11)
- **AGC: 2.048 palabras de memoria borrable (≈4 KB) y 36.864 de fija (≈72 KB); reloj de 2,048 MHz; ≈32 kg:** NASA (history.nasa.gov, «Computers in Spaceflight»), MIT Instrumentation Lab / Draper, Smithsonian National Air and Space Museum. Decir «about four kilobytes of working memory» (la borrable).
- **8 GB de RAM en un móvil típico; ≈3 GHz, varios núcleos:** comprobar el día con una ficha técnica de un móvil de gama media/alta actual (Apple/Samsung) y una fuente de prensa; 8 GB / 4 KB ≈ 2 millones. Si el móvil típico tiene otra cifra, recalcular.
- **«Ticked about two million times a second»:** reloj de 2,048 MHz (NASA, MIT). Matiz: el reloj no es igual a instrucciones por segundo; el guion habla solo de «ticks», correcto.
- **Seis alunizajes tripulados con el AGC:** Apolo 11, 12, 14, 15, 16 y 17 (NASA).
- **Memoria de núcleos tejida a mano («core rope»), sobre todo mujeres, en Raytheon; a través = 1, alrededor = 0; meses de trabajo; no se podía borrar:** MIT News / Smithsonian Magazine / NASA. Comprobar que «through = 1, around = 0» está en las dos fuentes.
- **Apodo «LOL memory» («little old lady»):** Smithsonian Magazine / MIT (pendiente de dos fuentes; si no, quitar la frase 9b).
- **«Phone wins»: el `versus` compara lo mismo con lo mismo:** memoria en bytes, velocidad en tics por segundo y viajes a la Luna en número.

## 3. Escenas
Zona segura: y 740-1370, nada a la derecha de x ≈ 880, ni abajo a la izquierda. Pantalla partida en las rondas: Apolo a la izquierda, móvil a la derecha (x < 880).

| # | Tiempo | Narración | Qué aparece | Ilustración | Tamaño | Movimiento |
|---|---|---|---|---|---|---|
| HOOK | 0.0-3.5 s | Your phone vs Apollo 11's computer: who really wins? | Portada, rayos del color de tecnología. Izquierda la consola del Apolo, derecha el móvil, un «VS» (código) en medio; «4 KB» y «8 GB» en pastillas. Título: PHONE vs / APOLLO? | `apollo_w49:agc_console; wifi_objects:phone` | L (≈380 px) + M (≈300 px) | El VS entra con golpe a 0,2 s |
| 2 | 3.5-9.0 s | Round one: memory. The Apollo Guidance Computer had about four kilobytes of working memory. | Rótulo ROUND 1 (código). La consola del Apolo con un vaso medidor casi vacío al lado (barra en código) y «4 KB». | `apollo_w49:agc_console` | L | La barra sube un poco |
| 3 | 9.0-14.6 s | A typical phone today has eight gigabytes. That's about two million times more. Phone wins. | El móvil a la derecha con una barra que se sale de la pantalla (código, hasta arriba) y «×2,000,000». Marcador 0-1 arriba. | `wifi_objects:phone` | M | La barra dispara hacia arriba; punto al marcador |
| 4 | 14.6-19.2 s | Round two: speed. Apollo's clock ticked about two million times a second. | ROUND 2. El reloj de cuarzo antiguo (oscilador) junto a la consola; pulsos (código) a ritmo lento. | `apollo_w49:agc_console; wifi_objects:clock` | M ×2 | Pulsos lentos |
| 5 | 19.2-24.8 s | A phone's ticks about three billion times a second, on several cores at once. Phone again. | El chip del móvil grande con varios núcleos que se encienden; pulsos rapidísimos. Marcador 0-2. | `apollo_w49:phone_chip` | L (≈420 px) | Los núcleos se encienden de uno en uno |
| 6 | 24.8-30.0 s | Round three: trips to the Moon. Apollo's computer helped land astronauts there six times. | ROUND 3. El módulo lunar en la Luna; seis marcas de alunizaje (código) aparecen una a una. | `moon_items:lander; moon_items:moon_surface` | L | Las seis marcas con un tic cada una |
| 7 | 30.0-33.0 s | Your phone? Zero. Apollo takes this one. | El joven se encoge de hombros con el móvil a su lado y un «0» grande encima. Marcador 1-2. | `young_man:shrug; wifi_objects:phone` | Personaje M + S | Punto al marcador con golpe |
| 8 | 33.0-37.6 s | Now the twist: Apollo's programs weren't saved on a chip. They were woven by hand. | El carrete de hilo de cobre y la aguja junto a la placa de memoria tejida, grande. | `apollo_w49:rope_memory; apollo_w49:copper_spool` | L + M | Zoom logarítmico a la placa |
| 9 | 37.6-44.4 s | Workers, mostly women, threaded copper wire through or around tiny magnetic rings. Through meant one. Around meant zero. | Diagrama: anillo con el hilo que pasa por dentro («1») y anillo con el hilo por fuera («0»). | `apollo_w49:core_ring_through; apollo_w49:core_ring_around` | M ×2 (≈320 px) | El hilo se dibuja con la voz; «1» y «0» en amarillo |
| 9b | 44.4-47.6 s | Engineers even nicknamed it LOL memory: little old lady memory. | Rótulo «LOL» grande (código) sobre la placa tejida, con el carrete al lado. | `apollo_w49:rope_memory; apollo_w49:copper_spool` | M + S | «LOL» entra letra a letra |
| 10 | 47.6-53.2 s | Weaving the software took months, and once it was woven, no crash could ever erase it. | La placa de memoria tejida con un candado (código) y un calendario de páginas que pasan. | `apollo_w49:rope_memory; week_w48:wall_calendar` | L + S | Las páginas pasan rápido; el candado cierra con clic |
| 11 | 50.0-53.0 s | Final score: two to one for your phone. | Marcador final grande 2-1 (código), consola y móvil pequeños a los lados. | `apollo_w49:agc_console; wifi_objects:phone` | M ×2 | El 2-1 cae con golpe |
| 12 puente | 53.0-58.0 s | Two million times the memory, and it still hasn't left your pocket. So tell me: | El bolsillo de vaquero con el móvil asomando; en «tell me» vuelve la portada idéntica al fotograma 0. | `apollo_w49:jeans_pocket; wifi_objects:phone` → portada | M → idéntico al gancho | Último fotograma = primero |

## 4. Inventario
- **Nuevo, hoja `apollo_w49`:** `agc_console`, `phone_chip`, `rope_memory`, `copper_spool`, `core_ring_through`, `core_ring_around`, `jeans_pocket`. 7 celdas.
- **De la biblioteca:** `wifi_objects:phone`, `wifi_objects:clock`, `moon_items:lander`, `moon_items:moon_surface`, `young_man:shrug`, `week_w48:wall_calendar`.
- **En código:** VS, barras, marcador, pulsos, marcas de alunizaje, candado, «1/0».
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
