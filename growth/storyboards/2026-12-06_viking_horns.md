# Guion visual: «A Danish bog was hiding two horned helmets. Viking ones?» (6/12/2026)

Formato `myth`, categoría historia, longitud estándar (control), rol `variant` del experimento B3-time-slots, hora 00:30 del día siguiente de Madrid (18:30 NY). Reglas de impacto `impact-v1`, «sorpresa primero» y «respuesta al final».

**No desvelar antes de la frase 8:** ni en texto ni en imagen se dice o se ve que los cascos son de bronce, su edad o que los vikingos no llevaban cuernos. Hasta entonces el casco sale como silueta oscura (código).

## 1. Guion (≈167 palabras; ≈64 s; tope 210) — aprobado por ella el 1/12
1. A Danish bog was hiding two horned helmets. Viking ones?
2. In 1942, people cutting peat there struck metal: two helmets with long, curving horns.
3. Most of us would instantly think of Vikings. So, myth or fact: Vikings wore horns?
4. Look closer and these helmets get stranger. They have big staring eyes and a hooked beak, hardly what you'd pick for a fight.
5. Experts think they were made for ceremonies. But whose ceremonies?
6. For decades, clues came mostly from comparing their decorations with other ancient art. Then researchers got something better: a trace of birch tar inside one horn.
7. Tar comes from a tree, so its age can be measured. So how old was it?
8. About 900 BC. That's the Bronze Age, roughly seventeen hundred years before the first Vikings. Myth.
9. So why do we picture Vikings with horns? An opera helped. In 1876, Wagner's costume designer put horns and wings on its Norse heroes.
10. And all that time, deep underground,
→ (bucle) «…And all that time, deep underground, / a Danish bog was hiding two horned helmets.»

**Puente de bucle:** sin punto final. Cierre: `loop`.

## Revisión del guion (1/12)
- Ganchos: «Vikings wore horned helmets. Myth or fact?»; «Horned helmets are real. But who actually wore them?»; **«A Danish bog was hiding two horned helmets. Viking ones?»** (elegido por ella).
- Sorpresa en la primera frase: sí. Veredicto por primera vez en la frase 8 (≈69 % del guion): sí.

## 2. Verificación (pendiente: dos fuentes por frase el día)
- **Veksø (Dinamarca), hallados en 1942 al cortar turba; dos cascos de bronce con cuernos largos y curvos:** Museo Nacional de Dinamarca. Comprobar «struck metal»; si no, «found».
- **Ojos grandes y pico curvo en la decoración:** Museo Nacional de Dinamarca y una segunda fuente; si no, quitar esa frase.
- **Alquitrán de abedul dentro de un cuerno, datado ≈900 a. C.; antes se databan por comparación de motivos:** Vandkilde et al. 2024, *Praehistorische Zeitschrift*, y una segunda fuente. Comprobar «for decades» y «inside one horn».
- **«Made for ceremonies»:** Museo Nacional de Dinamarca.
- **≈1.700 años antes de los primeros vikingos:** 900 a. C. a ≈793 d. C. son ≈1.690 años.
- **1876, Wagner, Doepler, cuernos y alas:** Smithsonian Magazine, National Geographic, lex.dk. Decir «An opera helped», no que fuera la única causa.
- **«All that time, deep underground»:** en 1876 los cascos aún no se habían hallado (1942).

## 3. Escenas
Zona segura: y 740-1370, nada a la derecha de x ≈ 880, ni abajo a la izquierda.

| # | Narración (frase) | Qué aparece | Ilustración | Movimiento |
|---|---|---|---|---|
| HOOK | 1 | Portada con rayos de historia: turbera, silueta oscura del casco y «?». Título: VIKING / HORNS? | `viking_w49:peat_bog; viking_w49:bronze_horned_helmet` (silueta) | «?» a 0,2 s |
| 2 | 2 | La silueta sube desde la turba; «1942» | `viking_w49:peat_bog; viking_w49:bronze_horned_helmet` (silueta) | Sube con peso |
| 3 | 3 | Joven antiguo y barco; tarjetas MYTH / FACT sin marcar | `ancient_youth:front; viking_w49:longship` | Entran con la voz |
| 4 | 4 | Primer plano del casco en gris oscuro, sin color pero con ojos y pico bien visibles (código) | `viking_w49:bronze_horned_helmet` (gris) | Zoom lento hacia ojos y pico |
| 5 | 5 | Silueta con «?» | `viking_w49:bronze_horned_helmet` (silueta) | El «?» late |
| 6 | 6 | Silueta con una lupa (código) sobre un cuerno | `viking_w49:bronze_horned_helmet` (silueta) | La lupa se desliza |
| 7 | 7 | Contador de años que retrocede (código) | código | Contador rápido |
| 8 | 8 | La silueta se ilumina y se ve el bronce; línea del tiempo; sello MYTH | `viking_w49:bronze_horned_helmet; viking_w49:longship` | Destello y sello |
| 9 | 9 | Escenario de ópera, «1876», boceto y casco alado | `viking_w49:opera_stage; viking_w49:costume_sketch; viking_w49:winged_helmet` | Telón y entradas escalonadas |
| 10 puente | 10 | Vuelve la turbera y la portada, idéntica al fotograma 0 | `viking_w49:peat_bog` → portada | Último fotograma = primero |

## 4. Inventario
- **Nuevo, hoja `viking_w49`:** `horned_helmet`, `gjermundbu_helmet`, `opera_stage`, `costume_sketch`, `winged_helmet`, `peat_bog`, `bronze_horned_helmet`, `longship`, `round_shield`, `viking_axe`, `leather_cap`. 11 celdas.
- **De la biblioteca:** `ancient_youth:front`.
- **En código:** silueta, «?», brillos, lupa, contador, línea del tiempo, sello, tarjetas.
- **Grandes (BIG):** `opera_stage`, `peat_bog`, `bronze_horned_helmet`.
- `bronze_horned_helmet` se regeneró el 1/12 (aprobado por ella) con ojos y pico; ya está en la biblioteca, no generar otra.

## 5. Hoja para el script

```sheet
{
 "sheet": "viking_w49",
 "tags": ["history", "viking", "object", "illustration"],
 "cells": [
  {"name": "horned_helmet", "size": "BIG", "desc": "a cartoon costume Viking helmet: a round silver metal cap with two big white curved horns sticking out of the sides"},
  {"name": "gjermundbu_helmet", "size": "BIG", "desc": "a real Viking-age iron helmet: a plain rounded dark iron cap made of riveted plates with a spectacle-shaped guard around the eyes and over the nose, no horns, three-quarter view"},
  {"name": "opera_stage", "size": "BIG", "desc": "an empty 19th-century opera stage seen from the audience: heavy red velvet curtains half open, gold frame, a painted backdrop of dark pine forest and mountains, no people"},
  {"name": "costume_sketch", "desc": "an old yellowed sheet of drawing paper with a pencil-and-watercolour sketch of a helmet with two small white wings on its sides, no writing"},
  {"name": "winged_helmet", "desc": "a shiny silver helmet with a small white feathered wing on each side"},
  {"name": "peat_bog", "size": "BIG", "desc": "a flat Danish peat bog landscape inside a rounded square: dark brown cut peat blocks stacked in rows, a small dark pool, grey sky, low grass"},
  {"name": "bronze_horned_helmet", "size": "BIG", "desc": "an ancient Bronze Age ceremonial helmet made of greenish-gold bronze with two long S-curved horns, no face, no eyes"},
  {"name": "longship", "desc": "a Viking longship with a dragon-head prow and a red and white striped square sail, side view facing right, on small waves"},
  {"name": "round_shield", "desc": "a round wooden Viking shield painted in red and cream quarters with an iron boss in the centre"},
  {"name": "viking_axe", "desc": "a simple Viking axe with a wooden handle and a plain iron blade, standing upright"},
  {"name": "leather_cap", "desc": "a simple round brown leather cap"}
 ]
}
```
