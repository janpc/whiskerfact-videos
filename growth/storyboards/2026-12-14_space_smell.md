# Guion visual: «Never sniff an Apollo or Shuttle spacesuit before this.» (14/12/2026)

Formato `quiz` (¿a qué huele el espacio?), categoría espacio (`space`), longitud estándar (control), rol **`base`** (fuera de la tanda B3), hora 20:30 de Madrid (14:30 NY). Reglas de impacto `impact-v1`; regla 5b (afirmación primero, «Pop quiz» después). Escrito por el plan semanal del 7/12/2026 (sin aprobar). **Se renderiza en la noche del domingo 13 al lunes 14**, antes del siguiente plan semanal.

**Por qué se enviaría:** «el espacio huele a filete a la plancha» es raro, divertido y verificable.
**Dato más fuerte (abre el vídeo):** los astronautas vuelven de los paseos espaciales oliendo algo raro; el fotograma 0 enseña al astronauta oliendo su guante, sin pista de a qué.

**Gancho y puente cambiados el 11/12 (aprobado por la dueña): prueba hookscore ≥90 (ver FACTORY.md). No cambiarlos en el render salvo que falle la verificación. Sustituyen a las líneas «Ganchos» y «Puentes» de la revisión del 7/12. Anotar `quality_changes: ["hookscore_90"]` en `variants`.**

## 1. Guion (174 palabras; ≈67 s; tope 210)
1. Never sniff an Apollo or Shuttle spacesuit before this.
2. Astronauts come back from spacewalks smelling something strange. So what does space smell like? Pop quiz. A: roses. B: seared steak. C: nothing at all. Comment your answer before I tell you.
3. First, a problem. Nobody can sniff space directly: the suit is sealed, and space has almost no air to carry a smell.
4. So the clue shows up later, in the airlock, the little room where astronauts climb back inside.
5. Once the hatch shuts and air rushes back in, they take off their helmets, and the smell is clinging to their suits and tools.
6. NASA even looked into recreating it, so astronauts could get used to it before launch.
7. Where it comes from, nobody knows for sure. One idea is lone oxygen atoms stuck to the suit, reacting with the cabin air.
8. So what do astronauts say it smells like?
9. It's B. They describe seared steak, hot metal and welding fumes.
10. And on the Moon, Apollo astronauts said the dust smelled like spent gunpowder.
11. So take it from the crews:
→ (bucle) «…so take it from the crews: / never sniff an Apollo or Shuttle spacesuit before this.»

**Puente de bucle:** sin punto final. Cierre: `bonus` (polvo lunar) + `loop`. Momento para compartir: ninguno en el guion. Ask de comentarios: el del propio quiz (frase 2).

## Revisión del guion (7/12)
- Ganchos: **«Astronauts come back from spacewalks smelling something strange.»** (dato concreto; elegido; forma distinta del 13/12, descubrimiento); «Space has a smell, and NASA tried to bottle it.» (secreto; gasta la pista de la 6); «Space smells like dinner.» (revela la respuesta).
- ¿Ya lo sabía? Que el espacio «huela» es nuevo para casi todos: sí.
- **No desvelar antes de la frase 9:** steak, meat, grill, barbecue, burnt, metal, welding, cooking; ninguna sartén, parrilla ni soplete antes de la escena 9; las tres tarjetas de opciones con el mismo estilo y tamaño. No descartar «roses» ni «nothing» por eliminación antes (la 3 hace tentadora la C sin negarla). La respuesta empieza en la palabra 143 de 174 (82 %).
- Enlaces: 2→3 «First, a problem», 3→4 «So», 4→5 «Once», 5→6 «even», 6→7 «Where it comes from», 7→8 «So what», 8→9 respuesta, 9→10 «And», 10→11 puente.
- Promesas: opciones A/B/C con los mismos nombres; respuesta en la 9.
- Puentes: **«So nobody can sniff it out there, and yet»** (elegido); «Which is why, every time that hatch closes,»; «And that's how, after every walk,».
- Cuentas: ninguna.
- Dibujos: traje en la escena 5 (comprobar que la pose `astronaut:surprised` se lee como «ya dentro»); filete y soplete en la 9.
- Lectura de extraño y longitud: «airlock» se explica en la misma frase. 174 palabras, ≈67 s: sí.

## 2. Verificación (verosimilitud 7/12; comprobar el día)
- **Olor tras los paseos espaciales en trajes, cascos y herramientas al represurizar; «seared steak», «hot metal», «welding fumes»:** Space.com («What does space smell like?»), Smithsonian Magazine, NBC News / Live Science; relatos de Don Pettit (NASA).
- **NASA y la recreación del olor (Steven Pearce, Omega Ingredients, 2008) para entrenamiento:** Space.com, Smithsonian; decir «looked into recreating it» si no está claro que se usara.
- **Hipótesis del oxígeno atómico:** Pettit / Space.com; decir «one idea».
- **Polvo lunar con olor a pólvora quemada (Apolo):** NASA Science («The mysterious smell of moondust»), Smithsonian.
- **Opciones erróneas:** ningún astronauta describe rosas; «nothing at all» queda refutado por los relatos.

## 3. Escenas
| # | Narración (frase) | Qué aparece | Ilustración | Movimiento |
|---|---|---|---|---|
| HOOK | 1 | Portada con rayos de espacio: astronauta curioso junto a la escotilla; nubecita de olor (código) que sale del guante; título SPACE / SMELL?, sub «Pop quiz» | `astronaut:curious; smell_w50:airlock_hatch` | La nubecita sube a 0,2 s |
| 2 | 2 | Tarjetas A/B/C iguales: rosa, plato tapado con «?» (código), frasco vacío; reloj 2 s | `smell_w50:rose; moon_items:sample_jar; wifi_objects:clock` | Entran con la voz; tic-tac |
| 3 | 3 | Astronauta en paseo espacial junto a la estación | `astronaut:point; flame_w50:space_station` | Deriva lenta |
| 4 | 4 | Escotilla redonda del airlock | `smell_w50:airlock_hatch` | La escotilla se cierra con golpe |
| 5 | 5 | Astronauta sorprendido dentro; nubecita de olor alrededor del traje y las herramientas | `astronaut:surprised; smell_w50:airlock_hatch` | La nubecita se expande |
| 6 | 6 | Frasco de perfume de laboratorio | `smell_w50:perfume_bottle` | Un pulverizado |
| 7 | 7 | Átomos de oxígeno (círculos en código) pegados al traje | `astronaut:think` | Los átomos brillan |
| 8 | 8 | Las tres tarjetas otra vez con «?» | `smell_w50:rose; moon_items:sample_jar` | El «?» entra con golpe |
| 9 | 9 | Filete a la plancha y soplete; sello sobre B | `smell_w50:seared_steak; smell_w50:welding_torch` | Sello con golpe; humo suave |
| 10 | 10 | Roca lunar y astronauta en la Luna | `moon_items:moon_rock; moon_items:moon_surface` | Polvo que se levanta |
| 11 puente | 11 | El gato oliendo un guante y vuelta a la portada idéntica al fotograma 0 | portada | Último fotograma = primero |

## 4. Inventario
- **De la biblioteca:** `astronaut` (curious, point, surprised, think), `moon_items:sample_jar`, `moon_items:moon_rock`, `moon_items:moon_surface`, `wifi_objects:clock`, `flame_w50:space_station` (hoja de esta semana).
- **Nuevos (`smell_w50`):** `airlock_hatch` (BIG), `seared_steak`, `rose`, `welding_torch`, `perfume_bottle`.
- **En código:** nubes de olor, átomos, tarjetas, sello, reloj.

## 5. Hoja para el script

```sheet
{
 "sheet": "smell_w50",
 "tags": ["space", "smell", "astronaut", "object", "illustration"],
 "cells": [
  {"name": "airlock_hatch", "size": "BIG", "desc": "a round white spacecraft airlock hatch door with a thick rim, a central wheel handle and a small round window, set in a grey metal wall panel, no text"},
  {"name": "seared_steak", "desc": "a thick seared beef steak with dark grill stripes and a little wisp of steam, on a small grey cast-iron pan"},
  {"name": "rose", "desc": "one red rose with a green stem and two leaves"},
  {"name": "welding_torch", "desc": "a metal welding torch with a hose, its tip giving off a small bright blue-white flame and a few orange sparks"},
  {"name": "perfume_bottle", "desc": "a small clear glass laboratory perfume bottle with a black spray cap, filled with pale grey liquid, no label"}
 ]
}
```
