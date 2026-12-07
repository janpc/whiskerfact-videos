# What we have learned

Written by the weekly review. Newest first. Each entry: date, what was compared, numbers, conclusion, and what changed.

## 2026-12-07 — weekly review

**Data.** 23 logged reels (29 Oct – 6 Dec) plus 2 unlogged ones. Metricool for Instagram (`IGRE*`), TikTok views (`TKPO*`) and followers; **Buffer** (`get_post`, updated 7 Dec 05:45–08:16 UTC) for TikTok watch time and YouTube views of the six Buffer reels from dog_nose to ant_size. flamingo_pink (35 h) and viking_horns (10 h): stored, not scored. liver_regrow goes out today at 17:30. Snapshot: `growth/metrics/2026-12-07.json`.
- Metricool `YTVV` still empty; TikTok `TKPO13/15/16` still null. Instagram country (`IGDP01/02`) still returns no rows.
- **Followers:** TikTok **37 → 76** (+39 recorded on 30 Nov); Instagram 16 → 16; YouTube 10 → 12.
- **Unlogged reels (not scored):** 29 Nov dog reel ("Send this to someone whose dog knows too much": IG 135 views, 3.5 s watched, 57.4 % skip; TikTok 217) and 30 Nov cow reel ("Send this to the one you'd pick": IG 143, 3.5 s, 60.8 % skip, 5 shares; TikTok 240 views, **9 shares**). Neither is in `log/published.json`.
- TikTok `api`: every reel at 7 days+ has 217–1,956 TikTok views → no warning.

| Video | Length | Role / slot | Window (age) | IG watch % | IG avg watch | IG views | 3-s skip | Eng/100 | TikTok views (avg watch) | YouTube views |
|---|---|---|---|---|---|---|---|---|---|---|
| lightning_vs_sun | 55.7 s | B2 variant, 20:30 | final (326 h) | 33.2 | 18.5 s | 422 | 38.8 | 4.03 | 448 | – |
| dog_nose | 66.7 s | base, 20:30 | final (254 h) | 24.0 | 16.0 s | 187 | 54.6 | 3.74 | 330 (6.5 s) | 1,242 |
| week_7_days | 80.0 s | base, 20:30 | final (206 h) | **33.8** | 27.0 s | **1,001** | 38.6 | 5.19 | 315 (13.7 s) | 1,163 |
| knuckle_cracking | 69.4 s | B3, 23:30 | early (131 h) | **16.5** | 11.5 s | 155 | 57.9 | 3.23 | 258 (14.1 s) | 1,284 |
| mars_red | 63.7 s | B3, 17:30 | early (113 h) | 23.8 | 15.2 s | 171 | 41.8 | 4.68 | 239 (10.3 s) | 1,245 |
| apollo_vs_phone | 65.4 s | B3, 00:30 | early (83 h) | **32.9** | 21.5 s | **402** | **25.3** | 1.49 | 251 (**20.5 s**) | **79** |
| ant_size | 62.4 s | B3, 14:00 | early (69 h) | 31.8 | 19.8 s | 162 | 34.7 | 2.47 | 217 (12.8 s) | 1,226 |
| flamingo_pink | 61.9 s | B3, 23:30 | too early (35 h) | (30.2) | 18.7 s | 166 | 38.1 | 1.81 | 244 | – |
| viking_horns | 69.5 s | B3, 00:30 | too early (10 h) | (26.4) | 18.3 s | 174 | 46.3 | 2.87 | – | – |

Older reels unchanged since 30 Nov (all final; see snapshot). Eng/100 here is Instagram (likes+comments+saves+shares per 100 views).

**Baseline** (last 5 base/control with final figures: wifi_bands, bone_vs_steel, first_thanksgiving, dog_nose, week_7_days — dog_nose and week_7_days replace vampire_bats and hottest_planet): IG watch % **29.5** (29.5, 21.7, 40.3, 24.0, 33.8), unchanged figure but different videos. Median IG views **1,001** (was 1,431), median 3-s skip **42.3 %** (was 40.7). All five went out at 20:30, so this is also the B3 reference.

**Batch B2-length (short vs standard) — closed: failure.** 3 of 3 final: moon_earth_view 193 IG views (−80.7 %), overnight_charging 695 (−30.6 %), lightning_vs_sun 422 (−57.8 %) vs 1,001; against the 30 Nov baseline (1,431) it is −86.5 / −51.4 / −70.5. Failure needs 2 of 3 below −20 %: all three are, also without the confounded moon_earth_view. Skip was below the baseline in 2 of 3 (40.2, 38.8) but views did not follow. `standard` stays the length control (`length` → decided), rule written in `learned`, batch moved to `history`.

**Batch B3-time-slots — now the running batch, 0 of 12 final.** Early reads, provisional (vs 20:30 baseline 1,001 views / 42.3 % skip):
- 23:30 knuckle_cracking: 155 views (−84.5 %), skip 57.9 % (worse).
- 17:30 mars_red: 171 (−82.9 %), skip 41.8 %.
- 00:30 apollo_vs_phone: **402 (−59.8 %), skip 25.3 % (lowest the channel has had)**, but only 79 YouTube views.
- 14:00 ant_size: 162 (−83.8 %), skip 34.7 %.
- Not scored yet: flamingo_pink (23:30), viking_horns (00:30), liver_regrow (17:30, tonight).
- **Caveat:** Instagram views dropped for nearly every reel since 26 Nov whatever the hour (dog_nose 187 at 20:30, the two unlogged reels 135–143, only week_7_days above 1,000), while the skip rate did not get worse. Against a baseline built on 3–28 Nov reels, every slot may end up "failing". The thresholds are not changed here; flagged to the owner.

**Best / worst by watch % this week (early reads).** Best: apollo_vs_phone, 32.9 % of 65 s on Instagram and 31.3 % on TikTok (20.5 s, the best TikTok hold so far), with a 25.3 % skip. Worst: knuckle_cracking, 16.5 % of 69 s (11.5 s), 57.9 % skip — the `body` category again. Newly final: week_7_days best (33.8 % of 80 s), dog_nose worst (24.0 % of 67 s; 6.5 s on TikTok).

**Scoreboard (reels of 1–6 Dec, 6 videos, ages 10–131 h; reference 2 Dec in brackets).**
- 3-s skip (`IGRE30`) median: **40.0 %** (≈40 %): unchanged.
- Instagram reach median: **139** (≈480): about 70 % lower.
- Instagram average watch time: **17.5 s** mean (11.5–21.5 s).
- (saves + shares + comments) per 100 IG views: **0.33** (0 saves, 3 shares, 1 comment on 1,230 views).
- Comments per video, all networks: **1.7** (10 in 6 reels; 8 of them on mars_red, 6 on YouTube).
- YouTube views per video: **1,236 median / 958 mean** over 4 reels (1,284, 1,245, 1,226 and 79) (≈1,100–1,250).
- TikTok: 217–258 views per reel, 10.3–20.5 s average watch (217–448, 7–14 s).
- No paid promo recorded this week.

**Hypotheses (not rules):**
- *Instagram distribution dropped account-wide around 26 Nov:* 9 of the last 10 reels (logged and unlogged) are at 135–402 IG views with normal or good skip rates. Not explained by hour, length or engine. Possible causes: the two unlogged "Send this…" reels, the Buffer switch for Instagram (24 Nov), or Instagram treating the posts differently. Two weeks of data; watch it.
- *Skip rate no longer predicts reach on Instagram:* the "below ~42 % → 1,300+ views" rule held until 23 Nov; since then apollo_vs_phone (25.3 %), ant_size (34.7 %), flamingo_pink (38.1 %) and lightning_vs_sun (38.8 %) all stayed under 450.
- *YouTube is the steadiest network:* 1,163–1,284 views for 5 of 6 Buffer reels within days. The exception is the 00:30 reel (79). One case, but it is the one time 00:30 has been measured on YouTube.
- *00:30 may help Instagram and hurt YouTube* (apollo_vs_phone: best IG views and skip of the batch, worst YouTube). One reel; viking_horns (00:30) will tell.
- *Shareable "Send this to…" posts get shares, not reach:* the cow reel had 9 TikTok shares in 240 views (more than any logged reel) but 3.5 s watched and 143 IG views.
- *`body` keeps losing:* knuckle_cracking joins goosebumps and bone_vs_steel at the bottom (watch 13.8–21.7 %, skip 47–58 %). Three cases.
- *TikTok followers come in jumps:* +28 on 22 Nov (Thanksgiving reel) and +39 on 30 Nov (no logged reel that day; the unlogged reels went out 29–30 Nov).
- Remotion engine and `impact-v1` script rules apply to every December reel, so they cannot be told apart from the hour.

**Changed:** `experiments.json` → B2-length closed as failure and moved to `history` (read of 2026-12-07 added); `length` → decided (control `standard`), rule added to `learned`; B3-time-slots promoted from `next_batch` to `batch` with its first read (early). `time_slots` testing, everything else fixed. Queue unchanged (next: B1b-hook-style).

**Ask:** TikTok audience countries (monthly ask, TikTok Studio) — pending.

## 2026-11-30 — weekly review

**Data.** 16 public reels (29 Oct – 28 Nov). Metricool for Instagram and TikTok views; **Buffer** (`get_post`, metrics updated 29 Nov) for the TikTok watch time and YouTube views of the two Buffer reels (dog_nose, week_7_days). `week_7_days` (28 Nov, base, Remotion) is 38 h old: stored, not scored. Snapshot: `growth/metrics/2026-11-30.json`.
- Watch % for scoring and the baseline is still **Instagram** (`IGRE24` ÷ length). New: Buffer gives TikTok average watch time for Buffer reels — dog_nose 9.6 s (14.3 % of 67 s), week_7_days 16.5 s (20.6 % of 80 s, at ~18 h). TikTok holds viewers for fewer seconds than Instagram on the same video.
- **YouTube is visible for the first time (Buffer):** dog_nose **1,237 views** (23 likes) and week_7_days **891 views** (16 likes) in ~1–3 days — far more than either got on Instagram (187) or TikTok (230). Metricool `YTVV` still returns nothing, so older reels have no YouTube figure to compare.
- Followers: Instagram 16 → 16; **TikTok 10 → 38 on 22 Nov** (day after the Thanksgiving reel; 36–37 since); YouTube 8 → 10 (27 Nov).
- Metricool vs Buffer TikTok views differ for week_7_days (90 vs 208); Buffer is fresher.
- **Unlogged reel:** an Instagram-only reel went out on 29 Nov 21:46 Madrid ("Send this to someone whose dog knows too much 🐶", 130 views, 3.5 s average watch, 57.3 % skip at 13 h). It is not in `log/published.json`; stored under `unlogged`, not scored.
- Country: still no Instagram/YouTube country rows; TikTok countries next monthly ask ~7 Dec.
- TikTok `api`: every reel past 7 days has 220–1,954 views → no warning.

| Video | Length | Role | Window (age) | IG watch % | Avg watch | IG views | 3-s skip | Eng/100 | TikTok views |
|---|---|---|---|---|---|---|---|---|---|
| moon_earth_view | 56.2 s | B2 variant (00:30) | final (322 h) | **17.0** | 9.5 s | 193 | 59.2 | 2.07 | 239 |
| overnight_charging | 54.8 s | B2 variant | final (278 h) | 30.1 | 16.5 s | 694 | 40.1 | 2.74 | 272 |
| first_thanksgiving | 74.3 s | base | final (207 h) | **40.3** | 30.0 s | 1431 | **26.0** | 2.94 | **1954** |
| lightning_vs_sun | 55.7 s | B2 variant (Remotion) | early (158 h) | (33.2) | 18.5 s | 422 | 38.8 | 4.03 | 220 |
| dog_nose | 66.7 s | base (Remotion) | early (87 h) | (24.1; TikTok 14.3) | 16.1 s | 187 | 54.6 | 3.74 | 230 (YT 1,237) |
| week_7_days | 80.0 s | base (Remotion) | too early (39 h) | (33.8) | 27.1 s | 1001 | 38.6 | 5.19 | 90–208 (YT 891) |

Older reels unchanged since 23 Nov (all final; see snapshot).

**Baseline** (last 5 base/control with final figures: vampire_bats, hottest_planet, wifi_bands, bone_vs_steel, first_thanksgiving — first_thanksgiving replaces goosebumps): watch % **34.0** (35.3, 34.0, 29.5, 21.7, 40.3), up from 29.5. For B2: median IG views **1,431**, median 3-s skip **40.7 %**.

**Batch B2-length (short vs standard) — 2 of 3 final, outcome locked: failure.** moon_earth_view −86.5 % IG views (skip 59.2 %), overnight_charging −51.5 % (skip 40.1 %), both final; lightning_vs_sun −70.5 % (skip 38.8 %) at 158 h, early. Two final variants already more than 20 % below the baseline, so the failure rule is met whatever happens tonight — and it holds even without the confounded moon_earth_view (00:30). Not closed today because lightning_vs_sun only reaches 7 days at 20:33 Madrid tonight (the run book closes a batch only with 3 finals); it closes on 7 Dec: `standard` stays control, `time_slots` opens.

**Best / worst by watch % (newly final this week).** Best: first_thanksgiving, 40.3 % of 74 s — lowest skip ever (26 %), 1,954 TikTok views and the +28 TikTok followers jump. Worst: moon_earth_view, 17.0 % of 56 s — 59 % skip, 9.5 s watched, and it went out at 00:30.

**Hypotheses (not rules):**
- *Short reels lose seconds, not just length:* all three short reels hold 9.5–18.5 s on Instagram against 22–30 s for most standard reels. Watch % looks fine on lightning_vs_sun (33 %) but the reels get 193–694 views. Three cases now.
- *Low skip rate is not enough on its own:* overnight_charging (40.1 %) and lightning_vs_sun (38.8 %) are both under the old 42 % line but stay at 422–694 views; every standard reel under 42 % has 1,270–2,522. The "below ~42 % → 1,300+" rule may only hold for standard-length reels (maybe total seconds watched matters too).
- *Themed / seasonal reels travel:* first_thanksgiving is now the best final reel on skip and TikTok, and brought most of the channel's TikTok followers; vampire_bats (Halloween) also did well. Two cases.
- *YouTube may be the strongest network for the Buffer reels* (1,237 and 891 views in days vs ~200 on TikTok/IG). Only two videos and no YouTube history to compare: check whether it holds and whether older reels are visible somewhere.
- *Remotion engine:* three Remotion reels so far — week_7_days (38.6 % skip, 1,001 IG views in 39 h) and lightning_vs_sun (38.8 %) hook well; dog_nose (54.6 %) does not. No engine effect visible; `nature`/what_if topic may explain dog_nose more than the engine.
- *`body`* still the weakest category (2 videos); *myth* still solid (overnight_charging best short reel).

**Changed:** `experiments.json` → 2026-11-30 read added to B2-length (2 of 3 final, failure locked, closes 7 Dec) and its `note` updated. No test status changed (length testing, the rest fixed); queue unchanged.

## 2026-11-23 — weekly review

**Data.** 13 public reels in Metricool (29 Oct – 21 Nov). `first_thanksgiving` (21 Nov, base) is 38 h old: stored, not scored. `lightning_vs_sun` (23 Nov, third B2-length variant) goes out tonight 20:30. Snapshot: `growth/metrics/2026-11-23.json`.
- Watch % still comes from **Instagram only** (`IGRE24` ÷ length). TikTok `TKPO13/15/16` null; YouTube `YTVV` empty. `IGRE27` null.
- Followers: Instagram 15 → 16 (14 → 21 Nov), **TikTok 4 → 10 (jump on 21 Nov, the day of the Thanksgiving reel: 664 TikTok views at 38 h, best since hottest_planet)**, YouTube 8 → 8.
- Country: Instagram `IGDP01/02` still returns no rows; nothing for YouTube. TikTok countries still pending from the owner (next monthly ask ~7 Dec).
- TikTok `api` mode: api reels 239–664 views (mammoth_quiz 265, moon_earth_view 239, overnight_charging 270, first_thanksgiving 664) vs manual bone_vs_steel 271 → no warning.

| Video | Length | Role | Window (age) | IG watch % | Avg watch | IG views | 3-s skip | Eng/100 | TikTok views |
|---|---|---|---|---|---|---|---|---|---|
| earth_tunnel | 86.2 s | B1 variant | final (399 h) | 28.7 | 24.8 s | 192 | 47.0 | 2.08 | 281 |
| cat_night_vision | 73.3 s | B1 variant | final (350 h) | **36.5** | 26.7 s | 1270 | **32.9** | **4.96** | 251 |
| mammoth_quiz | 78.4 s | B1 variant | final (279 h) | 27.9 | 21.9 s | 1503 | 38.3 | 2.40 | 265 |
| bone_vs_steel | 79.9 s | base | final (231 h) | 21.7 | 17.3 s | 140 | 46.8 | 2.86 | 271 |
| moon_earth_view | 56.2 s | B2 variant (00:30) | early (154 h) | **17.0** | 9.5 s | 193 | 59.2 | 2.07 | 239 |
| overnight_charging | 54.8 s | B2 variant | early (110 h) | 30.2 | 16.5 s | 694 | 40.1 | 2.74 | 270 |
| first_thanksgiving | 74.3 s | base | too early (39 h) | (40.3) | 29.9 s | 1416 | 26.1 | 2.97 | 664 |

Older reels barely moved since 16 Nov (all final; see snapshot).

**Baseline** (last 5 base/control with final figures: goosebumps, vampire_bats, hottest_planet, wifi_bands, bone_vs_steel): watch % **29.5** (13.8, 35.3, 34.0, 29.5, 21.7) — down from 34.0 because bone_vs_steel replaced pyramids. For B2: median IG views **1,408**, median 3-s skip **42.3 %**.

**Batch B1-hook-style — closed: inconclusive.** 3 of 3 final: earth_tunnel −2.7 %, cat_night_vision **+23.7 %**, mammoth_quiz −5.4 % vs 29.5 %. Only 1 of 3 beyond +20 %, none below −20 % (against the old 34.0 baseline it is −15.6 / +7.4 / −17.9: same verdict). Not "statement doesn't work": no detectable difference yet. Moved to `history`; `B1b-hook-style` queued for the one repeat, after `time_slots` (the owner put that first on 15 Nov). `hook_style` stays fixed at `question`.

**Batch B2-length (short vs standard) — now the running batch, 0 of 3 final.** Early read, provisional: moon_earth_view 193 IG views (−86 % vs 1,408), skip 59.2 % (worse than 42.3); overnight_charging 694 views (−51 %), skip 40.1 % (better). Both are >20 % below on views → if this holds at 7 days it is a **failure** (2 of 3). moon_earth_view also went out at 00:30, so it mixes two variables. lightning_vs_sun goes out tonight; it only reaches 7 days after 30 Nov 20:30, so the verdict most likely comes on 7 Dec.

**Best / worst by watch % (final figures).** Best: cat_night_vision, 36.5 % of 73 s (lowest skip 32.9 %, top engagement). Worst final: bone_vs_steel, 21.7 % of 80 s, 46.8 % skip, 140 views. Worst overall (early): moon_earth_view, 17.0 % of 56 s, 59.2 % skip.

**Hypotheses (not rules):**
- *3-s skip rate predicts Instagram reach* — still holds on the high side: every reel with skip ≥ 44.9 % has 140–338 views (5 reels). Reels with skip ≤ 42.3 % have 1,270–2,521 views (6 final reels), but overnight_charging (40.1 %, early) has only 694 — the line may be fuzzier than "below 42 % → 1,300+".
- *"People watch ~25 s whatever the length" is NOT holding for short reels:* the two short reels average 9.5 s and 16.5 s, against 17–36 s (mostly 22–27 s) for the standard reels. Shorter reels seem to lose seconds, not just add percentage. Two early reads only.
- *`body` topics hook worst:* now with final figures for both (goosebumps 57.1 %, bone_vs_steel 46.8 % skip; 140–192 views). Still only 2 videos.
- *Myth format does well:* overnight_charging (myth) is the better of the two short reels (40.1 % skip, 3 saves). Three myth reels, all with skip ≤ 40.1 %.
- *Themed / seasonal reels travel:* first_thanksgiving has the lowest skip ever (26.1 %) and 1,416 IG views in 38 h, plus the TikTok follower jump; vampire_bats (Halloween) also did well. Early and only 2 cases.
- *TikTok* stays flat at 240–310 except for hottest_planet (907) and first_thanksgiving (664) — both quiz format.

**Changed:** `experiments.json` → B1-hook-style closed (inconclusive) and moved to `history`; `next_batch` B2-length moved into `batch` with its 2026-11-23 early read; `B1b-hook-style` added to `queue` (2nd, after time_slots); `hook_style.note` updated. Status of every test unchanged (length testing, the rest fixed).

## 2026-11-16 — weekly review

**Data.** 10 public reels in Metricool (29 Oct – 13 Nov). `moon_earth_view` (16 Nov, first B2-length variant) is scheduled for tonight 20:30 and not published yet. Snapshot: `growth/metrics/2026-11-16.json`.
- Watch % still comes from **Instagram only** (`IGRE24` ÷ length). TikTok `TKPO13/15/16` null; YouTube `YTVV` empty, `YTVP` only the 4 October Shorts with null metrics. `IGRE27` null. `IGRE30` (3-s skip rate) now stored per reel.
- Followers: Instagram 13 → 15 (9 → 14 Nov), TikTok 3 → 4 (9 → 14 Nov), YouTube 7 → 8 subscribers (9 → 16 Nov).
- Country: Metricool returns no Instagram country rows (`IGDP`) and nothing for YouTube. TikTok countries asked to the owner on 9 Nov: still pending (next monthly ask around 7 Dec).
- TikTok `api` mode: mammoth_quiz (api) 265 views at 110 h vs 251–281 for the manual reels of the same weeks → no warning.

| Video | Length | Role | Window (age) | IG watch % | Avg watch | IG views | 3-s skip | Eng/100 | TikTok views |
|---|---|---|---|---|---|---|---|---|---|
| dolphins | 62.6 s | base | final | 40.7 | 25.5 s | 1592 | 36.7 | 4.27 | 0 |
| pyramids | 80.7 s | base | final | 44.8 | 36.1 s | 337 | 44.7 | 1.78 | 0 |
| goosebumps | 62.9 s | base | final | 13.8 | 8.7 s | 191 | 56.8 | 2.62 | 1 |
| vampire_bats | 70.4 s | base | final | 35.4 | 24.9 s | 1552 | 39.5 | 3.22 | 1 |
| hottest_planet | 75.2 s | base | final | 34.0 | 25.6 s | 1407 | 40.7 | 2.27 | 907 |
| wifi_bands | 85.6 s | base | final (302 h) | 29.5 | 25.2 s | 2518 | 42.3 | 3.06 | 310 |
| earth_tunnel | 86.2 s | B1 variant | final (230 h) | 28.8 | 24.9 s | 191 | 47.3 | 2.09 | 281 |
| cat_night_vision | 73.3 s | B1 variant | final (182 h) | **36.5** | 26.8 s | 1268 | **32.8** | **4.97** | 251 |
| mammoth_quiz | 78.4 s | B1 variant | early (110 h) | 27.9 | 21.9 s | 1502 | 38.3 | 2.46 | 265 |
| bone_vs_steel | 79.9 s | base | early (62 h) | **21.5** | 17.2 s | 139 | 47.2 | 2.88 | 271 |

**Baseline** (median watch % of the last 5 base/control videos with final figures: pyramids, goosebumps, vampire_bats, hottest_planet, wifi_bands): **34.0 %** (44.8, 13.8, 35.4, 34.0, 29.5). For B2-length: median IG views **1,407**, median 3-s skip **42.3 %** (same 5 videos).

**Batch B1-hook-style** (statement vs question): **2 of 3** with final figures. earth_tunnel −15.3 % (final), cat_night_vision +7.4 % (final), mammoth_quiz −17.9 % (early, provisional). Not closed yet (mammoth_quiz reaches 7 days on 18 Nov), but with two finals already inside ±20 % neither success nor failure is reachable: it will close as **inconclusive** next review. Per the protocol that means one repeat (B1b) — to be scheduled after B2-length so there is still one variable at a time.

**Batch B2-length** (short vs standard): 0 of 3 published (first variant goes out tonight). Nothing to read.

**Best / worst of the week (by watch %).** Best: cat_night_vision, 36.5 % of 73 s, with the lowest 3-s skip so far (32.8 %) and the highest engagement (4.97/100). Worst: bone_vs_steel, 21.5 % of 80 s (early, 62 h), 47.2 % skip and 139 IG views.

**Hypotheses (not rules):**
- *3-s skip rate predicts Instagram reach* — holds on all 10 reels: skip ≤ 42.3 % → 1,268–2,518 views (6 reels); skip ≥ 44.7 % → 139–337 views (4 reels). No reel sits between 42.3 and 44.7.
- *People watch ~25 s whatever the length:* 8 of 10 reels have an average watch of 22–27 s for lengths 63–86 s, so watch % falls with length. Exceptions: goosebumps (8.7 s) and pyramids (36.1 s). Supports the B2-length reasoning; B2 will test it.
- *`body` topics hook worst:* both body reels (goosebumps 56.8 %, bone_vs_steel 47.2 %) have the highest skip rates and the lowest views. Only 2 videos, and bone_vs_steel is still early.
- *Myth format does well:* the two myth reels (vampire_bats, cat_night_vision) both have skip < 40 %, 1,250+ views and 3.2–5.0 eng/100. Two videos only.
- *Hook style looks irrelevant so far:* statement hooks range 13.8–44.8 %, question hooks 21.5–35.4 %; the spread inside each group is larger than between them.
- *TikTok views are flat* at 250–310 per reel since 3 Nov regardless of the Instagram result; hottest_planet (907) is still the only breakout.

**Changed:** `experiments.json` → `batch.reads` (2026-11-16 read, 2 of 3 final) and `next_batch.reads` (0 of 3). No test status changed.

## 2026-11-09 — first weekly review

**Data.** 7 public reels in Metricool (29 Oct – 6 Nov); `cat_night_vision` (8 Nov) is under 48 h and not in Metricool yet. Snapshot: `growth/metrics/2026-11-09.json`.
- Watch % comes from **Instagram only** (`IGRE24` ÷ length). TikTok watch metrics (`TKPO13/15/16`) come back null, and YouTube returns no per-video rows (`YTVV` empty, `YTVP` only lists the 4 October Shorts with null metrics). Instagram retention (`IGRE27`) is null too.
- Followers: Instagram 12 (7 Nov), TikTok 2 (7 Nov), YouTube 7 subscribers (9 Nov).
- Country data: Metricool has none for Instagram or YouTube yet; TikTok countries asked to the owner (pending).

| Video | Length | Window | IG watch % | IG views | 3-s rate | Eng/100 | TikTok views |
|---|---|---|---|---|---|---|---|
| dolphins (base) | 62.6 s | final | 40.7 | 1591 | 63.3 | 4.27 | 0 |
| pyramids (base) | 80.7 s | final | **44.8** | 337 | 55.3 | 1.78 | 0 |
| goosebumps (base) | 62.9 s | final | **13.9** | 190 | 43.5 | 2.63 | 1 |
| vampire_bats (base) | 70.4 s | final | 35.6 | 1543 | 60.8 | 3.24 | 1 |
| hottest_planet (base) | 75.2 s | final | 34.0 | 1406 | 59.3 | 2.28 | 905 |
| wifi_bands (base) | 85.6 s | early (134 h) | 29.5 | 2506 | 57.7 | 2.99 | 310 |
| earth_tunnel (B1 variant) | 86.2 s | early (62 h) | 28.9 | 189 | 52.7 | 2.12 | 278 |

**Baseline** (median watch % of the 5 last base videos with final figures): **35.6 %** (40.7, 44.8, 13.9, 35.6, 34.0).

**Batch B1-hook-style** (statement vs question): 0 of 3 videos with final figures. Early read, provisional: earth_tunnel 28.9 % = −19 % vs baseline (just inside the ±20 % band), at 86 s, one of the two longest videos. No verdict; nothing changed in the tests.

**TikTok mode:** every reel so far is `manual` (or predates the field); no `api` posts to compare yet.

**Hypotheses (not rules):**
- *Length:* the two longest reels (85–86 s) have the lowest watch % apart from goosebumps (29–30 % vs 34–45 % for 63–81 s). Too few videos to separate length from topic or hook.
- *Goosebumps outlier:* 13.9 % watch and 43.5 % 3-s rate, the weakest hook hold of all. It is the only `body` topic so far.
- *Baseline is mixed:* 3 of the 5 baseline reels (dolphins, pyramids, goosebumps) already used a statement hook according to the log. The B1 comparison is therefore statement vs a mostly-statement baseline, which makes a >20 % gap hard to reach. Flagged for the owner; thresholds unchanged.
- *TikTok reach:* the 4 reels of 29–31 Oct got 0–1 TikTok views, while everything from 1 Nov gets 280–900. Looks like the new account was not distributed in its first days (or those posts are restricted). `hottest_planet` shows up on TikTok although the log's post-check recorded an auto-publish error.
- *Instagram reach is volatile:* 190–2,500 views with similar 3-s rates; earth_tunnel has only 189 IG views at 62 h. Views are not used for verdicts.

**Changed:** `experiments.json` → `batch.reads` with this early read. No test status changed.

_Channel started on 2026-10-29._
