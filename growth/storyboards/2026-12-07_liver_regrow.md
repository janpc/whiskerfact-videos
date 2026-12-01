# Guion visual: «Surgeons can remove most of one organ. It returns.» (7/12/2026)

Formato `quiz`, categoría cuerpo (`body`), longitud estándar (control), rol `variant` del experimento B3-time-slots, hora 17:30 de Madrid (11:30 NY). Reglas de impacto `impact-v1`; regla 5b (pregunta primero, etiqueta «Pop quiz» después). Escrito por el plan semanal del 30/11/2026 y reescrito el 1/12 con la dueña (reglas «sorpresa primero» y «respuesta al final»). **Se renderiza en la noche del domingo 6 al lunes 7**, antes del próximo plan semanal: el plan del 7/12 debe dejar esta entrada sin tocar.

**Por qué se enviaría:** «puedes perder dos tercios del hígado y te vuelve a crecer» asombra, y el donante vivo (los dos trozos crecen) lo hace humano. Sin sangre ni quirófano explícito.
**Dato más fuerte (abre el vídeo):** se puede quitar casi todo un órgano y vuelve; en el fotograma 0 no se ve cuál.

## 1. Guion (≈162 palabras; ≈63 s; tope 210) — aprobado por ella el 1/12
1. Surgeons can remove most of one organ. It returns. Which one? Pop quiz.
2. A: your heart. B: your liver. C: your kidney. Comment your answer before I tell you.
3. In lab rats, surgeons took out two-thirds of it. About a week later, nearly all that weight was back.
4. Yet the missing piece never sprouted again. So where did the new weight come from?
5. From what stayed behind. Its cells, which usually sit quietly, swelled up and started dividing.
6. The organ ends up a different shape, but that doesn't seem to matter.
7. What the body tracks is size. Growth slows and stops once there's enough for the body it lives in.
8. It's B, your liver.
9. The ancient Greeks told of an eagle eating Prometheus's liver by day, and it regrew every night.
10. Today, a living donor can give part of theirs, and in the weeks after, both pieces grow.
11. So when a life depends on it,
→ (bucle) «…so when a life depends on it, / surgeons can remove most of one organ.»

**Puente de bucle:** sin punto final. Cierre: `loop`.

## Revisión del guion (1/12)
- Ganchos: «Surgeons can remove most of one organ. It returns.» (elegido); «Cut away two-thirds of this organ. It grows back.»; «Which organ grows back after losing two-thirds?» (anterior, pregunta sin sorpresa).
- Punto débil conocido: parte del público sabe que el hígado se regenera; la intriga está en cómo vuelve sin recuperar la pieza.
- **No desvelar antes de la frase 8:** liver, hepatic, donor, donate, Prometheus, eagle, alcohol; ningún hígado ni su silueta (tampoco en portada ni cortado); no descartar corazón ni riñón. Las tres tarjetas de opciones se muestran iguales. La respuesta llega pasado el 70 % de las palabras.
- Puentes: «So when a life depends on it,» (elegido por ella); «And that's why, to save a stranger,»; «Which means that, with one willing donor,».

## 2. Verificación (verosimilitud 1/12; comprobar el día lo marcado)
- **Se puede quitar la mayor parte (≈2/3, hasta 70 % en experimentos):** PMC3695844 (Miyaoka y Miyajima 2013), Colorado State «regeneration of the liver».
- **Ratas, dos tercios, casi todo el peso en ≈1 semana:** Colorado State (vivo.colostate.edu). PMC3695844 habla de ≈2 semanas (ratón): **pendiente segunda fuente para ratas**; si no, «A week or two later».
- **La pieza quitada no vuelve; cambia la forma:** PMC3976740, PMC3695844.
- **Las células que quedan (normalmente en reposo) crecen y se dividen, sin células madre:** PMC3695844, PMC3976740, Colorado State.
- **El crecimiento se ajusta al tamaño del cuerpo:** Colorado State; buscar segunda fuente el día.
- **Donante vivo: crecen las dos partes en semanas:** Johns Hopkins, Michigan Medicine, Mayo Clinic.
- **Prometeo:** Hesíodo, *Teogonía*.
- **Tema sensible (cirugía, animales, donación):** tono neutro, sin `cat_take`, sin sangre; la rata, sana y sin heridas.

## 3. Escenas
Zona segura: y 740-1370, nada a la derecha de x ≈ 880, ni abajo a la izquierda. Duraciones según la voz; ninguna escena de más de 8 s (partir si hace falta).

| # | Narración (frase) | Qué aparece | Ilustración | Movimiento |
|---|---|---|---|---|
| HOOK | 1 | Portada con rayos de cuerpo: bulto tapado enorme, título IT GROWS / BACK?, subtítulo «Which organ? Pop quiz» | `liver_w49:mystery_cloth` | El bulto se infla a 0,2 s |
| 2 | 2 | Tarjetas A/B/C iguales de estilo; reloj 2 s | `liver_w49:heart_organ; liver_w49:liver_whole; liver_w49:kidney; wifi_objects:clock` | Entran con la voz; tic-tac |
| 3 | 3 | Rata de laboratorio grande y el bulto; contador «day 0 → 7» (código) | `liver_w49:lab_rat; liver_w49:mystery_cloth` | El bulto encoge y vuelve a crecer con el contador |
| 4 | 4 | Hueco punteado rectangular junto al bulto, que no se rellena; «?» | `liver_w49:mystery_cloth` | El «?» entra con golpe |
| 5 | 5 | Células dibujadas en código (círculos) que crecen y se dividen | código | Primero crecen, luego se parten |
| 6 | 6 | Bulto con otra forma (escala desigual) | `liver_w49:mystery_cloth` | Cambio de forma suave |
| 7 | 7 | Balanza: la aguja llega a «full» y se frena | `bone_steel_items:balance; liver_w49:mystery_cloth` | Aguja que frena |
| 8 | 8 | El paño se levanta: hígado; sello sobre B | `liver_w49:liver_whole` | Revelado con golpe y sello |
| 9 | 9 | Roca con cadenas, águila; sol y luna | `liver_w49:greek_rock_chains; liver_w49:eagle; moon_items:sun; moon_items:moon_near` | El águila baja; día y noche |
| 10 | 10 | Nevera médica; dos hígados que crecen a la vez | `liver_w49:medical_cooler; liver_w49:liver_cut` ×2 | Crecen sincronizados |
| 11 puente | 11 | Bandeja de cirugía y vuelta a la portada idéntica al fotograma 0 | `liver_w49:surgical_tray` → portada | Último fotograma = primero |

## 4. Inventario
- **Ya en la biblioteca (`liver_w49`):** `liver_whole`, `liver_cut`, `heart_organ`, `kidney`, `surgical_tray`, `medical_cooler`, `greek_rock_chains`, `eagle`; nuevos del 1/12: `lab_rat`, `mystery_cloth`. Sin usar: `heart_scar`, `greek_vase`.
- **De la biblioteca:** `wifi_objects:clock`, `bone_steel_items:balance`, `moon_items:sun`, `moon_items:moon_near`.
- **En código:** tarjetas, sello, contador de días, hueco punteado, células, «?», ciclo sol/luna. No generar más hojas.
- **Grandes (BIG):** `mystery_cloth`, `liver_whole`, `greek_rock_chains`.

## 5. Hoja para el script

```sheet
{
 "sheet": "liver_w49",
 "tags": ["body", "organ", "object", "illustration", "history"],
 "cells": [
  {"name": "liver_whole", "size": "BIG", "desc": "a friendly simplified human liver, smooth reddish-brown, the classic wedge shape with a big right lobe and a smaller left lobe, no face, no blood"},
  {"name": "liver_cut", "size": "BIG", "desc": "the same liver with its big right part missing: only the smaller left third remains, with a clean flat pink edge where the rest would be, no blood"},
  {"name": "heart_organ", "desc": "a simplified human heart organ, red with blue and red vessels on top, no face"},
  {"name": "heart_scar", "desc": "the same simplified human heart with one pale whitish patch of scar on its side, no face"},
  {"name": "kidney", "desc": "one simplified bean-shaped human kidney, dark pink-red, no face"},
  {"name": "surgical_tray", "desc": "a small stainless steel surgical tray with a scalpel, forceps and gauze, clean, no blood"},
  {"name": "medical_cooler", "desc": "a white medical transport cooler box with a carrying handle and a blue stripe, no text"},
  {"name": "greek_rock_chains", "size": "BIG", "desc": "a steep grey mountain rock on a cliff with heavy iron chains fixed to it, empty, no person, blue sky behind"},
  {"name": "eagle", "desc": "an animal, allowed on this sheet (no people): a large brown eagle with spread wings, landing, side view facing left"},
  {"name": "greek_vase", "desc": "an ancient Greek black-and-orange vase (amphora) with a simple geometric band pattern, no figures"}
 ]
}
```
