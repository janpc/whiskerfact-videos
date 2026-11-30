# Guion visual: «Which organ grows back after losing two-thirds? Pop quiz.» (7/12/2026)

Formato `quiz`, categoría cuerpo (`body`), longitud estándar (control), rol `variant` del experimento B3-time-slots, hora 17:30 de Madrid (11:30 NY). Reglas de impacto `impact-v1`; regla 5b (pregunta primero, etiqueta «Pop quiz» después). Escrito por el plan semanal del 30/11/2026; no ha gastado créditos. **Se renderiza en la noche del domingo 6 al lunes 7**, antes del próximo plan semanal: el plan del 7/12 debe dejar esta entrada sin tocar.

**Por qué se enviaría:** «puedes perder dos tercios del hígado y te vuelve a crecer» asombra, y el donante vivo (los dos trozos crecen) lo hace humano. Sin sangre ni quirófano explícito.
**Dato más fuerte (abre el vídeo):** el hígado con la parte que falta (línea de puntos) y que vuelve a crecer en el fotograma 0.

## 1. Guion (≈169 palabras; ≈65 s; tope 210)
1. Which organ grows back after losing two-thirds? Pop quiz.
2. A: your heart. B: your liver. C: your kidney. Comment your answer before I tell you.
3. It's B, your liver.
4. Surgeons can remove up to about two-thirds of a healthy liver, and within a few months it grows back to almost its full size.
5. That's why a living person can donate part of their liver. Both pieces grow: one in the donor, one in the patient.
6. Your kidney can't do that. Lose one, and the other gets bigger to do more work, but no new kidney appears.
7. And the heart? After a heart attack, lost muscle is mostly replaced by scar, not new muscle.
8. Here's the catch: the liver doesn't regrow its old shape. The part that's left just grows until the size is right again.
9. The ancient Greeks had a myth that sounds familiar: an eagle ate Prometheus's liver every day, and every night it grew back.
10. Did they know? Historians still argue. But if anyone ever asks you
→ (bucle) «…if anyone ever asks you / which organ grows back after losing two-thirds?»

**Puente de bucle:** sin punto final. Cierre: `loop (bonus)` (Prometeo como dato extra).

## 2. Verificación (verosimilitud 30/11)
- **Hasta ≈2/3 (algunas fuentes 70 %) se puede extirpar y el hígado vuelve casi a su tamaño en meses:** Cleveland Clinic (hepatectomía / resección hepática), Johns Hopkins Medicine (donante vivo), revisiones en PMC (regeneración tras hepatectomía parcial). Comprobar «within a few months» (donantes: ≈8-12 semanas para casi todo el volumen).
- **Donante vivo: crecen las dos partes:** Johns Hopkins, UPMC, Cleveland Clinic.
- **Riñón: hipertrofia compensadora, no se regenera un riñón nuevo:** National Kidney Foundation / NIDDK. Redactar «gets bigger» con cuidado.
- **Corazón: la cicatriz sustituye al músculo tras un infarto:** American Heart Association, NHLBI. «Mostly» para no ser absoluto (hay renovación mínima de cardiomiocitos).
- **No recupera la forma original, crece lo que queda:** Colorado State «Pathophysiology of the liver: regeneration» (vivo.colostate.edu), revisiones en PMC.
- **Prometeo:** Hesíodo, *Teogonía* (águila que devora el hígado de día y crece de noche); la discusión sobre si los griegos conocían la regeneración: Chen y Chen 2010 / Tiniakos et al. 2010 (PMC). Decir «Historians still argue».
- **Tema sensible (cirugía, donación):** tono neutro, sin `cat_take` ni bromas sobre enfermedad; sin sangre en las ilustraciones.

## 3. Escenas
Zona segura: y 740-1370, nada a la derecha de x ≈ 880, ni abajo a la izquierda.

| # | Tiempo | Narración | Qué aparece | Ilustración | Tamaño | Movimiento |
|---|---|---|---|---|---|---|
| HOOK | 0.0-3.4 s | Which organ grows back after losing two-thirds? Pop quiz. | Portada, rayos del color de cuerpo. El hígado con dos tercios en línea de puntos (contorno en código) que se rellenan creciendo a 0,2 s. Título: REGROWS / ⅔? | `liver_w49:liver_cut` → `liver_w49:liver_whole` | L (≈460 px) | El relleno crece desde 0,2 s |
| 2 | 3.4-9.6 s | A: your heart. B: your liver. C: your kidney. Comment your answer before I tell you. | Tres tarjetas A/B/C con corazón, hígado y riñón; reloj que hace tic 2 s. | `liver_w49:heart_organ; liver_w49:liver_whole; liver_w49:kidney; wifi_objects:clock` | M ×3 (≈230 px) | Entran con la voz; tic-tac |
| 3 | 9.6-11.6 s | It's B, your liver. | Sello sobre B; A y C se apagan. | `liver_w49:liver_whole` | B crece a L | Sello con golpe |
| 4 | 11.6-18.8 s | Surgeons can remove up to about two-thirds of a healthy liver, and within a few months it grows back to almost its full size. | El hígado cortado grande; contador «weeks 0 → 12» (código) mientras la silueta vuelve a llenarse; al lado la bandeja de instrumental, pequeña. | `liver_w49:liver_cut; liver_w49:liver_whole; liver_w49:surgical_tray` | L + S | Relleno progresivo con el contador |
| 5 | 18.8-25.2 s | That's why a living person can donate part of their liver. Both pieces grow: one in the donor, one in the patient. | La nevera médica de transporte; luego dos hígados pequeños que crecen a la vez a izquierda y derecha. | `liver_w49:medical_cooler; liver_w49:liver_cut` ×2 | M y M ×2 | Crecen sincronizados |
| 6 | 25.2-31.4 s | Your kidney can't do that. Lose one, and the other gets bigger to do more work, but no new kidney appears. | Par de riñones: uno se desvanece (contorno punteado) y el otro se hace un poco mayor. | `liver_w49:kidney` ×2 | M ×2 | Escala 1 → 1,2 en 1 s |
| 7 | 31.4-36.6 s | And the heart? After a heart attack, lost muscle is mostly replaced by scar, not new muscle. | El corazón con una mancha pálida de cicatriz. | `liver_w49:heart_scar` | L (≈420 px) | Latido lento y suave |
| 8 | 36.6-43.0 s | Here's the catch: the liver doesn't regrow its old shape. The part that's left just grows until the size is right again. | El hígado cortado se hincha (escala del sprite) en vez de recuperar la pieza que falta; báscula al lado con la aguja que llega a «full». | `liver_w49:liver_cut; bone_steel_items:balance` | L + M | Escala suave; aguja |
| 9 | 43.0-50.0 s | The ancient Greeks had a myth that sounds familiar: an eagle ate Prometheus's liver every day, and every night it grew back. | La roca de la montaña griega con cadenas (sin persona) y el águila posándose; ciclo sol/luna (código) arriba. | `liver_w49:greek_rock_chains; liver_w49:eagle; moon_items:sun; moon_items:moon_near` | L + M | El águila baja; sol y luna se alternan |
| 10 puente | 50.0-54.4 s | Did they know? Historians still argue. But if anyone ever asks you | La vasija griega (S) con «?»; en la última palabra vuelve la portada idéntica al fotograma 0. | `liver_w49:greek_vase` → portada | S → idéntico al gancho | Último fotograma = primero |

## 4. Inventario
- **Nuevo, hoja `liver_w49`:** `liver_whole`, `liver_cut`, `heart_organ`, `heart_scar`, `kidney`, `surgical_tray`, `medical_cooler`, `greek_rock_chains`, `eagle`, `greek_vase`. 10 celdas.
- **De la biblioteca:** `wifi_objects:clock`, `bone_steel_items:balance`, `moon_items:sun`, `moon_items:moon_near`.
- **En código:** contornos punteados, tarjetas, sello, contador de semanas, ciclo sol/luna, «?».
- **Grandes (BIG):** `liver_whole`, `liver_cut`, `greek_rock_chains`.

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
