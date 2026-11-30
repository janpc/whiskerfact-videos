# Guion visual: «Why are flamingos born grey?» (5/12/2026)

Formato `explainer`, categoría naturaleza, longitud estándar (control), rol `variant` del experimento B3-time-slots (se publica a las 00:30 de Madrid del día siguiente = 18:30 NY). Reglas de impacto `impact-v1` (pregunta concreta sobre el dato más llamativo, no «Why are flamingos pink?»). Escrito por el plan semanal del 30/11/2026; no ha gastado créditos.

**Por qué se enviaría:** «el rosa no está en sus genes, está en su menú» y «los padres dan leche roja hasta quedarse pálidos» asombran y se cuentan en una frase.
**Dato más fuerte (abre el vídeo):** el polluelo gris al lado del adulto rosa en el fotograma 0.

## 1. Guion (≈174 palabras; ≈67 s; tope 210)
1. Why are flamingos born grey?
2. Because their pink isn't in their genes. It's on their menu.
3. A flamingo chick hatches fluffy and grey, and stays dull for its first couple of years.
4. Then it eats like its parents: head upside down, filtering tiny algae and brine shrimp from salty water.
4b. Its beak works like a sieve: the tongue pumps the water out and the food stays in.
5. That food is packed with carotenoids, the same kind of pigment that makes carrots orange.
6. The bird's body processes them and stores the colour in its feathers, skin and legs.
7. No carotenoids, no pink. Early zoos watched their flamingos fade to almost white, so now the pigment goes into their food.
8. And here's the strangest part: parents feed their chick a red milk from their throat. Mum and dad both make it.
9. All that feeding drains their colour, so busy parents can turn pale while the chick is still grey.
10. So the pink is borrowed, the milk is red, and next time someone at the zoo asks
→ (bucle) «…and next time someone at the zoo asks / why are flamingos born grey?»

**Puente de bucle:** sin punto final. Cierre: `loop (bonus)` (la leche roja es el dato extra; el 4/12 usa `real_life`).

## 2. Verificación (verosimilitud 30/11)
- **Polluelos grises/blancos, color adulto en años; color por carotenoides de la dieta (algas, artemia):** Britannica («Why are flamingos pink?»), Smithsonian National Zoo, SeaWorld/Busch Gardens Animal Info, Discover Wildlife. «First couple of years»: comprobar (las fuentes dan 2-3 años); si no, «for its first years».
- **Comen con la cabeza al revés, filtrando; el pico filtra y la lengua bombea el agua:** Smithsonian National Zoo, Britannica, Audubon. Comprobar «tongue pumps».
- **El hígado transforma los pigmentos y los deposita en plumas, piel y patas:** Britannica, Discover Wildlife. El guion dice «processes» (no nombra el hígado si una fuente no lo dice).
- **Zoológicos: se destiñen sin carotenoides; ahora se añade cantaxantina al pienso:** Smithsonian Magazine («For some species, you really are what you eat»), Britannica. Comprobar «early zoos».
- **Leche de buche roja, la producen macho y hembra; los padres palidecen:** Smithsonian National Zoo, SeaWorld. Comprobar «red» frente a «bright red/pink».

## 3. Escenas
Zona segura: y 740-1370, nada a la derecha de x ≈ 880, ni abajo a la izquierda. Patas de flamenco = elementos altos: siempre con `Stand` y dentro de la banda.

| # | Tiempo | Narración | Qué aparece | Ilustración | Tamaño | Movimiento |
|---|---|---|---|---|---|---|
| HOOK | 0.0-2.6 s | Why are flamingos born grey? | Portada, rayos del color de naturaleza. Flamenco adulto rosa de pie y, a su lado, el polluelo gris que da un saltito a 0,2 s. Título: FLAMINGOS / born grey? | `flamingo_w49:flamingo_adult; flamingo_w49:flamingo_chick` | Adulto L (≈520 px), polluelo M | Saltito del polluelo a 0,2 s |
| 2 | 2.6-6.4 s | Because their pink isn't in their genes. It's on their menu. | Una hélice de ADN gris (código) se tacha; aparece un plato/cuenco con gambitas rosas. | `flamingo_w49:brine_shrimp` | M (≈320 px) | Tachado en 0,4 s; el cuenco entra |
| 3 | 6.4-11.8 s | A flamingo chick hatches fluffy and grey, and stays dull for its first couple of years. | Nido de barro con el huevo que se abre (corte) y el polluelo gris; contador «year 1, year 2» (código). | `flamingo_w49:mud_nest_egg; flamingo_w49:flamingo_chick` | L + M | El huevo se balancea; corte duro al polluelo |
| 4 | 11.8-18.0 s | Then it eats like its parents: head upside down, filtering tiny algae and brine shrimp from salty water. | El flamenco comiendo con la cabeza al revés en el lago salado. | `flamingo_w49:flamingo_feeding; flamingo_w49:salt_lake` | L | Ondas en el agua (código) |
| 4b | 18.0-22.6 s | Its beak works like a sieve: the tongue pumps the water out and the food stays in. | Primer plano del pico al revés en el agua; flechas (código) de agua que sale y puntitos de comida que se quedan. | `flamingo_w49:flamingo_feeding` | L (zoom al pico, ≤1,5×) | Flechas de salida en bucle |
| 5 | 22.6-28.0 s | That food is packed with carotenoids, the same kind of pigment that makes carrots orange. | Gota de agua aumentada con algas y artemia; a su lado un manojo de zanahorias. Rótulo «carotenoids». | `flamingo_w49:algae_drop; flamingo_w49:carrots` | M ×2 | Entran escalonadas |
| 6 | 23.4-28.6 s | The bird's body processes them and stores the colour in its feathers, skin and legs. | El flamenco gris-blanquecino se va tiñendo de rosa desde las patas hacia arriba (máscara de color en código sobre el sprite pálido + adulto). | `flamingo_w49:flamingo_pale` → `flamingo_w49:flamingo_adult` | L | Barrido de color 1,5 s |
| 7 | 28.6-35.4 s | No carotenoids, no pink. Early zoos watched their flamingos fade to almost white, so now the pigment goes into their food. | Mitad 1: el flamenco pálido. Mitad 2: el cuenco de pienso del zoo con bolitas naranjas. | `flamingo_w49:flamingo_pale; flamingo_w49:zoo_food_bowl` | L y M | Corte en «so now» |
| 8 | 35.4-41.6 s | And here's the strangest part: parents feed their chick a red milk from their throat. Mum and dad both make it. | El padre inclinado alimentando al polluelo, grande; rótulos «mum» y «dad» con dos adultos pequeños. | `flamingo_w49:parent_feeding_chick` | L (≈520 px) | Zoom logarítmico suave |
| 9 | 41.6-46.6 s | All that feeding drains their colour, so busy parents can turn pale while the chick is still grey. | El adulto rosa pasa a pálido (corte con salto) junto al polluelo gris. | `flamingo_w49:flamingo_pale; flamingo_w49:flamingo_chick` | L + M | Salto pequeño en el cambio |
| 10 puente | 46.6-52.0 s | So the pink is borrowed, the milk is red, and next time someone at the zoo asks | Pluma rosa que cae (S), y en «asks» vuelve la portada idéntica al fotograma 0. | `flamingo_w49:pink_feather` → portada | S → idéntico al gancho | Último fotograma = primero |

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
