# Guion visual: «Flamingos are born with a secret: they're not pink.» (5/12/2026)

Formato `explainer`, categoría naturaleza, longitud estándar (control), rol `variant` del experimento B3-time-slots, hora 23:30 de Madrid (17:30 NY). Reglas de impacto `impact-v1`, «sorpresa primero» y «respuesta al final».

**No desvelar antes de la frase 9:** ni en texto ni en imagen puede haber comida, algas, gambas, zanahorias ni cuencos.

## 1. Guion (≈163 palabras; ≈63 s; tope 210) — aprobado por ella el 1/12
1. Flamingos are born with a secret: they're not pink.
2. A chick hatches fluffy and grey, and stays dull for its first couple of years.
3. So where does all that colour come from? Growing up isn't enough, because adults can lose it.
4. Early zoos watched their flamingos fade to almost white, and had to work out what was missing.
5. Even wild flocks differ. Some glow deep pink, while others barely blush.
6. It gets stranger. Mum and dad both make a red milk in their throats for their chick.
7. And while they're busy raising it, those bright parents can turn surprisingly pale.
8. So the colour can drain away, and something has to keep topping it up.
9. The answer was on the menu. Head upside down, a flamingo filters tiny algae and brine shrimp packed with carotenoids, the kind of pigment that makes carrots orange. Its body stores it in feathers, skin and legs.
10. So every grey chick has to eat its way to pink, because
→ (bucle) «…eat its way to pink, because / flamingos are born with a secret: they're not pink.»

**Puente de bucle:** sin punto final. Cierre: `loop`.

## Revisión del guion (1/12)
- Ganchos: «Why are flamingos born grey?»; «This bird's famous colour isn't really its own»; **«Flamingos are born with a secret: they're not pink»** (elegido por ella).
- Sorpresa en la primera frase: sí. La comida se menciona por primera vez en la frase 9 (≈69 % del guion): sí.

## 2. Verificación (verosimilitud 30/11)
- **Polluelos grises/blancos, color adulto en años; color por carotenoides de la dieta (algas, artemia):** Britannica («Why are flamingos pink?»), Smithsonian National Zoo, SeaWorld/Busch Gardens Animal Info, Discover Wildlife. «First couple of years»: comprobar (las fuentes dan 2-3 años); si no, «for its first years».
- **Comen con la cabeza al revés, filtrando:** Smithsonian National Zoo, Britannica, Audubon.
- **Los adultos pueden perder color; hay bandadas más rosas que otras («Even wild flocks differ»):** nuevo, verificar en dos fuentes; si no, quitar la frase 5 y alargar con otra pista verificada que no delate la comida.
- **El hígado transforma los pigmentos y los deposita en plumas, piel y patas:** Britannica, Discover Wildlife. El guion dice «processes» (no nombra el hígado si una fuente no lo dice).
- **Zoológicos: se destiñen sin carotenoides; ahora se añade cantaxantina al pienso:** Smithsonian Magazine («For some species, you really are what you eat»), Britannica. Comprobar «early zoos».
- **Leche de buche roja, la producen macho y hembra; los padres palidecen:** Smithsonian National Zoo, SeaWorld. Comprobar «red» frente a «bright red/pink».

## 3. Escenas
Zona segura: y 740-1370, nada a la derecha de x ≈ 880, ni abajo a la izquierda. Patas de flamenco = elementos altos: siempre con `Stand` y dentro de la banda. Hasta la frase 9, nada de comida.

| # | Narración (frase) | Qué aparece | Ilustración | Movimiento |
|---|---|---|---|---|
| HOOK | 1 | Portada con rayos de naturaleza: polluelo gris grande y «?». Título: NOT BORN / PINK? | `flamingo_w49:flamingo_chick` | Saltito a 0,2 s |
| 2 | 2 | Nido con huevo, corte al polluelo; contador de años | `flamingo_w49:mud_nest_egg; flamingo_w49:flamingo_chick` | Corte duro |
| 3 | 3 | Adulto rosa que pasa a pálido | `flamingo_w49:flamingo_adult; flamingo_w49:flamingo_pale` | Salto en el cambio |
| 4 | 4 | Flamenco pálido; rótulo ZOO | `flamingo_w49:flamingo_pale` | «?» entra |
| 5 | 5 | Rosa intenso y pálido lado a lado | `flamingo_w49:flamingo_adult; flamingo_w49:flamingo_pale` | Entran escalonados |
| 6 | 6 | Padre alimentando al polluelo | `flamingo_w49:parent_feeding_chick` | Zoom suave |
| 7 | 7 | Adulto que palidece junto al polluelo | `flamingo_w49:flamingo_pale; flamingo_w49:flamingo_chick` | Salto en el cambio |
| 8 | 8 | Flamenco pálido y barra de color vacía (código) | `flamingo_w49:flamingo_pale` | La barra baja |
| 9a | 9 (primera mitad) | Flamenco comiendo cabeza abajo en el lago; algas y gambas | `flamingo_w49:flamingo_feeding; flamingo_w49:salt_lake; flamingo_w49:brine_shrimp; flamingo_w49:algae_drop` | Golpe en la revelación |
| 9b | 9 (segunda mitad) | Zanahorias, rótulo «carotenoids»; el flamenco se tiñe de rosa | `flamingo_w49:carrots; flamingo_w49:flamingo_pale` → `flamingo_w49:flamingo_adult` | Barrido de color |
| 10 puente | 10 | Pluma rosa que cae y vuelta a la portada, idéntica al fotograma 0 | `flamingo_w49:pink_feather` → portada | Último fotograma = primero |

## 4. Inventario
- **Nuevo, hoja `flamingo_w49`:** `flamingo_adult`, `flamingo_chick`, `flamingo_feeding`, `flamingo_pale`, `parent_feeding_chick`, `salt_lake`, `mud_nest_egg`, `brine_shrimp`, `algae_drop`, `carrots`, `zoo_food_bowl`, `pink_feather`. 12 celdas.
- **De la biblioteca:** nada imprescindible (el gato solo en gancho y puente).
- **En código:** hélice de ADN tachada, contador de años, ondas, barrido de color.
- **Grandes (BIG):** `flamingo_adult`, `flamingo_feeding`, `parent_feeding_chick`, `salt_lake`, `flamingo_pale` (patas finas y altas: cuentan como grandes).
- Los cuatro flamencos deben ser el MISMO pájaro (mismas proporciones), por eso van en la misma hoja.

## 5. Hoja para el script

```sheet
{
 "sheet": "flamingo_w49",
 "tags": ["nature", "animal", "bird", "flamingo", "object", "illustration"],
 "cells": [
  {"name": "flamingo_adult", "size": "BIG", "desc": "animals are allowed on this sheet (no people): an adult flamingo standing on one leg, bright pink, side view facing right, whole bird from beak to foot inside its cell"},
  {"name": "flamingo_chick", "desc": "a fluffy grey flamingo chick with a short straight beak and thick grey legs, side view facing right"},
  {"name": "flamingo_feeding", "size": "BIG", "desc": "the same pink flamingo wading in shallow water with its head upside down, beak in the water, feeding, side view facing right"},
  {"name": "flamingo_pale", "size": "BIG", "desc": "the same flamingo but very pale, almost white with only a faint pink tint, standing, side view facing right"},
  {"name": "parent_feeding_chick", "size": "BIG", "desc": "the same pink flamingo bending its long neck down to feed a fluffy grey chick beak to beak, a small drop of red liquid between their beaks, side view"},
  {"name": "salt_lake", "size": "BIG", "desc": "a shallow salt lake landscape inside a rounded square: pinkish water, white salt crust on the shore, distant hills, no birds"},
  {"name": "mud_nest_egg", "desc": "a cone-shaped mud nest with one white egg on top"},
  {"name": "brine_shrimp", "desc": "a small bowl of water with a few tiny pink-orange brine shrimp"},
  {"name": "algae_drop", "desc": "a magnified round water drop full of tiny green and orange algae cells"},
  {"name": "carrots", "desc": "a bunch of three orange carrots with green tops"},
  {"name": "zoo_food_bowl", "desc": "a metal feeding bowl full of small orange food pellets"},
  {"name": "pink_feather", "desc": "a single soft pink feather"}
 ]
}
```
