# Guion visual: «A mouse's heart beats about 600 times a minute.» (11/12/2026)

Formato `versus` (ratón contra elefante, 3 rondas + cuenta final), categoría naturaleza (`nature`), longitud estándar (control), rol `variant` del experimento B3-time-slots, hora **00:30 del 12/12** de Madrid (18:30 NY del 11). Reglas de impacto `impact-v1`. Escrito por el plan semanal del 7/12/2026 (sin aprobar).

**Por qué se enviaría:** «30 veces más vida y ni el doble de latidos» sorprende y se puede comprobar con una cuenta.
**Dato más fuerte (abre el vídeo):** 600 latidos por minuto; el fotograma 0 enseña el ratón con un corazón que late rapidísimo junto a un elefante enorme.
**Formato al servicio de la historia:** las tres rondas dan ganadores distintos (ratón, elefante, elefante) y la cuenta final rompe la expectativa («should win by miles») con un margen pequeño.

## 1. Guion (183 palabras; ≈70 s; tope 210)
1. A mouse's heart beats about 600 times a minute.
2. An elephant's? Around 30. So, mouse versus elephant: who gets more heartbeats in a whole lifetime?
3. Round one: speed. The mouse's heart is about twenty times faster. Mouse wins.
4. Round two: lifespan. A mouse lives around two years. An elephant can pass sixty. Elephant wins, easily.
5. Round three: the heart itself. An elephant's can weigh as much as 40 pounds. A mouse's is lighter than a paperclip.
6. So the elephant should win the lifetime count by miles. Right?
7. But first, why does a tiny heart race at all?
8. Small bodies lose heat fast, so they burn energy faster, and the heart has to keep up.
9. Big bodies work the other way. A diving blue whale's heart can drop to just two beats a minute.
10. Now the maths. Sixty years at 30 beats a minute comes to nearly a billion beats.
11. And two years at 600 a minute? A little over 600 million.
12. So the elephant wins, but barely: thirty times the life, not even twice the heartbeats.
13. That's why the smallest hearts live fastest:
→ (bucle) «…that's why the smallest hearts live fastest: / a mouse's heart beats about 600 times a minute.»

**Puente de bucle:** sin punto final (dos puntos). Cierre: `loop`. Momento para compartir: ninguno en el guion (frase 12 `shareable`; en el pie si encaja). Animales de laboratorio no: el ratón es un ratón cualquiera.

## Revisión del guion (7/12)
- Ganchos: **«A mouse's heart beats about 600 times a minute.»** (dato concreto; elegido; la forma no coincide con la del 10/12 ni la del 12/12); «A mouse's heart outruns an elephant's twenty times over.» (paradoja floja); «Every mammal gets about a billion heartbeats.» (revela la respuesta).
- ¿Ya lo sabía? La cifra de 600 por minuto es nueva para casi todos: sí.
- **No desvelar antes de la frase 10:** billion, same, equal, budget, barely, «close», «not that different»; ningún contador total ni dos barras de latidos totales antes de la escena 10. La respuesta empieza en la palabra 132 de 183 (72 %).
- Enlaces: 2→3 rondas, 5→6 «So», 6→7 «But first», 7→8 respuesta parcial, 8→9 contraste, 9→10 «Now», 10→11 «And», 11→12 «So», 12→13 «That's why».
- Promesas: tres rondas en orden; la pregunta de la 2 se responde en 10-12 con los mismos nombres (mouse / elephant).
- Puentes: **«That's why the smallest hearts live fastest:»** (elegido); «And it all starts with a tiny engine:»; «Because, remember,».
- Cuentas: 600/30 = 20. 60/2 = 30. Elefante: 30 × 525.960 min/año × 60 años = 946,7 millones (≈«nearly a billion»). Ratón: 600 × 525.960 × 2 = 631,2 millones («a little over 600 million»). 946,7/631,2 = 1,5 («not even twice»).
- Dibujos: el corazón (sprite `liver_w49:heart_organ`) a dos escalas; el clip de papel al lado del corazón del ratón.
- Lectura de extraño y longitud: 183 palabras, ≈70 s: sí.

## 2. Verificación (verosimilitud 7/12; comprobar el día)
- **Ratón ≈500-700 lpm (600) y vida ≈2 años; elefante ≈25-30 lpm y vida 60+ años:** Levine 1997 (J Am Coll Cardiol, «Rest heart rate and life expectancy»), San Diego Zoo / Smithsonian National Zoo, Jackson Laboratory.
- **Corazón de elefante 12-21 kg (≈26-46 lb); corazón de ratón ≈0,1-0,2 g; un clip ≈1 g:** dos fuentes de anatomía (p. ej. Smithsonian, revisión veterinaria). Si no, «more than 25 pounds».
- **Animales pequeños pierden calor antes y queman más energía por gramo (metabolismo y tamaño):** Scientific American; Geoffrey West / Santa Fe Institute; Kleiber. Comprobar la frase causal con dos fuentes; si no, «Small bodies burn energy faster».
- **Ballena azul buceando ≈2 lpm:** Goldbogen et al. 2019 (PNAS), Stanford News.
- **Latidos de por vida en el mismo orden en mamíferos:** Levine 1997; Scientific American. Decir «roughly».

## 3. Escenas
| # | Narración (frase) | Qué aparece | Ilustración | Movimiento |
|---|---|---|---|---|
| HOOK | 1 | Portada con rayos de naturaleza: ratón delante, elefante enorme detrás; corazón pequeño que late rápido; título 600 / BEATS, sub «per minute!» | `mouse:side; heart_w50:elephant; liver_w49:heart_organ` | El corazón late a 10 Hz desde el fotograma 0 |
| 2 | 2 | Pantalla partida: ratón a la izquierda, elefante a la derecha, marcador VS | `mouse:front; heart_w50:elephant` | Entran por lados opuestos |
| 3 | 3 | Dos metrónomos de latido (código) sobre cada lado; cronómetro | `moon_items:stopwatch; liver_w49:heart_organ` | Latidos 20:1; marcador ratón 1-0 |
| 4 | 4 | Dos tartas de cumpleaños: 2 velas y 60 velas (código cuenta) | `flame_w50:birthday_cake; mouse:happy; heart_w50:elephant` | Las velas se encienden en fila; 1-1 |
| 5 | 5 | Báscula con el corazón grande; clip junto al corazón diminuto | `heart_w50:bathroom_scale; liver_w49:heart_organ; heart_w50:paperclip` | La aguja de la báscula sube; 1-2 |
| 6 | 6 | Marcador 1-2 grande con «?» | código | El «?» entra con golpe |
| 7 | 7 | Ratón con ondas de calor que salen (código) | `mouse:curious` | Ondas suaves |
| 8 | 8 | Ratón comiendo deprisa; corazón que late | `mouse:eat; liver_w49:heart_organ` | Latido rápido |
| 9 | 9 | Ballena azul buceando; latido lento | `heart_w50:blue_whale` | La ballena baja despacio; un latido cada 2 s |
| 10 | 10 | Contador del elefante sube hasta «≈ 950,000,000» | `heart_w50:elephant` | Contador en zoom logarítmico |
| 11 | 11 | Contador del ratón sube hasta «≈ 630,000,000» | `mouse:side` | Contador |
| 12 | 12 | Dos barras casi iguales; «30× life / 1.5× beats» | código | Las barras crecen a la vez; golpe |
| 13 puente | 13 | El gato escucha un corazón y vuelta a la portada idéntica al fotograma 0 | portada | Último fotograma = primero |

## 4. Inventario
- **De la biblioteca:** `mouse` (side, front, happy, curious, eat), `liver_w49:heart_organ`, `moon_items:stopwatch`, `flame_w50:birthday_cake` (hoja de esta semana).
- **Nuevos (`heart_w50`):** `elephant` (BIG), `blue_whale` (BIG), `bathroom_scale`, `paperclip`.
- **En código:** latidos, contadores, barras, velas, ondas de calor, marcador.

## 5. Hoja para el script

```sheet
{
 "sheet": "heart_w50",
 "tags": ["nature", "animal", "heart", "object", "illustration"],
 "cells": [
  {"name": "elephant", "size": "BIG", "desc": "an animal, allowed on this sheet (no people): a large grey African elephant standing calmly, full body, side view facing left, ears relaxed, trunk hanging down"},
  {"name": "blue_whale", "size": "BIG", "desc": "an animal, allowed on this sheet (no people): a long blue-grey blue whale swimming downwards at a gentle angle, full body, side view, no water background"},
  {"name": "bathroom_scale", "desc": "a simple flat bathroom weighing scale with a round dial window and a needle, no numbers"},
  {"name": "paperclip", "desc": "one plain silver metal paperclip lying flat"}
 ]
}
```
