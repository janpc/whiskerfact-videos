# Guion visual: «The Sun is 400 times wider than the Moon.» (8/12/2026)

Formato `versus` (Sol contra Luna, 3 rondas + giro), categoría espacio (`space`), longitud estándar (control), rol `variant` del experimento B3-time-slots, hora 14:00 de Madrid (8:00 NY). Reglas de impacto `impact-v1`. Escrito por el plan semanal del 7/12/2026 (sin aprobar: solo la dueña marca «aprobado»).

**Por qué se enviaría:** cada eclipse total es una casualidad que no durará; asombra y se cuenta en una frase («el Sol es 400 veces más ancho y está 400 veces más lejos»).
**Dato más fuerte (abre el vídeo):** el Sol es unas 400 veces más ancho que la Luna; en el fotograma 0 se ven los dos discos con la cifra, todavía sin explicar por qué en el cielo miden igual.
**Formato al servicio de la historia:** el duelo no es predecible porque la tercera ronda es un empate y el «por qué» queda abierto hasta la frase 8.

## 1. Guion (181 palabras; ≈70 s; tope 210)
1. The Sun is 400 times wider than the Moon.
2. Yet in our sky, they look the same size. So, Sun versus Moon, three rounds. But can the little one win a single round?
3. Round one: weight. It would take about 27 million Moons to balance the Sun. Sun wins.
4. Round two: heat. The Sun's surface is around 10,000 degrees Fahrenheit, about 5,500 Celsius. The Moon's sunny side peaks near 250. Sun again.
5. Round three: size in the sky. Here it's a perfect tie, and a solar eclipse proves it.
6. In a total eclipse, the Moon slides in and covers the Sun's bright disc almost exactly, leaving only its glowing outer halo.
7. But how can something so small hide something so huge?
8. The answer is distance. The Sun is also about 400 times farther away, so the two cancel out.
9. And it won't last. The Moon drifts about an inch and a half farther every year.
10. Hundreds of millions of years from now, it will look too small, and total eclipses will end.
11. So every total eclipse is a lucky accident, because
→ (bucle) «…so every total eclipse is a lucky accident, because / the Sun is 400 times wider than the Moon.»

**Puente de bucle:** sin punto final. Cierre: `loop` (antes, `mind_blown` implícito en 10). Momento para compartir: ninguno en el guion (el dato de la frase 10 es `shareable`; la petición va al pie si encaja).

## Revisión del guion (7/12)
- **Cambio aprobado por la dueña (8/12):** giro nuevo en la frase 2 (segundos 8-12) y fuera «It isn't an illusion…» de la 7. El guion entero sigue sin marcar «aprobado».
- Ganchos (tres formas): **«The Sun is 400 times wider than the Moon.»** (paradoja con la frase 2; elegido: cifra concreta que casi nadie sabe); «Every total eclipse is a cosmic accident.» (dato concreto, pero revela el giro); «The Moon is slowly losing its eclipses.» (descubrimiento; revela el final).
- ¿Ya lo sabía? Aprende la cifra 400 y que, aun así, en el cielo miden igual: sí.
- **No desvelar antes de la frase 8:** distance, far, farther, away, closer, near, perspective; ningún dibujo con la Luna más cerca que el Sol en una línea, ni regla de distancias, ni anillo de fuego. La respuesta empieza en la palabra 122 de 181 (67 %, pasa los dos tercios).
- Enlaces: 2→3 «So», 3→4→5 rondas que suben hacia el empate, 5→6 «and … proves it», 6→7 «But how», 7→8 respuesta, 8→9 «And it won't last», 9→10 consecuencia, 10→11 «So». Sin listas sueltas.
- Promesas: tres rondas anunciadas y cumplidas en orden; la pregunta de la frase 7 se responde en la 8.
- Relleno: ninguno; «Sun again» es el marcador de la ronda.
- Puentes: **«So every total eclipse is a lucky accident, because»** (elegido: comenta el último dato y lleva al gancho); «And all of that only happens because»; «Which is pure luck, since».
- Cuentas: 1.392.000 km / 3.474 km = 400,7 (≈400). 149,6 M km / 384.400 km = 389 (≈400; «about»). Masa 1,989e30 / 7,342e22 kg = 2,71e7 (≈27 millones). 3,8 cm/año ≈ 1,5 pulgadas.
- Dibujos: halo (corona) visible en el eclipse; los dos discos con tamaños relativos correctos en la ronda 1 (escala en código).
- Lectura de extraño y longitud: 181 palabras, ≈70 s: sí.

## 2. Verificación (verosimilitud 7/12; comprobar el día)
- **400 veces más ancho y 400 veces más lejos:** NASA Space Place («How is the Sun completely blocked in an eclipse?»), Scientific American («Total solar eclipses are cosmic coincidences that won't last forever»), Sky at Night.
- **≈27 millones de Lunas para igualar la masa del Sol:** NASA Sun/Moon fact sheets (cálculo arriba).
- **Superficie del Sol ≈10.000 °F (5.500 °C); día lunar hasta ≈250 °F (120 °C):** NASA Sun facts; NASA Moon (science.nasa.gov) / LRO Diviner.
- **La Luna se aleja ≈3,8 cm al año (láser a los retrorreflectores del Apolo):** NASA; Eos («The end of the eclipse»).
- **Los eclipses totales acabarán en cientos de millones de años (≈600 M según estimaciones):** Scientific American, NPR 2017, Eos. Decir «hundreds of millions of years».
- **En un eclipse total solo queda la corona:** NASA eclipse pages.

## 3. Escenas
Zona segura: y 740-1370, nada a la derecha de x ≈ 880 ni abajo a la izquierda. Ninguna escena de más de 8 s.

| # | Narración (frase) | Qué aparece | Ilustración | Movimiento |
|---|---|---|---|---|
| HOOK | 1 | Portada con rayos de espacio: Sol enorme a la izquierda, Luna diminuta a la derecha; título 400x / WIDER, sub «So how do they match?» | `lightning_items:sun_disc; moon_items:moon_near` | El Sol late a 0,2 s; la Luna entra con un pequeño salto |
| 2 | 2 | Cielo de atardecer: Sol y Luna del mismo tamaño, lado a lado; marcador VS (código) | `lightning_items:sun_disc; moon_items:moon_near` | Los dos discos se igualan de tamaño |
| 3 | 3 | Balanza: Sol en un plato, montaña de Lunas (sprite repetido en código) en el otro; «×27 million» | `bone_steel_items:balance; lightning_items:sun_disc; moon_items:moon_near` | Las Lunas caen en el plato; el Sol no se mueve; marcador 1-0 |
| 4 | 4 | Dos termómetros: el del Sol revienta arriba; el de la Luna a mitad | `lightning_items:thermometer; lightning_items:sun_disc; moon_items:moon_near` | Columnas que suben; marcador 2-0 |
| 5 | 5 | Los dos discos superpuestos en el cielo; rótulo TIE | `lightning_items:sun_disc; moon_items:moon_near` | Encajan con un clic |
| 6 | 6 | Eclipse total grande, cielo oscuro | `moonsun_w50:total_eclipse` | La Luna se desliza; aparece el halo |
| 7 | 7 | La Luna diminuta frente al Sol gigante otra vez, con «?» | `moon_items:moon_near; large_w47:sun_cutaway` | El «?» entra con golpe |
| 8 | 8 | Diagrama en código: Tierra, Luna y Sol en línea; dos conos de visión que coinciden; «400× farther» | `earth_tunnel_items:earth; moon_items:moon_near; lightning_items:sun_disc` | La cámara se aleja en zoom logarítmico hasta mostrar el Sol lejos |
| 9 | 9 | La Luna se aleja de la Tierra; cinta métrica «1.5 in / year» | `moonsun_w50:measuring_tape; moon_items:moon_far; earth_tunnel_items:earth` | La Luna se desplaza a la derecha poco a poco |
| 10 | 10 | Anillo de fuego: la Luna ya no tapa el Sol | `moonsun_w50:ring_of_fire` | El anillo se ensancha despacio |
| 11 puente | 11 | El gato con gafas de eclipse (código) y vuelta a la portada idéntica al fotograma 0 | portada | Último fotograma = primero |

## 4. Inventario
- **De la biblioteca:** `lightning_items:sun_disc`, `lightning_items:thermometer`, `moon_items:moon_near`, `moon_items:moon_far`, `bone_steel_items:balance`, `large_w47:sun_cutaway`, `earth_tunnel_items:earth`.
- **Nuevos (`moonsun_w50`):** `total_eclipse` (BIG), `ring_of_fire` (BIG), `measuring_tape`.
- **En código:** marcador VS y rondas, montaña de Lunas, columnas de termómetro, conos del diagrama, gafas del gato, «?».
- **Grandes (BIG):** `total_eclipse`, `ring_of_fire`.

## 5. Hoja para el script

```sheet
{
 "sheet": "moonsun_w50",
 "tags": ["space", "sun", "moon", "eclipse", "illustration", "object"],
 "cells": [
  {"name": "total_eclipse", "size": "BIG", "desc": "a total solar eclipse: a perfectly round black Moon disc exactly covering the Sun, with a soft pale white-gold glowing halo (corona) streaming around it, on a small square of deep navy night sky"},
  {"name": "ring_of_fire", "size": "BIG", "desc": "an annular solar eclipse: a dark Moon disc slightly smaller than the Sun, leaving a thin bright orange-yellow ring of sunlight all around it, on a small square of dark blue sky"},
  {"name": "measuring_tape", "desc": "a yellow retractable measuring tape with a short length of tape pulled out, plain tick marks only, no numbers"}
 ]
}
```
