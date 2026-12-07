# Guion visual: «In 1947, engineers pulled a real moth from a computer.» (9/12/2026)

Formato `explainer` (misterio), categoría tecnología (`tech`), longitud estándar (control), rol `variant` del experimento B3-time-slots, hora 23:30 de Madrid (17:30 NY). Reglas de impacto `impact-v1`. Escrito por el plan semanal del 7/12/2026 (sin aprobar).

**Por qué se enviaría:** todo el mundo «sabe» que la palabra *bug* viene de la polilla; el giro (Edison ya la usaba 70 años antes y la nota era un chiste) se manda a cualquiera que programe.
**Dato más fuerte (abre el vídeo):** una polilla de verdad sacada de un ordenador en 1947; el fotograma 0 enseña la polilla y el armario de relés.

## 1. Guion (165 palabras; ≈64 s; tope 210)
1. In 1947, engineers pulled a real moth from a computer.
2. Not a laptop. The Harvard Mark Two, a machine that filled a room.
3. But one day, it started getting answers wrong.
4. So the team went hunting, panel by panel, through thousands of relays, little metal switches.
5. In relay number seventy, they found it: a moth, stuck between the contacts.
6. So they did what careful scientists do. They taped it into the logbook.
7. Computer pioneer Grace Hopper, who worked on that machine, loved telling the story for decades.
8. And next to the moth, someone wrote: first actual case of bug being found.
9. That one word, actual, is the real clue. Why would a bug need to be actual?
10. Because engineers already called glitches bugs. Thomas Edison wrote about bugs in his inventions in 1878, almost seventy years earlier.
11. So the moth didn't give us the word. It was a perfect joke, and the page is now kept by the Smithsonian.
12. And the joke only works because
→ (bucle) «…and the joke only works because / in 1947, engineers pulled a real moth from a computer.»

**Puente de bucle:** sin punto final. Cierre: `loop`. Personalidad `light`: «what careful scientists do» es el único toque. Momento para compartir: ninguno en el guion.

## Revisión del guion (7/12)
- **Cambio aprobado por la dueña (8/12):** frases 3 y 4 reordenadas para que el problema llegue a los 8-12 s. El guion entero sigue sin marcar «aprobado».
- Ganchos: **«In 1947, engineers pulled a real moth from a computer.»** (dato concreto inesperado; elegido); «The first computer bug wasn't the first bug.» (rompe lo que se cree, pero revela la respuesta); «A moth is taped inside a Smithsonian logbook.» (secreto de algo conocido, menos concreto).
- ¿Ya lo sabía? Muchos han oído la anécdota de la polilla; lo nuevo es la imagen concreta (relé 70, cinta adhesiva) y, sobre todo, el giro final. Riesgo conocido: parte del público cree saber la respuesta, y eso es justo lo que se rompe en la frase 10.
- **No desvelar antes de la frase 10:** Edison, 1878, «already», «older», «before computers», «the word existed», «joke»; ninguna bombilla ni carta antigua antes de la escena 10. La respuesta empieza en la palabra 118 de 165 (72 %).
- Enlaces: 2→3 «Inside it», 3→4 «One day … so», 4→5 hallazgo, 5→6 «So», 6→7→8 «And next to», 8→9 pista, 9→10 «Because», 10→11 «So», 11→12 «And». La frase 7 (Hopper) cuenta por qué la historia se hizo famosa: se queda solo si el día sigue verificada; si no, se corta.
- Promesas: la pregunta de la 9 se responde en la 10.
- Puentes: **«And the joke only works because»** (elegido); «Edison would have laughed, because»; «So it's funny, and true, that».
- Cuentas: 1947 − 1878 = 69 años → «almost seventy years earlier».
- Dibujos: la polilla atrapada entre contactos y pegada con cinta deben verse; la página sin texto legible (la frase va en la capa de texto).
- Lectura de extraño y longitud: «relays» se explica en la misma frase. 165 palabras, ≈64 s: sí.

## 2. Verificación (verosimilitud 7/12; comprobar el día)
- **9/9/1947, polilla en el relé 70 del panel F del Harvard Mark II; nota «First actual case of bug being found»:** Smithsonian NMAH (objeto nmah_334663), Computer History Museum («This day in history, September 9»), Naval History and Heritage Command.
- **Miles de relés electromecánicos; ocupaba una sala:** NMAH / CHM; comprobar el número antes de decirlo (por eso «thousands»).
- **Grace Hopper trabajaba en el Mark II y difundió la historia; no fue ella quien la encontró:** NMAH, JSTOR Daily («The bug in the computer bug story»).
- **Edison usa «bugs» en 1878 para fallos de sus inventos:** JSTOR Daily, NMAH (nota del objeto), Merriam-Webster / OED.
- **La página está en el Smithsonian (NMAH):** NMAH. Decir «kept by», no «on display».

## 3. Escenas
| # | Narración (frase) | Qué aparece | Ilustración | Movimiento |
|---|---|---|---|---|
| HOOK | 1 | Portada con rayos de tecnología: polilla grande delante del armario de relés; título REAL / BUG, sub «Inside a 1947 computer» | `bug_w50:moth; bug_w50:mark_ii_computer` | La polilla bate las alas a 0,2 s |
| 2 | 2 | Portátil que sale tachado; entra el Mark II enorme | `wifi_objects:laptop; bug_w50:mark_ii_computer` | Barrido lateral con los dos a la vez |
| 3 | 3 | El Mark II con «2+2=5» en código | `bug_w50:mark_ii_computer` | El «5» entra con golpe |
| 4 | 4 | Lupa recorriendo paneles; relé en primer plano, clic abierto/cerrado (código) | `bone_steel_items:magnifier; bug_w50:relay_switch` | La lupa avanza y el contacto sube y baja |
| 5 | 5 | Relé con la polilla atrapada; rótulo «Relay 70» | `bug_w50:relay_switch; bug_w50:moth` | Zoom logarítmico hasta la polilla |
| 6 | 6 | Libro de registro abierto con la polilla pegada | `bug_w50:taped_logbook` | La cinta se pega con golpe |
| 7 | 7 | Retrato en medallón de Grace Hopper (dibujo de la científica de la biblioteca como figura genérica, sin parecido) junto al Mark II | `scientist:talk; bug_w50:mark_ii_computer` | Entra en `Medallion` |
| 8 | 8 | Libro de registro; la frase aparece escrita a mano (capa de texto) | `bug_w50:taped_logbook` | Escritura palabra a palabra |
| 9 | 9 | La palabra «actual» se ilumina en amarillo; «?» | `bug_w50:taped_logbook` | Subrayado que crece |
| 10 | 10 | Carta antigua y bombilla de Edison; «1878» | `thanksgiving_items:old_letter; bug_w50:early_lightbulb` | La bombilla se enciende con golpe |
| 11 | 11 | El libro de registro sobre un pedestal en código, con foco de museo | `bug_w50:taped_logbook` | El foco se enciende una vez |
| 12 puente | 12 | El gato con lupa y vuelta a la portada idéntica al fotograma 0 | portada | Último fotograma = primero |

**Escena 7:** la figura es la científica genérica de la biblioteca (`scientist`), no un retrato de Hopper; si se ve como suplantación, sustituir por el Mark II con el rótulo «Grace Hopper's team».

## 4. Inventario
- **De la biblioteca:** `wifi_objects:laptop`, `bone_steel_items:magnifier`, `thanksgiving_items:old_letter`, `scientist:talk`.
- **Nuevos (`bug_w50`):** `mark_ii_computer` (BIG), `relay_switch`, `moth`, `taped_logbook` (BIG), `early_lightbulb`.
- **En código:** pedestal y foco de museo, «2+2=5», clic del relé, rótulos, subrayado, tachado.

## 5. Hoja para el script

```sheet
{
 "sheet": "bug_w50",
 "tags": ["tech", "history", "computer", "object", "illustration"],
 "cells": [
  {"name": "mark_ii_computer", "size": "BIG", "desc": "a 1940s room-sized electromechanical computer: a long wall of tall grey metal cabinets with rows of small relays and bundles of wires behind glass panels, seen from the front, no people, no text"},
  {"name": "relay_switch", "desc": "one old electromechanical relay switch seen close up: a small copper coil with a metal arm and two silver contact points, on a little black base"},
  {"name": "moth", "desc": "an animal, allowed on this sheet (no people): one small grey-brown moth with wings spread flat, seen from above"},
  {"name": "taped_logbook", "size": "BIG", "desc": "an old open notebook (logbook) with cream lined pages covered in tiny unreadable handwriting squiggles, and one small grey moth stuck flat on the right page under a strip of clear tape"},
  {"name": "early_lightbulb", "desc": "an early 1870s-style glass light bulb with a thin glowing carbon filament loop and a plain brass screw base"}
 ]
}
```
