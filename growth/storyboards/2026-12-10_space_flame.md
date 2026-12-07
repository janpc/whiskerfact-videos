# Guion visual: «In space, a candle flame isn't a teardrop.» (10/12/2026)

Formato `what_if` («¿y si enciendes una vela en la estación espacial?»), categoría ciencia (`science`), longitud estándar (control), rol `variant` del experimento B3-time-slots, hora 17:30 de Madrid (11:30 NY). Reglas de impacto `impact-v1`. Escrito por el plan semanal del 7/12/2026 (sin aprobar). Solo efectos que describe la NASA en experimentos reales; nada alarmista.

**Por qué se enviaría:** una llama redonda y azul, y llamas «frías» invisibles: asombra y se entiende sin saber física.
**Dato más fuerte (abre el vídeo):** en el espacio la llama de una vela es una bola; el fotograma 0 enseña la vela con la bola azul junto a una vela normal.

## 1. Guion (186 palabras; ≈72 s; tope 210)
1. In space, a candle flame isn't a teardrop. It's a ball.
2. So what if you lit one aboard the space station? Scientists have tried it, inside sealed chambers.
3. In the first second, the flame puffs out into a round glowing bubble around the wick.
4. Then it turns blue. On Earth, the yellow glow comes from tiny bits of hot soot, and up there far less of it forms.
5. Next, it gets dim and slow. Fresh oxygen only drifts in, a little at a time, so the flame starves.
6. Yet in 2012, NASA saw drops of fuel keep burning after the flame seemed to go out.
7. Scientists call them cool flames: invisible, and hundreds of degrees colder than a normal fire.
8. So why does space reshape fire like this?
9. Because on Earth, gravity shapes every flame. Hot gas is lighter, so heavier cool air sinks under it and pushes it up, into a teardrop, pulling fresh air in from below.
10. In orbit, nothing feels heavier than anything else, so nothing rises.
11. Which means gravity is shaping the candle on your table. Take it away, and you'll see:
→ (bucle) «…take it away, and you'll see: / in space, a candle flame isn't a teardrop.»

**Puente de bucle:** sin punto final (termina en dos puntos). Cierre: `real_life` (la vela de la mesa) + `loop`. Momento para compartir: ninguno en el guion (las llamas frías son `shareable`; petición, si acaso, en el pie).

## Revisión del guion (7/12)
- **Cambio aprobado por la dueña (8/12):** fuera «And then the strangest part» y la frase 11 en lenguaje literal. El guion entero sigue sin marcar «aprobado».
- Ganchos: **«In space, a candle flame isn't a teardrop.»** (rompe lo que todos dan por hecho; elegido); «NASA found flames that burn without being seen.» (descubrimiento; gasta el mejor giro al principio); «Fire on the space station grows round and blue.» (dato concreto, menos limpio).
- ¿Ya lo sabía? Casi nadie ha visto una llama esférica: sí.
- **No desvelar antes de la frase 9:** gravity, weightless, float, rises, heavy, lighter, buoyancy, «hot air goes up»; ningún astronauta flotando ni flechas de aire subiendo antes de la escena 9. La respuesta empieza en la palabra 133 de 193 (69 %).
- Enlaces: 2→3 «In the first second», 3→4 «Then», 4→5 «Next», 5→6 «Yet», 6→7 nombre, 7→8 «So why», 8→9 «Because», 9→10 contraste, 10→11 «Which means». Es la estructura temporal del `what_if` (primer segundo → después → largo plazo → lección).
- Promesas: la pregunta de la 8 se responde en 9-10.
- Puentes: **«Take it away, and you'll see:»** (elegido); «So without that pull,»; «Remove it, and suddenly,».
- Cuentas: llamas frías ≈500-800 °C menos… comprobar: NASA las sitúa en torno a 600 °C frente a ≈1.500 °C; «hundreds of degrees colder» se queda corto y seguro.
- Dibujos: la bola azul alrededor de la mecha debe verse; el hollín, en código (puntitos amarillos).
- Lectura de extraño y longitud: «soot» y «cool flames» se explican en la misma frase. 186 palabras, ≈72 s: sí.

## 2. Verificación (verosimilitud 7/12; comprobar el día)
- **Llamas esféricas y azules en microgravedad; amarillo = hollín incandescente; menos hollín:** NASA SVS «Great Balls of Fire» y «Spherical Flames», NASA («Studying flames in microgravity…»).
- **Experimentos en cámaras selladas a bordo de la ISS (CIR, FLEX):** NASA.
- **El oxígeno llega solo por difusión; la llama es más débil y lenta:** NASA (mismas páginas); comprobar «dim and slow» con dos fuentes.
- **2012, FLEX: gotas de combustible siguen ardiendo tras apagarse la llama visible («cool flames»):** NASA «Cool Flames First for ISS»; Scientific American o Popular Science. Comprobar año (2012) y la diferencia de temperatura.
- **En la Tierra la forma de lágrima la produce la flotabilidad (el aire caliente es menos denso y sube):** NASA; Physics Today o una universidad.

## 3. Escenas
| # | Narración (frase) | Qué aparece | Ilustración | Movimiento |
|---|---|---|---|---|
| HOOK | 1 | Portada con rayos de ciencia: vela con bola azul grande al centro y vela normal pequeña al lado; título ROUND / FIRE, sub «Why in space?» | `flame_w50:space_candle; cat_eye_night_items:candle` | La bola azul late a 0,2 s |
| 2 | 2 | Estación espacial sobre la Tierra; caja de ensayo con ventana | `flame_w50:space_station; flame_w50:combustion_chamber` | La estación cruza despacio; zoom a la caja |
| 3 | 3 | Dentro de la caja: la llama se hincha en bola (código sobre el sprite) | `flame_w50:space_candle` | Escala de 0,3 a 1 en 1 s |
| 4 | 4 | Vela normal amarilla con puntitos de hollín (código) → bola azul limpia | `cat_eye_night_items:candle; flame_w50:space_candle` | Barrido entre las dos |
| 5 | 5 | La bola se apaga a la mitad; puntitos de oxígeno que llegan despacio (código) | `flame_w50:space_candle` | Brillo bajando; puntos a paso lento |
| 6 | 6 | Gota de combustible que sigue «ardiendo» con un contorno tenue; rótulo 2012 | `flame_w50:fuel_droplet` | El contorno vibra muy suave |
| 7 | 7 | Termómetro: normal arriba, «cool flame» mucho más abajo | `lightning_items:thermometer; flame_w50:fuel_droplet` | Dos columnas; golpe en la baja |
| 8 | 8 | Vela normal y bola azul lado a lado con «?» | `cat_eye_night_items:candle; flame_w50:space_candle` | El «?» entra con golpe |
| 9 | 9 | Vela normal grande con flechas de aire (código): frío entra por abajo, caliente sube | `cat_eye_night_items:candle` | Flechas en bucle |
| 10 | 10 | La misma vela en órbita: flechas que se quedan quietas, llama que se redondea | `flame_w50:space_candle` | La forma pasa de lágrima a bola |
| 11 puente | 11 | Tarta de cumpleaños con velas; el gato sopla y vuelta a la portada idéntica al fotograma 0 | `flame_w50:birthday_cake` → portada | Último fotograma = primero |

## 4. Inventario
- **De la biblioteca:** `cat_eye_night_items:candle`, `lightning_items:thermometer`.
- **Nuevos (`flame_w50`):** `space_candle` (BIG), `space_station` (BIG), `combustion_chamber`, `fuel_droplet`, `birthday_cake` (también lo usa el reel del 11/12).
- **En código:** hollín, puntos de oxígeno, flechas de aire, «?», cambio de forma de la llama.

## 5. Hoja para el script

```sheet
{
 "sheet": "flame_w50",
 "tags": ["science", "fire", "space", "object", "illustration"],
 "cells": [
  {"name": "space_candle", "size": "BIG", "desc": "a short white candle whose flame is a perfectly round soft blue glowing ball around the wick, no yellow tip, as candles burn in space"},
  {"name": "space_station", "size": "BIG", "desc": "the International Space Station seen from a distance: long truss with big dark-blue solar panel wings and white modules in the middle, no flags, no text"},
  {"name": "combustion_chamber", "desc": "a sealed grey metal laboratory box with a round glass window on the front and a few cables, a science experiment chamber"},
  {"name": "fuel_droplet", "desc": "a single clear liquid droplet floating, surrounded by a very faint pale blue glowing outline, almost invisible"},
  {"name": "birthday_cake", "desc": "a round birthday cake with pink icing and five lit candles with normal yellow teardrop flames"}
 ]
}
```
