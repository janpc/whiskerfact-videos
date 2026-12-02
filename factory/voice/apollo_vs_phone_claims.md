# apollo_vs_phone: claims check (3/12/2026)

| # | Sentence | Source 1 (quote, URL) | Source 2 (quote, URL) | Match |
|---|---|---|---|---|
| 1 | The code that reached the Moon was woven by hand. | "All of this core memory was woven by hand" — https://www.sciencenews.org/article/core-memory-weavers-navajo-apollo-raytheon-computer-nasa | "Factory workers, usually women, painstakingly encoded each bit of information by hand." — https://spectrum.ieee.org/software-as-hardware-apollos-rope-memory | yes |
| 3 | In a Massachusetts factory, workers, mostly women, sat with spools of wire and tiny magnetic rings. | "The core ropes (and the AGC) were manufactured by Raytheon in Waltham, Massachusetts." + wire / cores — https://www.righto.com/2019/07/software-woven-into-wire-core-rope-and.html | "Most of the employees who threaded the ropes were women" / "Raytheon plant in suburban Boston" — https://airandspace.si.edu/stories/editorial/rope-mother-margaret-hamilton | yes ("copper" cut: no reliable source) |
| 4 | They threaded that wire ring after ring, following the program step by step. | needle passed through cores, positions set from the program tape — righto.com (above) | "If a wire passed through a particular core, a one would be read" (rope built from the program tape) — https://www.nasa.gov/wp-content/uploads/static/history/computers/Ch2-5.html | yes (reviewer: minor, weavers guided by a tape-driven machine; kept) |
| 5 | Finishing it took months. | "Wiring of the core rope was a tedious process that took about 8 weeks." — righto.com | programs released to manufacturer at launch minus 8 months, ropes completed at launch minus 4 months — https://www.nasa.gov/wp-content/uploads/static/history/computers/Ch2-6.html | yes (≈2 months) |
| 6 | Once woven, the program was physically locked in. No crash could ever erase it, and no update could change it. | "the data stored in it were unchangeable once it left the factory" — NASA Ch2-5 | "data was permanently stored in the core rope" — righto.com | yes |
| 7a | Its whole program fit in about seventy-two kilobytes | "Fixed memory leapt to 24K and then finally to 36K words" — NASA Ch2-5 | 36,864 words of fixed rope memory — righto.com | yes (36,864 × 16 bit = 73,728 B ≈ 72 KB) |
| 7b | with just four kilobytes of working memory | "erasable memory had a final configuration of 2K words" — NASA Ch2-5 | "2 kilowords of erasable memory" (2048 words) — righto.com | yes (2048 × 16 bit = 4,096 B) |
| 7c | around two million times less than a typical phone | "Global average smartphone DRAM reached 8.4GB in December 2025" — https://counterpointresearch.com/jp/insights/Global-Smartphone-Average-DRAM-Hits-Record-8.4GB-in-2025 | "Apple's average smartphone DRAM reached almost 10GB in December 2025" — https://www.mactech.com/2026/02/26/apples-average-smartphone-dram-reached-almost-10gb-in-december-2025-marking-an-annual-increase-of-2-2gb/ | yes (8.4e9/4096 ≈ 2.05 M; 8 GiB/4 KiB = 2,097,152) |
| 8 | helped land astronauts on the Moon six times, starting with Apollo 11 in July 1969 | "Six of the missions (Apollos 11, 12, 14, 15, 16, and 17) achieved this goal." / "Landed on Moon 20 July 1969" — https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo.html | "From 1969 to 1972, a total of 6 spacecraft carrying 12 astronauts landed" / "20 July 1969 … Apollo 11" — https://www.planetary.org/space-missions/apollo | yes |
| 9 | Through a ring meant one. Around it meant zero. | "a 1 bit was stored by threading a wire through a core, while the wire bypassed the core for a 0 bit" — righto.com | "If a wire passed through the core it sensed a binary one, and if the wire bypassed the core, a binary zero." — airandspace.si.edu | yes |
| 10 | So those weavers couldn't afford a single slip | one wrong threading flips a bit; unchangeable after leaving the factory — NASA Ch2-5 | righto.com | yes |

shareable: none marked (no share ask in script; share_ask = caption).

## Independent review (agent, 3/12)
- Must-fix: sentence 7 tied the woven code to the 4 KB working memory; the rope was the ~72 KB fixed memory. Fixed: "Its whole program fit in about seventy-two kilobytes, with just four kilobytes of working memory, …".
- Minor (kept): s4 the weavers were guided by a tape-driven machine; s5 "months" defensible (≈8 weeks).
- No open points.
