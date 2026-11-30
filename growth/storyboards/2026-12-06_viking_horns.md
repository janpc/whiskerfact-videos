# Guion visual: «Vikings wore horned helmets. Myth or fact?» (6/12/2026)

Formato `myth`, categoría historia, longitud estándar (control), rol `variant` del experimento B3-time-slots, hora 00:30 del día siguiente de Madrid (18:30 NY). Reglas de impacto `impact-v1`. Escrito por el plan semanal del 30/11/2026; no ha gastado créditos.

**Por qué se enviaría:** los cuernos vikingos son un disfraz de toda la vida; que salieran de una ópera de 1876 —y que los cascos con cuernos sí existieran, pero 1.700 años antes— es justo el dato que se manda al amigo que va de vikingo en carnaval.
**Dato más fuerte (abre el vídeo):** el casco con cuernos grande en el fotograma 0; en la segunda frase, «solo se han encontrado dos cascos vikingos casi completos y ninguno tiene cuernos».

## 1. Guion (≈175 palabras; ≈67 s; tope 210)
1. Vikings wore horned helmets. Myth or fact?
2. Myth. And the horns came from an opera, centuries after the Vikings.
3. Only two nearly complete Viking-age helmets have ever been found. Neither has horns.
4. The best known, from Gjermundbu in Norway, is a rounded iron cap with a guard around the eyes.
5. Iron was costly, so most Vikings probably fought in simple caps, or no helmet at all.
6. So who gave them horns? In 1876, Richard Wagner staged his giant opera cycle, The Ring of the Nibelung.
7. His costume designer, Carl Emil Doepler, put horns and wings on the Norse heroes. The look stuck: paintings, cartoons, sports mascots.
8. But here's the twist: horned helmets were real in Scandinavia. Just not Viking.
9. In 1942, a farmer cutting peat in a Danish bog found two bronze helmets with long curved horns.
10. They're about three thousand years old, from the Bronze Age, older than the Vikings by roughly seventeen hundred years. They were probably made for ceremonies, not battle.
11. So next time a party shop tells you
→ (bucle) «…a party shop tells you / Vikings wore horned helmets.»

**Puente de bucle:** sin punto final. Cierre: `loop` (sin tipo del banco; el giro de Veksø hace de `bonus`).

## 2. Verificación (verosimilitud 30/11)
- **Gjermundbu (Noruega, hallado en 1943, siglo X): gorro redondo de hierro con protector de ojos (gafas), sin cuernos:** Museo de Historia Cultural de Oslo, History Hit («What types of helmets did Vikings wear?»), sciencenorway.no.
- **«Only two nearly complete»:** el casco de Yarm (Inglaterra) se identificó en 2020 como de época vikinga (Universidad de Durham); antes se decía «solo uno». Comprobar las dos fuentes el día; si no coinciden, decir «Almost no Viking helmets survive, and none has horns».
- **Wagner, *Der Ring des Nibelungen* en Bayreuth en 1876; Carl Emil Doepler diseñó el vestuario con cuernos y alas:** Smithsonian Magazine, National Geographic («facts vs fiction»), lex.dk («MYTE: Havde vikingernes hjelme horn?»). «Centuries after»: la época vikinga termina hacia 1066 y la ópera es de 1876 (810 años).
- **Veksø (Dinamarca), hallados en 1942 en una turbera, bronce, ≈900 a. C.:** Museo Nacional de Dinamarca; estudio de 2024 (Vandkilde et al., *Praehistorische Zeitschrift*) con datación ≈900 a. C. Lo del «farmer cutting peat» hay que confirmarlo (las fuentes dicen «peat cutting»); si no, «peat cutters».
- «Probably made for ceremonies» (Museo Nacional de Dinamarca). «Probably» en lo de los gorros sencillos: no hay suficientes hallazgos para afirmarlo.

## 3. Escenas
Zona segura: y 740-1370, nada a la derecha de x ≈ 880, ni abajo a la izquierda.

| # | Tiempo | Narración | Qué aparece | Ilustración | Tamaño | Movimiento |
|---|---|---|---|---|---|---|
| HOOK | 0.0-3.0 s | Vikings wore horned helmets. Myth or fact? | Portada, rayos del color de historia. El casco con cuernos de disfraz, enorme; un «?» (código) entra a 0,2 s. Título: VIKING / horns? | `viking_w49:horned_helmet` | L (≈440 px) | Leve balanceo; «?» a 0,2 s |
| 2 | 3.0-7.8 s | Myth. And the horns came from an opera, centuries after the Vikings. | Sello MYTH tras 1 s; el escenario de ópera con el telón que se abre. | `viking_w49:opera_stage` | L | El telón se abre (máscara en código) |
| 3 | 7.8-12.6 s | Only two nearly complete Viking-age helmets have ever been found. Neither has horns. | Dos vitrinas (código) con el casco de Gjermundbu repetido en pequeño; «2» grande en amarillo. | `viking_w49:gjermundbu_helmet` ×2 | M ×2 | El «2» cae con golpe |
| 4 | 12.6-17.6 s | The best known, from Gjermundbu in Norway, is a rounded iron cap with a guard around the eyes. | El casco de Gjermundbu enorme, de tres cuartos. Rótulo «Norway, 10th century». | `viking_w49:gjermundbu_helmet` | L (≈500 px) | Giro suave ≤8° |
| 5 | 17.6-21.8 s | Iron was costly, so most Vikings probably fought in simple caps, or no helmet at all. | El joven antiguo con escudo redondo y hacha, sin casco, y un gorro de cuero al lado. | `ancient_youth:front; viking_w49:round_shield; viking_w49:viking_axe; viking_w49:leather_cap` | Personaje M + objetos S | Escudo entra de lado |
| 6 | 21.8-28.4 s | So who gave them horns? In 1876, Richard Wagner staged his giant opera cycle, The Ring of the Nibelung. | El escenario de ópera con la luz de foco (código) y «1876». | `viking_w49:opera_stage` | L | Foco que barre |
| 7 | 28.4-35.6 s | His costume designer, Carl Emil Doepler, put horns and wings on the Norse heroes. The look stuck: paintings, cartoons, sports mascots. | Hoja de diseño de vestuario con el casco alado; luego el casco con cuernos y el alado entran escalonados en tres marcos (código). | `viking_w49:costume_sketch; viking_w49:winged_helmet; viking_w49:horned_helmet` | L y M ×2 | Escalonado con «paintings, cartoons, mascots» |
| 8 | 35.6-40.2 s | But here's the twist: horned helmets were real in Scandinavia. Just not Viking. | Destello estructural (único del vídeo) y la turbera danesa. | `viking_w49:peat_bog` | L | Corte con destello de 2 fotogramas |
| 9 | 40.2-45.6 s | In 1942, a farmer cutting peat in a Danish bog found two bronze helmets with long curved horns. | El casco de bronce de Veksø sale de la turbera (sube desde abajo); «1942». | `viking_w49:bronze_horned_helmet; viking_w49:peat_bog` | L + fondo | Sube con peso |
| 10 | 45.6-52.0 s | They're about three thousand years old, from the Bronze Age, older than the Vikings by roughly seventeen hundred years. They were probably made for ceremonies, not battle. | Línea del tiempo (código) con el casco de bronce en ≈900 a. C. y el barco vikingo en ≈800 d. C.; flecha de 1.700 años. | `viking_w49:bronze_horned_helmet; viking_w49:longship` | M ×2 | La flecha se dibuja de izquierda a derecha |
| 11 puente | 52.0-55.0 s | So next time a party shop tells you | El casco de disfraz en una estantería (código) y en la última palabra vuelve la portada idéntica al fotograma 0. | `viking_w49:horned_helmet` | Idéntico al gancho | Último fotograma = primero |

## 4. Inventario
- **Nuevo, hoja `viking_w49`:** `horned_helmet`, `gjermundbu_helmet`, `opera_stage`, `costume_sketch`, `winged_helmet`, `peat_bog`, `bronze_horned_helmet`, `longship`, `round_shield`, `viking_axe`, `leather_cap`. 11 celdas.
- **De la biblioteca:** `ancient_youth:front`.
- **En código:** sello MYTH, «?», vitrinas, foco, marcos, línea del tiempo, destello.
- **Grandes (BIG):** `horned_helmet`, `gjermundbu_helmet`, `opera_stage`, `peat_bog`, `bronze_horned_helmet`.
- Sin logos de equipos ni personajes conocidos en la escena de «sports mascots»: solo los cascos.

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
