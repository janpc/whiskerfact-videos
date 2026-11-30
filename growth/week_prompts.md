# Prompts de las hojas de la semana del 30/11/2026 (reels del 1 al 7 de diciembre)

Una hoja 4x4 a 2K por reel (PLAN.md 5b), construida con `factory/weekly_sheets.py prompt` a partir del bloque ```sheet de cada guion visual. Este plan **no** ha generado nada ni gastado créditos.

**Adjuntar en todas:** `growth/style_ref_objects_4x4.png` (única referencia, solo para el estilo). Modelo: gemini-3.1-flash-image, 2K, 1:1. Coste ≈918 créditos por hoja con ElevenLabs (7 hojas ≈6.426; saldo estimado 118.035), o gratis en la app de Gemini.
Después de generar: `cd factory && python3 weekly_sheets.py check <hoja.png> <guion.md>` y luego `cut` con los mismos argumentos; pasar la lista de comprobación de `factory/library/LESSONS.md`.

No hacen falta personajes nuevos: se reutilizan `young_man`, `scientist`, `child_boy`, `mouse` y `ancient_youth` de la biblioteca.
Celdas BIG (protagonistas, ≈85 % de la celda) en vez de hojas 2x2: la regla 5b sustituye a la 4b.

**Aviso para quien ejecute el script:** `lessons_extra()` también recoge la línea explicativa de LESSONS.md que contiene «PROMPT: <frase en inglés>`…», y mete ese texto en español al final del prompt. Abajo ya está quitado; si se reconstruye con el script, borrarlo a mano (o arreglar la regex en `factory/`, fuera del alcance del plan).

---

## knuckles_w49 · 2026-12-01 · Cracking your knuckles gives you arthritis. Myth or fact?

**Attach:** `growth/style_ref_objects_4x4.png`  ·  Guion visual: `growth/storyboards/2026-12-01_knuckle_cracking.md`  ·  7/16 celdas; ≈918 creditos a 2K con una referencia

Grandes (BIG): joint_bubble, finger_joint_cutaway, mri_scanner

```
The attached reference is a sheet of 16 Moon-themed objects. Use it ONLY for the drawing style (flat 2D cartoon, clean dark brown outlines of the same thickness, flat colours with one soft shade, friendly rounded shapes, cute but not childish). Do NOT draw anything that appears in the reference: no lunar module, no astronaut, no framed scene, no Moon-themed items other than the ones listed below.

Draw ONE image: a regular grid of exactly 4 columns x 4 rows of identical square cells, one item per cell, centred, with a clear empty margin around it. No item may be taller or wider than its cell, and nothing may touch or cross a cell edge. Each item appears exactly once. Background: perfectly flat pure green #00FF00 everywhere. No white areas, no frames, no divider lines, no borders, no shadows. Objects have NO faces, eyes or smiles. NO text, letters or numbers painted anywhere (boxes and clock faces stay empty of numerals). No characters, no hands, no logos.
Items marked BIG fill about 85% of their cell; wide strips fill about 90% of the cell width; the others fill about 65% of their cell.

Cells in reading order, left to right, top to bottom:
1. BIG: a friendly science-diagram cut-away of ONE finger joint seen from the side, no skin and no hand around it: two rounded cream bone ends pulled slightly apart inside a pale pink capsule filled with clear light-blue fluid, with one big round white gas bubble in the gap between them;
2. BIG: the same finger joint cut-away at rest, no skin and no hand around it: two rounded cream bone ends close together inside a pale pink capsule filled with clear light-blue fluid, no bubble;
3. WIDE STRIP: a pair of plain red knitted mittens, a left one and a right one side by side, palms facing the viewer, nothing else;
4. a white doctor's coat on a wooden hanger with a stethoscope hanging around its collar;
5. a brown clipboard holding a sheet with rows of grey lines and small ticked checkboxes, no readable text;
6. BIG: a hospital MRI scanner: a big white ring-shaped machine with a light-blue inner ring and a sliding patient bed, three-quarter view;
7. a small shiny golden trophy cup with two handles on a dark wooden base, no engraving.
Leave the remaining 9 cells empty (flat green). For any single horizontal strip item, keep it on a flat green background with no black bar behind it.
```

Recortar: `python3 weekly_sheets.py cut <hoja.png> ../growth/storyboards/2026-12-01_knuckle_cracking.md`

---

## mars_w49 · 2026-12-02 · What made Mars rusty red? Pop quiz.

**Attach:** `growth/style_ref_objects_4x4.png`  ·  Guion visual: `growth/storyboards/2026-12-02_mars_red.md`  ·  11/16 celdas; ≈918 creditos a 2K con una referencia

Grandes (BIG): mars_big, dust_storm, butterscotch_sky, wet_mars, drill_hole

```
The attached reference is a sheet of 16 Moon-themed objects. Use it ONLY for the drawing style (flat 2D cartoon, clean dark brown outlines of the same thickness, flat colours with one soft shade, friendly rounded shapes, cute but not childish). Do NOT draw anything that appears in the reference: no lunar module, no astronaut, no framed scene, no Moon-themed items other than the ones listed below.

Draw ONE image: a regular grid of exactly 4 columns x 4 rows of identical square cells, one item per cell, centred, with a clear empty margin around it. No item may be taller or wider than its cell, and nothing may touch or cross a cell edge. Each item appears exactly once. Background: perfectly flat pure green #00FF00 everywhere. No white areas, no frames, no divider lines, no borders, no shadows. Objects have NO faces, eyes or smiles. NO text, letters or numbers painted anywhere (boxes and clock faces stay empty of numerals). No characters, no hands, no logos.
Items marked BIG fill about 85% of their cell; wide strips fill about 90% of the cell width; the others fill about 65% of their cell.

Cells in reading order, left to right, top to bottom:
1. BIG: the planet Mars, round, rusty orange-red with darker brown patches and a small white polar cap;
2. a cone volcano with bright orange lava flowing down its side;
3. a single large iron nail, half grey metal and half covered in flaky orange-brown rust;
4. a small heap of fine rusty orange-red dust;
5. BIG: a Martian landscape scene inside a rounded square: red rocky ground and a huge rolling wall of orange dust storm approaching under a hazy sky;
6. BIG: a calm Martian landscape scene inside a rounded square: red rocky plain and hills under a pale butterscotch yellow-brown sky, with a small pale Sun;
7. a dark grey-red shiny hematite rock with a metallic glint;
8. a round glass laboratory flask half full of rusty orange-red powder;
9. BIG: ancient Mars seen from space, round, reddish-brown land with blue lakes, winding blue rivers and a small blue sea, thin white clouds;
10. a six-wheeled Mars rover with a mast camera and a robotic arm, three-quarter view, no logos;
11. BIG: a close-up of a flat rusty red rock surface with one small round drill hole in the middle and a little pile of GREY powder around the hole.
Leave the remaining 5 cells empty (flat green). For any single horizontal strip item, keep it on a flat green background with no black bar behind it.
```

Recortar: `python3 weekly_sheets.py cut <hoja.png> ../growth/storyboards/2026-12-02_mars_red.md`

---

## apollo_w49 · 2026-12-03 · Your phone vs Apollo 11's computer: who really wins?

**Attach:** `growth/style_ref_objects_4x4.png`  ·  Guion visual: `growth/storyboards/2026-12-03_apollo_vs_phone.md`  ·  7/16 celdas; ≈918 creditos a 2K con una referencia

Grandes (BIG): agc_console, phone_chip, rope_memory

```
The attached reference is a sheet of 16 Moon-themed objects. Use it ONLY for the drawing style (flat 2D cartoon, clean dark brown outlines of the same thickness, flat colours with one soft shade, friendly rounded shapes, cute but not childish). Do NOT draw anything that appears in the reference: no lunar module, no astronaut, no framed scene, no Moon-themed items other than the ones listed below.

Draw ONE image: a regular grid of exactly 4 columns x 4 rows of identical square cells, one item per cell, centred, with a clear empty margin around it. No item may be taller or wider than its cell, and nothing may touch or cross a cell edge. Each item appears exactly once. Background: perfectly flat pure green #00FF00 everywhere. No white areas, no frames, no divider lines, no borders, no shadows. Objects have NO faces, eyes or smiles. NO text, letters or numbers painted anywhere (boxes and clock faces stay empty of numerals). No characters, no hands, no logos.
Items marked BIG fill about 85% of their cell; wide strips fill about 90% of the cell width; the others fill about 65% of their cell.

Cells in reading order, left to right, top to bottom:
1. BIG: the Apollo Guidance Computer as a 1960s spacecraft unit: a grey metal box with a small control panel on top, a square keypad of blank buttons and three small green glowing displays with no numbers;
2. BIG: a modern square computer chip seen from above, dark grey, with gold pins on all four sides and six small glowing square cores on its surface, no text;
3. BIG: a hand-woven core rope memory panel: a rectangular frame holding a dense weave of thin copper wires threaded through rows of tiny dark rings;
4. a wooden spool of shiny copper wire with a long thin needle lying next to it;
5. one dark grey magnetic ring, seen at a slight angle, with a single copper wire passing THROUGH the middle of the ring;
6. one dark grey magnetic ring, seen at a slight angle, with a single copper wire bending AROUND the outside of the ring, not through it;
7. the back pocket of a pair of blue jeans with the top of a black smartphone sticking out of it.
Leave the remaining 9 cells empty (flat green). For any single horizontal strip item, keep it on a flat green background with no black bar behind it.
```

Recortar: `python3 weekly_sheets.py cut <hoja.png> ../growth/storyboards/2026-12-03_apollo_vs_phone.md`

---

## antsize_w49 · 2026-12-04 · What if you were ant-sized and fell off a skyscraper?

**Attach:** `growth/style_ref_objects_4x4.png`  ·  Guion visual: `growth/storyboards/2026-12-04_ant_size.md`  ·  7/16 celdas; ≈918 creditos a 2K con una referencia

Grandes (BIG): skyscraper, mine_shaft, water_drop

```
The attached reference is a sheet of 16 Moon-themed objects. Use it ONLY for the drawing style (flat 2D cartoon, clean dark brown outlines of the same thickness, flat colours with one soft shade, friendly rounded shapes, cute but not childish). Do NOT draw anything that appears in the reference: no lunar module, no astronaut, no framed scene, no Moon-themed items other than the ones listed below.

Draw ONE image: a regular grid of exactly 4 columns x 4 rows of identical square cells, one item per cell, centred, with a clear empty margin around it. No item may be taller or wider than its cell, and nothing may touch or cross a cell edge. Each item appears exactly once. Background: perfectly flat pure green #00FF00 everywhere. No white areas, no frames, no divider lines, no borders, no shadows. Objects have NO faces, eyes or smiles. NO text, letters or numbers painted anywhere (boxes and clock faces stay empty of numerals). No characters, no hands, no logos.
Items marked BIG fill about 85% of their cell; wide strips fill about 90% of the cell width; the others fill about 65% of their cell.

Cells in reading order, left to right, top to bottom:
1. BIG: a tall slim glass city skyscraper seen from the front, blue windows in a grid, drawn whole from base to roof inside its cell;
2. a single dandelion seed with its white fluffy parachute, floating;
3. an animal, allowed on this sheet (no people): one red ant, side view facing right, six legs, no face details beyond simple dark eyes;
4. BIG: a deep vertical mine shaft seen as a cut-away: a wooden frame and pulley wheel at the top, a long dark rocky shaft going down, a soft pile of straw at the bottom;
5. BIG: one big round shiny water drop sitting on a green leaf;
6. a small pile of bread crumbs and seeds;
7. a single white sugar cube with a few sparkling grains.
Leave the remaining 9 cells empty (flat green). For any single horizontal strip item, keep it on a flat green background with no black bar behind it.
```

Recortar: `python3 weekly_sheets.py cut <hoja.png> ../growth/storyboards/2026-12-04_ant_size.md`

---

## flamingo_w49 · 2026-12-05 · Why are flamingos born grey?

**Attach:** `growth/style_ref_objects_4x4.png`  ·  Guion visual: `growth/storyboards/2026-12-05_flamingo_pink.md`  ·  12/16 celdas; ≈918 creditos a 2K con una referencia

Grandes (BIG): flamingo_adult, flamingo_feeding, flamingo_pale, parent_feeding_chick, salt_lake

```
The attached reference is a sheet of 16 Moon-themed objects. Use it ONLY for the drawing style (flat 2D cartoon, clean dark brown outlines of the same thickness, flat colours with one soft shade, friendly rounded shapes, cute but not childish). Do NOT draw anything that appears in the reference: no lunar module, no astronaut, no framed scene, no Moon-themed items other than the ones listed below.

Draw ONE image: a regular grid of exactly 4 columns x 4 rows of identical square cells, one item per cell, centred, with a clear empty margin around it. No item may be taller or wider than its cell, and nothing may touch or cross a cell edge. Each item appears exactly once. Background: perfectly flat pure green #00FF00 everywhere. No white areas, no frames, no divider lines, no borders, no shadows. Objects have NO faces, eyes or smiles. NO text, letters or numbers painted anywhere (boxes and clock faces stay empty of numerals). No characters, no hands, no logos.
Items marked BIG fill about 85% of their cell; wide strips fill about 90% of the cell width; the others fill about 65% of their cell.

Cells in reading order, left to right, top to bottom:
1. BIG: animals are allowed on this sheet (no people): an adult flamingo standing on one leg, bright pink, side view facing right, whole bird from beak to foot inside its cell;
2. a fluffy grey flamingo chick with a short straight beak and thick grey legs, side view facing right;
3. BIG: the same pink flamingo wading in shallow water with its head upside down, beak in the water, feeding, side view facing right;
4. BIG: the same flamingo but very pale, almost white with only a faint pink tint, standing, side view facing right;
5. BIG: the same pink flamingo bending its long neck down to feed a fluffy grey chick beak to beak, a small drop of red liquid between their beaks, side view;
6. BIG: a shallow salt lake landscape inside a rounded square: pinkish water, white salt crust on the shore, distant hills, no birds;
7. a cone-shaped mud nest with one white egg on top;
8. a small bowl of water with a few tiny pink-orange brine shrimp;
9. a magnified round water drop full of tiny green and orange algae cells;
10. a bunch of three orange carrots with green tops;
11. a metal feeding bowl full of small orange food pellets;
12. a single soft pink feather.
Leave the remaining 4 cells empty (flat green). For any single horizontal strip item, keep it on a flat green background with no black bar behind it.
```

Recortar: `python3 weekly_sheets.py cut <hoja.png> ../growth/storyboards/2026-12-05_flamingo_pink.md`

---

## viking_w49 · 2026-12-06 · Vikings wore horned helmets. Myth or fact?

**Attach:** `growth/style_ref_objects_4x4.png`  ·  Guion visual: `growth/storyboards/2026-12-06_viking_horns.md`  ·  10/16 celdas; ≈918 creditos a 2K con una referencia

Grandes (BIG): horned_helmet, gjermundbu_helmet, opera_stage, peat_bog, bronze_horned_helmet

```
The attached reference is a sheet of 16 Moon-themed objects. Use it ONLY for the drawing style (flat 2D cartoon, clean dark brown outlines of the same thickness, flat colours with one soft shade, friendly rounded shapes, cute but not childish). Do NOT draw anything that appears in the reference: no lunar module, no astronaut, no framed scene, no Moon-themed items other than the ones listed below.

Draw ONE image: a regular grid of exactly 4 columns x 4 rows of identical square cells, one item per cell, centred, with a clear empty margin around it. No item may be taller or wider than its cell, and nothing may touch or cross a cell edge. Each item appears exactly once. Background: perfectly flat pure green #00FF00 everywhere. No white areas, no frames, no divider lines, no borders, no shadows. Objects have NO faces, eyes or smiles. NO text, letters or numbers painted anywhere (boxes and clock faces stay empty of numerals). No characters, no hands, no logos.
Items marked BIG fill about 85% of their cell; wide strips fill about 90% of the cell width; the others fill about 65% of their cell.

Cells in reading order, left to right, top to bottom:
1. BIG: a cartoon costume Viking helmet: a round silver metal cap with two big white curved horns sticking out of the sides;
2. BIG: a real Viking-age iron helmet: a plain rounded dark iron cap made of riveted plates with a spectacle-shaped guard around the eyes and over the nose, no horns, three-quarter view;
3. BIG: an empty 19th-century opera stage seen from the audience: heavy red velvet curtains half open, gold frame, a painted backdrop of dark pine forest and mountains, no people;
4. an old yellowed sheet of drawing paper with a pencil-and-watercolour sketch of a helmet with two small white wings on its sides, no writing;
5. a shiny silver helmet with a small white feathered wing on each side;
6. BIG: a flat Danish peat bog landscape inside a rounded square: dark brown cut peat blocks stacked in rows, a small dark pool, grey sky, low grass;
7. BIG: an ancient Bronze Age ceremonial helmet made of greenish-gold bronze with two long S-curved horns, no face, no eyes;
8. a Viking longship with a dragon-head prow and a red and white striped square sail, side view facing right, on small waves;
9. a round wooden Viking shield painted in red and cream quarters with an iron boss in the centre;
10. a simple round brown leather cap.
Leave the remaining 6 cells empty (flat green). For any single horizontal strip item, keep it on a flat green background with no black bar behind it.
```

Recortar: `python3 weekly_sheets.py cut <hoja.png> ../growth/storyboards/2026-12-06_viking_horns.md`

---

## liver_w49 · 2026-12-07 · Which organ grows back after losing two-thirds? Pop quiz.

**Attach:** `growth/style_ref_objects_4x4.png`  ·  Guion visual: `growth/storyboards/2026-12-07_liver_regrow.md`  ·  10/16 celdas; ≈918 creditos a 2K con una referencia

Grandes (BIG): liver_whole, liver_cut, greek_rock_chains

```
The attached reference is a sheet of 16 Moon-themed objects. Use it ONLY for the drawing style (flat 2D cartoon, clean dark brown outlines of the same thickness, flat colours with one soft shade, friendly rounded shapes, cute but not childish). Do NOT draw anything that appears in the reference: no lunar module, no astronaut, no framed scene, no Moon-themed items other than the ones listed below.

Draw ONE image: a regular grid of exactly 4 columns x 4 rows of identical square cells, one item per cell, centred, with a clear empty margin around it. No item may be taller or wider than its cell, and nothing may touch or cross a cell edge. Each item appears exactly once. Background: perfectly flat pure green #00FF00 everywhere. No white areas, no frames, no divider lines, no borders, no shadows. Objects have NO faces, eyes or smiles. NO text, letters or numbers painted anywhere (boxes and clock faces stay empty of numerals). No characters, no hands, no logos.
Items marked BIG fill about 85% of their cell; wide strips fill about 90% of the cell width; the others fill about 65% of their cell.

Cells in reading order, left to right, top to bottom:
1. BIG: a friendly simplified human liver, smooth reddish-brown, the classic wedge shape with a big right lobe and a smaller left lobe, no face, no blood;
2. BIG: the same liver with its big right part missing: only the smaller left third remains, with a clean flat pink edge where the rest would be, no blood;
3. a simplified human heart organ, red with blue and red vessels on top, no face;
4. the same simplified human heart with one pale whitish patch of scar on its side, no face;
5. one simplified bean-shaped human kidney, dark pink-red, no face;
6. a small stainless steel surgical tray with a scalpel, forceps and gauze, clean, no blood;
7. a white medical transport cooler box with a carrying handle and a blue stripe, no text;
8. BIG: a steep grey mountain rock on a cliff with heavy iron chains fixed to it, empty, no person, blue sky behind;
9. an animal, allowed on this sheet (no people): a large brown eagle with spread wings, landing, side view facing left;
10. an ancient Greek black-and-orange vase (amphora) with a simple geometric band pattern, no figures.
Leave the remaining 6 cells empty (flat green). For any single horizontal strip item, keep it on a flat green background with no black bar behind it.
```

Recortar: `python3 weekly_sheets.py cut <hoja.png> ../growth/storyboards/2026-12-07_liver_regrow.md`
