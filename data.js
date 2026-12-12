// GENERATED FILE: data.js is built by tools/build.py from worlds/*.json + src/data.template.js. Do not edit it by hand.
// ─────────────────────────────────────────────────────────────
// CouplesAI Portrait Generator — DATA FILE
// Edit this file to add worlds, update tensions, tweak wardrobe.
//
// Structure:
//   WORLDS               — 35 world objects (id, name, sub, color,
//                          tensions[20], locs[50+], poses[50+],
//                          looks[50+], affinities{})
//   ERAS                 — Era filter pills
//   CONNECTORS           — World-specific connector words
//   TEMPLATES            — 5 rewrite variant functions
//   MOOD_WORLDS_LIGHTING_AI — Worlds that auto-set lighting to AI
//   LIGHTING_OPTIONS     — Lighting dropdown values
//   SHOT_OPTIONS         — Shot type dropdown values
//   RATIOS               — Aspect ratio options
//   SUBJECTS             — Solo / Couple / Group options
//   SOLO_POSES           — Pose list when Solo is selected
//   GROUP_POSES          — Pose list when Group is selected
//   TENSION_TRANSLATIONS — Maps tension keys to cinematic phrases
//
// To add a world: append a new object to WORLDS following the
// same schema, add its tensions to TENSION_TRANSLATIONS, and
// add a connector pool to CONNECTORS.
// ─────────────────────────────────────────────────────────────

const WORLDS = [
  {
    "id": "romance",
    "name": "THE ROMANCE",
    "sub": "Sparks, Slow Dances & Stolen Kisses",
    "color": "#8b1a4a",
    "tensions": [
      "spark vs. slow burn",
      "first look vs. last dance",
      "bold vs. tender",
      "playful vs. passionate",
      "the almost vs. the finally",
      "chasing vs. catching",
      "daring vs. dreamy",
      "the plan vs. the spark",
      "fire vs. tenderness",
      "champagne vs. rain",
      "you vs. the whole city",
      "love vs. luck",
      "adventure vs. comfort",
      "what if vs. what is",
      "dance vs. kiss"
    ],
    "affinities": {
      "spark vs. slow burn": {
        "locs": [
          "rain-soaked street night neon reflections",
          "alleyway rain single lamp",
          "Paris street rain autumn night"
        ],
        "poses": [
          "both running through the rain, laughing, sharing one coat",
          "one twirling the other under the neon, both soaked and beaming",
          "both kissing under the glow, rain falling around them"
        ],
        "looks": [
          "leather jacket and slip dress each",
          "long coats and glistening hair each",
          "bright raincoats over evening wear each"
        ]
      },
      "first look vs. last dance": {
        "locs": [
          "night train compartment moving",
          "jazz club late night last song",
          "night market closing stalls"
        ],
        "poses": [
          "both leaning out of a train window, hair streaming",
          "both dancing close to the last song, eyes locked",
          "both sharing a toffee apple, laughing"
        ],
        "looks": [
          "vintage dramatic outfit each",
          "leather jacket and knit scarf each",
          "simple dark clothes, stylish each"
        ]
      },
      "bold vs. tender": {
        "locs": [
          "lighthouse edge storm approaching",
          "cliff edge storm sea below",
          "summer thunderstorm porch lit"
        ],
        "poses": [
          "both facing the wind, hands clasped, exhilarated",
          "both kissing as the storm rolls in",
          "both dancing barefoot in the rain on the porch"
        ],
        "looks": [
          "wind-whipped coats each",
          "white shirts soaked, hair blown each",
          "long dark coats each"
        ]
      },
      "playful vs. passionate": {
        "locs": [
          "fire escape night city below",
          "rooftop pool city lights reflection midnight",
          "car park top level night city view"
        ],
        "poses": [
          "both slow dancing, the lights spread out behind them",
          "both leaning together on the edge, toasting the skyline",
          "one resting a head on the other's shoulder, both smiling"
        ],
        "looks": [
          "evening wear under oversized coats each",
          "dark dresses and tailored jackets each",
          "silk shirts and leather jackets each"
        ]
      },
      "the almost vs. the finally": {
        "locs": [
          "empty restaurant after closing one candle",
          "library closed after hours one lamp",
          "museum closed after hours one guard lamp"
        ],
        "poses": [
          "both slow dancing, no music needed",
          "one reading aloud, the other grinning at the voice",
          "both sitting close, sharing one dessert and two spoons"
        ],
        "looks": [
          "formal evening clothes, bow tie undone each",
          "vintage dress and tuxedo each",
          "dark elegant coat over evening wear each"
        ]
      },
      "chasing vs. catching": {
        "locs": [
          "phone box rain night neon",
          "bridge night fog below",
          "rain-soaked street night neon reflections"
        ],
        "poses": [
          "one twirling the other under the neon, both soaked and beaming",
          "both kissing under the glow, rain falling around them",
          "both splashing through puddles, hand in hand"
        ],
        "looks": [
          "long coats and glistening hair each",
          "bright raincoats over evening wear each",
          "leather jacket and slip dress each"
        ]
      },
      "daring vs. dreamy": {
        "locs": [
          "Vespa ride on a cobbled square at dusk",
          "moonlit fountain in a Rome piazza",
          "balcony over a Venetian canal"
        ],
        "poses": [
          "both on a Vespa, one holding on tight, laughing",
          "both tossing coins into the fountain, grinning",
          "both dancing a tango, faces inches apart"
        ],
        "looks": [
          "linen shirts and silk scarves each",
          "summer dresses and tailored shirts each",
          "chic black tango outfits each"
        ]
      },
      "the plan vs. the spark": {
        "locs": [
          "theatre wings backstage curtain",
          "grand ballroom, chandelier still lit",
          "empty cinema, last showing"
        ],
        "poses": [
          "one reading aloud, the other grinning at the voice",
          "both sitting close, sharing one dessert and two spoons",
          "both sneaking a kiss behind the curtain"
        ],
        "looks": [
          "vintage dress and tuxedo each",
          "dark elegant coat over evening wear each",
          "formal evening clothes, bow tie undone each"
        ]
      },
      "fire vs. tenderness": {
        "locs": [
          "midnight garden with moonlit statues",
          "lighthouse edge storm approaching",
          "cliff edge storm sea below"
        ],
        "poses": [
          "both kissing as the storm rolls in",
          "both dancing barefoot in the rain on the porch",
          "both laughing, hair whipped, coats billowing"
        ],
        "looks": [
          "white shirts soaked, hair blown each",
          "long dark coats each",
          "wind-whipped coats each"
        ]
      },
      "champagne vs. rain": {
        "locs": [
          "rooftop water tower night city",
          "rooftop city edge at midnight",
          "champagne bar on a rooftop terrace"
        ],
        "poses": [
          "both leaning together on the edge, toasting the skyline",
          "one resting a head on the other's shoulder, both smiling",
          "both laughing, mid-spin, coats flying"
        ],
        "looks": [
          "dark dresses and tailored jackets each",
          "silk shirts and leather jackets each",
          "evening wear under oversized coats each"
        ]
      },
      "you vs. the whole city": {
        "locs": [
          "fire escape night city below",
          "rooftop pool city lights reflection midnight",
          "car park top level night city view"
        ],
        "poses": [
          "one resting a head on the other's shoulder, both smiling",
          "both laughing, mid-spin, coats flying",
          "both slow dancing, the lights spread out behind them"
        ],
        "looks": [
          "silk shirts and leather jackets each",
          "evening wear under oversized coats each",
          "dark dresses and tailored jackets each"
        ]
      },
      "love vs. luck": {
        "locs": [
          "tango floor in a candlelit cellar club",
          "Vespa ride on a cobbled square at dusk",
          "moonlit fountain in a Rome piazza"
        ],
        "poses": [
          "both tossing coins into the fountain, grinning",
          "both dancing a tango, faces inches apart",
          "one serenading from the balcony, the other swooning delightedly"
        ],
        "looks": [
          "summer dresses and tailored shirts each",
          "chic black tango outfits each",
          "linen shirts and silk scarves each"
        ]
      },
      "adventure vs. comfort": {
        "locs": [
          "hotel corridor single light night",
          "hotel room, morning light, rumpled sheets",
          "hotel balcony at sunrise with croissants"
        ],
        "poses": [
          "both tangled in the sheets, laughing over breakfast",
          "one feeding the other a strawberry, both smiling",
          "both leaning on the balcony, wrapped in robes, sipping coffee"
        ],
        "looks": [
          "silk robe and rumpled shirt each",
          "white shirts and bare feet each",
          "cosy knit and silk pyjamas each"
        ]
      },
      "what if vs. what is": {
        "locs": [
          "swimming pool at night, lit from below",
          "empty restaurant after closing one candle",
          "library closed after hours one lamp"
        ],
        "poses": [
          "both sitting close, sharing one dessert and two spoons",
          "both sneaking a kiss behind the curtain",
          "both slow dancing, no music needed"
        ],
        "looks": [
          "dark elegant coat over evening wear each",
          "formal evening clothes, bow tie undone each",
          "vintage dress and tuxedo each"
        ]
      },
      "dance vs. kiss": {
        "locs": [
          "train platform at golden hour",
          "boardwalk fairy lights at night",
          "night train compartment moving"
        ],
        "poses": [
          "both dancing close to the last song, eyes locked",
          "both sharing a toffee apple, laughing",
          "one pulling the other into a kiss between the stalls"
        ],
        "looks": [
          "leather jacket and knit scarf each",
          "simple dark clothes, stylish each",
          "vintage dramatic outfit each"
        ]
      }
    },
    "locs": [
      "rain-soaked street night neon reflections",
      "alleyway rain single lamp",
      "Paris street rain autumn night",
      "phone box rain night neon",
      "bridge night fog below",
      "fire escape night city below",
      "rooftop pool city lights reflection midnight",
      "car park top level night city view",
      "rooftop water tower night city",
      "rooftop city edge at midnight",
      "champagne bar on a rooftop terrace",
      "empty restaurant after closing one candle",
      "library closed after hours one lamp",
      "museum closed after hours one guard lamp",
      "theatre wings backstage curtain",
      "grand ballroom, chandelier still lit",
      "empty cinema, last showing",
      "swimming pool at night, lit from below",
      "hotel corridor single light night",
      "hotel room, morning light, rumpled sheets",
      "hotel balcony at sunrise with croissants",
      "lighthouse edge storm approaching",
      "cliff edge storm sea below",
      "summer thunderstorm porch lit",
      "midnight garden with moonlit statues",
      "night train compartment moving",
      "jazz club late night last song",
      "night market closing stalls",
      "train platform at golden hour",
      "boardwalk fairy lights at night",
      "Vespa ride on a cobbled square at dusk",
      "moonlit fountain in a Rome piazza",
      "balcony over a Venetian canal",
      "tango floor in a candlelit cellar club"
    ],
    "poses": [
      "both running through the rain, laughing, sharing one coat",
      "one twirling the other under the neon, both soaked and beaming",
      "both kissing under the glow, rain falling around them",
      "both splashing through puddles, hand in hand",
      "both slow dancing, the lights spread out behind them",
      "both leaning together on the edge, toasting the skyline",
      "one resting a head on the other's shoulder, both smiling",
      "both laughing, mid-spin, coats flying",
      "both slow dancing, no music needed",
      "one reading aloud, the other grinning at the voice",
      "both sitting close, sharing one dessert and two spoons",
      "both sneaking a kiss behind the curtain",
      "both tangled in the sheets, laughing over breakfast",
      "one feeding the other a strawberry, both smiling",
      "both leaning on the balcony, wrapped in robes, sipping coffee",
      "both dancing in the corridor, shoes in their hands",
      "both facing the wind, hands clasped, exhilarated",
      "both kissing as the storm rolls in",
      "both dancing barefoot in the rain on the porch",
      "both laughing, hair whipped, coats billowing",
      "both leaning out of a train window, hair streaming",
      "both dancing close to the last song, eyes locked",
      "both sharing a toffee apple, laughing",
      "one pulling the other into a kiss between the stalls",
      "both on a Vespa, one holding on tight, laughing",
      "both tossing coins into the fountain, grinning",
      "both dancing a tango, faces inches apart",
      "one serenading from the balcony, the other swooning delightedly"
    ],
    "looks": [
      "leather jacket and slip dress each",
      "long coats and glistening hair each",
      "bright raincoats over evening wear each",
      "evening wear under oversized coats each",
      "dark dresses and tailored jackets each",
      "silk shirts and leather jackets each",
      "formal evening clothes, bow tie undone each",
      "vintage dress and tuxedo each",
      "dark elegant coat over evening wear each",
      "silk robe and rumpled shirt each",
      "white shirts and bare feet each",
      "cosy knit and silk pyjamas each",
      "wind-whipped coats each",
      "white shirts soaked, hair blown each",
      "long dark coats each",
      "vintage dramatic outfit each",
      "leather jacket and knit scarf each",
      "simple dark clothes, stylish each",
      "linen shirts and silk scarves each",
      "summer dresses and tailored shirts each",
      "chic black tango outfits each"
    ],
    "promptSuffix": "Colour grade: rich saturated cinematic colour: neon reflections, warm lamplight, blue-hour glow."
  },
  {
    "id": "mystery",
    "name": "THE MYSTERY",
    "sub": "Shadows, Suspense & Noir",
    "color": "#5a3a5a",
    "tensions": [
      "stalker vs. sleuth",
      "known vs. hidden",
      "calm vs. chills",
      "safe vs. exposed",
      "alone vs. watched",
      "escape vs. cornered",
      "truth vs. illusion",
      "silence vs. shriek",
      "light vs. shadow",
      "real vs. imagined",
      "found vs. lost",
      "still vs. fleeing",
      "door vs. threshold",
      "clue vs. cul-de-sac",
      "breath vs. held breath",
      "footstep vs. silence",
      "face vs. mask",
      "memory vs. forgetting",
      "reflection vs. self",
      "ending vs. cliffhanger"
    ],
    "locs": [
      "a tiled corridor of an abandoned asylum",
      "a derelict carnival midway",
      "lighthouse keeper's cottage at night",
      "the exterior of a ruined manor house",
      "a fog-covered graveyard path",
      "the edge of a reservoir above a drowned village",
      "a stone church crypt entrance",
      "an overgrown sanatorium courtyard",
      "a creaking corridor in a haunted B&B",
      "a corridor of peeling paint in an old institution",
      "an abandoned school classroom",
      "an empty hospital corridor at night",
      "a fog-bound forest path that seems to have no end",
      "an empty motel parking lot at night",
      "underground tunnel bricked-up end",
      "the centre of an estate maze",
      "a locked, overgrown walled garden",
      "a forest clearing with a numbers station",
      "the ordinary-looking exterior of a hidden compound",
      "a dark Victorian factory floor",
      "a basement flooded ankle-deep",
      "candlelit cellar steps",
      "a secret passage behind a bookcase",
      "a locked library at night, a window ajar",
      "the inside of an old clock tower",
      "a photography darkroom bathed in red light",
      "an empty radio station at night",
      "an old newspaper print room with a clattering rotary press",
      "museum after hours case lit",
      "an archive basement of endless boxes",
      "attic trapdoor looking down",
      "country house library fire out",
      "speakeasy behind bookcase",
      "a dim police evidence room",
      "a detective agency door with frosted glass",
      "a private eye's office desk",
      "a smoke-filled bar where information changes hands",
      "a dockside warehouse meeting",
      "an industrial estate unit door",
      "a locked room with a chalk diagram on the floor",
      "crime scene before police arrive",
      "a film noir street lamp in the rain",
      "a 1940s diner counter at night",
      "the back-room door of a jazz club",
      "a whodunit manor hall under a chandelier",
      "an old hotel corridor at 3am",
      "an empty village pub late at night",
      "a creaking balcony in an empty theatre",
      "grand staircase under a portrait whose eyes seem to follow",
      "ballroom of covered furniture and one lit chandelier"
    ],
    "poses": [
      "both creeping forward, lantern held high, jaws set",
      "both frozen mid-step, listening hard, eyes scanning the dark",
      "both pressed against the wall as a shadow slides past, breath held",
      "both stopping short as something moves in the shadows, chins up",
      "one pushing a creaking door open, the other raising a candle behind",
      "both striding through the fog, coats swirling, eyes ahead",
      "both stopping at a locked gate, an old key raised",
      "both running hand in hand through the trees, torch beam bouncing",
      "both hiding behind a tree as a figure passes, eyes bright",
      "both silhouetted against a searchlight, motionless",
      "both pushing a hidden panel open, lantern raised",
      "one picking a lock, the other watching the corridor",
      "both leaning over an old map in torchlight, heads together",
      "both holding their breath at a keyhole, listening hard",
      "both crouched over a trapdoor, faces lit from below",
      "both lighting a match in the dark, eyes alight",
      "both leaning over a desk lit by a single lamp, studying a photograph",
      "one pointing at the evidence, the other photographing it",
      "both stepping out of the rain into a doorway, collars up, cool and watchful",
      "both reading a note by the glow of a match",
      "both walking slowly down the wet street, shadows long, coats swirling",
      "both studying a board of clues joined by red string",
      "both descending the staircase, a hand on the banister, eyes sharp",
      "both standing before a portrait, heads tilted, suspicious",
      "both listening at a door, a finger to their lips",
      "both tiptoeing across the dusty floor, footsteps echoing",
      "both confronting the figure in the doorway together, resolute"
    ],
    "looks": [
      "long black coats and leather gloves each",
      "gothic high-collared coats in black velvet each",
      "rain-slicked oilskin and wool scarves each",
      "dark layered Victorian-inspired travel coats each",
      "trench coats belted tight, collars up each",
      "mud-streaked boots and dark waxed jackets each",
      "hooded raincoats and wool scarves each",
      "scholarly dark coats and fingerless gloves each",
      "tweed jackets with turned-up collars each",
      "black turtlenecks and long coats each",
      "1940s suits and fedoras each",
      "trench coat, fedora and a flash of lipstick red each",
      "noir period suit and dress under long coats each",
      "evening dress under a heavy overcoat each",
      "dark tailored suits with silk scarves each",
      "formal black velvet and pearls each"
    ],
    "affinities": {
      "stalker vs. sleuth": {
        "locs": [
          "a fog-bound forest path that seems to have no end",
          "an empty motel parking lot at night",
          "underground tunnel bricked-up end"
        ],
        "poses": [
          "both striding through the fog, coats swirling, eyes ahead",
          "both stopping at a locked gate, an old key raised",
          "both running hand in hand through the trees, torch beam bouncing"
        ],
        "looks": [
          "trench coats belted tight, collars up each",
          "mud-streaked boots and dark waxed jackets each",
          "hooded raincoats and wool scarves each"
        ]
      },
      "known vs. hidden": {
        "locs": [
          "candlelit cellar steps",
          "a secret passage behind a bookcase",
          "a locked library at night, a window ajar"
        ],
        "poses": [
          "both pushing a hidden panel open, lantern raised",
          "one picking a lock, the other watching the corridor",
          "both leaning over an old map in torchlight, heads together"
        ],
        "looks": [
          "scholarly dark coats and fingerless gloves each",
          "tweed jackets with turned-up collars each",
          "black turtlenecks and long coats each"
        ]
      },
      "calm vs. chills": {
        "locs": [
          "a tiled corridor of an abandoned asylum",
          "a derelict carnival midway",
          "lighthouse keeper's cottage at night"
        ],
        "poses": [
          "both creeping forward, lantern held high, jaws set",
          "both frozen mid-step, listening hard, eyes scanning the dark",
          "both pressed against the wall as a shadow slides past, breath held"
        ],
        "looks": [
          "long black coats and leather gloves each",
          "gothic high-collared coats in black velvet each",
          "rain-slicked oilskin and wool scarves each"
        ]
      },
      "safe vs. exposed": {
        "locs": [
          "the centre of an estate maze",
          "a locked, overgrown walled garden",
          "a forest clearing with a numbers station"
        ],
        "poses": [
          "both stopping at a locked gate, an old key raised",
          "both running hand in hand through the trees, torch beam bouncing",
          "both hiding behind a tree as a figure passes, eyes bright"
        ],
        "looks": [
          "mud-streaked boots and dark waxed jackets each",
          "hooded raincoats and wool scarves each",
          "trench coats belted tight, collars up each"
        ]
      },
      "alone vs. watched": {
        "locs": [
          "the exterior of a ruined manor house",
          "a fog-covered graveyard path",
          "the edge of a reservoir above a drowned village"
        ],
        "poses": [
          "both frozen mid-step, listening hard, eyes scanning the dark",
          "both pressed against the wall as a shadow slides past, breath held",
          "both stopping short as something moves in the shadows, chins up"
        ],
        "looks": [
          "gothic high-collared coats in black velvet each",
          "rain-slicked oilskin and wool scarves each",
          "dark layered Victorian-inspired travel coats each"
        ]
      },
      "escape vs. cornered": {
        "locs": [
          "the ordinary-looking exterior of a hidden compound",
          "a dark Victorian factory floor",
          "a basement flooded ankle-deep"
        ],
        "poses": [
          "both running hand in hand through the trees, torch beam bouncing",
          "both hiding behind a tree as a figure passes, eyes bright",
          "both silhouetted against a searchlight, motionless"
        ],
        "looks": [
          "hooded raincoats and wool scarves each",
          "trench coats belted tight, collars up each",
          "mud-streaked boots and dark waxed jackets each"
        ]
      },
      "truth vs. illusion": {
        "locs": [
          "the inside of an old clock tower",
          "a photography darkroom bathed in red light",
          "an empty radio station at night"
        ],
        "poses": [
          "one picking a lock, the other watching the corridor",
          "both leaning over an old map in torchlight, heads together",
          "both holding their breath at a keyhole, listening hard"
        ],
        "looks": [
          "tweed jackets with turned-up collars each",
          "black turtlenecks and long coats each",
          "scholarly dark coats and fingerless gloves each"
        ]
      },
      "silence vs. shriek": {
        "locs": [
          "a stone church crypt entrance",
          "an overgrown sanatorium courtyard",
          "a creaking corridor in a haunted B&B"
        ],
        "poses": [
          "both pressed against the wall as a shadow slides past, breath held",
          "both stopping short as something moves in the shadows, chins up",
          "one pushing a creaking door open, the other raising a candle behind"
        ],
        "looks": [
          "rain-slicked oilskin and wool scarves each",
          "dark layered Victorian-inspired travel coats each",
          "long black coats and leather gloves each"
        ]
      },
      "light vs. shadow": {
        "locs": [
          "a dim police evidence room",
          "a detective agency door with frosted glass",
          "a private eye's office desk"
        ],
        "poses": [
          "both leaning over a desk lit by a single lamp, studying a photograph",
          "one pointing at the evidence, the other photographing it",
          "both stepping out of the rain into a doorway, collars up, cool and watchful"
        ],
        "looks": [
          "1940s suits and fedoras each",
          "trench coat, fedora and a flash of lipstick red each",
          "noir period suit and dress under long coats each"
        ]
      },
      "real vs. imagined": {
        "locs": [
          "a corridor of peeling paint in an old institution",
          "an abandoned school classroom",
          "an empty hospital corridor at night"
        ],
        "poses": [
          "both stopping short as something moves in the shadows, chins up",
          "one pushing a creaking door open, the other raising a candle behind",
          "both creeping forward, lantern held high, jaws set"
        ],
        "looks": [
          "dark layered Victorian-inspired travel coats each",
          "long black coats and leather gloves each",
          "gothic high-collared coats in black velvet each"
        ]
      },
      "found vs. lost": {
        "locs": [
          "a whodunit manor hall under a chandelier",
          "an old hotel corridor at 3am",
          "an empty village pub late at night"
        ],
        "poses": [
          "both descending the staircase, a hand on the banister, eyes sharp",
          "both standing before a portrait, heads tilted, suspicious",
          "both listening at a door, a finger to their lips"
        ],
        "looks": [
          "evening dress under a heavy overcoat each",
          "dark tailored suits with silk scarves each",
          "formal black velvet and pearls each"
        ]
      },
      "still vs. fleeing": {
        "locs": [
          "a creaking balcony in an empty theatre",
          "grand staircase under a portrait whose eyes seem to follow",
          "ballroom of covered furniture and one lit chandelier"
        ],
        "poses": [
          "both standing before a portrait, heads tilted, suspicious",
          "both listening at a door, a finger to their lips",
          "both tiptoeing across the dusty floor, footsteps echoing"
        ],
        "looks": [
          "dark tailored suits with silk scarves each",
          "formal black velvet and pearls each",
          "evening dress under a heavy overcoat each"
        ]
      },
      "door vs. threshold": {
        "locs": [
          "an old newspaper print room with a clattering rotary press",
          "museum after hours case lit",
          "an archive basement of endless boxes"
        ],
        "poses": [
          "both leaning over an old map in torchlight, heads together",
          "both holding their breath at a keyhole, listening hard",
          "both crouched over a trapdoor, faces lit from below"
        ],
        "looks": [
          "black turtlenecks and long coats each",
          "scholarly dark coats and fingerless gloves each",
          "tweed jackets with turned-up collars each"
        ]
      },
      "clue vs. cul-de-sac": {
        "locs": [
          "a smoke-filled bar where information changes hands",
          "a dockside warehouse meeting",
          "an industrial estate unit door"
        ],
        "poses": [
          "one pointing at the evidence, the other photographing it",
          "both stepping out of the rain into a doorway, collars up, cool and watchful",
          "both reading a note by the glow of a match"
        ],
        "looks": [
          "trench coat, fedora and a flash of lipstick red each",
          "noir period suit and dress under long coats each",
          "1940s suits and fedoras each"
        ]
      },
      "breath vs. held breath": {
        "locs": [
          "a whodunit manor hall under a chandelier",
          "an old hotel corridor at 3am",
          "an empty village pub late at night"
        ],
        "poses": [
          "both listening at a door, a finger to their lips",
          "both tiptoeing across the dusty floor, footsteps echoing",
          "both confronting the figure in the doorway together, resolute"
        ],
        "looks": [
          "formal black velvet and pearls each",
          "evening dress under a heavy overcoat each",
          "dark tailored suits with silk scarves each"
        ]
      },
      "footstep vs. silence": {
        "locs": [
          "a tiled corridor of an abandoned asylum",
          "a derelict carnival midway",
          "lighthouse keeper's cottage at night"
        ],
        "poses": [
          "one pushing a creaking door open, the other raising a candle behind",
          "both creeping forward, lantern held high, jaws set",
          "both frozen mid-step, listening hard, eyes scanning the dark"
        ],
        "looks": [
          "long black coats and leather gloves each",
          "gothic high-collared coats in black velvet each",
          "rain-slicked oilskin and wool scarves each"
        ]
      },
      "face vs. mask": {
        "locs": [
          "a locked room with a chalk diagram on the floor",
          "crime scene before police arrive",
          "a film noir street lamp in the rain"
        ],
        "poses": [
          "both stepping out of the rain into a doorway, collars up, cool and watchful",
          "both reading a note by the glow of a match",
          "both walking slowly down the wet street, shadows long, coats swirling"
        ],
        "looks": [
          "noir period suit and dress under long coats each",
          "1940s suits and fedoras each",
          "trench coat, fedora and a flash of lipstick red each"
        ]
      },
      "memory vs. forgetting": {
        "locs": [
          "attic trapdoor looking down",
          "country house library fire out",
          "speakeasy behind bookcase"
        ],
        "poses": [
          "both holding their breath at a keyhole, listening hard",
          "both crouched over a trapdoor, faces lit from below",
          "both lighting a match in the dark, eyes alight"
        ],
        "looks": [
          "scholarly dark coats and fingerless gloves each",
          "tweed jackets with turned-up collars each",
          "black turtlenecks and long coats each"
        ]
      },
      "reflection vs. self": {
        "locs": [
          "a creaking balcony in an empty theatre",
          "grand staircase under a portrait whose eyes seem to follow",
          "ballroom of covered furniture and one lit chandelier"
        ],
        "poses": [
          "both tiptoeing across the dusty floor, footsteps echoing",
          "both confronting the figure in the doorway together, resolute",
          "both descending the staircase, a hand on the banister, eyes sharp"
        ],
        "looks": [
          "evening dress under a heavy overcoat each",
          "dark tailored suits with silk scarves each",
          "formal black velvet and pearls each"
        ]
      },
      "ending vs. cliffhanger": {
        "locs": [
          "a 1940s diner counter at night",
          "the back-room door of a jazz club",
          "a dim police evidence room"
        ],
        "poses": [
          "both reading a note by the glow of a match",
          "both walking slowly down the wet street, shadows long, coats swirling",
          "both studying a board of clues joined by red string"
        ],
        "looks": [
          "1940s suits and fedoras each",
          "trench coat, fedora and a flash of lipstick red each",
          "noir period suit and dress under long coats each"
        ]
      }
    },
    "promptPrefix": "Cinematic noir photograph, film grain, deep shadows, high contrast chiaroscuro lighting, atmosphere of unease or suspense — ",
    "promptSuffix": "Render with film noir visual language: deep blacks, practical light sources, fog or haze where appropriate, shadows that obscure as much as they reveal. The mood should feel like a still from a psychological thriller.",
    "variantDirectives": [
      "Wide noir frame, the figures small among shadows and architecture: ",
      "Full-length frame in deep shadow, posture and gesture carry the suspense: ",
      "Tight close-up half in shadow, faces fill the frame: ",
      "One hard light source, near-black frame, stark and minimal: ",
      "The fog-bound setting dominates the frame, the figures secondary: ",
      "Coats, hats and costume take centre stage, the figures framed to show them: "
    ]
  },
  {
    "id": "wedding",
    "name": "THE WEDDING",
    "sub": "The Vow, the Risk & the Moment Before",
    "color": "#a0785a",
    "tensions": [
      "the elopement vs. the ceremony",
      "the wrong person vs. the right moment",
      "the vow vs. the dance floor",
      "together vs. everyone watching",
      "the dress vs. the marriage",
      "love vs. confetti",
      "the moment before vs. the moment after",
      "the arranged vs. the chosen",
      "the second wedding vs. the first",
      "the almost vs. the finally"
    ],
    "affinities": {
      "the elopement vs. the ceremony": {
        "locs": [
          "city hall steps on a simple elopement morning",
          "courthouse simple just the two civil",
          "a registry office queue on a practical morning"
        ],
        "poses": [
          "both laughing on the steps, confetti in their hair",
          "one holding the other's hand, signing the register",
          "both running down the steps, shoes in hand"
        ],
        "looks": [
          "simple cream dress and plain suit each",
          "short white dress and tailored jacket each",
          "smart casual best clothes each"
        ]
      },
      "the wrong person vs. the right moment": {
        "locs": [
          "a kitsch neon Las Vegas wedding chapel at night",
          "an outdoor summer festival wedding"
        ],
        "poses": [
          "both striking a ridiculous pose, arms wide",
          "both kissing beneath the glow, veil flying",
          "both dancing mid-song, grinning at the camera"
        ],
        "looks": [
          "sequined dress and rhinestone suit each",
          "bright costume bridal outfit and sparkling tuxedo each",
          "outrageous themed outfits each"
        ]
      },
      "the vow vs. the dance floor": {
        "locs": [
          "a church aisle for a formal procession",
          "chapel of ease rural small ceremony",
          "a grand stately home, formal and traditional"
        ],
        "poses": [
          "both standing hand in hand, looking ahead",
          "one lifting the veil as the other smiles",
          "both exchanging rings, eyes locked"
        ],
        "looks": [
          "full white gown and morning suit each",
          "long veil and dark suit each",
          "formal dress and long coat each"
        ]
      },
      "together vs. everyone watching": {
        "locs": [
          "a marquee reception with evening dancing",
          "a reception hall emptied after the guests have gone",
          "hotel suite morning after soft light"
        ],
        "poses": [
          "both dancing slowly, foreheads together, eyes closed",
          "both slipping out for a quiet moment, shoes off",
          "one resting a head on the other's shoulder, tired and happy"
        ],
        "looks": [
          "rumpled wedding dress and loosened tie each",
          "evening dress and shirtsleeves each",
          "half-undone formal wear each"
        ]
      },
      "the dress vs. the marriage": {
        "locs": [
          "cliffside elopement two and officiant sunset",
          "a barefoot beach ceremony at sunset",
          "a ceremony on a dramatic Scottish highland estate"
        ],
        "poses": [
          "both facing each other, hands joined, wind in their clothes",
          "both barefoot, forehead to forehead",
          "both kissing as the sun goes down"
        ],
        "looks": [
          "flowing white dress and linen suit each",
          "simple slip dress and rolled-up trousers each",
          "wind-whipped veil and loosened tie each"
        ]
      },
      "love vs. confetti": {
        "locs": [
          "an elaborate wedding ceremony beneath a mandap",
          "a vibrant Mexican civil wedding"
        ],
        "poses": [
          "both seated side by side, heads bowed in ritual",
          "both circling together, garlands around their necks",
          "both smiling through the ritual, hands joined"
        ],
        "looks": [
          "richly embroidered red outfit each",
          "gold-trimmed formal dress and long embroidered coat each",
          "bright traditional wedding costume each"
        ]
      },
      "the moment before vs. the moment after": {
        "locs": [
          "a botanical greenhouse wedding ceremony",
          "a marquee reception with evening dancing",
          "a reception hall emptied after the guests have gone"
        ],
        "poses": [
          "both dancing slowly, foreheads together, eyes closed",
          "both slipping out for a quiet moment, shoes off",
          "one resting a head on the other's shoulder, tired and happy"
        ],
        "looks": [
          "rumpled wedding dress and loosened tie each",
          "evening dress and shirtsleeves each",
          "half-undone formal wear each"
        ]
      },
      "the arranged vs. the chosen": {
        "locs": [
          "a vibrant Mexican civil wedding",
          "an elaborate wedding ceremony beneath a mandap"
        ],
        "poses": [
          "both seated side by side, heads bowed in ritual",
          "both circling together, garlands around their necks",
          "both smiling through the ritual, hands joined"
        ],
        "looks": [
          "richly embroidered red outfit each",
          "gold-trimmed formal dress and long embroidered coat each",
          "bright traditional wedding costume each"
        ]
      },
      "the second wedding vs. the first": {
        "locs": [
          "an Italian villa wedding in the afternoon",
          "cliffside elopement two and officiant sunset",
          "a barefoot beach ceremony at sunset"
        ],
        "poses": [
          "both facing each other, hands joined, wind in their clothes",
          "both barefoot, forehead to forehead",
          "both kissing as the sun goes down"
        ],
        "looks": [
          "flowing white dress and linen suit each",
          "simple slip dress and rolled-up trousers each",
          "wind-whipped veil and loosened tie each"
        ]
      },
      "the almost vs. the finally": {
        "locs": [
          "a traditional wedding beneath a chuppah",
          "a church aisle for a formal procession",
          "chapel of ease rural small ceremony"
        ],
        "poses": [
          "both standing hand in hand, looking ahead",
          "one lifting the veil as the other smiles",
          "both exchanging rings, eyes locked"
        ],
        "looks": [
          "full white gown and morning suit each",
          "long veil and dark suit each",
          "formal dress and long coat each"
        ]
      }
    },
    "locs": [
      "city hall steps on a simple elopement morning",
      "courthouse simple just the two civil",
      "a registry office queue on a practical morning",
      "a Paris bridge in the rain, a spontaneous elopement",
      "a kitsch neon Las Vegas wedding chapel at night",
      "an outdoor summer festival wedding",
      "cliffside elopement two and officiant sunset",
      "a barefoot beach ceremony at sunset",
      "a ceremony on a dramatic Scottish highland estate",
      "an Italian villa wedding in the afternoon",
      "a church aisle for a formal procession",
      "chapel of ease rural small ceremony",
      "a grand stately home, formal and traditional",
      "a traditional wedding beneath a chuppah",
      "an elaborate wedding ceremony beneath a mandap",
      "a vibrant Mexican civil wedding",
      "a marquee reception with evening dancing",
      "a reception hall emptied after the guests have gone",
      "hotel suite morning after soft light",
      "a botanical greenhouse wedding ceremony"
    ],
    "poses": [
      "both laughing on the steps, confetti in their hair",
      "one holding the other's hand, signing the register",
      "both running down the steps, shoes in hand",
      "both striking a ridiculous pose, arms wide",
      "both kissing beneath the glow, veil flying",
      "both dancing mid-song, grinning at the camera",
      "both facing each other, hands joined, wind in their clothes",
      "both barefoot, forehead to forehead",
      "both kissing as the sun goes down",
      "both standing hand in hand, looking ahead",
      "one lifting the veil as the other smiles",
      "both exchanging rings, eyes locked",
      "both seated side by side, heads bowed in ritual",
      "both circling together, garlands around their necks",
      "both smiling through the ritual, hands joined",
      "both dancing slowly, foreheads together, eyes closed",
      "both slipping out for a quiet moment, shoes off",
      "one resting a head on the other's shoulder, tired and happy"
    ],
    "looks": [
      "simple cream dress and plain suit each",
      "short white dress and tailored jacket each",
      "smart casual best clothes each",
      "sequined dress and rhinestone suit each",
      "bright costume bridal outfit and sparkling tuxedo each",
      "outrageous themed outfits each",
      "flowing white dress and linen suit each",
      "simple slip dress and rolled-up trousers each",
      "wind-whipped veil and loosened tie each",
      "full white gown and morning suit each",
      "long veil and dark suit each",
      "formal dress and long coat each",
      "richly embroidered red outfit each",
      "gold-trimmed formal dress and long embroidered coat each",
      "bright traditional wedding costume each",
      "rumpled wedding dress and loosened tie each",
      "evening dress and shirtsleeves each",
      "half-undone formal wear each"
    ],
    "promptSuffix": "Colour grade: city hall morning light, Las Vegas neon night, cliffside golden hour, church formal candlelight."
  },
  {
    "id": "mountain",
    "name": "THE MOUNTAIN",
    "sub": "Scale & Survival",
    "color": "#7aaa5a",
    "tensions": [
      "small vs. immense",
      "summit vs. abyss",
      "endurance vs. surrender",
      "ascent vs. fall",
      "exposure vs. shelter",
      "push vs. stop",
      "cold vs. alive",
      "vertical vs. horizontal",
      "earned vs. given",
      "risk vs. reward",
      "altitude vs. body",
      "granite vs. human",
      "rope vs. void",
      "pace vs. fatigue",
      "loaded vs. free",
      "ally vs. self",
      "weather vs. will",
      "trail vs. off-trail",
      "gear vs. skin",
      "summit fever vs. reason"
    ],
    "locs": [
      "snowfield at dusk pink light",
      "glacier crevasse edge",
      "frozen waterfall ice wall",
      "narrow couloir ice",
      "snow cornice edge careful",
      "Alaska glacier terminus",
      "Mt Cook glacier New Zealand",
      "rock face midway pitch",
      "scree slope descent",
      "rocky summit cross",
      "talus slope scramble",
      "Dolomite rock tower base",
      "Patagonia spire mist",
      "Sierra Nevada granite dome",
      "Chamonix aiguille needle",
      "ridge at altitude blue sky above",
      "summit cairn wind-blown",
      "a ridgeline silhouette with valleys visible on either side",
      "Scottish highland ridge",
      "Philippine volcano caldera rim",
      "East African rift escarpment",
      "Urals ancient low ridge",
      "Appalachian bald summit",
      "Faroe plateau edge cliff",
      "alpine meadow wildflowers",
      "tree line edge looking up",
      "alpine lake reflection",
      "Swiss alpine meadow cowbell",
      "Rocky Mountain aspen grove autumn",
      "Norwegian fjord above",
      "Pyrenees pass stone refuge",
      "Japanese Alps cedar forest",
      "Taiwan high mountain fog",
      "Carpathian forest ridge",
      "Rockies moraine lake",
      "high camp tent door morning",
      "mountain hut exterior dawn",
      "cable car tower base",
      "lookout tower wooden stairs",
      "Himalayan base camp prayer flags",
      "Ben Nevis CIC hut below",
      "boulder field at sunrise",
      "New Zealand Southern Alps",
      "Andes condor sky above",
      "Atlas Mountains red earth",
      "Ethiopian Simien ridge",
      "Caucasus range ancient stone",
      "Iceland lava field above cloud"
    ],
    "poses": [
      "both roped together, picking their way across the white, breath steaming",
      "one belaying the other up the ice, axes swinging",
      "both lying back, arms wide, laughing at the sky",
      "both sliding down the slope, grinning, snow flying",
      "one hanging by one hand, the other grinning from the next hold",
      "both resting on a ledge, sharing a flask, legs dangling",
      "one checking the other's harness, both focused",
      "both scrambling hand over hand, chalk on their palms",
      "both striding into the wind, arms out for balance",
      "both standing at the edge, arms around each other, the world below",
      "one pointing out the route, the other holding the map",
      "both high-fiving, flushed and breathless",
      "both lying in the flowers, looking up at the clouds",
      "both walking hand in hand along the shore, boots in their hands",
      "both sharing a flask, leaning on a boulder",
      "both skipping stones, laughing at each splash",
      "both wrapped in one blanket, steaming mugs in hand",
      "one lighting the stove, the other pulling on boots",
      "both leaning on the door frame, watching the light change",
      "both sitting on the step, comparing blisters, laughing",
      "both tiny against the enormous peaks, hand in hand",
      "both resting on a rock, eyes on the horizon",
      "both cresting the pass, hair wild in the wind",
      "both sitting side by side, watching a bird of prey wheel overhead"
    ],
    "looks": [
      "down jackets and goggles each",
      "hard-shell jackets and helmets each",
      "insulated suit and mittens each",
      "climbing harness and chalk-bag each",
      "helmet and technical pants each",
      "sleeveless top and climbing trousers each",
      "windbreaker and trail pants each",
      "fleece and beanie each",
      "wool sweater and hiking trousers each",
      "light jacket and hiking trousers each",
      "plaid shirt and trail shoes each",
      "sun hat and linen shirt each",
      "wool jumper and beanie each",
      "down vest and thermal top each",
      "fleece and thick socks each",
      "expedition jackets and sun hats each",
      "wool poncho and sturdy boots each",
      "layered technical gear in bright colours each"
    ],
    "affinities": {
      "small vs. immense": {
        "locs": [
          "boulder field at sunrise",
          "New Zealand Southern Alps",
          "Andes condor sky above"
        ],
        "poses": [
          "both tiny against the enormous peaks, hand in hand",
          "both resting on a rock, eyes on the horizon",
          "both cresting the pass, hair wild in the wind"
        ],
        "looks": [
          "expedition jackets and sun hats each",
          "wool poncho and sturdy boots each",
          "layered technical gear in bright colours each"
        ]
      },
      "summit vs. abyss": {
        "locs": [
          "ridge at altitude blue sky above",
          "summit cairn wind-blown",
          "a ridgeline silhouette with valleys visible on either side"
        ],
        "poses": [
          "both striding into the wind, arms out for balance",
          "both standing at the edge, arms around each other, the world below",
          "one pointing out the route, the other holding the map"
        ],
        "looks": [
          "windbreaker and trail pants each",
          "fleece and beanie each",
          "wool sweater and hiking trousers each"
        ]
      },
      "endurance vs. surrender": {
        "locs": [
          "snowfield at dusk pink light",
          "glacier crevasse edge",
          "frozen waterfall ice wall"
        ],
        "poses": [
          "both roped together, picking their way across the white, breath steaming",
          "one belaying the other up the ice, axes swinging",
          "both lying back, arms wide, laughing at the sky"
        ],
        "looks": [
          "down jackets and goggles each",
          "hard-shell jackets and helmets each",
          "insulated suit and mittens each"
        ]
      },
      "ascent vs. fall": {
        "locs": [
          "rock face midway pitch",
          "scree slope descent",
          "rocky summit cross"
        ],
        "poses": [
          "one hanging by one hand, the other grinning from the next hold",
          "both resting on a ledge, sharing a flask, legs dangling",
          "one checking the other's harness, both focused"
        ],
        "looks": [
          "climbing harness and chalk-bag each",
          "helmet and technical pants each",
          "sleeveless top and climbing trousers each"
        ]
      },
      "exposure vs. shelter": {
        "locs": [
          "high camp tent door morning",
          "mountain hut exterior dawn",
          "cable car tower base"
        ],
        "poses": [
          "both wrapped in one blanket, steaming mugs in hand",
          "one lighting the stove, the other pulling on boots",
          "both leaning on the door frame, watching the light change"
        ],
        "looks": [
          "wool jumper and beanie each",
          "down vest and thermal top each",
          "fleece and thick socks each"
        ]
      },
      "push vs. stop": {
        "locs": [
          "Scottish highland ridge",
          "Philippine volcano caldera rim",
          "East African rift escarpment"
        ],
        "poses": [
          "both standing at the edge, arms around each other, the world below",
          "one pointing out the route, the other holding the map",
          "both high-fiving, flushed and breathless"
        ],
        "looks": [
          "fleece and beanie each",
          "wool sweater and hiking trousers each",
          "windbreaker and trail pants each"
        ]
      },
      "cold vs. alive": {
        "locs": [
          "narrow couloir ice",
          "snow cornice edge careful",
          "Alaska glacier terminus"
        ],
        "poses": [
          "one belaying the other up the ice, axes swinging",
          "both lying back, arms wide, laughing at the sky",
          "both sliding down the slope, grinning, snow flying"
        ],
        "looks": [
          "hard-shell jackets and helmets each",
          "insulated suit and mittens each",
          "down jackets and goggles each"
        ]
      },
      "vertical vs. horizontal": {
        "locs": [
          "talus slope scramble",
          "Dolomite rock tower base",
          "Patagonia spire mist"
        ],
        "poses": [
          "both resting on a ledge, sharing a flask, legs dangling",
          "one checking the other's harness, both focused",
          "both scrambling hand over hand, chalk on their palms"
        ],
        "looks": [
          "helmet and technical pants each",
          "sleeveless top and climbing trousers each",
          "climbing harness and chalk-bag each"
        ]
      },
      "earned vs. given": {
        "locs": [
          "alpine meadow wildflowers",
          "tree line edge looking up",
          "alpine lake reflection"
        ],
        "poses": [
          "both lying in the flowers, looking up at the clouds",
          "both walking hand in hand along the shore, boots in their hands",
          "both sharing a flask, leaning on a boulder"
        ],
        "looks": [
          "light jacket and hiking trousers each",
          "plaid shirt and trail shoes each",
          "sun hat and linen shirt each"
        ]
      },
      "risk vs. reward": {
        "locs": [
          "Sierra Nevada granite dome",
          "Chamonix aiguille needle",
          "rock face midway pitch"
        ],
        "poses": [
          "one checking the other's harness, both focused",
          "both scrambling hand over hand, chalk on their palms",
          "one hanging by one hand, the other grinning from the next hold"
        ],
        "looks": [
          "sleeveless top and climbing trousers each",
          "climbing harness and chalk-bag each",
          "helmet and technical pants each"
        ]
      },
      "altitude vs. body": {
        "locs": [
          "Atlas Mountains red earth",
          "Ethiopian Simien ridge",
          "Caucasus range ancient stone"
        ],
        "poses": [
          "both resting on a rock, eyes on the horizon",
          "both cresting the pass, hair wild in the wind",
          "both sitting side by side, watching a bird of prey wheel overhead"
        ],
        "looks": [
          "wool poncho and sturdy boots each",
          "layered technical gear in bright colours each",
          "expedition jackets and sun hats each"
        ]
      },
      "granite vs. human": {
        "locs": [
          "Iceland lava field above cloud",
          "boulder field at sunrise",
          "New Zealand Southern Alps"
        ],
        "poses": [
          "both cresting the pass, hair wild in the wind",
          "both sitting side by side, watching a bird of prey wheel overhead",
          "both tiny against the enormous peaks, hand in hand"
        ],
        "looks": [
          "layered technical gear in bright colours each",
          "expedition jackets and sun hats each",
          "wool poncho and sturdy boots each"
        ]
      },
      "rope vs. void": {
        "locs": [
          "Mt Cook glacier New Zealand",
          "snowfield at dusk pink light",
          "glacier crevasse edge"
        ],
        "poses": [
          "both lying back, arms wide, laughing at the sky",
          "both sliding down the slope, grinning, snow flying",
          "both roped together, picking their way across the white, breath steaming"
        ],
        "looks": [
          "insulated suit and mittens each",
          "down jackets and goggles each",
          "hard-shell jackets and helmets each"
        ]
      },
      "pace vs. fatigue": {
        "locs": [
          "Swiss alpine meadow cowbell",
          "Rocky Mountain aspen grove autumn",
          "Norwegian fjord above"
        ],
        "poses": [
          "both walking hand in hand along the shore, boots in their hands",
          "both sharing a flask, leaning on a boulder",
          "both skipping stones, laughing at each splash"
        ],
        "looks": [
          "plaid shirt and trail shoes each",
          "sun hat and linen shirt each",
          "light jacket and hiking trousers each"
        ]
      },
      "loaded vs. free": {
        "locs": [
          "lookout tower wooden stairs",
          "Himalayan base camp prayer flags",
          "Ben Nevis CIC hut below"
        ],
        "poses": [
          "one lighting the stove, the other pulling on boots",
          "both leaning on the door frame, watching the light change",
          "both sitting on the step, comparing blisters, laughing"
        ],
        "looks": [
          "down vest and thermal top each",
          "fleece and thick socks each",
          "wool jumper and beanie each"
        ]
      },
      "ally vs. self": {
        "locs": [
          "Pyrenees pass stone refuge",
          "Japanese Alps cedar forest",
          "Taiwan high mountain fog"
        ],
        "poses": [
          "both sharing a flask, leaning on a boulder",
          "both skipping stones, laughing at each splash",
          "both lying in the flowers, looking up at the clouds"
        ],
        "looks": [
          "sun hat and linen shirt each",
          "light jacket and hiking trousers each",
          "plaid shirt and trail shoes each"
        ]
      },
      "weather vs. will": {
        "locs": [
          "high camp tent door morning",
          "mountain hut exterior dawn",
          "cable car tower base"
        ],
        "poses": [
          "both leaning on the door frame, watching the light change",
          "both sitting on the step, comparing blisters, laughing",
          "both wrapped in one blanket, steaming mugs in hand"
        ],
        "looks": [
          "fleece and thick socks each",
          "wool jumper and beanie each",
          "down vest and thermal top each"
        ]
      },
      "trail vs. off-trail": {
        "locs": [
          "Carpathian forest ridge",
          "Rockies moraine lake",
          "alpine meadow wildflowers"
        ],
        "poses": [
          "both skipping stones, laughing at each splash",
          "both lying in the flowers, looking up at the clouds",
          "both walking hand in hand along the shore, boots in their hands"
        ],
        "looks": [
          "light jacket and hiking trousers each",
          "plaid shirt and trail shoes each",
          "sun hat and linen shirt each"
        ]
      },
      "gear vs. skin": {
        "locs": [
          "Andes condor sky above",
          "Atlas Mountains red earth",
          "Ethiopian Simien ridge"
        ],
        "poses": [
          "both sitting side by side, watching a bird of prey wheel overhead",
          "both tiny against the enormous peaks, hand in hand",
          "both resting on a rock, eyes on the horizon"
        ],
        "looks": [
          "expedition jackets and sun hats each",
          "wool poncho and sturdy boots each",
          "layered technical gear in bright colours each"
        ]
      },
      "summit fever vs. reason": {
        "locs": [
          "Urals ancient low ridge",
          "Appalachian bald summit",
          "Faroe plateau edge cliff"
        ],
        "poses": [
          "one pointing out the route, the other holding the map",
          "both high-fiving, flushed and breathless",
          "both striding into the wind, arms out for balance"
        ],
        "looks": [
          "wool sweater and hiking trousers each",
          "windbreaker and trail pants each",
          "fleece and beanie each"
        ]
      }
    },
    "promptSuffix": "Colour grade: high-altitude clarity, crisp air, vivid blue sky or dramatic cloud. The subjects are in the landscape, not posed before it."
  },
  {
    "id": "water",
    "name": "THE WATER",
    "sub": "Depth & Surface",
    "color": "#2a8fc4",
    "tensions": [
      "surface vs. depth",
      "breath vs. drowning",
      "cold vs. warmth",
      "float vs. sink",
      "control vs. current",
      "still vs. surge",
      "seen vs. submerged",
      "rhythm vs. chaos",
      "weight vs. lift",
      "held vs. swept",
      "calm vs. undertow",
      "oxygen vs. pressure",
      "shore vs. open sea",
      "wave vs. stillness",
      "glass vs. churn",
      "tidal vs. still",
      "shallow vs. abyss",
      "fluid vs. rigid",
      "surrender vs. splash",
      "visible vs. invisible"
    ],
    "locs": [
      "ocean at horizon golden hour",
      "cliff above ocean",
      "surf break line",
      "open sea swell no land",
      "ocean trench research vessel deck",
      "beach at low tide sandbars",
      "Irish sea cliffs base",
      "Faroe Islands sea stack",
      "Iceland black sand waves",
      "coral reef shallows clear",
      "mangrove channel slow water",
      "limestone pool Halong Bay",
      "lagoon atoll Pacific",
      "submerged ruins shallow water",
      "Amazon tributary dawn",
      "Lake Titicaca reed island",
      "Maldives lagoon clear",
      "empty pool at dawn",
      "harbor pier edge",
      "reservoir concrete dam edge",
      "infinity pool edge ocean drop",
      "lido pool 1930s architecture",
      "dam spillway roar",
      "canal Venice dawn",
      "Venice canal gondola point",
      "Thames at low tide mud",
      "Hudson River pier dusk",
      "lake at first light still water",
      "estuary at golden hour",
      "mountain lake snow-edged",
      "delta mouth wide sky",
      "fjord still water reflection",
      "alpine lake turquoise",
      "sea loch Scotland mist",
      "frozen lake crack line",
      "Lake Baikal winter ice",
      "Dead Sea float horizon",
      "sea cave entrance low tide",
      "rocky tidal pool exposed",
      "kelp forest shallows",
      "waterfall base mist rising",
      "hot spring sulfur mist",
      "geyser field Iceland",
      "cenote entrance Mexico",
      "rain-swollen river bank",
      "tide pool Oregon coast",
      "Sardinia grotto entrance",
      "river bend at dusk",
      "Nile at dusk feluccas",
      "Ganges ghat at dawn"
    ],
    "poses": [
      "both running into the surf, arms flung wide",
      "one diving through a wave, the other catching the spray",
      "both floating on their backs, fingertips touching, the swell lifting them",
      "both clinging to a board, laughing, salt in their hair",
      "both gliding below the surface, hands linked, bubbles rising",
      "one handing the other a shell, grinning through a snorkel",
      "both lying on a floating mat, the sun on their skin",
      "both wading waist-deep, shoes in their hands",
      "both sitting on the edge, feet dangling, ripples around them",
      "one jumping in with a whoop, the other watching from the edge",
      "both treading and talking, chins at the surface",
      "both leaning on the rail, shoulders touching, reflections trembling beneath",
      "both wading in up to their knees, arms wrapped around themselves, laughing",
      "both standing still on the shore, steam rising from their shoulders",
      "one plunging in, the other cheering with a towel ready",
      "both floating motionless, mirrored in the surface",
      "both pressed against the rock, breath held, looking up at the spray",
      "both swimming through the narrow gap, torches in their hands",
      "one crouching to examine the pool, the other holding their hand",
      "both sitting under the cascade, eyes closed, soaked",
      "both sitting on the stone steps, feet in the current",
      "one launching a small boat, the other pushing it off",
      "both standing waist-deep in the current, hands raised to the sun",
      "both bathing in the dawn light, hair streaming"
    ],
    "looks": [
      "surf shorts and bikini top each",
      "wetsuits peeled to the waist each",
      "rash guards and board shorts each",
      "bikini and swim trunks each",
      "sarong over swimsuit and board shorts each",
      "snorkels pushed up and swimsuits each",
      "vintage swimsuit and retro trunks each",
      "swim dress and tailored swim shorts each",
      "linen shirt open over swimwear each",
      "thermal wetsuits and neoprene boots each",
      "wool hats and swimsuits each",
      "robes and bare feet each",
      "swimsuits and water shoes each",
      "soaked cotton shirts and shorts each",
      "wetsuits and helmets each",
      "white cotton robes and wrapped cloth each",
      "simple linen clothes rolled to the knee each",
      "light cotton shirts and trousers each"
    ],
    "affinities": {
      "surface vs. depth": {
        "locs": [
          "coral reef shallows clear",
          "mangrove channel slow water",
          "limestone pool Halong Bay"
        ],
        "poses": [
          "both gliding below the surface, hands linked, bubbles rising",
          "one handing the other a shell, grinning through a snorkel",
          "both lying on a floating mat, the sun on their skin"
        ],
        "looks": [
          "bikini and swim trunks each",
          "sarong over swimsuit and board shorts each",
          "snorkels pushed up and swimsuits each"
        ]
      },
      "breath vs. drowning": {
        "locs": [
          "sea cave entrance low tide",
          "rocky tidal pool exposed",
          "kelp forest shallows"
        ],
        "poses": [
          "both pressed against the rock, breath held, looking up at the spray",
          "both swimming through the narrow gap, torches in their hands",
          "one crouching to examine the pool, the other holding their hand"
        ],
        "looks": [
          "swimsuits and water shoes each",
          "soaked cotton shirts and shorts each",
          "wetsuits and helmets each"
        ]
      },
      "cold vs. warmth": {
        "locs": [
          "lake at first light still water",
          "estuary at golden hour",
          "mountain lake snow-edged"
        ],
        "poses": [
          "both wading in up to their knees, arms wrapped around themselves, laughing",
          "both standing still on the shore, steam rising from their shoulders",
          "one plunging in, the other cheering with a towel ready"
        ],
        "looks": [
          "thermal wetsuits and neoprene boots each",
          "wool hats and swimsuits each",
          "robes and bare feet each"
        ]
      },
      "float vs. sink": {
        "locs": [
          "empty pool at dawn",
          "harbor pier edge",
          "reservoir concrete dam edge"
        ],
        "poses": [
          "both sitting on the edge, feet dangling, ripples around them",
          "one jumping in with a whoop, the other watching from the edge",
          "both treading and talking, chins at the surface"
        ],
        "looks": [
          "vintage swimsuit and retro trunks each",
          "swim dress and tailored swim shorts each",
          "linen shirt open over swimwear each"
        ]
      },
      "control vs. current": {
        "locs": [
          "river bend at dusk",
          "Nile at dusk feluccas",
          "Ganges ghat at dawn"
        ],
        "poses": [
          "both sitting on the stone steps, feet in the current",
          "one launching a small boat, the other pushing it off",
          "both standing waist-deep in the current, hands raised to the sun"
        ],
        "looks": [
          "white cotton robes and wrapped cloth each",
          "simple linen clothes rolled to the knee each",
          "light cotton shirts and trousers each"
        ]
      },
      "still vs. surge": {
        "locs": [
          "ocean at horizon golden hour",
          "cliff above ocean",
          "surf break line"
        ],
        "poses": [
          "both running into the surf, arms flung wide",
          "one diving through a wave, the other catching the spray",
          "both floating on their backs, fingertips touching, the swell lifting them"
        ],
        "looks": [
          "surf shorts and bikini top each",
          "wetsuits peeled to the waist each",
          "rash guards and board shorts each"
        ]
      },
      "seen vs. submerged": {
        "locs": [
          "lagoon atoll Pacific",
          "submerged ruins shallow water",
          "Amazon tributary dawn"
        ],
        "poses": [
          "one handing the other a shell, grinning through a snorkel",
          "both lying on a floating mat, the sun on their skin",
          "both wading waist-deep, shoes in their hands"
        ],
        "looks": [
          "sarong over swimsuit and board shorts each",
          "snorkels pushed up and swimsuits each",
          "bikini and swim trunks each"
        ]
      },
      "rhythm vs. chaos": {
        "locs": [
          "open sea swell no land",
          "ocean trench research vessel deck",
          "beach at low tide sandbars"
        ],
        "poses": [
          "one diving through a wave, the other catching the spray",
          "both floating on their backs, fingertips touching, the swell lifting them",
          "both clinging to a board, laughing, salt in their hair"
        ],
        "looks": [
          "wetsuits peeled to the waist each",
          "rash guards and board shorts each",
          "surf shorts and bikini top each"
        ]
      },
      "weight vs. lift": {
        "locs": [
          "infinity pool edge ocean drop",
          "lido pool 1930s architecture",
          "dam spillway roar"
        ],
        "poses": [
          "one jumping in with a whoop, the other watching from the edge",
          "both treading and talking, chins at the surface",
          "both leaning on the rail, shoulders touching, reflections trembling beneath"
        ],
        "looks": [
          "swim dress and tailored swim shorts each",
          "linen shirt open over swimwear each",
          "vintage swimsuit and retro trunks each"
        ]
      },
      "held vs. swept": {
        "locs": [
          "river bend at dusk",
          "Nile at dusk feluccas",
          "Ganges ghat at dawn"
        ],
        "poses": [
          "one launching a small boat, the other pushing it off",
          "both standing waist-deep in the current, hands raised to the sun",
          "both bathing in the dawn light, hair streaming"
        ],
        "looks": [
          "simple linen clothes rolled to the knee each",
          "light cotton shirts and trousers each",
          "white cotton robes and wrapped cloth each"
        ]
      },
      "calm vs. undertow": {
        "locs": [
          "Irish sea cliffs base",
          "Faroe Islands sea stack",
          "Iceland black sand waves"
        ],
        "poses": [
          "both floating on their backs, fingertips touching, the swell lifting them",
          "both clinging to a board, laughing, salt in their hair",
          "both running into the surf, arms flung wide"
        ],
        "looks": [
          "rash guards and board shorts each",
          "surf shorts and bikini top each",
          "wetsuits peeled to the waist each"
        ]
      },
      "oxygen vs. pressure": {
        "locs": [
          "waterfall base mist rising",
          "hot spring sulfur mist",
          "geyser field Iceland"
        ],
        "poses": [
          "both swimming through the narrow gap, torches in their hands",
          "one crouching to examine the pool, the other holding their hand",
          "both sitting under the cascade, eyes closed, soaked"
        ],
        "looks": [
          "soaked cotton shirts and shorts each",
          "wetsuits and helmets each",
          "swimsuits and water shoes each"
        ]
      },
      "shore vs. open sea": {
        "locs": [
          "canal Venice dawn",
          "Venice canal gondola point",
          "Thames at low tide mud"
        ],
        "poses": [
          "both treading and talking, chins at the surface",
          "both leaning on the rail, shoulders touching, reflections trembling beneath",
          "both sitting on the edge, feet dangling, ripples around them"
        ],
        "looks": [
          "linen shirt open over swimwear each",
          "vintage swimsuit and retro trunks each",
          "swim dress and tailored swim shorts each"
        ]
      },
      "wave vs. stillness": {
        "locs": [
          "delta mouth wide sky",
          "fjord still water reflection",
          "alpine lake turquoise"
        ],
        "poses": [
          "both standing still on the shore, steam rising from their shoulders",
          "one plunging in, the other cheering with a towel ready",
          "both floating motionless, mirrored in the surface"
        ],
        "looks": [
          "wool hats and swimsuits each",
          "robes and bare feet each",
          "thermal wetsuits and neoprene boots each"
        ]
      },
      "glass vs. churn": {
        "locs": [
          "sea loch Scotland mist",
          "frozen lake crack line",
          "Lake Baikal winter ice"
        ],
        "poses": [
          "one plunging in, the other cheering with a towel ready",
          "both floating motionless, mirrored in the surface",
          "both wading in up to their knees, arms wrapped around themselves, laughing"
        ],
        "looks": [
          "robes and bare feet each",
          "thermal wetsuits and neoprene boots each",
          "wool hats and swimsuits each"
        ]
      },
      "tidal vs. still": {
        "locs": [
          "cenote entrance Mexico",
          "rain-swollen river bank",
          "tide pool Oregon coast"
        ],
        "poses": [
          "one crouching to examine the pool, the other holding their hand",
          "both sitting under the cascade, eyes closed, soaked",
          "both pressed against the rock, breath held, looking up at the spray"
        ],
        "looks": [
          "wetsuits and helmets each",
          "swimsuits and water shoes each",
          "soaked cotton shirts and shorts each"
        ]
      },
      "shallow vs. abyss": {
        "locs": [
          "Lake Titicaca reed island",
          "Maldives lagoon clear",
          "coral reef shallows clear"
        ],
        "poses": [
          "both lying on a floating mat, the sun on their skin",
          "both wading waist-deep, shoes in their hands",
          "both gliding below the surface, hands linked, bubbles rising"
        ],
        "looks": [
          "snorkels pushed up and swimsuits each",
          "bikini and swim trunks each",
          "sarong over swimsuit and board shorts each"
        ]
      },
      "fluid vs. rigid": {
        "locs": [
          "Hudson River pier dusk",
          "empty pool at dawn",
          "harbor pier edge"
        ],
        "poses": [
          "both leaning on the rail, shoulders touching, reflections trembling beneath",
          "both sitting on the edge, feet dangling, ripples around them",
          "one jumping in with a whoop, the other watching from the edge"
        ],
        "looks": [
          "vintage swimsuit and retro trunks each",
          "swim dress and tailored swim shorts each",
          "linen shirt open over swimwear each"
        ]
      },
      "surrender vs. splash": {
        "locs": [
          "Dead Sea float horizon",
          "lake at first light still water",
          "estuary at golden hour"
        ],
        "poses": [
          "both floating motionless, mirrored in the surface",
          "both wading in up to their knees, arms wrapped around themselves, laughing",
          "both standing still on the shore, steam rising from their shoulders"
        ],
        "looks": [
          "thermal wetsuits and neoprene boots each",
          "wool hats and swimsuits each",
          "robes and bare feet each"
        ]
      },
      "visible vs. invisible": {
        "locs": [
          "Sardinia grotto entrance",
          "sea cave entrance low tide",
          "rocky tidal pool exposed"
        ],
        "poses": [
          "both sitting under the cascade, eyes closed, soaked",
          "both pressed against the rock, breath held, looking up at the spray",
          "both swimming through the narrow gap, torches in their hands"
        ],
        "looks": [
          "swimsuits and water shoes each",
          "soaked cotton shirts and shorts each",
          "wetsuits and helmets each"
        ]
      }
    },
    "promptSuffix": "The subjects must be in, on or entering the water, not beside it: wet skin, wet fabric, the physics of water present."
  },
  {
    "id": "wild",
    "name": "THE WILD",
    "sub": "Raw & Unbuilt",
    "color": "#6aaa88",
    "tensions": [
      "human vs. nature",
      "shelter vs. exposure",
      "tamed vs. feral",
      "found vs. lost",
      "still vs. alive",
      "dry vs. soaked",
      "built vs. grown",
      "fragile vs. permanent",
      "instinct vs. reason",
      "home vs. nowhere",
      "cultivated vs. wild",
      "noise vs. silence",
      "trail vs. off-trail",
      "map vs. terrain",
      "body vs. elements",
      "small vs. vast",
      "familiar vs. unknown",
      "fed vs. hungry",
      "warm vs. cold night",
      "watched vs. wandering"
    ],
    "locs": [
      "dense forest clearing shafts of light",
      "ancient woodland root tangle",
      "old growth redwood base",
      "New Forest ancient oak hollow",
      "Norwegian birch forest autumn",
      "Swedish elk forest dawn",
      "Galician mountain forest green",
      "Bhutanese forest monastery visible above",
      "New Zealand beech forest",
      "Kiwi rainforest fern gully",
      "tidal flat at low tide exposed",
      "estuarine mudflat wide sky",
      "sand dune blowout hollow",
      "flint shingle beach storm",
      "reed bed at dawn mist",
      "Exmoor coastline cliff path",
      "Pembrokeshire sea stack distant",
      "Finnish lake island landing",
      "Baltic sea coast pine",
      "Breton coastal heathland",
      "Turkish mountain lake turquoise",
      "bog moorland at dusk",
      "heath in flower purple wide",
      "limestone pavement bare",
      "peat highland loch reflected",
      "Welsh upland reservoir edge",
      "Peak District gritstone edge",
      "Lake District fell top",
      "Dartmoor tor wind",
      "Cairngorm plateau tundra",
      "Estonian bog wooden walkway",
      "cliff face at golden hour lichen-covered",
      "river gorge base spray rising",
      "chalk downland escarpment edge",
      "Scottish glen river crossing",
      "Skye Cuillin black rock",
      "Corsican gorge river",
      "Croatian karst spring",
      "Slovenian Triglav plateau",
      "open grassland in wind",
      "Hebrides machair wildflowers",
      "Sardinian maquis scrub",
      "Georgian Caucasus meadow",
      "Mongolian steppe endless",
      "Kyrgyz alpine pasture yurt distant",
      "Tibetan plateau wind-scoured",
      "Indian hill station mist",
      "Sri Lanka highland tea",
      "Australian blue mountain heath",
      "Tasmanian alpine meadow"
    ],
    "poses": [
      "both walking single file, ferns brushing their knees",
      "one lifting the other over a fallen log",
      "both sitting against a huge trunk, listening",
      "both looking up, hands on the bark, awestruck",
      "both running along the tideline, shoes in their hands",
      "both crouched over a rock pool, heads together",
      "both bracing against the wind, hair streaming",
      "both sitting on a log, wrapped in a blanket",
      "both striding into the wind, the open land spread out around them",
      "both lying in the heather, looking at the sky",
      "both sharing a flask on a rock, backs to the weather",
      "one pointing out a bird, the other raising binoculars",
      "both standing at the edge, arms out, the drop below",
      "both scrambling up the rock, hands reaching",
      "one steadying the other across the stepping stones",
      "both leaning together against the rock, catching their breath",
      "both walking toward the horizon, shadows long",
      "both sitting in the grass, a flask between them, watching the herd",
      "both with arms spread wide, running into the wind",
      "both sheltering under one blanket as the weather turns"
    ],
    "looks": [
      "waxed jacket and wool hat each",
      "earth-toned layers and boots each",
      "green field shirt and trail trousers each",
      "oilskin and wellies each",
      "chunky knit and rolled jeans each",
      "raincoat and wool scarf each",
      "tweed jacket and boots each",
      "fleece and waterproof trousers each",
      "wax coat and flat cap each",
      "walking boots and windproof jackets each",
      "light rain jackets and trail shorts each",
      "rolled-up trousers and sturdy shoes each",
      "wool coat and scarf each",
      "embroidered jacket and sturdy boots each",
      "sun hat and loose shirt each"
    ],
    "affinities": {
      "human vs. nature": {
        "locs": [
          "dense forest clearing shafts of light",
          "ancient woodland root tangle",
          "old growth redwood base"
        ],
        "poses": [
          "both walking single file, ferns brushing their knees",
          "one lifting the other over a fallen log",
          "both sitting against a huge trunk, listening"
        ],
        "looks": [
          "waxed jacket and wool hat each",
          "earth-toned layers and boots each",
          "green field shirt and trail trousers each"
        ]
      },
      "shelter vs. exposure": {
        "locs": [
          "bog moorland at dusk",
          "heath in flower purple wide",
          "limestone pavement bare"
        ],
        "poses": [
          "both striding into the wind, the open land spread out around them",
          "both lying in the heather, looking at the sky",
          "both sharing a flask on a rock, backs to the weather"
        ],
        "looks": [
          "tweed jacket and boots each",
          "fleece and waterproof trousers each",
          "wax coat and flat cap each"
        ]
      },
      "tamed vs. feral": {
        "locs": [
          "open grassland in wind",
          "Hebrides machair wildflowers",
          "Sardinian maquis scrub"
        ],
        "poses": [
          "both walking toward the horizon, shadows long",
          "both sitting in the grass, a flask between them, watching the herd",
          "both with arms spread wide, running into the wind"
        ],
        "looks": [
          "wool coat and scarf each",
          "embroidered jacket and sturdy boots each",
          "sun hat and loose shirt each"
        ]
      },
      "found vs. lost": {
        "locs": [
          "New Forest ancient oak hollow",
          "Norwegian birch forest autumn",
          "Swedish elk forest dawn"
        ],
        "poses": [
          "one lifting the other over a fallen log",
          "both sitting against a huge trunk, listening",
          "both looking up, hands on the bark, awestruck"
        ],
        "looks": [
          "earth-toned layers and boots each",
          "green field shirt and trail trousers each",
          "waxed jacket and wool hat each"
        ]
      },
      "still vs. alive": {
        "locs": [
          "tidal flat at low tide exposed",
          "estuarine mudflat wide sky",
          "sand dune blowout hollow"
        ],
        "poses": [
          "both running along the tideline, shoes in their hands",
          "both crouched over a rock pool, heads together",
          "both bracing against the wind, hair streaming"
        ],
        "looks": [
          "oilskin and wellies each",
          "chunky knit and rolled jeans each",
          "raincoat and wool scarf each"
        ]
      },
      "dry vs. soaked": {
        "locs": [
          "flint shingle beach storm",
          "reed bed at dawn mist",
          "Exmoor coastline cliff path"
        ],
        "poses": [
          "both crouched over a rock pool, heads together",
          "both bracing against the wind, hair streaming",
          "both sitting on a log, wrapped in a blanket"
        ],
        "looks": [
          "chunky knit and rolled jeans each",
          "raincoat and wool scarf each",
          "oilskin and wellies each"
        ]
      },
      "built vs. grown": {
        "locs": [
          "Galician mountain forest green",
          "Bhutanese forest monastery visible above",
          "New Zealand beech forest"
        ],
        "poses": [
          "both sitting against a huge trunk, listening",
          "both looking up, hands on the bark, awestruck",
          "both walking single file, ferns brushing their knees"
        ],
        "looks": [
          "green field shirt and trail trousers each",
          "waxed jacket and wool hat each",
          "earth-toned layers and boots each"
        ]
      },
      "fragile vs. permanent": {
        "locs": [
          "cliff face at golden hour lichen-covered",
          "river gorge base spray rising",
          "chalk downland escarpment edge"
        ],
        "poses": [
          "both standing at the edge, arms out, the drop below",
          "both scrambling up the rock, hands reaching",
          "one steadying the other across the stepping stones"
        ],
        "looks": [
          "walking boots and windproof jackets each",
          "light rain jackets and trail shorts each",
          "rolled-up trousers and sturdy shoes each"
        ]
      },
      "instinct vs. reason": {
        "locs": [
          "peat highland loch reflected",
          "Welsh upland reservoir edge",
          "Peak District gritstone edge"
        ],
        "poses": [
          "both lying in the heather, looking at the sky",
          "both sharing a flask on a rock, backs to the weather",
          "one pointing out a bird, the other raising binoculars"
        ],
        "looks": [
          "fleece and waterproof trousers each",
          "wax coat and flat cap each",
          "tweed jacket and boots each"
        ]
      },
      "home vs. nowhere": {
        "locs": [
          "Georgian Caucasus meadow",
          "Mongolian steppe endless",
          "Kyrgyz alpine pasture yurt distant"
        ],
        "poses": [
          "both sitting in the grass, a flask between them, watching the herd",
          "both with arms spread wide, running into the wind",
          "both sheltering under one blanket as the weather turns"
        ],
        "looks": [
          "embroidered jacket and sturdy boots each",
          "sun hat and loose shirt each",
          "wool coat and scarf each"
        ]
      },
      "cultivated vs. wild": {
        "locs": [
          "Tibetan plateau wind-scoured",
          "Indian hill station mist",
          "Sri Lanka highland tea"
        ],
        "poses": [
          "both with arms spread wide, running into the wind",
          "both sheltering under one blanket as the weather turns",
          "both walking toward the horizon, shadows long"
        ],
        "looks": [
          "sun hat and loose shirt each",
          "wool coat and scarf each",
          "embroidered jacket and sturdy boots each"
        ]
      },
      "noise vs. silence": {
        "locs": [
          "Lake District fell top",
          "Dartmoor tor wind",
          "Cairngorm plateau tundra"
        ],
        "poses": [
          "both sharing a flask on a rock, backs to the weather",
          "one pointing out a bird, the other raising binoculars",
          "both striding into the wind, the open land spread out around them"
        ],
        "looks": [
          "wax coat and flat cap each",
          "tweed jacket and boots each",
          "fleece and waterproof trousers each"
        ]
      },
      "trail vs. off-trail": {
        "locs": [
          "Scottish glen river crossing",
          "Skye Cuillin black rock",
          "Corsican gorge river"
        ],
        "poses": [
          "both scrambling up the rock, hands reaching",
          "one steadying the other across the stepping stones",
          "both leaning together against the rock, catching their breath"
        ],
        "looks": [
          "light rain jackets and trail shorts each",
          "rolled-up trousers and sturdy shoes each",
          "walking boots and windproof jackets each"
        ]
      },
      "map vs. terrain": {
        "locs": [
          "Kiwi rainforest fern gully",
          "dense forest clearing shafts of light",
          "ancient woodland root tangle"
        ],
        "poses": [
          "both looking up, hands on the bark, awestruck",
          "both walking single file, ferns brushing their knees",
          "one lifting the other over a fallen log"
        ],
        "looks": [
          "waxed jacket and wool hat each",
          "earth-toned layers and boots each",
          "green field shirt and trail trousers each"
        ]
      },
      "body vs. elements": {
        "locs": [
          "Pembrokeshire sea stack distant",
          "Finnish lake island landing",
          "Baltic sea coast pine"
        ],
        "poses": [
          "both bracing against the wind, hair streaming",
          "both sitting on a log, wrapped in a blanket",
          "both running along the tideline, shoes in their hands"
        ],
        "looks": [
          "raincoat and wool scarf each",
          "oilskin and wellies each",
          "chunky knit and rolled jeans each"
        ]
      },
      "small vs. vast": {
        "locs": [
          "Australian blue mountain heath",
          "Tasmanian alpine meadow",
          "open grassland in wind"
        ],
        "poses": [
          "both sheltering under one blanket as the weather turns",
          "both walking toward the horizon, shadows long",
          "both sitting in the grass, a flask between them, watching the herd"
        ],
        "looks": [
          "wool coat and scarf each",
          "embroidered jacket and sturdy boots each",
          "sun hat and loose shirt each"
        ]
      },
      "familiar vs. unknown": {
        "locs": [
          "Estonian bog wooden walkway",
          "bog moorland at dusk",
          "heath in flower purple wide"
        ],
        "poses": [
          "one pointing out a bird, the other raising binoculars",
          "both striding into the wind, the open land spread out around them",
          "both lying in the heather, looking at the sky"
        ],
        "looks": [
          "tweed jacket and boots each",
          "fleece and waterproof trousers each",
          "wax coat and flat cap each"
        ]
      },
      "fed vs. hungry": {
        "locs": [
          "Croatian karst spring",
          "Slovenian Triglav plateau",
          "cliff face at golden hour lichen-covered"
        ],
        "poses": [
          "one steadying the other across the stepping stones",
          "both leaning together against the rock, catching their breath",
          "both standing at the edge, arms out, the drop below"
        ],
        "looks": [
          "rolled-up trousers and sturdy shoes each",
          "walking boots and windproof jackets each",
          "light rain jackets and trail shorts each"
        ]
      },
      "warm vs. cold night": {
        "locs": [
          "Hebrides machair wildflowers",
          "Sardinian maquis scrub",
          "Georgian Caucasus meadow"
        ],
        "poses": [
          "both walking toward the horizon, shadows long",
          "both sitting in the grass, a flask between them, watching the herd",
          "both with arms spread wide, running into the wind"
        ],
        "looks": [
          "embroidered jacket and sturdy boots each",
          "sun hat and loose shirt each",
          "wool coat and scarf each"
        ]
      },
      "watched vs. wandering": {
        "locs": [
          "Breton coastal heathland",
          "Turkish mountain lake turquoise",
          "tidal flat at low tide exposed"
        ],
        "poses": [
          "both sitting on a log, wrapped in a blanket",
          "both running along the tideline, shoes in their hands",
          "both crouched over a rock pool, heads together"
        ],
        "looks": [
          "oilskin and wellies each",
          "chunky knit and rolled jeans each",
          "raincoat and wool scarf each"
        ]
      }
    },
    "promptSuffix": "Colour grade: natural light only, as the place gives it."
  },
  {
    "id": "jungle",
    "name": "THE JUNGLE",
    "sub": "Tropics & Deep Wilderness",
    "color": "#3a8a4a",
    "tensions": [
      "canopy vs. floor",
      "predator vs. prey",
      "ancient vs. alive",
      "light vs. undergrowth",
      "track vs. trailless",
      "wet vs. dry",
      "loud vs. silent jungle",
      "known vs. uncharted",
      "ruin vs. root",
      "small vs. vast canopy",
      "breathe vs. sweat",
      "found vs. consumed",
      "species vs. human",
      "river vs. ridge",
      "dawn vs. midday heat",
      "tamed vs. feral",
      "temple vs. tree",
      "map vs. moss",
      "creature vs. stillness",
      "enter vs. return"
    ],
    "locs": [
      "Amazon river camp at dawn",
      "Sumatra jungle river crossing",
      "Ecuador Amazon tributary camp",
      "Pantanal waterway jungle edge Brazil",
      "Orinoco delta mangrove channel",
      "Mekong river bank jungle Cambodia",
      "Irrawaddy river jungle bank Myanmar",
      "Salween river jungle edge",
      "Sabah jungle river crossing",
      "Sarawak longhouse river arrival",
      "Trinidad Caroni swamp dawn",
      "Costa Rica cloud forest mist",
      "Papua New Guinea highland trail",
      "Peru cloud forest epiphyte trees",
      "Rwanda gorilla trekking forest",
      "Uganda Bwindi forest trail",
      "Kinabalu rainforest lower slope",
      "Mindanao highland forest trail",
      "Puerto Rico El Yunque cloud forest",
      "Jamaica Blue Mountain forest",
      "Trinidad Northern Range forest",
      "Cambodia temple overgrown vines",
      "Thailand hill tribe forest edge",
      "Vietnam karst limestone jungle",
      "Belize cenote jungle clearing",
      "Guatemala Tikal temple above canopy",
      "Mexico Yucatan jungle ruin",
      "Luzon rice terrace edge forest",
      "Borneo rainforest canopy walkway",
      "Daintree rainforest Queensland",
      "Congo basin clearing giant trees",
      "Sri Lanka jungle leopard territory",
      "India Corbett forest trail edge",
      "Kenya jungle border savannah",
      "Madagascar rainforest lemur clearing",
      "Comoros forest ancient tree",
      "Sulawesi jungle crater lake",
      "Flores jungle volcanic forest",
      "Hawaii fern gully waterfall",
      "Maui bamboo forest path",
      "Grenada Grand Etang crater forest",
      "Dominica rainforest river gorge",
      "Martinique Pelée lower forest",
      "Guadeloupe volcanic forest",
      "Reunion Cirque de Cilaos",
      "Philippines Palawan jungle cove",
      "Kauai Na Pali coast jungle",
      "St Lucia banana plantation edge",
      "Seychelles Vallée de Mai palm",
      "Mauritius Black River Gorges"
    ],
    "poses": [
      "both wading waist-deep, holding their packs overhead",
      "one steering the narrow boat, the other trailing a hand in the current",
      "both crouched at the bank, drinking from cupped hands",
      "both laughing as the rain hammers down, soaked to the skin",
      "both pushing through dripping leaves, hand in hand",
      "one pointing at a bird in the mist, the other raising binoculars",
      "both crossing a swaying rope bridge, step by step",
      "both standing very still, listening to the dawn chorus",
      "both climbing worn stone steps, roots curling around them",
      "one brushing moss from a carving, the other holding a torch",
      "both sitting on a fallen block, looking up at the green ceiling",
      "both small beneath the huge, vine-wrapped stone",
      "both crouched in the shade, binoculars raised, frozen",
      "one holding back a branch for the other, both eyes wide",
      "both lying flat in the grass, watching something move",
      "one whispering and pointing, the other mid-step, perfectly still",
      "both craning to see the top of the falls, spray on their faces",
      "both scrambling over wet rocks, laughing",
      "both standing at the edge of the crater, mist swirling",
      "both bathing in the pool beneath the cascade, hair streaming",
      "both strolling between the palms, bags swinging",
      "both sitting on a log at the water's edge, eating fruit",
      "both laughing, a banana leaf held over their heads",
      "both climbing the steps, hands full of flowers"
    ],
    "looks": [
      "quick-dry shirts and rolled trousers each",
      "sun hats and lightweight long sleeves each",
      "waterproof ponchos over trail clothes each",
      "rain jackets and hiking boots each",
      "long sleeves and sun hats each",
      "light waterproofs and neck scarves each",
      "linen shirts and canvas trousers each",
      "explorer's vest and boots each",
      "light cotton layers and wide-brimmed hats each",
      "khaki safari shirts and trousers each",
      "muted green long sleeves and boots each",
      "field vests and sun hats each",
      "swimwear and water shoes each",
      "quick-dry shorts and sun shirts each",
      "light cotton clothes, soaked each",
      "bright printed shirts and shorts each",
      "light linen dress and open shirt each",
      "straw hats and loose cotton each"
    ],
    "affinities": {
      "canopy vs. floor": {
        "locs": [
          "Borneo rainforest canopy walkway",
          "Daintree rainforest Queensland",
          "Congo basin clearing giant trees"
        ],
        "poses": [
          "both crouched in the shade, binoculars raised, frozen",
          "one holding back a branch for the other, both eyes wide",
          "both lying flat in the grass, watching something move"
        ],
        "looks": [
          "khaki safari shirts and trousers each",
          "muted green long sleeves and boots each",
          "field vests and sun hats each"
        ]
      },
      "predator vs. prey": {
        "locs": [
          "Sri Lanka jungle leopard territory",
          "India Corbett forest trail edge",
          "Kenya jungle border savannah"
        ],
        "poses": [
          "one holding back a branch for the other, both eyes wide",
          "both lying flat in the grass, watching something move",
          "one whispering and pointing, the other mid-step, perfectly still"
        ],
        "looks": [
          "muted green long sleeves and boots each",
          "field vests and sun hats each",
          "khaki safari shirts and trousers each"
        ]
      },
      "ancient vs. alive": {
        "locs": [
          "Cambodia temple overgrown vines",
          "Thailand hill tribe forest edge",
          "Vietnam karst limestone jungle"
        ],
        "poses": [
          "both climbing worn stone steps, roots curling around them",
          "one brushing moss from a carving, the other holding a torch",
          "both sitting on a fallen block, looking up at the green ceiling"
        ],
        "looks": [
          "linen shirts and canvas trousers each",
          "explorer's vest and boots each",
          "light cotton layers and wide-brimmed hats each"
        ]
      },
      "light vs. undergrowth": {
        "locs": [
          "Costa Rica cloud forest mist",
          "Papua New Guinea highland trail",
          "Peru cloud forest epiphyte trees"
        ],
        "poses": [
          "both pushing through dripping leaves, hand in hand",
          "one pointing at a bird in the mist, the other raising binoculars",
          "both crossing a swaying rope bridge, step by step"
        ],
        "looks": [
          "rain jackets and hiking boots each",
          "long sleeves and sun hats each",
          "light waterproofs and neck scarves each"
        ]
      },
      "track vs. trailless": {
        "locs": [
          "Rwanda gorilla trekking forest",
          "Uganda Bwindi forest trail",
          "Kinabalu rainforest lower slope"
        ],
        "poses": [
          "one pointing at a bird in the mist, the other raising binoculars",
          "both crossing a swaying rope bridge, step by step",
          "both standing very still, listening to the dawn chorus"
        ],
        "looks": [
          "long sleeves and sun hats each",
          "light waterproofs and neck scarves each",
          "rain jackets and hiking boots each"
        ]
      },
      "wet vs. dry": {
        "locs": [
          "Amazon river camp at dawn",
          "Sumatra jungle river crossing",
          "Ecuador Amazon tributary camp"
        ],
        "poses": [
          "both wading waist-deep, holding their packs overhead",
          "one steering the narrow boat, the other trailing a hand in the current",
          "both crouched at the bank, drinking from cupped hands"
        ],
        "looks": [
          "quick-dry shirts and rolled trousers each",
          "sun hats and lightweight long sleeves each",
          "waterproof ponchos over trail clothes each"
        ]
      },
      "loud vs. silent jungle": {
        "locs": [
          "Mindanao highland forest trail",
          "Puerto Rico El Yunque cloud forest",
          "Jamaica Blue Mountain forest"
        ],
        "poses": [
          "both crossing a swaying rope bridge, step by step",
          "both standing very still, listening to the dawn chorus",
          "both pushing through dripping leaves, hand in hand"
        ],
        "looks": [
          "light waterproofs and neck scarves each",
          "rain jackets and hiking boots each",
          "long sleeves and sun hats each"
        ]
      },
      "known vs. uncharted": {
        "locs": [
          "Sulawesi jungle crater lake",
          "Flores jungle volcanic forest",
          "Hawaii fern gully waterfall"
        ],
        "poses": [
          "both craning to see the top of the falls, spray on their faces",
          "both scrambling over wet rocks, laughing",
          "both standing at the edge of the crater, mist swirling"
        ],
        "looks": [
          "swimwear and water shoes each",
          "quick-dry shorts and sun shirts each",
          "light cotton clothes, soaked each"
        ]
      },
      "ruin vs. root": {
        "locs": [
          "Belize cenote jungle clearing",
          "Guatemala Tikal temple above canopy",
          "Mexico Yucatan jungle ruin"
        ],
        "poses": [
          "one brushing moss from a carving, the other holding a torch",
          "both sitting on a fallen block, looking up at the green ceiling",
          "both small beneath the huge, vine-wrapped stone"
        ],
        "looks": [
          "explorer's vest and boots each",
          "light cotton layers and wide-brimmed hats each",
          "linen shirts and canvas trousers each"
        ]
      },
      "small vs. vast canopy": {
        "locs": [
          "Maui bamboo forest path",
          "Grenada Grand Etang crater forest",
          "Dominica rainforest river gorge"
        ],
        "poses": [
          "both scrambling over wet rocks, laughing",
          "both standing at the edge of the crater, mist swirling",
          "both bathing in the pool beneath the cascade, hair streaming"
        ],
        "looks": [
          "quick-dry shorts and sun shirts each",
          "light cotton clothes, soaked each",
          "swimwear and water shoes each"
        ]
      },
      "breathe vs. sweat": {
        "locs": [
          "Pantanal waterway jungle edge Brazil",
          "Orinoco delta mangrove channel",
          "Mekong river bank jungle Cambodia"
        ],
        "poses": [
          "one steering the narrow boat, the other trailing a hand in the current",
          "both crouched at the bank, drinking from cupped hands",
          "both laughing as the rain hammers down, soaked to the skin"
        ],
        "looks": [
          "sun hats and lightweight long sleeves each",
          "waterproof ponchos over trail clothes each",
          "quick-dry shirts and rolled trousers each"
        ]
      },
      "found vs. consumed": {
        "locs": [
          "Luzon rice terrace edge forest",
          "Cambodia temple overgrown vines",
          "Thailand hill tribe forest edge"
        ],
        "poses": [
          "both sitting on a fallen block, looking up at the green ceiling",
          "both small beneath the huge, vine-wrapped stone",
          "both climbing worn stone steps, roots curling around them"
        ],
        "looks": [
          "light cotton layers and wide-brimmed hats each",
          "linen shirts and canvas trousers each",
          "explorer's vest and boots each"
        ]
      },
      "species vs. human": {
        "locs": [
          "Madagascar rainforest lemur clearing",
          "Comoros forest ancient tree",
          "Borneo rainforest canopy walkway"
        ],
        "poses": [
          "both lying flat in the grass, watching something move",
          "one whispering and pointing, the other mid-step, perfectly still",
          "both crouched in the shade, binoculars raised, frozen"
        ],
        "looks": [
          "field vests and sun hats each",
          "khaki safari shirts and trousers each",
          "muted green long sleeves and boots each"
        ]
      },
      "river vs. ridge": {
        "locs": [
          "Martinique Pelée lower forest",
          "Guadeloupe volcanic forest",
          "Reunion Cirque de Cilaos"
        ],
        "poses": [
          "both standing at the edge of the crater, mist swirling",
          "both bathing in the pool beneath the cascade, hair streaming",
          "both craning to see the top of the falls, spray on their faces"
        ],
        "looks": [
          "light cotton clothes, soaked each",
          "swimwear and water shoes each",
          "quick-dry shorts and sun shirts each"
        ]
      },
      "dawn vs. midday heat": {
        "locs": [
          "Philippines Palawan jungle cove",
          "Kauai Na Pali coast jungle",
          "St Lucia banana plantation edge"
        ],
        "poses": [
          "both strolling between the palms, bags swinging",
          "both sitting on a log at the water's edge, eating fruit",
          "both laughing, a banana leaf held over their heads"
        ],
        "looks": [
          "bright printed shirts and shorts each",
          "light linen dress and open shirt each",
          "straw hats and loose cotton each"
        ]
      },
      "tamed vs. feral": {
        "locs": [
          "Seychelles Vallée de Mai palm",
          "Mauritius Black River Gorges",
          "Philippines Palawan jungle cove"
        ],
        "poses": [
          "both sitting on a log at the water's edge, eating fruit",
          "both laughing, a banana leaf held over their heads",
          "both climbing the steps, hands full of flowers"
        ],
        "looks": [
          "light linen dress and open shirt each",
          "straw hats and loose cotton each",
          "bright printed shirts and shorts each"
        ]
      },
      "temple vs. tree": {
        "locs": [
          "Vietnam karst limestone jungle",
          "Belize cenote jungle clearing",
          "Guatemala Tikal temple above canopy"
        ],
        "poses": [
          "both small beneath the huge, vine-wrapped stone",
          "both climbing worn stone steps, roots curling around them",
          "one brushing moss from a carving, the other holding a torch"
        ],
        "looks": [
          "linen shirts and canvas trousers each",
          "explorer's vest and boots each",
          "light cotton layers and wide-brimmed hats each"
        ]
      },
      "map vs. moss": {
        "locs": [
          "Trinidad Northern Range forest",
          "Costa Rica cloud forest mist",
          "Papua New Guinea highland trail"
        ],
        "poses": [
          "both standing very still, listening to the dawn chorus",
          "both pushing through dripping leaves, hand in hand",
          "one pointing at a bird in the mist, the other raising binoculars"
        ],
        "looks": [
          "rain jackets and hiking boots each",
          "long sleeves and sun hats each",
          "light waterproofs and neck scarves each"
        ]
      },
      "creature vs. stillness": {
        "locs": [
          "Irrawaddy river jungle bank Myanmar",
          "Salween river jungle edge",
          "Sabah jungle river crossing"
        ],
        "poses": [
          "both crouched at the bank, drinking from cupped hands",
          "both laughing as the rain hammers down, soaked to the skin",
          "both wading waist-deep, holding their packs overhead"
        ],
        "looks": [
          "waterproof ponchos over trail clothes each",
          "quick-dry shirts and rolled trousers each",
          "sun hats and lightweight long sleeves each"
        ]
      },
      "enter vs. return": {
        "locs": [
          "Sarawak longhouse river arrival",
          "Trinidad Caroni swamp dawn",
          "Amazon river camp at dawn"
        ],
        "poses": [
          "both laughing as the rain hammers down, soaked to the skin",
          "both wading waist-deep, holding their packs overhead",
          "one steering the narrow boat, the other trailing a hand in the current"
        ],
        "looks": [
          "quick-dry shirts and rolled trousers each",
          "sun hats and lightweight long sleeves each",
          "waterproof ponchos over trail clothes each"
        ]
      }
    },
    "promptSuffix": "Colour grade: deep, saturated greens with shafts of filtered light. The jungle should feel dense and enveloping — not a backdrop but a presence. Humidity, dappled light through canopy, the subjects dwarfed by vegetation."
  },
  {
    "id": "desert",
    "name": "THE DESERT",
    "sub": "Vast, Ancient & Indifferent",
    "color": "#c87820",
    "tensions": [
      "vastness vs. intimacy",
      "ancient vs. present",
      "heat vs. cold night",
      "the mirage vs. the real",
      "survival vs. surrender",
      "the dune vs. the horizon",
      "silence vs. the wind",
      "small vs. infinite",
      "lost vs. found",
      "the oasis vs. the illusion"
    ],
    "affinities": {
      "vastness vs. intimacy": {
        "locs": [
          "a Sahara dune sea at sunset, tiny figures on the horizon",
          "Moroccan desert Merzouga dune sea sunset gold",
          "Rub al Khali Empty Quarter dune sea endless"
        ],
        "poses": [
          "both tiny on a dune crest, long shadows stretching",
          "both sliding down the slope, sand streaming",
          "both sitting side by side, watching the colour change"
        ],
        "looks": [
          "wrapped linen cloth and scarf each",
          "loose cotton shirt and trousers each",
          "long tunic and head cloth each"
        ]
      },
      "ancient vs. present": {
        "locs": [
          "Wadi Rum red rock Jordan dawn long shadow",
          "Jordanian desert ancient Nabataean rock city Petra dusk",
          "Arizona Monument Valley sandstone butte long shadow"
        ],
        "poses": [
          "both standing against the towering rock, small and still",
          "both climbing a ridge, hands reaching back",
          "both resting in the shade of an overhang"
        ],
        "looks": [
          "dusty explorer jacket and wide hat each",
          "rolled-up sleeves and sturdy boots each",
          "khaki shirt and canvas trousers each"
        ]
      },
      "heat vs. cold night": {
        "locs": [
          "Atacama Chile night sky clearest stars world",
          "Sahara oasis palm trees mirage heat shimmer",
          "Wadi Rum desert camp fire night stars"
        ],
        "poses": [
          "both sitting close by the fire, faces lit gold",
          "both gazing up at an explosion of stars",
          "both leading a camel at the edge of dawn"
        ],
        "looks": [
          "thick wrapped layers against the night chill each",
          "wool blanket over linen each",
          "dark jackets and scarves each"
        ]
      },
      "the mirage vs. the real": {
        "locs": [
          "Death Valley salt flat noon bleached vast white",
          "White Sands New Mexico gypsum dune noon",
          "Atacama salt flat mirror sky reflection"
        ],
        "poses": [
          "both walking together across the white, shadows long",
          "both lying back on the flat, staring at the sky",
          "both mirrored in the thin sheet of water"
        ],
        "looks": [
          "pale cotton outfit and sunglasses each",
          "bleached linen and straw hat each",
          "white shirt and light trousers each"
        ]
      },
      "survival vs. surrender": {
        "locs": [
          "Gobi Mongolia vast flat sand storm approaching",
          "Sonoran desert saguaro cactus sunset Arizona",
          "Great Sand Dunes Colorado snow mountain beyond"
        ],
        "poses": [
          "both bracing against the wind, scarves whipping",
          "both watching a storm wall roll toward them",
          "both kneeling to examine something strange in the sand"
        ],
        "looks": [
          "goggles and dust scarves each",
          "expedition layers and gloves each",
          "windbreaker and wrapped face cloth each"
        ]
      },
      "the dune vs. the horizon": {
        "locs": [
          "Rub al Khali dune crest wind sand stream",
          "Sossusvlei Namibia dune red iron oxide dawn",
          "Namib vlei dead trees orange dune dawn iconic"
        ],
        "poses": [
          "both sliding down the slope, sand streaming",
          "both sitting side by side, watching the colour change",
          "both tiny on a dune crest, long shadows stretching"
        ],
        "looks": [
          "loose cotton shirt and trousers each",
          "long tunic and head cloth each",
          "wrapped linen cloth and scarf each"
        ]
      },
      "silence vs. the wind": {
        "locs": [
          "Simpson Desert Australia red dune noon",
          "Taklamakan China Silk Road ancient route",
          "Namib fog coastal desert ghost ship distant"
        ],
        "poses": [
          "both watching a storm wall roll toward them",
          "both kneeling to examine something strange in the sand",
          "both bracing against the wind, scarves whipping"
        ],
        "looks": [
          "expedition layers and gloves each",
          "windbreaker and wrapped face cloth each",
          "goggles and dust scarves each"
        ]
      },
      "small vs. infinite": {
        "locs": [
          "Lencois Maranhenses Brazil white dune lagoon",
          "Black Rock Desert Nevada vast flat nothing",
          "Danakil Depression Ethiopia hottest place earth"
        ],
        "poses": [
          "both lying back on the flat, staring at the sky",
          "both mirrored in the thin sheet of water",
          "both walking together across the white, shadows long"
        ],
        "looks": [
          "bleached linen and straw hat each",
          "white shirt and light trousers each",
          "pale cotton outfit and sunglasses each"
        ]
      },
      "lost vs. found": {
        "locs": [
          "Death Valley Zabriskie Point badlands dawn",
          "Painted Desert Arizona colour band formation",
          "Negev desert Ramon crater vast geological"
        ],
        "poses": [
          "both climbing a ridge, hands reaching back",
          "both resting in the shade of an overhang",
          "both standing against the towering rock, small and still"
        ],
        "looks": [
          "rolled-up sleeves and sturdy boots each",
          "khaki shirt and canvas trousers each",
          "dusty explorer jacket and wide hat each"
        ]
      },
      "the oasis vs. the illusion": {
        "locs": [
          "Arabian desert camel caravan horizon line dawn",
          "Atacama Chile night sky clearest stars world",
          "Sahara oasis palm trees mirage heat shimmer"
        ],
        "poses": [
          "both gazing up at an explosion of stars",
          "both leading a camel at the edge of dawn",
          "both sitting close by the fire, faces lit gold"
        ],
        "looks": [
          "wool blanket over linen each",
          "dark jackets and scarves each",
          "thick wrapped layers against the night chill each"
        ]
      }
    },
    "locs": [
      "a Sahara dune sea at sunset, tiny figures on the horizon",
      "Moroccan desert Merzouga dune sea sunset gold",
      "Rub al Khali Empty Quarter dune sea endless",
      "Rub al Khali dune crest wind sand stream",
      "Sossusvlei Namibia dune red iron oxide dawn",
      "Namib vlei dead trees orange dune dawn iconic",
      "Wadi Rum red rock Jordan dawn long shadow",
      "Jordanian desert ancient Nabataean rock city Petra dusk",
      "Arizona Monument Valley sandstone butte long shadow",
      "Death Valley Zabriskie Point badlands dawn",
      "Painted Desert Arizona colour band formation",
      "Negev desert Ramon crater vast geological",
      "Judean desert cave dwelling ancient",
      "Death Valley salt flat noon bleached vast white",
      "White Sands New Mexico gypsum dune noon",
      "Atacama salt flat mirror sky reflection",
      "Lencois Maranhenses Brazil white dune lagoon",
      "Black Rock Desert Nevada vast flat nothing",
      "Danakil Depression Ethiopia hottest place earth",
      "Atacama Chile night sky clearest stars world",
      "Sahara oasis palm trees mirage heat shimmer",
      "Wadi Rum desert camp fire night stars",
      "Arabian desert camel caravan horizon line dawn",
      "Gobi Mongolia vast flat sand storm approaching",
      "Sonoran desert saguaro cactus sunset Arizona",
      "Great Sand Dunes Colorado snow mountain beyond",
      "Simpson Desert Australia red dune noon",
      "Taklamakan China Silk Road ancient route",
      "Namib fog coastal desert ghost ship distant",
      "Chilean Atacama lava field volcanic moon"
    ],
    "poses": [
      "both tiny on a dune crest, long shadows stretching",
      "both sliding down the slope, sand streaming",
      "both sitting side by side, watching the colour change",
      "both standing against the towering rock, small and still",
      "both climbing a ridge, hands reaching back",
      "both resting in the shade of an overhang",
      "both walking together across the white, shadows long",
      "both lying back on the flat, staring at the sky",
      "both mirrored in the thin sheet of water",
      "both sitting close by the fire, faces lit gold",
      "both gazing up at an explosion of stars",
      "both leading a camel at the edge of dawn",
      "both bracing against the wind, scarves whipping",
      "both watching a storm wall roll toward them",
      "both kneeling to examine something strange in the sand"
    ],
    "looks": [
      "wrapped linen cloth and scarf each",
      "loose cotton shirt and trousers each",
      "long tunic and head cloth each",
      "dusty explorer jacket and wide hat each",
      "rolled-up sleeves and sturdy boots each",
      "khaki shirt and canvas trousers each",
      "pale cotton outfit and sunglasses each",
      "bleached linen and straw hat each",
      "white shirt and light trousers each",
      "thick wrapped layers against the night chill each",
      "wool blanket over linen each",
      "dark jackets and scarves each",
      "goggles and dust scarves each",
      "expedition layers and gloves each",
      "windbreaker and wrapped face cloth each"
    ],
    "promptSuffix": "Colour grade: the specific palettes of specific deserts — Wadi Rum red, Sahara gold, Death Valley bleached white, Atacama violet night. The scale of the land against the smallness of the person."
  },
  {
    "id": "rain",
    "name": "THE RAIN",
    "sub": "Monsoon, Drizzle, Downpour & the In-Between",
    "color": "#3a5a6a",
    "tensions": [
      "soaked vs. sheltered",
      "the umbrella vs. the giving up",
      "before vs. after",
      "the drizzle vs. the downpour",
      "together in it vs. sheltered",
      "refreshed vs. ruined",
      "the grey vs. the colour after",
      "rain as blessing vs. curse",
      "waiting it out vs. walking through",
      "the sound of it vs. the silence after"
    ],
    "affinities": {
      "soaked vs. sheltered": {
        "locs": [
          "tropical downpour beach shelter dramatic",
          "Scottish highland sudden downpour open moor",
          "New York summer downpour steam street"
        ],
        "poses": [
          "both running for cover, laughing",
          "both pressed in a doorway, soaked and breathless",
          "both caught mid-sprint, clothes streaming"
        ],
        "looks": [
          "summer dress and light shirt, soaked each",
          "jeans and tee, soaked through each",
          "linen shirt and shorts, drenched each"
        ]
      },
      "the umbrella vs. the giving up": {
        "locs": [
          "London grey drizzle Waterloo Bridge umbrella commute",
          "Edinburgh drizzle grey castle behind mist",
          "Dublin drizzle grey Georgian street umbrella"
        ],
        "poses": [
          "both huddled close, shoulders touching",
          "both hurrying along, newspapers over their heads",
          "both stopped mid-step, looking up at the grey sky"
        ],
        "looks": [
          "wool coat and scarf each",
          "waterproof jacket and boots each",
          "raincoat and rubber boots each"
        ]
      },
      "before vs. after": {
        "locs": [
          "after rain Paris cobblestone reflection puddle golden",
          "after rain Tokyo neon reflection puddle night",
          "after rain London Victorian street reflection lamp"
        ],
        "poses": [
          "both stepping through puddles, reflections at their feet",
          "both looking up as the clouds break, rain still on their faces, grinning",
          "both leaning on a lamp post, wet and smiling"
        ],
        "looks": [
          "damp coat and bright scarf each",
          "wet hair and open jacket each",
          "rolled trousers and boots each"
        ]
      },
      "the drizzle vs. the downpour": {
        "locs": [
          "Glasgow drizzle grey tenement street",
          "Portland Oregon grey drizzle everyday",
          "London grey drizzle Waterloo Bridge umbrella commute"
        ],
        "poses": [
          "both huddled close, shoulders touching",
          "both hurrying along, newspapers over their heads",
          "both stopped mid-step, looking up at the grey sky"
        ],
        "looks": [
          "wool coat and scarf each",
          "waterproof jacket and boots each",
          "raincoat and rubber boots each"
        ]
      },
      "together in it vs. sheltered": {
        "locs": [
          "a Mumbai street in the first monsoon rain, people dancing",
          "Kerala monsoon paddy field rain dramatic",
          "a Bangkok monsoon street, motorbikes throwing up spray"
        ],
        "poses": [
          "both arms open to the sky, drenched and laughing",
          "both wading through ankle-deep water, shoes in hand",
          "both dancing in the flood, faces turned up"
        ],
        "looks": [
          "soaked bright cotton clothes each",
          "wet shirts clinging, bare feet each",
          "thin dresses and rolled trousers, drenched each"
        ]
      },
      "refreshed vs. ruined": {
        "locs": [
          "Paris summer downpour cafe awning shelter",
          "Rome sudden downpour fountain piazza",
          "tropical downpour beach shelter dramatic"
        ],
        "poses": [
          "both running for cover, laughing",
          "both pressed in a doorway, soaked and breathless",
          "both caught mid-sprint, clothes streaming"
        ],
        "looks": [
          "summer dress and light shirt, soaked each",
          "jeans and tee, soaked through each",
          "linen shirt and shorts, drenched each"
        ]
      },
      "the grey vs. the colour after": {
        "locs": [
          "rainbow after storm field dramatic",
          "after rain Paris cobblestone reflection puddle golden",
          "after rain Tokyo neon reflection puddle night"
        ],
        "poses": [
          "both stepping through puddles, reflections at their feet",
          "both looking up as the clouds break, rain still on their faces, grinning",
          "both leaning on a lamp post, wet and smiling"
        ],
        "looks": [
          "damp coat and bright scarf each",
          "wet hair and open jacket each",
          "rolled trousers and boots each"
        ]
      },
      "rain as blessing vs. curse": {
        "locs": [
          "Hanoi monsoon street rain dramatic tropical",
          "Kolkata monsoon street rain reflection puddle",
          "after monsoon street reflection India dramatic"
        ],
        "poses": [
          "both arms open to the sky, drenched and laughing",
          "both wading through ankle-deep water, shoes in hand",
          "both dancing in the flood, faces turned up"
        ],
        "looks": [
          "soaked bright cotton clothes each",
          "wet shirts clinging, bare feet each",
          "thin dresses and rolled trousers, drenched each"
        ]
      },
      "waiting it out vs. walking through": {
        "locs": [
          "Blade Runner noir rain alley neon wet reflection night",
          "Los Angeles rain 1940s noir street",
          "Chandler rain San Francisco fog hill night"
        ],
        "poses": [
          "both walking fast, collars up, shoulders hunched",
          "both pressed against a wall, watching the road",
          "one shielding the other beneath a coat"
        ],
        "looks": [
          "long dark coat and turned-up collar each",
          "trench coat and fedora each",
          "leather jacket and glistening hair each"
        ]
      },
      "the sound of it vs. the silence after": {
        "locs": [
          "Icelandic rain dramatic rainbow cliff",
          "Vancouver rain forest dramatic mist",
          "Japanese rain bamboo forest atmospheric"
        ],
        "poses": [
          "both small and still beneath the vast wet landscape",
          "both standing with hoods up, watching the mist rise",
          "both facing the weather, hair whipping"
        ],
        "looks": [
          "waterproof jacket and hood each",
          "hiking rain gear each",
          "long coat and boots each"
        ]
      }
    },
    "locs": [
      "a Mumbai street in the first monsoon rain, people dancing",
      "Kerala monsoon paddy field rain dramatic",
      "a Bangkok monsoon street, motorbikes throwing up spray",
      "Hanoi monsoon street rain dramatic tropical",
      "Kolkata monsoon street rain reflection puddle",
      "after monsoon street reflection India dramatic",
      "Blade Runner noir rain alley neon wet reflection night",
      "Los Angeles rain 1940s noir street",
      "Chandler rain San Francisco fog hill night",
      "film noir wet pavement street lamp reflection",
      "Tokyo alley rain neon reflection night narrow",
      "London grey drizzle Waterloo Bridge umbrella commute",
      "Edinburgh drizzle grey castle behind mist",
      "Dublin drizzle grey Georgian street umbrella",
      "Glasgow drizzle grey tenement street",
      "Portland Oregon grey drizzle everyday",
      "tropical downpour beach shelter dramatic",
      "Scottish highland sudden downpour open moor",
      "New York summer downpour steam street",
      "Paris summer downpour cafe awning shelter",
      "Rome sudden downpour fountain piazza",
      "Icelandic rain dramatic rainbow cliff",
      "Vancouver rain forest dramatic mist",
      "Japanese rain bamboo forest atmospheric",
      "Norwegian fjord rain mist dramatic",
      "New Zealand rain rainforest dramatic lush",
      "after rain Paris cobblestone reflection puddle golden",
      "after rain Tokyo neon reflection puddle night",
      "after rain London Victorian street reflection lamp",
      "rainbow after storm field dramatic"
    ],
    "poses": [
      "both arms open to the sky, drenched and laughing",
      "both wading through ankle-deep water, shoes in hand",
      "both dancing in the flood, faces turned up",
      "both walking fast, collars up, shoulders hunched",
      "both pressed against a wall, watching the road",
      "one shielding the other beneath a coat",
      "both huddled close, shoulders touching",
      "both hurrying along, newspapers over their heads",
      "both stopped mid-step, looking up at the grey sky",
      "both running for cover, laughing",
      "both pressed in a doorway, soaked and breathless",
      "both caught mid-sprint, clothes streaming",
      "both small and still beneath the vast wet landscape",
      "both standing with hoods up, watching the mist rise",
      "both facing the weather, hair whipping",
      "both stepping through puddles, reflections at their feet",
      "both looking up as the clouds break, rain still on their faces, grinning",
      "both leaning on a lamp post, wet and smiling"
    ],
    "looks": [
      "soaked bright cotton clothes each",
      "wet shirts clinging, bare feet each",
      "thin dresses and rolled trousers, drenched each",
      "long dark coat and turned-up collar each",
      "trench coat and fedora each",
      "leather jacket and glistening hair each",
      "wool coat and scarf each",
      "waterproof jacket and boots each",
      "raincoat and rubber boots each",
      "summer dress and light shirt, soaked each",
      "jeans and tee, soaked through each",
      "linen shirt and shorts, drenched each",
      "waterproof jacket and hood each",
      "hiking rain gear each",
      "long coat and boots each",
      "damp coat and bright scarf each",
      "wet hair and open jacket each",
      "rolled trousers and boots each"
    ],
    "promptSuffix": "Colour grade: the specific quality of different rains — Mumbai monsoon first rain joy, London grey drizzle flat, noir rain neon reflection, tropical downpour dramatic. The rain defines the world."
  },
  {
    "id": "cold",
    "name": "THE COLD",
    "sub": "Ice & Silence",
    "color": "#88ccdd",
    "tensions": [
      "warm vs. frozen",
      "breath vs. stillness",
      "snug vs. brave",
      "motion vs. ice",
      "alive vs. still",
      "soft vs. brittle",
      "huddled vs. striding",
      "fire vs. white",
      "held vs. numb",
      "burning inside vs. frozen out",
      "shelter vs. exposure",
      "thaw vs. freeze",
      "heartbeat vs. blizzard",
      "moving vs. hypothermic",
      "found vs. whiteout",
      "light vs. whiteout",
      "ice vs. skin",
      "body heat vs. cold air",
      "glacier vs. moment",
      "winter vs. will"
    ],
    "locs": [
      "frozen lake at first light crack pattern",
      "Russia Baikal clear ice walking",
      "Finland ice lake sauna shore",
      "Norway frozen fjord reflection",
      "Sweden frozen archipelago island",
      "Faroe Islands frozen waterfall",
      "Scotland winter glen frozen burn",
      "Maine coast harbor frozen",
      "Patagonia winter wind ice lake",
      "tundra flat under white sky",
      "Svalbard glacier calving edge",
      "Iceland black sand and snow",
      "Greenland ice sheet horizon",
      "Alaska Brooks Range winter",
      "Canada Yukon wilderness freeze",
      "Siberian taiga frozen river",
      "Antarctic research station exterior",
      "Sub-Antarctic island storm snow",
      "Lapland reindeer forest snow",
      "Vermont maple forest snow",
      "Japan Hokkaido snow forest",
      "Japan Aomori snow trees",
      "South Korea Jiri mountain snow",
      "Slovenia Triglav winter snow",
      "Czech Krkonose winter forest",
      "snowfield before storm dark sky",
      "ski resort predawn gondola loading",
      "Colorado high alpine winter meadow",
      "Utah Bryce Canyon snow hoodoos",
      "Spain Pyrenees winter pass",
      "Austria Dachstein glacier winter",
      "Switzerland Jungfrau winter",
      "Italy Dolomites winter ice",
      "Poland Tatra winter ridge",
      "Romania Fagaras winter ridge",
      "Montana big sky winter open",
      "Wyoming Yellowstone winter steam",
      "New Zealand South Island winter",
      "Kazakhstan steppe winter deep",
      "Kyrgyz winter yurt snow",
      "Tibet winter plateau wind",
      "Lesotho highland snow blanket",
      "Drakensberg winter frost dawn",
      "Morocco Atlas snow",
      "Bhutan winter mountain dzong",
      "Pakistan K2 base camp winter",
      "Nepal Thorong La winter crossing",
      "Bulgaria Rila winter monastery",
      "ice hall empty arena",
      "Canada Quebec winter ice hotel",
      "China Harbin ice sculpture"
    ],
    "poses": [
      "both skating hand in hand across the glassy surface",
      "one sliding on their knees toward the other, laughing",
      "both lying flat, listening to it creak",
      "both walking carefully, testing each step, breath steaming",
      "both tiny against the white immensity, hand in hand",
      "both huddled together, backs to the wind",
      "both trudging forward, heads down, roped together",
      "one pointing at the horizon, the other squinting through goggles",
      "both catching flakes on their tongues, laughing",
      "one brushing the powder from the other's hat",
      "both walking arm in arm beneath the heavy branches",
      "both sitting on a log, a flask steaming between them",
      "both carving down the slope side by side, spray flying",
      "both loading onto the lift, laughing, skis crossed",
      "both sitting outside the chalet, wrapped in blankets, hot chocolate in hand",
      "both skiing toward the camera, goggles pushed up",
      "both walking toward the horizon, scarves streaming",
      "both riding a snowmobile, one holding on tight",
      "both sitting by a fire, hands out to the flames",
      "both standing close, breath mingling, wide sky overhead",
      "both bowing their heads, prayer flags snapping around them",
      "both climbing the steps, breath ragged, smiling",
      "both resting against a wall, steaming cups in hand",
      "both standing still, the thin air ringing around them",
      "both laughing, hands pressed to a glowing wall",
      "both posing beside a giant sculpted figure, breath misting",
      "both sipping from glasses carved from the walls",
      "both sliding down a glittering chute, shrieking with joy"
    ],
    "looks": [
      "chunky knit sweaters and skates each",
      "wool coats and fur-trimmed hats each",
      "padded jackets and woolly scarves each",
      "heavy parkas with fur hoods each",
      "insulated expedition suits and goggles each",
      "thick down jackets and balaclavas each",
      "red wool coats and bobble hats each",
      "tartan scarves and long woolly coats each",
      "plaid shirts and padded vests each",
      "colourful ski jackets and salopettes each",
      "retro ski suits and bobble hats each",
      "après-ski sweaters and fur boots each",
      "wool coats and fur hats each",
      "embroidered sheepskin jackets and boots each",
      "heavy knit sweaters and thick scarves each",
      "red wool robes and quilted jackets each",
      "layered woollens and trekking boots each",
      "wool hats and down jackets each",
      "glittering après outfits and furry boots each",
      "long coats and sequinned gloves each",
      "bright winter jackets and thermal hats each"
    ],
    "affinities": {
      "warm vs. frozen": {
        "locs": [
          "ice hall empty arena",
          "Canada Quebec winter ice hotel",
          "China Harbin ice sculpture"
        ],
        "poses": [
          "both laughing, hands pressed to a glowing wall",
          "both posing beside a giant sculpted figure, breath misting",
          "both sipping from glasses carved from the walls"
        ],
        "looks": [
          "glittering après outfits and furry boots each",
          "long coats and sequinned gloves each",
          "bright winter jackets and thermal hats each"
        ]
      },
      "breath vs. stillness": {
        "locs": [
          "tundra flat under white sky",
          "Svalbard glacier calving edge",
          "Iceland black sand and snow"
        ],
        "poses": [
          "both tiny against the white immensity, hand in hand",
          "both huddled together, backs to the wind",
          "both trudging forward, heads down, roped together"
        ],
        "looks": [
          "heavy parkas with fur hoods each",
          "insulated expedition suits and goggles each",
          "thick down jackets and balaclavas each"
        ]
      },
      "snug vs. brave": {
        "locs": [
          "Greenland ice sheet horizon",
          "Alaska Brooks Range winter",
          "Canada Yukon wilderness freeze"
        ],
        "poses": [
          "both huddled together, backs to the wind",
          "both trudging forward, heads down, roped together",
          "one pointing at the horizon, the other squinting through goggles"
        ],
        "looks": [
          "insulated expedition suits and goggles each",
          "thick down jackets and balaclavas each",
          "heavy parkas with fur hoods each"
        ]
      },
      "motion vs. ice": {
        "locs": [
          "frozen lake at first light crack pattern",
          "Russia Baikal clear ice walking",
          "Finland ice lake sauna shore"
        ],
        "poses": [
          "both skating hand in hand across the glassy surface",
          "one sliding on their knees toward the other, laughing",
          "both lying flat, listening to it creak"
        ],
        "looks": [
          "chunky knit sweaters and skates each",
          "wool coats and fur-trimmed hats each",
          "padded jackets and woolly scarves each"
        ]
      },
      "alive vs. still": {
        "locs": [
          "Lapland reindeer forest snow",
          "Vermont maple forest snow",
          "Japan Hokkaido snow forest"
        ],
        "poses": [
          "both catching flakes on their tongues, laughing",
          "one brushing the powder from the other's hat",
          "both walking arm in arm beneath the heavy branches"
        ],
        "looks": [
          "red wool coats and bobble hats each",
          "tartan scarves and long woolly coats each",
          "plaid shirts and padded vests each"
        ]
      },
      "soft vs. brittle": {
        "locs": [
          "Japan Aomori snow trees",
          "South Korea Jiri mountain snow",
          "Slovenia Triglav winter snow"
        ],
        "poses": [
          "one brushing the powder from the other's hat",
          "both walking arm in arm beneath the heavy branches",
          "both sitting on a log, a flask steaming between them"
        ],
        "looks": [
          "tartan scarves and long woolly coats each",
          "plaid shirts and padded vests each",
          "red wool coats and bobble hats each"
        ]
      },
      "huddled vs. striding": {
        "locs": [
          "Siberian taiga frozen river",
          "Antarctic research station exterior",
          "Sub-Antarctic island storm snow"
        ],
        "poses": [
          "both trudging forward, heads down, roped together",
          "one pointing at the horizon, the other squinting through goggles",
          "both tiny against the white immensity, hand in hand"
        ],
        "looks": [
          "thick down jackets and balaclavas each",
          "heavy parkas with fur hoods each",
          "insulated expedition suits and goggles each"
        ]
      },
      "fire vs. white": {
        "locs": [
          "Montana big sky winter open",
          "Wyoming Yellowstone winter steam",
          "New Zealand South Island winter"
        ],
        "poses": [
          "both walking toward the horizon, scarves streaming",
          "both riding a snowmobile, one holding on tight",
          "both sitting by a fire, hands out to the flames"
        ],
        "looks": [
          "wool coats and fur hats each",
          "embroidered sheepskin jackets and boots each",
          "heavy knit sweaters and thick scarves each"
        ]
      },
      "held vs. numb": {
        "locs": [
          "snowfield before storm dark sky",
          "ski resort predawn gondola loading",
          "Colorado high alpine winter meadow"
        ],
        "poses": [
          "both carving down the slope side by side, spray flying",
          "both loading onto the lift, laughing, skis crossed",
          "both sitting outside the chalet, wrapped in blankets, hot chocolate in hand"
        ],
        "looks": [
          "colourful ski jackets and salopettes each",
          "retro ski suits and bobble hats each",
          "après-ski sweaters and fur boots each"
        ]
      },
      "burning inside vs. frozen out": {
        "locs": [
          "Utah Bryce Canyon snow hoodoos",
          "Spain Pyrenees winter pass",
          "Austria Dachstein glacier winter"
        ],
        "poses": [
          "both loading onto the lift, laughing, skis crossed",
          "both sitting outside the chalet, wrapped in blankets, hot chocolate in hand",
          "both skiing toward the camera, goggles pushed up"
        ],
        "looks": [
          "retro ski suits and bobble hats each",
          "après-ski sweaters and fur boots each",
          "colourful ski jackets and salopettes each"
        ]
      },
      "shelter vs. exposure": {
        "locs": [
          "Bhutan winter mountain dzong",
          "Pakistan K2 base camp winter",
          "Nepal Thorong La winter crossing"
        ],
        "poses": [
          "both bowing their heads, prayer flags snapping around them",
          "both climbing the steps, breath ragged, smiling",
          "both resting against a wall, steaming cups in hand"
        ],
        "looks": [
          "red wool robes and quilted jackets each",
          "layered woollens and trekking boots each",
          "wool hats and down jackets each"
        ]
      },
      "thaw vs. freeze": {
        "locs": [
          "Norway frozen fjord reflection",
          "Sweden frozen archipelago island",
          "Faroe Islands frozen waterfall"
        ],
        "poses": [
          "one sliding on their knees toward the other, laughing",
          "both lying flat, listening to it creak",
          "both walking carefully, testing each step, breath steaming"
        ],
        "looks": [
          "wool coats and fur-trimmed hats each",
          "padded jackets and woolly scarves each",
          "chunky knit sweaters and skates each"
        ]
      },
      "heartbeat vs. blizzard": {
        "locs": [
          "Switzerland Jungfrau winter",
          "Italy Dolomites winter ice",
          "Poland Tatra winter ridge"
        ],
        "poses": [
          "both sitting outside the chalet, wrapped in blankets, hot chocolate in hand",
          "both skiing toward the camera, goggles pushed up",
          "both carving down the slope side by side, spray flying"
        ],
        "looks": [
          "après-ski sweaters and fur boots each",
          "colourful ski jackets and salopettes each",
          "retro ski suits and bobble hats each"
        ]
      },
      "moving vs. hypothermic": {
        "locs": [
          "Kazakhstan steppe winter deep",
          "Kyrgyz winter yurt snow",
          "Tibet winter plateau wind"
        ],
        "poses": [
          "both riding a snowmobile, one holding on tight",
          "both sitting by a fire, hands out to the flames",
          "both standing close, breath mingling, wide sky overhead"
        ],
        "looks": [
          "embroidered sheepskin jackets and boots each",
          "heavy knit sweaters and thick scarves each",
          "wool coats and fur hats each"
        ]
      },
      "found vs. whiteout": {
        "locs": [
          "tundra flat under white sky",
          "Svalbard glacier calving edge",
          "Iceland black sand and snow"
        ],
        "poses": [
          "one pointing at the horizon, the other squinting through goggles",
          "both tiny against the white immensity, hand in hand",
          "both huddled together, backs to the wind"
        ],
        "looks": [
          "heavy parkas with fur hoods each",
          "insulated expedition suits and goggles each",
          "thick down jackets and balaclavas each"
        ]
      },
      "light vs. whiteout": {
        "locs": [
          "Lesotho highland snow blanket",
          "Drakensberg winter frost dawn",
          "Morocco Atlas snow"
        ],
        "poses": [
          "both sitting by a fire, hands out to the flames",
          "both standing close, breath mingling, wide sky overhead",
          "both walking toward the horizon, scarves streaming"
        ],
        "looks": [
          "heavy knit sweaters and thick scarves each",
          "wool coats and fur hats each",
          "embroidered sheepskin jackets and boots each"
        ]
      },
      "ice vs. skin": {
        "locs": [
          "Scotland winter glen frozen burn",
          "Maine coast harbor frozen",
          "Patagonia winter wind ice lake"
        ],
        "poses": [
          "both lying flat, listening to it creak",
          "both walking carefully, testing each step, breath steaming",
          "both skating hand in hand across the glassy surface"
        ],
        "looks": [
          "padded jackets and woolly scarves each",
          "chunky knit sweaters and skates each",
          "wool coats and fur-trimmed hats each"
        ]
      },
      "body heat vs. cold air": {
        "locs": [
          "Czech Krkonose winter forest",
          "Lapland reindeer forest snow",
          "Vermont maple forest snow"
        ],
        "poses": [
          "both walking arm in arm beneath the heavy branches",
          "both sitting on a log, a flask steaming between them",
          "both catching flakes on their tongues, laughing"
        ],
        "looks": [
          "plaid shirts and padded vests each",
          "red wool coats and bobble hats each",
          "tartan scarves and long woolly coats each"
        ]
      },
      "glacier vs. moment": {
        "locs": [
          "Bulgaria Rila winter monastery",
          "Bhutan winter mountain dzong",
          "Pakistan K2 base camp winter"
        ],
        "poses": [
          "both climbing the steps, breath ragged, smiling",
          "both resting against a wall, steaming cups in hand",
          "both standing still, the thin air ringing around them"
        ],
        "looks": [
          "layered woollens and trekking boots each",
          "wool hats and down jackets each",
          "red wool robes and quilted jackets each"
        ]
      },
      "winter vs. will": {
        "locs": [
          "Romania Fagaras winter ridge",
          "snowfield before storm dark sky",
          "ski resort predawn gondola loading"
        ],
        "poses": [
          "both skiing toward the camera, goggles pushed up",
          "both carving down the slope side by side, spray flying",
          "both loading onto the lift, laughing, skis crossed"
        ],
        "looks": [
          "colourful ski jackets and salopettes each",
          "retro ski suits and bobble hats each",
          "après-ski sweaters and fur boots each"
        ]
      }
    },
    "promptSuffix": "Colour grade: cool, de-saturated, blue-white palette. Visible breath where temperatures warrant it. The cold should be palpable — not a backdrop but a physical presence."
  },
  {
    "id": "night",
    "name": "THE NIGHT",
    "sub": "After Dark",
    "color": "#9966cc",
    "tensions": [
      "light vs. dark",
      "awake vs. asleep",
      "seen vs. unseen",
      "late vs. early",
      "energy vs. calm",
      "danger vs. safety",
      "hidden vs. exposed",
      "real vs. imagined",
      "after vs. before",
      "alive vs. still",
      "searching vs. found",
      "open vs. closed",
      "alone vs. noticed",
      "noise vs. quiet hour",
      "moving vs. paralyzed",
      "chasing vs. wandering",
      "streetlit vs. shadow",
      "neon-free dark vs. lit",
      "awake vs. dreaming",
      "night shift vs. day world"
    ],
    "locs": [
      "street lamp cone of light empty",
      "predawn empty boulevard",
      "rain-soaked empty street lamp reflection",
      "a city bridge, the walkways empty on either side",
      "underground car park empty level",
      "phone box interior lit",
      "underpass graffiti night colour",
      "park night fountain lit",
      "24h diner at 3am",
      "night club exterior queue gone",
      "casino exit early hours",
      "kebab shop 2am queue",
      "stadium exterior night event over",
      "theatre stage door night",
      "concert venue exit after",
      "bar exterior last call street",
      "arcade empty closing time",
      "bowling alley last game",
      "hotel lobby late night",
      "a late-night pharmacy glowing at 4am",
      "harbour lights reflection water night",
      "ferry terminal last boat gone",
      "train station concourse empty night",
      "airport arrivals 5am",
      "fuel station forecourt night",
      "empty beach night city beyond",
      "night bus last stop end line",
      "rooftop at midnight city below",
      "neon sign alley close",
      "botanical garden night event",
      "Tokyo Shinjuku Kabukicho neon",
      "Osaka Dotonbori night reflection",
      "Seoul Hongdae night street",
      "Hong Kong Mong Kok night dense",
      "Taipei night market open",
      "Bangkok Patpong night market",
      "Ho Chi Minh night street food",
      "Singapore Clarke Quay night",
      "Kuala Lumpur Petaling night",
      "New York Times Square 4am",
      "Las Vegas strip 3am",
      "Chicago Riverwalk night",
      "Miami South Beach night",
      "New Orleans Bourbon St late",
      "Nashville Broadway night",
      "London West End 2am",
      "Paris Pigalle night",
      "Berlin Kurfürstendamm night",
      "Brussels Grande Place night",
      "Prague Wenceslas night",
      "Amsterdam canal at night, bridges lit"
    ],
    "poses": [
      "both walking arm in arm through the pool of gold, shadows stretching",
      "one leaning on the post, the other twirling beneath it",
      "both sitting on the kerb, shoes off, laughing quietly",
      "both lying on the empty tarmac, staring up",
      "both stumbling out, arms around each other, laughing at nothing",
      "both sharing a paper bag of chips, sitting on the step",
      "one in a borrowed jacket, the other holding their shoes",
      "both slumped against the wall, glowing from the evening",
      "both waiting with their bags at their feet, tired and smiling",
      "one asleep on the other's shoulder",
      "both pressed to the window, watching the world go by",
      "both running to catch the last departure, hand in hand",
      "both leaning on the edge, the glow of the city spread beneath them",
      "both sitting back to back, sharing a bottle",
      "both dancing slowly to music from a phone",
      "both pointing out the glittering towers below",
      "both swallowed by the crowd, holding hands tightly",
      "both eating from skewers, faces lit in colour",
      "both reflected in the shop window, laughing",
      "both shouting over the noise, heads together",
      "both walking the strip, arms swinging, in sync",
      "both striking a playful pose beneath a glowing marquee, lights fizzing overhead",
      "both leaning out of a taxi, laughing",
      "both dancing in the middle of the road",
      "both strolling the cobbles, collars up, close together",
      "both lingering under the arches, whispering",
      "both stopping to watch a performer, delighted",
      "both toasting each other on a quiet square"
    ],
    "looks": [
      "dark denim and leather jackets each",
      "long coats and scarves each",
      "oversized hoodies and slim jeans each",
      "party dress and rumpled shirt each",
      "sequin top and leather jacket each",
      "after-party smart casual, collars undone each",
      "travel-worn coats and backpacks each",
      "cosy knitwear and sneakers each",
      "trench coats and tote bags each",
      "evening wear under oversized coats each",
      "dark dresses and tailored jackets each",
      "silk shirts and leather jackets each",
      "bright oversized jackets and sneakers each",
      "pastel layered streetwear each",
      "black techwear and silver accents each",
      "glam evening outfits each",
      "vintage-style cocktail dress and suit each",
      "bold coloured jackets and boots each",
      "long wool coats and silk scarves each",
      "dark overcoats and leather gloves each",
      "tailored jackets and smart boots each"
    ],
    "affinities": {
      "light vs. dark": {
        "locs": [
          "street lamp cone of light empty",
          "predawn empty boulevard",
          "rain-soaked empty street lamp reflection"
        ],
        "poses": [
          "both walking arm in arm through the pool of gold, shadows stretching",
          "one leaning on the post, the other twirling beneath it",
          "both sitting on the kerb, shoes off, laughing quietly"
        ],
        "looks": [
          "dark denim and leather jackets each",
          "long coats and scarves each",
          "oversized hoodies and slim jeans each"
        ]
      },
      "awake vs. asleep": {
        "locs": [
          "hotel lobby late night",
          "a late-night pharmacy glowing at 4am",
          "harbour lights reflection water night"
        ],
        "poses": [
          "both waiting with their bags at their feet, tired and smiling",
          "one asleep on the other's shoulder",
          "both pressed to the window, watching the world go by"
        ],
        "looks": [
          "travel-worn coats and backpacks each",
          "cosy knitwear and sneakers each",
          "trench coats and tote bags each"
        ]
      },
      "seen vs. unseen": {
        "locs": [
          "a city bridge, the walkways empty on either side",
          "underground car park empty level",
          "phone box interior lit"
        ],
        "poses": [
          "one leaning on the post, the other twirling beneath it",
          "both sitting on the kerb, shoes off, laughing quietly",
          "both lying on the empty tarmac, staring up"
        ],
        "looks": [
          "long coats and scarves each",
          "oversized hoodies and slim jeans each",
          "dark denim and leather jackets each"
        ]
      },
      "late vs. early": {
        "locs": [
          "ferry terminal last boat gone",
          "train station concourse empty night",
          "airport arrivals 5am"
        ],
        "poses": [
          "one asleep on the other's shoulder",
          "both pressed to the window, watching the world go by",
          "both running to catch the last departure, hand in hand"
        ],
        "looks": [
          "cosy knitwear and sneakers each",
          "trench coats and tote bags each",
          "travel-worn coats and backpacks each"
        ]
      },
      "energy vs. calm": {
        "locs": [
          "24h diner at 3am",
          "night club exterior queue gone",
          "casino exit early hours"
        ],
        "poses": [
          "both stumbling out, arms around each other, laughing at nothing",
          "both sharing a paper bag of chips, sitting on the step",
          "one in a borrowed jacket, the other holding their shoes"
        ],
        "looks": [
          "party dress and rumpled shirt each",
          "sequin top and leather jacket each",
          "after-party smart casual, collars undone each"
        ]
      },
      "danger vs. safety": {
        "locs": [
          "underpass graffiti night colour",
          "park night fountain lit",
          "street lamp cone of light empty"
        ],
        "poses": [
          "both sitting on the kerb, shoes off, laughing quietly",
          "both lying on the empty tarmac, staring up",
          "both walking arm in arm through the pool of gold, shadows stretching"
        ],
        "looks": [
          "oversized hoodies and slim jeans each",
          "dark denim and leather jackets each",
          "long coats and scarves each"
        ]
      },
      "hidden vs. exposed": {
        "locs": [
          "rooftop at midnight city below",
          "neon sign alley close",
          "botanical garden night event"
        ],
        "poses": [
          "both leaning on the edge, the glow of the city spread beneath them",
          "both sitting back to back, sharing a bottle",
          "both dancing slowly to music from a phone"
        ],
        "looks": [
          "evening wear under oversized coats each",
          "dark dresses and tailored jackets each",
          "silk shirts and leather jackets each"
        ]
      },
      "real vs. imagined": {
        "locs": [
          "Tokyo Shinjuku Kabukicho neon",
          "Osaka Dotonbori night reflection",
          "Seoul Hongdae night street"
        ],
        "poses": [
          "both swallowed by the crowd, holding hands tightly",
          "both eating from skewers, faces lit in colour",
          "both reflected in the shop window, laughing"
        ],
        "looks": [
          "bright oversized jackets and sneakers each",
          "pastel layered streetwear each",
          "black techwear and silver accents each"
        ]
      },
      "after vs. before": {
        "locs": [
          "kebab shop 2am queue",
          "stadium exterior night event over",
          "theatre stage door night"
        ],
        "poses": [
          "both sharing a paper bag of chips, sitting on the step",
          "one in a borrowed jacket, the other holding their shoes",
          "both slumped against the wall, glowing from the evening"
        ],
        "looks": [
          "sequin top and leather jacket each",
          "after-party smart casual, collars undone each",
          "party dress and rumpled shirt each"
        ]
      },
      "alive vs. still": {
        "locs": [
          "New York Times Square 4am",
          "Las Vegas strip 3am",
          "Chicago Riverwalk night"
        ],
        "poses": [
          "both walking the strip, arms swinging, in sync",
          "both striking a playful pose beneath a glowing marquee, lights fizzing overhead",
          "both leaning out of a taxi, laughing"
        ],
        "looks": [
          "glam evening outfits each",
          "vintage-style cocktail dress and suit each",
          "bold coloured jackets and boots each"
        ]
      },
      "searching vs. found": {
        "locs": [
          "fuel station forecourt night",
          "empty beach night city beyond",
          "night bus last stop end line"
        ],
        "poses": [
          "both pressed to the window, watching the world go by",
          "both running to catch the last departure, hand in hand",
          "both waiting with their bags at their feet, tired and smiling"
        ],
        "looks": [
          "trench coats and tote bags each",
          "travel-worn coats and backpacks each",
          "cosy knitwear and sneakers each"
        ]
      },
      "open vs. closed": {
        "locs": [
          "London West End 2am",
          "Paris Pigalle night",
          "Berlin Kurfürstendamm night"
        ],
        "poses": [
          "both strolling the cobbles, collars up, close together",
          "both lingering under the arches, whispering",
          "both stopping to watch a performer, delighted"
        ],
        "looks": [
          "long wool coats and silk scarves each",
          "dark overcoats and leather gloves each",
          "tailored jackets and smart boots each"
        ]
      },
      "alone vs. noticed": {
        "locs": [
          "Hong Kong Mong Kok night dense",
          "Taipei night market open",
          "Bangkok Patpong night market"
        ],
        "poses": [
          "both eating from skewers, faces lit in colour",
          "both reflected in the shop window, laughing",
          "both shouting over the noise, heads together"
        ],
        "looks": [
          "pastel layered streetwear each",
          "black techwear and silver accents each",
          "bright oversized jackets and sneakers each"
        ]
      },
      "noise vs. quiet hour": {
        "locs": [
          "Ho Chi Minh night street food",
          "Singapore Clarke Quay night",
          "Kuala Lumpur Petaling night"
        ],
        "poses": [
          "both reflected in the shop window, laughing",
          "both shouting over the noise, heads together",
          "both swallowed by the crowd, holding hands tightly"
        ],
        "looks": [
          "black techwear and silver accents each",
          "bright oversized jackets and sneakers each",
          "pastel layered streetwear each"
        ]
      },
      "moving vs. paralyzed": {
        "locs": [
          "hotel lobby late night",
          "a late-night pharmacy glowing at 4am",
          "harbour lights reflection water night"
        ],
        "poses": [
          "both running to catch the last departure, hand in hand",
          "both waiting with their bags at their feet, tired and smiling",
          "one asleep on the other's shoulder"
        ],
        "looks": [
          "travel-worn coats and backpacks each",
          "cosy knitwear and sneakers each",
          "trench coats and tote bags each"
        ]
      },
      "chasing vs. wandering": {
        "locs": [
          "Miami South Beach night",
          "New Orleans Bourbon St late",
          "Nashville Broadway night"
        ],
        "poses": [
          "both striking a playful pose beneath a glowing marquee, lights fizzing overhead",
          "both leaning out of a taxi, laughing",
          "both dancing in the middle of the road"
        ],
        "looks": [
          "vintage-style cocktail dress and suit each",
          "bold coloured jackets and boots each",
          "glam evening outfits each"
        ]
      },
      "streetlit vs. shadow": {
        "locs": [
          "predawn empty boulevard",
          "rain-soaked empty street lamp reflection",
          "a city bridge, the walkways empty on either side"
        ],
        "poses": [
          "both lying on the empty tarmac, staring up",
          "both walking arm in arm through the pool of gold, shadows stretching",
          "one leaning on the post, the other twirling beneath it"
        ],
        "looks": [
          "dark denim and leather jackets each",
          "long coats and scarves each",
          "oversized hoodies and slim jeans each"
        ]
      },
      "neon-free dark vs. lit": {
        "locs": [
          "rooftop at midnight city below",
          "neon sign alley close",
          "botanical garden night event"
        ],
        "poses": [
          "both sitting back to back, sharing a bottle",
          "both dancing slowly to music from a phone",
          "both pointing out the glittering towers below"
        ],
        "looks": [
          "dark dresses and tailored jackets each",
          "silk shirts and leather jackets each",
          "evening wear under oversized coats each"
        ]
      },
      "awake vs. dreaming": {
        "locs": [
          "Brussels Grande Place night",
          "Prague Wenceslas night",
          "Amsterdam canal at night, bridges lit"
        ],
        "poses": [
          "both lingering under the arches, whispering",
          "both stopping to watch a performer, delighted",
          "both toasting each other on a quiet square"
        ],
        "looks": [
          "dark overcoats and leather gloves each",
          "tailored jackets and smart boots each",
          "long wool coats and silk scarves each"
        ]
      },
      "night shift vs. day world": {
        "locs": [
          "concert venue exit after",
          "bar exterior last call street",
          "arcade empty closing time"
        ],
        "poses": [
          "one in a borrowed jacket, the other holding their shoes",
          "both slumped against the wall, glowing from the evening",
          "both stumbling out, arms around each other, laughing at nothing"
        ],
        "looks": [
          "after-party smart casual, collars undone each",
          "party dress and rumpled shirt each",
          "sequin top and leather jacket each"
        ]
      }
    },
    "promptSuffix": "Colour grade: deep blacks and pools of artificial light (neon, sodium, LED)."
  },
  {
    "id": "history",
    "name": "THE HISTORY",
    "sub": "Events & Eras",
    "color": "#8a7a4a",
    "tensions": [
      "past vs. present",
      "remembered vs. forgotten",
      "ruin vs. monument",
      "conqueror vs. conquered",
      "myth vs. record",
      "preserved vs. decayed",
      "era vs. eternity",
      "ancestor vs. heir",
      "silence vs. testimony",
      "stone vs. flesh",
      "empire vs. dust",
      "witness vs. unseen",
      "timeless vs. dated",
      "relic vs. ruin",
      "archive vs. memory",
      "revolution vs. order",
      "crown vs. crowd",
      "battlefield vs. peace",
      "inscription vs. erasure",
      "then vs. now"
    ],
    "locs": [
      "ancient amphitheater stepped seats Athens",
      "Roman forum at sunrise empty",
      "Colosseum interior arch looking up",
      "Parthenon pillars Athens dusk",
      "Hadrian's Wall northern edge",
      "Vindolanda excavation trench",
      "Egyptian pyramid at dawn no tourists",
      "Angkor Wat sunrise reflection pool",
      "Machu Picchu sun gate first light",
      "Mesa Verde cliff dwelling Colorado",
      "the ancient stone walls of Chaco Canyon in New Mexico",
      "Cahokia mounds Illinois",
      "Serpent Mound Ohio aerial view possible",
      "Cahokia Monks Mound base",
      "Stonehenge solstice dawn mist",
      "Avebury stone circle walking",
      "Newgrange Ireland winter solstice",
      "Viking longship museum interior",
      "Jorvik Viking Centre York exterior",
      "Norman castle motte and bailey",
      "Medieval cathedral chapter house",
      "Tudor manor hall interior timber",
      "a weathered Scottish castle courtyard",
      "a peaceful monastery cloister in Portugal",
      "colonial port warehouse Jamaica",
      "Bunker Hill monument Boston",
      "Independence Hall Philadelphia",
      "Colonial Williamsburg street",
      "Jamestown reconstruction Virginia",
      "Plymouth Rock Massachusetts coast",
      "a colonial Salem street of historic houses",
      "a stone monument glowing at dawn",
      "a historic marker on a misty hillside at dawn",
      "a monument on a French hillside at golden hour",
      "a Belgian hill monument above fields of wheat",
      "rolling Pennsylvania farmland at golden hour",
      "a misty Maryland field at dawn",
      "a sweeping Montana grassland under a big sky",
      "Tombstone Arizona OK Corral",
      "Alamo San Antonio Texas exterior",
      "a mural-covered stretch of the Berlin Wall",
      "Checkpoint Charlie museum exterior",
      "Dresden Frauenkirche rebuilt exterior"
    ],
    "poses": [
      "both standing between the columns, heads tilted toward the light",
      "one tracing a carved inscription, the other reading aloud",
      "both seated on worn stone steps, relaxed and smiling",
      "both small before the vast stonework, awestruck",
      "both climbing the ancient steps, hand in hand",
      "both kneeling to touch the carved wall",
      "both standing at the edge of the old stone, looking out",
      "both climbing the earthen steps, hand in hand",
      "both kneeling to touch the weathered wall",
      "both standing among the giant stones, dwarfed by them",
      "both walking the ring at first light, mist at their feet",
      "both with a hand on the standing stone, eyes closed",
      "both standing side by side, shields at their backs",
      "both standing before the carved prow, chins high",
      "both sharing a horn of mead by the fire",
      "both on the rampart, cloaks blowing",
      "one reading from a manuscript, the other listening",
      "both sitting by the fire in the great hall, goblets raised",
      "both standing before the old building, formal and proud",
      "both walking the dirt road, arm in arm",
      "both reading a proclamation, heads together",
      "both standing proud, hats raised in salute",
      "one laying a flower on the monument, the other smiling",
      "both gazing across the golden fields at dawn",
      "both squared up in the dusty road, hands near their belts",
      "both leaning on the weathered wall, squinting",
      "both walking the boardwalk, spurs jingling",
      "both standing before the old wall, close and curious",
      "both looking through a gap to the other side",
      "both walking side by side, collars up"
    ],
    "looks": [
      "draped linen toga and sandals each",
      "Greek chiton and peplos each",
      "Roman tunic and cloak each",
      "draped white linen and broad gold collar each",
      "silk wrap and gilded headdress each",
      "pleated linen robe and jewelled sandals each",
      "woven wool mantle and beaded jewellery each",
      "feather cloak and shell necklace each",
      "embroidered cotton tunic and sandals each",
      "rough woven wool and fur wraps each",
      "animal-hide cloak and bone jewellery each",
      "plain linen tunic and leather belt each",
      "fur-trimmed cloak and wool tunic each",
      "woven wool dress and brooches each",
      "leather jerkin and arm rings each",
      "long gown and belted surcoat each",
      "brocade doublet and gown each",
      "hooded cloak and wool tunic each",
      "tricorn hat and waistcoat each",
      "bonnet and long colonial gown each",
      "frock coat and breeches each",
      "period military greatcoat each",
      "elegant period dress and shawl each",
      "frock coat and top hat each",
      "duster coat and wide-brimmed hat each",
      "gingham dress and shawl each",
      "vest and gun belt each",
      "1950s coat and hat each",
      "long wool coat and scarf each",
      "tailored suit and trench coat each"
    ],
    "affinities": {
      "past vs. present": {
        "locs": [
          "a mural-covered stretch of the Berlin Wall",
          "Checkpoint Charlie museum exterior",
          "Dresden Frauenkirche rebuilt exterior"
        ],
        "poses": [
          "both standing before the old wall, close and curious",
          "both looking through a gap to the other side",
          "both walking side by side, collars up"
        ],
        "looks": [
          "1950s coat and hat each",
          "long wool coat and scarf each",
          "tailored suit and trench coat each"
        ]
      },
      "remembered vs. forgotten": {
        "locs": [
          "a stone monument glowing at dawn",
          "a historic marker on a misty hillside at dawn",
          "a monument on a French hillside at golden hour"
        ],
        "poses": [
          "both standing proud, hats raised in salute",
          "one laying a flower on the monument, the other smiling",
          "both gazing across the golden fields at dawn"
        ],
        "looks": [
          "period military greatcoat each",
          "elegant period dress and shawl each",
          "frock coat and top hat each"
        ]
      },
      "ruin vs. monument": {
        "locs": [
          "ancient amphitheater stepped seats Athens",
          "Roman forum at sunrise empty",
          "Colosseum interior arch looking up"
        ],
        "poses": [
          "both standing between the columns, heads tilted toward the light",
          "one tracing a carved inscription, the other reading aloud",
          "both seated on worn stone steps, relaxed and smiling"
        ],
        "looks": [
          "draped linen toga and sandals each",
          "Greek chiton and peplos each",
          "Roman tunic and cloak each"
        ]
      },
      "conqueror vs. conquered": {
        "locs": [
          "Machu Picchu sun gate first light",
          "Mesa Verde cliff dwelling Colorado",
          "the ancient stone walls of Chaco Canyon in New Mexico"
        ],
        "poses": [
          "both standing at the edge of the old stone, looking out",
          "both climbing the earthen steps, hand in hand",
          "both kneeling to touch the weathered wall"
        ],
        "looks": [
          "woven wool mantle and beaded jewellery each",
          "feather cloak and shell necklace each",
          "embroidered cotton tunic and sandals each"
        ]
      },
      "myth vs. record": {
        "locs": [
          "Stonehenge solstice dawn mist",
          "Avebury stone circle walking",
          "Newgrange Ireland winter solstice"
        ],
        "poses": [
          "both standing among the giant stones, dwarfed by them",
          "both walking the ring at first light, mist at their feet",
          "both with a hand on the standing stone, eyes closed"
        ],
        "looks": [
          "rough woven wool and fur wraps each",
          "animal-hide cloak and bone jewellery each",
          "plain linen tunic and leather belt each"
        ]
      },
      "preserved vs. decayed": {
        "locs": [
          "Egyptian pyramid at dawn no tourists",
          "Angkor Wat sunrise reflection pool"
        ],
        "poses": [
          "both small before the vast stonework, awestruck",
          "both climbing the ancient steps, hand in hand",
          "both kneeling to touch the carved wall"
        ],
        "looks": [
          "draped white linen and broad gold collar each",
          "silk wrap and gilded headdress each",
          "pleated linen robe and jewelled sandals each"
        ]
      },
      "era vs. eternity": {
        "locs": [
          "Stonehenge solstice dawn mist",
          "Avebury stone circle walking",
          "Newgrange Ireland winter solstice"
        ],
        "poses": [
          "both walking the ring at first light, mist at their feet",
          "both with a hand on the standing stone, eyes closed",
          "both standing among the giant stones, dwarfed by them"
        ],
        "looks": [
          "animal-hide cloak and bone jewellery each",
          "plain linen tunic and leather belt each",
          "rough woven wool and fur wraps each"
        ]
      },
      "ancestor vs. heir": {
        "locs": [
          "Viking longship museum interior",
          "Jorvik Viking Centre York exterior"
        ],
        "poses": [
          "both standing side by side, shields at their backs",
          "both standing before the carved prow, chins high",
          "both sharing a horn of mead by the fire"
        ],
        "looks": [
          "fur-trimmed cloak and wool tunic each",
          "woven wool dress and brooches each",
          "leather jerkin and arm rings each"
        ]
      },
      "silence vs. testimony": {
        "locs": [
          "a Belgian hill monument above fields of wheat",
          "rolling Pennsylvania farmland at golden hour",
          "a misty Maryland field at dawn"
        ],
        "poses": [
          "one laying a flower on the monument, the other smiling",
          "both gazing across the golden fields at dawn",
          "both standing proud, hats raised in salute"
        ],
        "looks": [
          "elegant period dress and shawl each",
          "frock coat and top hat each",
          "period military greatcoat each"
        ]
      },
      "stone vs. flesh": {
        "locs": [
          "Parthenon pillars Athens dusk",
          "Hadrian's Wall northern edge",
          "Vindolanda excavation trench"
        ],
        "poses": [
          "one tracing a carved inscription, the other reading aloud",
          "both seated on worn stone steps, relaxed and smiling",
          "both standing between the columns, heads tilted toward the light"
        ],
        "looks": [
          "Greek chiton and peplos each",
          "Roman tunic and cloak each",
          "draped linen toga and sandals each"
        ]
      },
      "empire vs. dust": {
        "locs": [
          "Angkor Wat sunrise reflection pool",
          "Egyptian pyramid at dawn no tourists"
        ],
        "poses": [
          "both climbing the ancient steps, hand in hand",
          "both kneeling to touch the carved wall",
          "both small before the vast stonework, awestruck"
        ],
        "looks": [
          "silk wrap and gilded headdress each",
          "pleated linen robe and jewelled sandals each",
          "draped white linen and broad gold collar each"
        ]
      },
      "witness vs. unseen": {
        "locs": [
          "colonial port warehouse Jamaica",
          "Bunker Hill monument Boston",
          "Independence Hall Philadelphia"
        ],
        "poses": [
          "both standing before the old building, formal and proud",
          "both walking the dirt road, arm in arm",
          "both reading a proclamation, heads together"
        ],
        "looks": [
          "tricorn hat and waistcoat each",
          "bonnet and long colonial gown each",
          "frock coat and breeches each"
        ]
      },
      "timeless vs. dated": {
        "locs": [
          "Cahokia mounds Illinois",
          "Serpent Mound Ohio aerial view possible",
          "Cahokia Monks Mound base"
        ],
        "poses": [
          "both climbing the earthen steps, hand in hand",
          "both kneeling to touch the weathered wall",
          "both standing at the edge of the old stone, looking out"
        ],
        "looks": [
          "feather cloak and shell necklace each",
          "embroidered cotton tunic and sandals each",
          "woven wool mantle and beaded jewellery each"
        ]
      },
      "relic vs. ruin": {
        "locs": [
          "Norman castle motte and bailey",
          "Medieval cathedral chapter house",
          "Tudor manor hall interior timber"
        ],
        "poses": [
          "both on the rampart, cloaks blowing",
          "one reading from a manuscript, the other listening",
          "both sitting by the fire in the great hall, goblets raised"
        ],
        "looks": [
          "long gown and belted surcoat each",
          "brocade doublet and gown each",
          "hooded cloak and wool tunic each"
        ]
      },
      "archive vs. memory": {
        "locs": [
          "Colonial Williamsburg street",
          "Jamestown reconstruction Virginia",
          "Plymouth Rock Massachusetts coast"
        ],
        "poses": [
          "both walking the dirt road, arm in arm",
          "both reading a proclamation, heads together",
          "both standing before the old building, formal and proud"
        ],
        "looks": [
          "bonnet and long colonial gown each",
          "frock coat and breeches each",
          "tricorn hat and waistcoat each"
        ]
      },
      "revolution vs. order": {
        "locs": [
          "a colonial Salem street of historic houses",
          "colonial port warehouse Jamaica",
          "Bunker Hill monument Boston"
        ],
        "poses": [
          "both reading a proclamation, heads together",
          "both standing before the old building, formal and proud",
          "both walking the dirt road, arm in arm"
        ],
        "looks": [
          "frock coat and breeches each",
          "tricorn hat and waistcoat each",
          "bonnet and long colonial gown each"
        ]
      },
      "crown vs. crowd": {
        "locs": [
          "a weathered Scottish castle courtyard",
          "a peaceful monastery cloister in Portugal",
          "Norman castle motte and bailey"
        ],
        "poses": [
          "one reading from a manuscript, the other listening",
          "both sitting by the fire in the great hall, goblets raised",
          "both on the rampart, cloaks blowing"
        ],
        "looks": [
          "brocade doublet and gown each",
          "hooded cloak and wool tunic each",
          "long gown and belted surcoat each"
        ]
      },
      "battlefield vs. peace": {
        "locs": [
          "a sweeping Montana grassland under a big sky",
          "a stone monument glowing at dawn",
          "a historic marker on a misty hillside at dawn"
        ],
        "poses": [
          "both gazing across the golden fields at dawn",
          "both standing proud, hats raised in salute",
          "one laying a flower on the monument, the other smiling"
        ],
        "looks": [
          "frock coat and top hat each",
          "period military greatcoat each",
          "elegant period dress and shawl each"
        ]
      },
      "inscription vs. erasure": {
        "locs": [
          "ancient amphitheater stepped seats Athens",
          "Roman forum at sunrise empty",
          "Colosseum interior arch looking up"
        ],
        "poses": [
          "both seated on worn stone steps, relaxed and smiling",
          "both standing between the columns, heads tilted toward the light",
          "one tracing a carved inscription, the other reading aloud"
        ],
        "looks": [
          "Roman tunic and cloak each",
          "draped linen toga and sandals each",
          "Greek chiton and peplos each"
        ]
      },
      "then vs. now": {
        "locs": [
          "Tombstone Arizona OK Corral",
          "Alamo San Antonio Texas exterior"
        ],
        "poses": [
          "both squared up in the dusty road, hands near their belts",
          "both leaning on the weathered wall, squinting",
          "both walking the boardwalk, spurs jingling"
        ],
        "looks": [
          "duster coat and wide-brimmed hat each",
          "gingham dress and shawl each",
          "vest and gun belt each"
        ]
      }
    },
    "promptPrefix": "Period-accurate historical photograph, authentic to the era and location depicted — ",
    "promptSuffix": "Render with period-accurate costume, lighting and setting, in the photographic style of the era.",
    "variantDirectives": [
      "Wide period frame, the figures small within the historical setting: ",
      "Full-length period frame, posture and gesture carry the feeling: ",
      "Tight period portrait, faces fill the frame: ",
      "Stark single-light composition, plain and minimal, as an early photograph: ",
      "The historical place dominates the frame, the figures secondary: ",
      "Period costume takes centre stage, the figures framed to show the dress: "
    ]
  },
  {
    "id": "storm",
    "name": "THE STORM",
    "sub": "Before, During & the Silence After",
    "color": "#4a4a6a",
    "tensions": [
      "before vs. after",
      "calm vs. chaos",
      "the warning vs. the arrival",
      "shelter vs. exposure",
      "power vs. fragility",
      "the eye vs. the edge",
      "held vs. whipped",
      "the sky vs. the earth",
      "inevitable vs. preventable",
      "the storm within vs. the storm without"
    ],
    "affinities": {
      "before vs. after": {
        "locs": [
          "pre-storm sky bruised purple green light eerie flat calm",
          "tornado alley Great Plains storm wall approaching vast",
          "monsoon India storm wall approaching dust first"
        ],
        "poses": [
          "both standing small, facing the wall of dark cloud",
          "both leaning into the rising wind, hair streaming",
          "both frozen as the light turns strange and green"
        ],
        "looks": [
          "long coat and windswept scarf each",
          "simple shirt and trousers whipped by the wind each",
          "dark jacket and boots each"
        ]
      },
      "calm vs. chaos": {
        "locs": [
          "storm aftermath debris calm eerie light",
          "storm drain rushing water urban aftermath",
          "a car park glittering with storm water"
        ],
        "poses": [
          "both stepping through the puddles, grinning",
          "both looking up as the sun cracks through the cloud",
          "both holding each other, wet and laughing"
        ],
        "looks": [
          "damp coats and muddy boots each",
          "torn sleeves and soaked hair each",
          "waterproof jackets and rubber boots each"
        ]
      },
      "the warning vs. the arrival": {
        "locs": [
          "Great Plains supercell storm rotating vast sky",
          "Australian outback storm red dust approaching wall",
          "dust storm haboob Arizona wall approaching"
        ],
        "poses": [
          "both standing small, facing the wall of dark cloud",
          "both leaning into the rising wind, hair streaming",
          "both frozen as the light turns strange and green"
        ],
        "looks": [
          "long coat and windswept scarf each",
          "simple shirt and trousers whipped by the wind each",
          "dark jacket and boots each"
        ]
      },
      "shelter vs. exposure": {
        "locs": [
          "lightning strike plain night dramatic single bolt",
          "storm electricity pylon lightning dramatic",
          "storm shelter doorway waiting dramatic light"
        ],
        "poses": [
          "both lit white for an instant by a flash",
          "both huddled in the doorway, watching the sky",
          "both gazing up, faces blue in the strobing light"
        ],
        "looks": [
          "soaked shirts and bare arms each",
          "dark hooded jackets each",
          "simple dark clothes each"
        ]
      },
      "power vs. fragility": {
        "locs": [
          "North Sea storm wave lighthouse spray dramatic",
          "tropical storm eye wall approach Caribbean coast",
          "Norwegian coast storm fjord dramatic wave"
        ],
        "poses": [
          "both braced against a surge of spray",
          "both clinging to a rail as a wave crashes",
          "both drenched and exhilarated, arms out"
        ],
        "looks": [
          "oilskin coat and sou'wester each",
          "waterproof jacket, soaked each",
          "heavy knit and rubber boots each"
        ]
      },
      "the eye vs. the edge": {
        "locs": [
          "Scottish moor storm approaching dramatic light shafts",
          "Patagonia storm mountain dramatic wind bent tree",
          "Alpine storm lightning peak dramatic"
        ],
        "poses": [
          "both hunched against the gale, coats flapping",
          "both crossing the open ground, heads down",
          "both gazing at the black sky as light breaks through"
        ],
        "looks": [
          "wax jacket and walking boots each",
          "hooded waterproof and scarf each",
          "tweed coat and wool hat each"
        ]
      },
      "held vs. whipped": {
        "locs": [
          "storm rainbow aftermath dramatic light field",
          "storm aftermath debris calm eerie light",
          "storm drain rushing water urban aftermath"
        ],
        "poses": [
          "both stepping through the puddles, grinning",
          "both looking up as the sun cracks through the cloud",
          "both holding each other, wet and laughing"
        ],
        "looks": [
          "damp coats and muddy boots each",
          "torn sleeves and soaked hair each",
          "waterproof jackets and rubber boots each"
        ]
      },
      "the sky vs. the earth": {
        "locs": [
          "Yorkshire moor storm approaching Brontë register",
          "winter storm blizzard white out reduced visibility",
          "Scottish moor storm approaching dramatic light shafts"
        ],
        "poses": [
          "both hunched against the gale, coats flapping",
          "both crossing the open ground, heads down",
          "both gazing at the black sky as light breaks through"
        ],
        "looks": [
          "wax jacket and walking boots each",
          "hooded waterproof and scarf each",
          "tweed coat and wool hat each"
        ]
      },
      "inevitable vs. preventable": {
        "locs": [
          "pre-storm sky bruised purple green light eerie flat calm",
          "tornado alley Great Plains storm wall approaching vast",
          "monsoon India storm wall approaching dust first"
        ],
        "poses": [
          "both standing small, facing the wall of dark cloud",
          "both leaning into the rising wind, hair streaming",
          "both frozen as the light turns strange and green"
        ],
        "looks": [
          "long coat and windswept scarf each",
          "simple shirt and trousers whipped by the wind each",
          "dark jacket and boots each"
        ]
      },
      "the storm within vs. the storm without": {
        "locs": [
          "storm light dramatic shafts through cloud dramatic countryside",
          "Turner painting storm sea ship dramatic",
          "storm tide surge coastal town dramatic"
        ],
        "poses": [
          "both in full evening wear, hair whipping, utterly calm",
          "both in wedding attire caught in the downpour, laughing",
          "both dancing a slow waltz in the gale"
        ],
        "looks": [
          "black tie and ball gown each",
          "wedding dress and morning suit each",
          "evening gown and tuxedo, soaked each"
        ]
      }
    },
    "locs": [
      "pre-storm sky bruised purple green light eerie flat calm",
      "tornado alley Great Plains storm wall approaching vast",
      "monsoon India storm wall approaching dust first",
      "Great Plains supercell storm rotating vast sky",
      "Australian outback storm red dust approaching wall",
      "dust storm haboob Arizona wall approaching",
      "North Sea storm wave lighthouse spray dramatic",
      "tropical storm eye wall approach Caribbean coast",
      "Norwegian coast storm fjord dramatic wave",
      "storm at sea container ship wave dramatic",
      "Mediterranean storm dramatic cliff wave spray",
      "Great Lakes storm grey vast water horizon",
      "hurricane eye approach coast dramatic satellite",
      "Cornish coast storm wave dramatic heritage",
      "typhoon approach Hong Kong dramatic sky",
      "Scottish moor storm approaching dramatic light shafts",
      "Patagonia storm mountain dramatic wind bent tree",
      "Alpine storm lightning peak dramatic",
      "Yorkshire moor storm approaching Brontë register",
      "winter storm blizzard white out reduced visibility",
      "lightning strike plain night dramatic single bolt",
      "storm electricity pylon lightning dramatic",
      "storm shelter doorway waiting dramatic light",
      "storm aftermath debris calm eerie light",
      "storm drain rushing water urban aftermath",
      "a car park glittering with storm water",
      "storm rainbow aftermath dramatic light field",
      "storm light dramatic shafts through cloud dramatic countryside",
      "Turner painting storm sea ship dramatic",
      "storm tide surge coastal town dramatic"
    ],
    "poses": [
      "both standing small, facing the wall of dark cloud",
      "both leaning into the rising wind, hair streaming",
      "both frozen as the light turns strange and green",
      "both braced against a surge of spray",
      "both clinging to a rail as a wave crashes",
      "both drenched and exhilarated, arms out",
      "both hunched against the gale, coats flapping",
      "both crossing the open ground, heads down",
      "both gazing at the black sky as light breaks through",
      "both lit white for an instant by a flash",
      "both huddled in the doorway, watching the sky",
      "both gazing up, faces blue in the strobing light",
      "both stepping through the puddles, grinning",
      "both looking up as the sun cracks through the cloud",
      "both holding each other, wet and laughing",
      "both in full evening wear, hair whipping, utterly calm",
      "both in wedding attire caught in the downpour, laughing",
      "both dancing a slow waltz in the gale"
    ],
    "looks": [
      "long coat and windswept scarf each",
      "simple shirt and trousers whipped by the wind each",
      "dark jacket and boots each",
      "oilskin coat and sou'wester each",
      "waterproof jacket, soaked each",
      "heavy knit and rubber boots each",
      "wax jacket and walking boots each",
      "hooded waterproof and scarf each",
      "tweed coat and wool hat each",
      "soaked shirts and bare arms each",
      "dark hooded jackets each",
      "simple dark clothes each",
      "damp coats and muddy boots each",
      "torn sleeves and soaked hair each",
      "waterproof jackets and rubber boots each",
      "black tie and ball gown each",
      "wedding dress and morning suit each",
      "evening gown and tuxedo, soaked each"
    ],
    "promptSuffix": "Colour grade: the specific drama of storm light — bruised purple-green pre-storm, lightning white flash, aftermath golden eerie. Turner at sea. The sky is the subject."
  },
  {
    "id": "city",
    "name": "THE CITY",
    "sub": "Noir, Neon, Brutalist & Golden",
    "color": "#2a4a6a",
    "tensions": [
      "noir vs. neon",
      "anonymous vs. seen",
      "the crowd vs. the individual",
      "above vs. below",
      "new vs. decayed",
      "fast vs. still",
      "the city vs. the person",
      "lost vs. found",
      "public vs. private",
      "the promise vs. the reality"
    ],
    "affinities": {
      "noir vs. neon": {
        "locs": [
          "Los Angeles rain 1940s noir street lamp wet reflection",
          "Chicago noir El train overhead rain night shadow",
          "San Francisco Chandler fog hill cable car night"
        ],
        "poses": [
          "both running through the rain, coats flying",
          "both pressed against the wall as headlights sweep past",
          "one gripping the other's sleeve, glancing over a shoulder"
        ],
        "looks": [
          "trench coat and fedora each",
          "dark coat with the collar up each",
          "rumpled suit and loosened tie each"
        ]
      },
      "anonymous vs. seen": {
        "locs": [
          "Tokyo Shinjuku neon night alley narrow dense kanji",
          "Hong Kong Mong Kok neon night dense vertical signs",
          "Seoul Gangnam neon night K-beauty signage"
        ],
        "poses": [
          "both small amid towers of glowing signs, faces lit",
          "both weaving through a crowd, hand in hand",
          "both leaning in a doorway, colour on their faces"
        ],
        "looks": [
          "layered streetwear and bucket hat each",
          "oversized jacket and platform shoes each",
          "bright puffer and tech trousers each"
        ]
      },
      "the crowd vs. the individual": {
        "locs": [
          "Las Vegas strip neon day garish",
          "New York City steam vent night dramatic",
          "London Soho alley night neon sign"
        ],
        "poses": [
          "both walking fast, swirling vapour at their feet",
          "both sharing a cigarette beneath a flickering light",
          "both laughing in the glare of a passing taxi"
        ],
        "looks": [
          "leather jacket and scuffed boots each",
          "bomber jacket and beanie each",
          "long coat and scarf each"
        ]
      },
      "above vs. below": {
        "locs": [
          "Shanghai Pudong glass tower forest night",
          "Dubai glass tower desert edge dawn",
          "Singapore Marina Bay night reflection water"
        ],
        "poses": [
          "both dwarfed by the glittering towers, looking up",
          "both crossing a plaza of reflected glass",
          "both leaning on the rail beside the water, lights doubled"
        ],
        "looks": [
          "sleek dark suit and minimal dress each",
          "crisp white shirt and tailored trousers each",
          "modern overcoat and sharp shoes each"
        ]
      },
      "new vs. decayed": {
        "locs": [
          "East Berlin Plattenbau brutalist block 1970s grey",
          "Moscow Khrushchyovka block estate winter",
          "London Barbican brutalist concrete walkways"
        ],
        "poses": [
          "both tiny at the foot of the monumental slabs",
          "both walking a long walkway, shadows stretching",
          "both leaning on a balcony rail, staring out"
        ],
        "looks": [
          "plain dark coat and boots each",
          "grey wool coat and woollen hat each",
          "practical jacket and scarf each"
        ]
      },
      "fast vs. still": {
        "locs": [
          "Paris Haussmann boulevard golden stone dawn",
          "Edinburgh Old Town stone alley gaslight",
          "Prague Old Town square golden cobblestone dawn"
        ],
        "poses": [
          "both strolling arm in arm along the stone",
          "both stopped at a corner, looking up at the carved facades",
          "both sitting at a café table, the light golden around them"
        ],
        "looks": [
          "tailored wool coat and silk scarf each",
          "long camel coat and leather gloves each",
          "smart jacket and loafers each"
        ]
      },
      "the city vs. the person": {
        "locs": [
          "Osaka Dotonbori neon canal reflection night",
          "Bangkok Chinatown neon night dense traffic",
          "Tokyo Shinjuku neon night alley narrow dense kanji"
        ],
        "poses": [
          "both small amid towers of glowing signs, faces lit",
          "both weaving through a crowd, hand in hand",
          "both leaning in a doorway, colour on their faces"
        ],
        "looks": [
          "layered streetwear and bucket hat each",
          "oversized jacket and platform shoes each",
          "bright puffer and tech trousers each"
        ]
      },
      "lost vs. found": {
        "locs": [
          "New York fire escape rain night noir",
          "Los Angeles rain 1940s noir street lamp wet reflection",
          "Chicago noir El train overhead rain night shadow"
        ],
        "poses": [
          "both running through the rain, coats flying",
          "both pressed against the wall as headlights sweep past",
          "one gripping the other's sleeve, glancing over a shoulder"
        ],
        "looks": [
          "trench coat and fedora each",
          "dark coat with the collar up each",
          "rumpled suit and loosened tie each"
        ]
      },
      "public vs. private": {
        "locs": [
          "Budapest Parliament Danube reflection night",
          "Vienna Ringstrasse imperial architecture dusk",
          "Barcelona Gothic Quarter narrow golden"
        ],
        "poses": [
          "both strolling arm in arm along the stone",
          "both stopped at a corner, looking up at the carved facades",
          "both sitting at a café table, the light golden around them"
        ],
        "looks": [
          "tailored wool coat and silk scarf each",
          "long camel coat and leather gloves each",
          "smart jacket and loafers each"
        ]
      },
      "the promise vs. the reality": {
        "locs": [
          "Marseille Unité d'Habitation Le Corbusier",
          "Belgrade brutalist monument vast dramatic",
          "Minsk Soviet boulevard vast ceremonial"
        ],
        "poses": [
          "both tiny at the foot of the monumental slabs",
          "both walking a long walkway, shadows stretching",
          "both leaning on a balcony rail, staring out"
        ],
        "looks": [
          "plain dark coat and boots each",
          "grey wool coat and woollen hat each",
          "practical jacket and scarf each"
        ]
      }
    },
    "locs": [
      "Los Angeles rain 1940s noir street lamp wet reflection",
      "Chicago noir El train overhead rain night shadow",
      "San Francisco Chandler fog hill cable car night",
      "New York fire escape rain night noir",
      "Tokyo Shinjuku neon night alley narrow dense kanji",
      "Hong Kong Mong Kok neon night dense vertical signs",
      "Seoul Gangnam neon night K-beauty signage",
      "Osaka Dotonbori neon canal reflection night",
      "Bangkok Chinatown neon night dense traffic",
      "Las Vegas strip neon day garish",
      "New York City steam vent night dramatic",
      "London Soho alley night neon sign",
      "New York Chinatown night dense narrow",
      "East Berlin Plattenbau brutalist block 1970s grey",
      "Moscow Khrushchyovka block estate winter",
      "London Barbican brutalist concrete walkways",
      "Marseille Unité d'Habitation Le Corbusier",
      "Belgrade brutalist monument vast dramatic",
      "Minsk Soviet boulevard vast ceremonial",
      "Paris Haussmann boulevard golden stone dawn",
      "Edinburgh Old Town stone alley gaslight",
      "Prague Old Town square golden cobblestone dawn",
      "Budapest Parliament Danube reflection night",
      "Vienna Ringstrasse imperial architecture dusk",
      "Barcelona Gothic Quarter narrow golden",
      "Paris catacombs skull lined narrow torch",
      "Shanghai Pudong glass tower forest night",
      "Dubai glass tower desert edge dawn",
      "Singapore Marina Bay night reflection water",
      "New York Hudson Yards contemporary glass",
      "London Canary Wharf glass canyon night",
      "Singapore Jewel Changi waterfall interior"
    ],
    "poses": [
      "both running through the rain, coats flying",
      "both pressed against the wall as headlights sweep past",
      "one gripping the other's sleeve, glancing over a shoulder",
      "both small amid towers of glowing signs, faces lit",
      "both weaving through a crowd, hand in hand",
      "both leaning in a doorway, colour on their faces",
      "both walking fast, swirling vapour at their feet",
      "both sharing a cigarette beneath a flickering light",
      "both laughing in the glare of a passing taxi",
      "both tiny at the foot of the monumental slabs",
      "both walking a long walkway, shadows stretching",
      "both leaning on a balcony rail, staring out",
      "both strolling arm in arm along the stone",
      "both stopped at a corner, looking up at the carved facades",
      "both sitting at a café table, the light golden around them",
      "both dwarfed by the glittering towers, looking up",
      "both crossing a plaza of reflected glass",
      "both leaning on the rail beside the water, lights doubled"
    ],
    "looks": [
      "trench coat and fedora each",
      "dark coat with the collar up each",
      "rumpled suit and loosened tie each",
      "layered streetwear and bucket hat each",
      "oversized jacket and platform shoes each",
      "bright puffer and tech trousers each",
      "leather jacket and scuffed boots each",
      "bomber jacket and beanie each",
      "long coat and scarf each",
      "plain dark coat and boots each",
      "grey wool coat and woollen hat each",
      "practical jacket and scarf each",
      "tailored wool coat and silk scarf each",
      "long camel coat and leather gloves each",
      "smart jacket and loafers each",
      "sleek dark suit and minimal dress each",
      "crisp white shirt and tailored trousers each",
      "modern overcoat and sharp shoes each"
    ],
    "promptSuffix": "Colour grade by register: noir rain and shadow, Tokyo neon saturated vertical, brutalist grey and flat, Haussmann golden warm stone. The city IS the character."
  },
  {
    "id": "road",
    "name": "THE ROAD",
    "sub": "Speed & Distance",
    "color": "#d4922a",
    "tensions": [
      "motion vs. stillness",
      "leaving vs. arriving",
      "speed vs. weight",
      "freedom vs. direction",
      "drift vs. purpose",
      "chasing vs. fleeing",
      "journey vs. destination",
      "open vs. closed",
      "fuel vs. fumes",
      "fast vs. forgotten",
      "running from vs. running toward",
      "engine vs. silence",
      "throttle vs. brake",
      "horizon vs. past",
      "asphalt vs. sky",
      "distance vs. closeness",
      "moving vs. rooted",
      "escape vs. return",
      "forward vs. nowhere",
      "controlled vs. carefree"
    ],
    "locs": [
      "desert highway at dusk heat shimmer",
      "state highway no buildings horizon",
      "desert road mirage ahead",
      "Mexico highway free road",
      "desert crossroads",
      "two-lane blacktop at sunset",
      "wet asphalt overpass night reflection",
      "motorway at night light trails",
      "freeway on-ramp shoulder",
      "road tunnel exit light end",
      "bridge expansion joint middle",
      "a toll booth at golden hour",
      "drive-in movie screen empty",
      "car wash tunnel entrance",
      "highway flyover construction",
      "motorway service park dark",
      "elevated highway bend",
      "industrial port road",
      "mountain switchback edge vertiginous",
      "coastal highway cliff edge",
      "mountain pass summit road",
      "valley road river beside",
      "forest road canopy over",
      "Norwegian fjord road tunnel",
      "Icelandic ring road empty",
      "New Zealand coastal highway",
      "South African coastal road",
      "Chilean carretera austral",
      "Colombian Pan-American mountain",
      "Peru Cusco mountain road",
      "Silk Road Kyrgyzstan pass",
      "mesa rim road",
      "interstate service road empty",
      "level crossing arms down alone",
      "weigh station closed",
      "roundabout centre at dawn",
      "main road empty market town",
      "a B-road through countryside, verges on either side",
      "dirt road becoming tarmac",
      "gravel road end tarmac starts",
      "Irish bog road endless narrow",
      "Scottish single-track passing place",
      "rural crossroads at dawn",
      "a road section shining under shallow flood water",
      "Australian outback highway road train track",
      "Patagonian ruta 40 gravel",
      "Bolivian salar crossing white",
      "Brazilian BR-116 jungle edge",
      "Trans-Siberian highway winter",
      "salt flat highway",
      "long straight flat road",
      "empty airstrip tarmac heat",
      "dragstrip start line",
      "race track pit lane",
      "a vintage race circuit, grass creeping through the tarmac",
      "race circuit backstraight",
      "tarmac airfield perimeter",
      "Route 66 desert diner exterior",
      "Route 66 motel sign rusted",
      "a retro Route 66 filling station",
      "truck stop empty 3am",
      "empty highway rest stop",
      "highway billboard empty",
      "North American highway billboard"
    ],
    "poses": [
      "both leaning on the car's hood, squinting into the glare",
      "one sitting on the roof, the other leaning on the door, sharing a bottle",
      "both walking the white line, arms out for balance",
      "both dancing in the dust beside the open car doors",
      "both standing in the glow of passing headlights, hair whipped by the wind",
      "both lying on the warm tarmac, looking at the stars",
      "one leaning on the car, the other lit by a neon sign",
      "both walking away from a streak of red tail lights",
      "both standing at the guardrail, arms around each other, a valley falling away",
      "both sitting on the car's bumper, shoes off, looking out",
      "both leaning into the curve on a motorbike, laughing",
      "one taking a photo of the other against the view",
      "both walking down the middle, hand in hand, nobody else for miles",
      "one sitting on the kerb, the other standing over them, both quiet",
      "both laughing at a map spread across the bonnet",
      "both waiting at the barrier, one hopping from foot to foot",
      "both tiny in the middle of an endless emptiness",
      "both sitting on the roof, boots dangling, in the immense quiet",
      "both leaning on a battered truck, wrapped against the cold",
      "one kicking up dust, the other filming it",
      "both revving up, hands on the wheel, grinning at each other",
      "one waving the chequered flag, the other punching the air",
      "both sitting on the tyres, helmets in their laps, laughing",
      "both strolling the grid at dusk, helmets swinging from their hands",
      "both leaning on the car at the pumps, sunburnt and sharing a milkshake",
      "both posing under the buzzing sign, arms around each other",
      "one pumping gas, the other dancing on the forecourt",
      "both sitting on the kerb, eating from the same paper bag"
    ],
    "looks": [
      "faded denim jacket and white tee each",
      "vintage western shirt and cowboy boots each",
      "sunglasses, bandana and rolled sleeves each",
      "leather jacket and dark jeans each",
      "oversized bomber and slim trousers each",
      "black coat and boots each",
      "windbreaker and sunglasses each",
      "knit sweater and light jacket each",
      "scarf and trench coat each",
      "cosy knit and waxed jacket each",
      "plaid shirt and jeans each",
      "raincoat and wellies each",
      "dusty work jacket and boots each",
      "thick parka and woolly hat each",
      "scarf-wrapped faces and sunglasses each",
      "racing jackets and driving gloves each",
      "oil-stained overalls each",
      "vintage leather jacket and goggles each",
      "vintage diner-style outfit each",
      "1950s-inspired dress and jacket each",
      "denim and cowboy boots each"
    ],
    "affinities": {
      "motion vs. stillness": {
        "locs": [
          "interstate service road empty",
          "level crossing arms down alone",
          "weigh station closed"
        ],
        "poses": [
          "both walking down the middle, hand in hand, nobody else for miles",
          "one sitting on the kerb, the other standing over them, both quiet",
          "both laughing at a map spread across the bonnet"
        ],
        "looks": [
          "cosy knit and waxed jacket each",
          "plaid shirt and jeans each",
          "raincoat and wellies each"
        ]
      },
      "leaving vs. arriving": {
        "locs": [
          "mountain switchback edge vertiginous",
          "coastal highway cliff edge",
          "mountain pass summit road"
        ],
        "poses": [
          "both standing at the guardrail, arms around each other, a valley falling away",
          "both sitting on the car's bumper, shoes off, looking out",
          "both leaning into the curve on a motorbike, laughing"
        ],
        "looks": [
          "windbreaker and sunglasses each",
          "knit sweater and light jacket each",
          "scarf and trench coat each"
        ]
      },
      "speed vs. weight": {
        "locs": [
          "empty airstrip tarmac heat",
          "dragstrip start line",
          "race track pit lane"
        ],
        "poses": [
          "both revving up, hands on the wheel, grinning at each other",
          "one waving the chequered flag, the other punching the air",
          "both sitting on the tyres, helmets in their laps, laughing"
        ],
        "looks": [
          "racing jackets and driving gloves each",
          "oil-stained overalls each",
          "vintage leather jacket and goggles each"
        ]
      },
      "freedom vs. direction": {
        "locs": [
          "valley road river beside",
          "forest road canopy over",
          "Norwegian fjord road tunnel"
        ],
        "poses": [
          "both sitting on the car's bumper, shoes off, looking out",
          "both leaning into the curve on a motorbike, laughing",
          "one taking a photo of the other against the view"
        ],
        "looks": [
          "knit sweater and light jacket each",
          "scarf and trench coat each",
          "windbreaker and sunglasses each"
        ]
      },
      "drift vs. purpose": {
        "locs": [
          "roundabout centre at dawn",
          "main road empty market town",
          "a B-road through countryside, verges on either side"
        ],
        "poses": [
          "one sitting on the kerb, the other standing over them, both quiet",
          "both laughing at a map spread across the bonnet",
          "both waiting at the barrier, one hopping from foot to foot"
        ],
        "looks": [
          "plaid shirt and jeans each",
          "raincoat and wellies each",
          "cosy knit and waxed jacket each"
        ]
      },
      "chasing vs. fleeing": {
        "locs": [
          "wet asphalt overpass night reflection",
          "motorway at night light trails",
          "freeway on-ramp shoulder"
        ],
        "poses": [
          "both standing in the glow of passing headlights, hair whipped by the wind",
          "both lying on the warm tarmac, looking at the stars",
          "one leaning on the car, the other lit by a neon sign"
        ],
        "looks": [
          "leather jacket and dark jeans each",
          "oversized bomber and slim trousers each",
          "black coat and boots each"
        ]
      },
      "journey vs. destination": {
        "locs": [
          "desert highway at dusk heat shimmer",
          "state highway no buildings horizon",
          "desert road mirage ahead"
        ],
        "poses": [
          "both leaning on the car's hood, squinting into the glare",
          "one sitting on the roof, the other leaning on the door, sharing a bottle",
          "both walking the white line, arms out for balance"
        ],
        "looks": [
          "faded denim jacket and white tee each",
          "vintage western shirt and cowboy boots each",
          "sunglasses, bandana and rolled sleeves each"
        ]
      },
      "open vs. closed": {
        "locs": [
          "Australian outback highway road train track",
          "Patagonian ruta 40 gravel",
          "Bolivian salar crossing white"
        ],
        "poses": [
          "both tiny in the middle of an endless emptiness",
          "both sitting on the roof, boots dangling, in the immense quiet",
          "both leaning on a battered truck, wrapped against the cold"
        ],
        "looks": [
          "dusty work jacket and boots each",
          "thick parka and woolly hat each",
          "scarf-wrapped faces and sunglasses each"
        ]
      },
      "fuel vs. fumes": {
        "locs": [
          "Route 66 desert diner exterior",
          "Route 66 motel sign rusted",
          "a retro Route 66 filling station"
        ],
        "poses": [
          "both leaning on the car at the pumps, sunburnt and sharing a milkshake",
          "both posing under the buzzing sign, arms around each other",
          "one pumping gas, the other dancing on the forecourt"
        ],
        "looks": [
          "vintage diner-style outfit each",
          "1950s-inspired dress and jacket each",
          "denim and cowboy boots each"
        ]
      },
      "fast vs. forgotten": {
        "locs": [
          "truck stop empty 3am",
          "empty highway rest stop",
          "highway billboard empty"
        ],
        "poses": [
          "both posing under the buzzing sign, arms around each other",
          "one pumping gas, the other dancing on the forecourt",
          "both sitting on the kerb, eating from the same paper bag"
        ],
        "looks": [
          "1950s-inspired dress and jacket each",
          "denim and cowboy boots each",
          "vintage diner-style outfit each"
        ]
      },
      "running from vs. running toward": {
        "locs": [
          "road tunnel exit light end",
          "bridge expansion joint middle",
          "a toll booth at golden hour"
        ],
        "poses": [
          "both lying on the warm tarmac, looking at the stars",
          "one leaning on the car, the other lit by a neon sign",
          "both walking away from a streak of red tail lights"
        ],
        "looks": [
          "oversized bomber and slim trousers each",
          "black coat and boots each",
          "leather jacket and dark jeans each"
        ]
      },
      "engine vs. silence": {
        "locs": [
          "Brazilian BR-116 jungle edge",
          "Trans-Siberian highway winter",
          "salt flat highway"
        ],
        "poses": [
          "both sitting on the roof, boots dangling, in the immense quiet",
          "both leaning on a battered truck, wrapped against the cold",
          "one kicking up dust, the other filming it"
        ],
        "looks": [
          "thick parka and woolly hat each",
          "scarf-wrapped faces and sunglasses each",
          "dusty work jacket and boots each"
        ]
      },
      "throttle vs. brake": {
        "locs": [
          "a vintage race circuit, grass creeping through the tarmac",
          "race circuit backstraight",
          "tarmac airfield perimeter"
        ],
        "poses": [
          "one waving the chequered flag, the other punching the air",
          "both sitting on the tyres, helmets in their laps, laughing",
          "both strolling the grid at dusk, helmets swinging from their hands"
        ],
        "looks": [
          "oil-stained overalls each",
          "vintage leather jacket and goggles each",
          "racing jackets and driving gloves each"
        ]
      },
      "horizon vs. past": {
        "locs": [
          "Mexico highway free road",
          "desert crossroads",
          "two-lane blacktop at sunset"
        ],
        "poses": [
          "one sitting on the roof, the other leaning on the door, sharing a bottle",
          "both walking the white line, arms out for balance",
          "both dancing in the dust beside the open car doors"
        ],
        "looks": [
          "vintage western shirt and cowboy boots each",
          "sunglasses, bandana and rolled sleeves each",
          "faded denim jacket and white tee each"
        ]
      },
      "asphalt vs. sky": {
        "locs": [
          "Icelandic ring road empty",
          "New Zealand coastal highway",
          "South African coastal road"
        ],
        "poses": [
          "both leaning into the curve on a motorbike, laughing",
          "one taking a photo of the other against the view",
          "both standing at the guardrail, arms around each other, a valley falling away"
        ],
        "looks": [
          "scarf and trench coat each",
          "windbreaker and sunglasses each",
          "knit sweater and light jacket each"
        ]
      },
      "distance vs. closeness": {
        "locs": [
          "Chilean carretera austral",
          "Colombian Pan-American mountain",
          "Peru Cusco mountain road"
        ],
        "poses": [
          "one taking a photo of the other against the view",
          "both standing at the guardrail, arms around each other, a valley falling away",
          "both sitting on the car's bumper, shoes off, looking out"
        ],
        "looks": [
          "windbreaker and sunglasses each",
          "knit sweater and light jacket each",
          "scarf and trench coat each"
        ]
      },
      "moving vs. rooted": {
        "locs": [
          "dirt road becoming tarmac",
          "gravel road end tarmac starts",
          "Irish bog road endless narrow"
        ],
        "poses": [
          "both laughing at a map spread across the bonnet",
          "both waiting at the barrier, one hopping from foot to foot",
          "both walking down the middle, hand in hand, nobody else for miles"
        ],
        "looks": [
          "raincoat and wellies each",
          "cosy knit and waxed jacket each",
          "plaid shirt and jeans each"
        ]
      },
      "escape vs. return": {
        "locs": [
          "desert highway at dusk heat shimmer",
          "state highway no buildings horizon",
          "desert road mirage ahead"
        ],
        "poses": [
          "both walking the white line, arms out for balance",
          "both dancing in the dust beside the open car doors",
          "both leaning on the car's hood, squinting into the glare"
        ],
        "looks": [
          "sunglasses, bandana and rolled sleeves each",
          "faded denim jacket and white tee each",
          "vintage western shirt and cowboy boots each"
        ]
      },
      "forward vs. nowhere": {
        "locs": [
          "Scottish single-track passing place",
          "rural crossroads at dawn",
          "a road section shining under shallow flood water"
        ],
        "poses": [
          "both waiting at the barrier, one hopping from foot to foot",
          "both walking down the middle, hand in hand, nobody else for miles",
          "one sitting on the kerb, the other standing over them, both quiet"
        ],
        "looks": [
          "cosy knit and waxed jacket each",
          "plaid shirt and jeans each",
          "raincoat and wellies each"
        ]
      },
      "controlled vs. carefree": {
        "locs": [
          "drive-in movie screen empty",
          "car wash tunnel entrance",
          "highway flyover construction"
        ],
        "poses": [
          "one leaning on the car, the other lit by a neon sign",
          "both walking away from a streak of red tail lights",
          "both standing in the glow of passing headlights, hair whipped by the wind"
        ],
        "looks": [
          "black coat and boots each",
          "leather jacket and dark jeans each",
          "oversized bomber and slim trousers each"
        ]
      }
    },
    "promptSuffix": "Colour grade: sun-bleached, high contrast, the palette of asphalt and horizon. The road itself should dominate the frame."
  },
  {
    "id": "canada",
    "name": "THE CANADA",
    "sub": "Ice Roads, Northern Light & Vast Silence",
    "color": "#2a5c8a",
    "tensions": [
      "vastness vs. intimacy",
      "isolation vs. connection",
      "wilderness vs. civilisation",
      "ice vs. warmth",
      "the north vs. the south",
      "staying vs. leaving",
      "French vs. English",
      "the land vs. the city",
      "winter vs. the idea of summer",
      "silence vs. the sound of snow"
    ],
    "affinities": {
      "vastness vs. intimacy": {
        "locs": [
          "northern lights aurora borealis vast dark sky lake",
          "ice road frozen lake truck headlights vast night",
          "Churchill Manitoba polar bear tundra twilight"
        ],
        "poses": [
          "both tiny and still beneath the glowing sky, faces lit",
          "both walking together into the vast white, breath steaming",
          "both huddled close, wrapped against the cold"
        ],
        "looks": [
          "heavy parka with a fur-trimmed hood each",
          "insulated overalls and thick mittens each",
          "thermal layers and wool toque each"
        ]
      },
      "isolation vs. connection": {
        "locs": [
          "Yukon wilderness log cabin smoke rising winter",
          "Iqaluit Arctic settlement winter dark noon",
          "northern lights aurora borealis vast dark sky lake"
        ],
        "poses": [
          "both walking together into the vast white, breath steaming",
          "both huddled close, wrapped against the cold",
          "both tiny and still beneath the glowing sky, faces lit"
        ],
        "looks": [
          "insulated overalls and thick mittens each",
          "thermal layers and wool toque each",
          "heavy parka with a fur-trimmed hood each"
        ]
      },
      "wilderness vs. civilisation": {
        "locs": [
          "Quebec City Old Town winter snow lanterns cobblestone",
          "Niagara Falls frozen winter mist",
          "Toronto winter street snow CN Tower behind"
        ],
        "poses": [
          "both strolling arm in arm, steam rising from their breath",
          "both laughing as snow falls on their shoulders",
          "both pausing at a corner, heads tilted toward the lights"
        ],
        "looks": [
          "wool coat toque and scarf each",
          "puffer jacket and boots each",
          "long down coat and fur hat each"
        ]
      },
      "ice vs. warmth": {
        "locs": [
          "Banff frozen lake mountain reflection winter",
          "Whistler ski run empty dawn fresh snow",
          "Canadian Rockies glacier valley vast"
        ],
        "poses": [
          "both on the ice, sharing a thermos, laughing",
          "both carrying skis over their shoulders at sunrise",
          "both gazing up at the peaks, bundled in layers"
        ],
        "looks": [
          "ski jackets and goggles each",
          "bright puffer and toque each",
          "technical shell and gloves each"
        ]
      },
      "the north vs. the south": {
        "locs": [
          "ice road frozen lake truck headlights vast night",
          "Churchill Manitoba polar bear tundra twilight",
          "Yukon wilderness log cabin smoke rising winter"
        ],
        "poses": [
          "both huddled close, wrapped against the cold",
          "both tiny and still beneath the glowing sky, faces lit",
          "both walking together into the vast white, breath steaming"
        ],
        "looks": [
          "thermal layers and wool toque each",
          "heavy parka with a fur-trimmed hood each",
          "insulated overalls and thick mittens each"
        ]
      },
      "staying vs. leaving": {
        "locs": [
          "Pacific coast British Columbia old growth forest fog",
          "Cape Breton coastal cliff Atlantic fog",
          "Newfoundland outport fishing village fog"
        ],
        "poses": [
          "both standing at the edge as the mist rolls in",
          "both leaning into the damp wind, coats flapping",
          "both sitting close on a wet rock, grinning at the view"
        ],
        "looks": [
          "oilskin jacket and rubber boots each",
          "waterproof shell and wool jumper each",
          "heavy knit sweater and boots each"
        ]
      },
      "French vs. English": {
        "locs": [
          "Montreal alley winter snow graffiti",
          "Vancouver harbour night mountains snow behind",
          "Quebec City Old Town winter snow lanterns cobblestone"
        ],
        "poses": [
          "both laughing as snow falls on their shoulders",
          "both pausing at a corner, heads tilted toward the lights",
          "both strolling arm in arm, steam rising from their breath"
        ],
        "looks": [
          "puffer jacket and boots each",
          "long down coat and fur hat each",
          "wool coat toque and scarf each"
        ]
      },
      "the land vs. the city": {
        "locs": [
          "Prairie flat horizon grain elevator sky vast",
          "Arctic tundra vast flat horizon midnight sun",
          "Lake Louise turquoise impossible colour summer"
        ],
        "poses": [
          "both under the enormous sky, arms around each other",
          "both striding a long path toward the horizon, breath steaming, hands swinging",
          "both sitting at the water's edge, feet bare"
        ],
        "looks": [
          "plaid shirt and jeans each",
          "light jacket and hiking boots each",
          "canvas jacket and sun hats each"
        ]
      },
      "winter vs. the idea of summer": {
        "locs": [
          "Algonquin Park autumn reflection lake",
          "Prairie flat horizon grain elevator sky vast",
          "Arctic tundra vast flat horizon midnight sun"
        ],
        "poses": [
          "both striding a long path toward the horizon, breath steaming, hands swinging",
          "both sitting at the water's edge, feet bare",
          "both under the enormous sky, arms around each other"
        ],
        "looks": [
          "light jacket and hiking boots each",
          "canvas jacket and sun hats each",
          "plaid shirt and jeans each"
        ]
      },
      "silence vs. the sound of snow": {
        "locs": [
          "Banff frozen lake mountain reflection winter",
          "Whistler ski run empty dawn fresh snow",
          "Canadian Rockies glacier valley vast"
        ],
        "poses": [
          "both carrying skis over their shoulders at sunrise",
          "both gazing up at the peaks, bundled in layers",
          "both on the ice, sharing a thermos, laughing"
        ],
        "looks": [
          "bright puffer and toque each",
          "technical shell and gloves each",
          "ski jackets and goggles each"
        ]
      }
    },
    "locs": [
      "northern lights aurora borealis vast dark sky lake",
      "ice road frozen lake truck headlights vast night",
      "Churchill Manitoba polar bear tundra twilight",
      "Yukon wilderness log cabin smoke rising winter",
      "Iqaluit Arctic settlement winter dark noon",
      "Quebec City Old Town winter snow lanterns cobblestone",
      "Niagara Falls frozen winter mist",
      "Toronto winter street snow CN Tower behind",
      "Montreal alley winter snow graffiti",
      "Vancouver harbour night mountains snow behind",
      "Pacific coast British Columbia old growth forest fog",
      "Cape Breton coastal cliff Atlantic fog",
      "Newfoundland outport fishing village fog",
      "Prairie flat horizon grain elevator sky vast",
      "Arctic tundra vast flat horizon midnight sun",
      "Lake Louise turquoise impossible colour summer",
      "Algonquin Park autumn reflection lake",
      "Banff frozen lake mountain reflection winter",
      "Whistler ski run empty dawn fresh snow",
      "Canadian Rockies glacier valley vast"
    ],
    "poses": [
      "both tiny and still beneath the glowing sky, faces lit",
      "both walking together into the vast white, breath steaming",
      "both huddled close, wrapped against the cold",
      "both strolling arm in arm, steam rising from their breath",
      "both laughing as snow falls on their shoulders",
      "both pausing at a corner, heads tilted toward the lights",
      "both standing at the edge as the mist rolls in",
      "both leaning into the damp wind, coats flapping",
      "both sitting close on a wet rock, grinning at the view",
      "both under the enormous sky, arms around each other",
      "both striding a long path toward the horizon, breath steaming, hands swinging",
      "both sitting at the water's edge, feet bare",
      "both on the ice, sharing a thermos, laughing",
      "both carrying skis over their shoulders at sunrise",
      "both gazing up at the peaks, bundled in layers"
    ],
    "looks": [
      "heavy parka with a fur-trimmed hood each",
      "insulated overalls and thick mittens each",
      "thermal layers and wool toque each",
      "wool coat toque and scarf each",
      "puffer jacket and boots each",
      "long down coat and fur hat each",
      "oilskin jacket and rubber boots each",
      "waterproof shell and wool jumper each",
      "heavy knit sweater and boots each",
      "plaid shirt and jeans each",
      "light jacket and hiking boots each",
      "canvas jacket and sun hats each",
      "ski jackets and goggles each",
      "bright puffer and toque each",
      "technical shell and gloves each"
    ],
    "promptSuffix": "Colour grade: aurora green, ice blue, Pacific grey, Quebec stone, prairie gold. Vast and cold."
  },
  {
    "id": "caribbean",
    "name": "THE CARIBBEAN",
    "sub": "Havana, Kingston & the Blue Between",
    "color": "#0a7a5c",
    "tensions": [
      "paradise vs. reality",
      "colonial vs. free",
      "past vs. present",
      "the tourist vs. the local",
      "heat vs. cool sea",
      "music vs. silence",
      "stay vs. leave",
      "the island vs. the world outside",
      "colour vs. decay",
      "joy vs. history"
    ],
    "affinities": {
      "paradise vs. reality": {
        "locs": [
          "St Lucia Piton volcanic peak mist morning",
          "Tobago rainforest waterfall morning",
          "Cayman Islands turtle farm"
        ],
        "poses": [
          "both wading into the water, laughing, clothes soaked",
          "both gazing up at the green slopes in wonder",
          "both kneeling to look at the animals, wide-eyed"
        ],
        "looks": [
          "swimwear and loose cover-ups each",
          "light shirts and rolled trousers each",
          "sundress and shorts and sandals each"
        ]
      },
      "colonial vs. free": {
        "locs": [
          "San Juan Old City colonial walls sunset Puerto Rico",
          "Antigua English Harbour colonial dockyard",
          "Curaçao Willemstad colonial coloured buildings"
        ],
        "poses": [
          "both strolling the cobbles in the late light",
          "both leaning from a shuttered window, watching below",
          "both sitting on a warm stone wall, shoes off"
        ],
        "looks": [
          "pastel linen shirt and sundress each",
          "white cotton outfit and sun hat each",
          "cotton shirt and light shorts each"
        ]
      },
      "past vs. present": {
        "locs": [
          "a faded-pastel colonial street in Havana with a 1950s Chevrolet at midday",
          "Cuba tobacco farm interior morning light",
          "Havana rooftop sunset Malecón below"
        ],
        "poses": [
          "both leaning on a vintage car, laughing in the heat",
          "both dancing a slow step in the road",
          "both sharing a joke and a drink on the roof"
        ],
        "looks": [
          "white guayabera and straw hat each",
          "printed halter dress and linen trousers each",
          "open-collared shirt and rolled sleeves each"
        ]
      },
      "the tourist vs. the local": {
        "locs": [
          "Barbados chattel house painted bright afternoon",
          "Dominican Republic baseball field afternoon dust",
          "Haiti Port-au-Prince street market colour"
        ],
        "poses": [
          "both haggling cheerfully over a pile of fruit",
          "both cheering at the game, arms in the air",
          "both leaning in a doorway watching the life go by"
        ],
        "looks": [
          "bright printed shirt and shorts each",
          "plain tee and straw hat each",
          "cotton dress and sandals each"
        ]
      },
      "heat vs. cool sea": {
        "locs": [
          "St Lucia Piton volcanic peak mist morning",
          "Tobago rainforest waterfall morning",
          "Cayman Islands turtle farm"
        ],
        "poses": [
          "both wading into the water, laughing, clothes soaked",
          "both gazing up at the green slopes in wonder",
          "both kneeling to look at the animals, wide-eyed"
        ],
        "looks": [
          "swimwear and loose cover-ups each",
          "light shirts and rolled trousers each",
          "sundress and shorts and sandals each"
        ]
      },
      "music vs. silence": {
        "locs": [
          "Kingston dancehall night neon Jamaica",
          "Jamaica Blue Mountains coffee farm morning mist",
          "Jamaica country road sugarcane afternoon"
        ],
        "poses": [
          "both mid-dance, hips swaying to the bass",
          "both sharing a bottle and a laugh at the counter",
          "both walking the dusty road, hand in hand"
        ],
        "looks": [
          "bright tracksuit and gold chain each",
          "loose linen shirt and cap each",
          "colourful sundress and head wrap each"
        ]
      },
      "stay vs. leave": {
        "locs": [
          "Martinique rum distillery afternoon French colonial",
          "Grenada nutmeg plantation afternoon",
          "San Juan Old City colonial walls sunset Puerto Rico"
        ],
        "poses": [
          "both strolling the cobbles in the late light",
          "both leaning from a shuttered window, watching below",
          "both sitting on a warm stone wall, shoes off"
        ],
        "looks": [
          "pastel linen shirt and sundress each",
          "white cotton outfit and sun hat each",
          "cotton shirt and light shorts each"
        ]
      },
      "the island vs. the world outside": {
        "locs": [
          "a faded-pastel colonial street in Havana with a 1950s Chevrolet at midday",
          "Cuba tobacco farm interior morning light",
          "Havana rooftop sunset Malecón below"
        ],
        "poses": [
          "both leaning on a vintage car, laughing in the heat",
          "both dancing a slow step in the road",
          "both sharing a joke and a drink on the roof"
        ],
        "looks": [
          "white guayabera and straw hat each",
          "printed halter dress and linen trousers each",
          "open-collared shirt and rolled sleeves each"
        ]
      },
      "colour vs. decay": {
        "locs": [
          "Trinidad carnival mas costume street night",
          "Trinidad Savannah carnival stage night"
        ],
        "poses": [
          "both mid-whirl in a swirl of feathers and sequins",
          "both with arms raised, drenched in coloured powder",
          "both leaping in the procession, glitter flying"
        ],
        "looks": [
          "feathered headdress and sequined costume each",
          "jewelled bodice and beaded skirt each",
          "bright body paint and bold costume each"
        ]
      },
      "joy vs. history": {
        "locs": [
          "Trinidad Savannah carnival stage night",
          "Trinidad carnival mas costume street night"
        ],
        "poses": [
          "both mid-whirl in a swirl of feathers and sequins",
          "both with arms raised, drenched in coloured powder",
          "both leaping in the procession, glitter flying"
        ],
        "looks": [
          "feathered headdress and sequined costume each",
          "jewelled bodice and beaded skirt each",
          "bright body paint and bold costume each"
        ]
      }
    },
    "locs": [
      "a faded-pastel colonial street in Havana with a 1950s Chevrolet at midday",
      "Cuba tobacco farm interior morning light",
      "Havana rooftop sunset Malecón below",
      "Kingston dancehall night neon Jamaica",
      "Jamaica Blue Mountains coffee farm morning mist",
      "Jamaica country road sugarcane afternoon",
      "Barbados rum shop interior afternoon",
      "Trinidad carnival mas costume street night",
      "Trinidad Savannah carnival stage night",
      "San Juan Old City colonial walls sunset Puerto Rico",
      "Antigua English Harbour colonial dockyard",
      "Curaçao Willemstad colonial coloured buildings",
      "Martinique rum distillery afternoon French colonial",
      "Grenada nutmeg plantation afternoon",
      "St Lucia Piton volcanic peak mist morning",
      "Tobago rainforest waterfall morning",
      "Cayman Islands turtle farm",
      "Barbados chattel house painted bright afternoon",
      "Dominican Republic baseball field afternoon dust",
      "Haiti Port-au-Prince street market colour"
    ],
    "poses": [
      "both leaning on a vintage car, laughing in the heat",
      "both dancing a slow step in the road",
      "both sharing a joke and a drink on the roof",
      "both mid-dance, hips swaying to the bass",
      "both sharing a bottle and a laugh at the counter",
      "both walking the dusty road, hand in hand",
      "both mid-whirl in a swirl of feathers and sequins",
      "both with arms raised, drenched in coloured powder",
      "both leaping in the procession, glitter flying",
      "both strolling the cobbles in the late light",
      "both leaning from a shuttered window, watching below",
      "both sitting on a warm stone wall, shoes off",
      "both wading into the water, laughing, clothes soaked",
      "both gazing up at the green slopes in wonder",
      "both kneeling to look at the animals, wide-eyed",
      "both haggling cheerfully over a pile of fruit",
      "both cheering at the game, arms in the air",
      "both leaning in a doorway watching the life go by"
    ],
    "looks": [
      "white guayabera and straw hat each",
      "printed halter dress and linen trousers each",
      "open-collared shirt and rolled sleeves each",
      "bright tracksuit and gold chain each",
      "loose linen shirt and cap each",
      "colourful sundress and head wrap each",
      "feathered headdress and sequined costume each",
      "jewelled bodice and beaded skirt each",
      "bright body paint and bold costume each",
      "pastel linen shirt and sundress each",
      "white cotton outfit and sun hat each",
      "cotton shirt and light shorts each",
      "swimwear and loose cover-ups each",
      "light shirts and rolled trousers each",
      "sundress and shorts and sandals each",
      "bright printed shirt and shorts each",
      "plain tee and straw hat each",
      "cotton dress and sandals each"
    ],
    "promptSuffix": "Colour grade: Havana ochre and decay, Kingston neon night, Trinidad carnival saturated, impossible Caribbean blue."
  },
  {
    "id": "mexico",
    "name": "THE MEXICO",
    "sub": "Culture & Life",
    "color": "#cc4422",
    "tensions": [
      "tradition vs. modern",
      "fiesta vs. everyday",
      "ancient vs. colonial",
      "border vs. homeland",
      "ocean vs. desert",
      "market vs. mall",
      "family vs. solitude",
      "marigolds vs. music",
      "mural vs. canvas",
      "spice vs. sweet",
      "local vs. tourist",
      "colonial vs. indigenous",
      "siesta vs. hustle",
      "carnival vs. quiet",
      "north vs. south",
      "coast vs. highlands",
      "artisan vs. factory",
      "sacred vs. street",
      "migrant vs. rooted",
      "celebration vs. serenade"
    ],
    "locs": [
      "Chichen Itza pyramid sunrise empty",
      "Oaxaca Monte Albán ruins",
      "Teotihuacan pyramids dawn",
      "Palenque jungle ruins Chiapas",
      "Uxmal Yucatan ruins",
      "Tulum ruins cliff sea below",
      "Coba pyramid climb top jungle",
      "Cholula pyramid church top",
      "Mexico City Zócalo plaza evening",
      "Merida colonial plaza Sunday",
      "San Cristóbal de las Casas highland",
      "Guanajuato callejón del Beso lane",
      "San Miguel de Allende jardin",
      "Izamal yellow town Yucatan",
      "Campeche colonial colour walls",
      "Xalapa anthro museum Veracruz",
      "Tlaxcala smallest state capital",
      "Morelia cathedral evening Michoacán",
      "Puebla Azulejo tile building",
      "Taxco silver town hilltop",
      "Oaxacan market stall morning colour",
      "Lucha libre arena ring between bouts",
      "Frida Kahlo blue house Coyoacán",
      "Xochimilco trajinera canal flower boat",
      "Guadalajara Tlaquepaque craft market",
      "Guanajuato Festival Cervantino stage",
      "Puerto Escondido surf beach Oaxaca",
      "Huatulco bay beach Oaxaca",
      "Sayulita beach Nayarit village",
      "Puerto Vallarta old town Jalisco",
      "Veracruz malecon evening",
      "Acapulco cliff diver platform",
      "Mazatlán old town Sinaloa",
      "Los Cabos arch sea rock",
      "Tulum cenote swim jungle",
      "Bacalar lake colours Quintana Roo",
      "Valladolid cenote swim Yucatan",
      "Pátzcuaro Day of Dead lake",
      "Janitzio island midnight ceremony",
      "Baja peninsula road trip",
      "Copper Canyon train Chihuahua",
      "Creel Tarahumara area Chihuahua"
    ],
    "poses": [
      "both climbing the worn steps, hands reaching back",
      "both standing at the top, arms wide, the sun rising behind",
      "both clapping at the foot of the stones, listening for the echo",
      "both sitting in the shade of an ancient wall, sharing a mango",
      "both strolling the cobbled lanes, ice creams in hand",
      "both leaning from a balcony, flowers spilling around them",
      "both dancing a slow step to a distant guitar",
      "one buying a flower from a vendor for the other",
      "both haggling cheerfully, arms full of bright goods",
      "both in luchador masks, mid play-fight",
      "both painting a pot, hands covered in colour",
      "both choosing flowers, heads together, laughing",
      "both running into the surf, shoes in hand",
      "both sipping coconuts at the water's edge",
      "both watching the sun sink, wrapped in one towel",
      "both dancing barefoot on the sand",
      "both floating in the clear blue, looking up at the green",
      "both leaping together, hands joined",
      "both sitting on the ledge, feet dangling in the cool",
      "both swimming through a shaft of sunlight",
      "both carrying candles through the dark, faces glowing",
      "both placing marigolds on the altar, smiling",
      "both gazing across the glittering water, hand in hand",
      "both beaming among the flowers, arms full of blooms",
      "both leaning out of the train window, hair streaming",
      "both standing at the rim, arms around each other",
      "both sitting on the car's bonnet, sharing a taco",
      "both walking the dusty track, hats pulled low"
    ],
    "looks": [
      "linen shirts and sun hats each",
      "embroidered blouses and cotton trousers each",
      "practical explorer outfits and sturdy sandals each",
      "bright embroidered dresses and linen shirts each",
      "white cotton outfits and straw hats each",
      "colourful printed dresses and guayaberas each",
      "rainbow-striped serapes and straw hats each",
      "embroidered huipiles and cotton shirts each",
      "artisan aprons over bright clothes each",
      "sundresses and light linen shirts each",
      "swimwear and sarongs each",
      "bright beach shirts and shorts each",
      "swimwear and water shoes each",
      "light cotton cover-ups and sun hats each",
      "simple bathing suits and shell necklaces each",
      "embroidered shawls and dark clothes each",
      "calavera face paint and white outfits each",
      "flower crowns and black dresses each",
      "wide-brimmed hats and denim jackets each",
      "woven ponchos and boots each",
      "dusty travel clothes and bandanas each"
    ],
    "affinities": {
      "tradition vs. modern": {
        "locs": [
          "Oaxacan market stall morning colour",
          "Lucha libre arena ring between bouts",
          "Frida Kahlo blue house Coyoacán"
        ],
        "poses": [
          "both haggling cheerfully, arms full of bright goods",
          "both in luchador masks, mid play-fight",
          "both painting a pot, hands covered in colour"
        ],
        "looks": [
          "rainbow-striped serapes and straw hats each",
          "embroidered huipiles and cotton shirts each",
          "artisan aprons over bright clothes each"
        ]
      },
      "fiesta vs. everyday": {
        "locs": [
          "Mexico City Zócalo plaza evening",
          "Merida colonial plaza Sunday",
          "San Cristóbal de las Casas highland"
        ],
        "poses": [
          "both strolling the cobbled lanes, ice creams in hand",
          "both leaning from a balcony, flowers spilling around them",
          "both dancing a slow step to a distant guitar"
        ],
        "looks": [
          "bright embroidered dresses and linen shirts each",
          "white cotton outfits and straw hats each",
          "colourful printed dresses and guayaberas each"
        ]
      },
      "ancient vs. colonial": {
        "locs": [
          "Chichen Itza pyramid sunrise empty",
          "Oaxaca Monte Albán ruins",
          "Teotihuacan pyramids dawn"
        ],
        "poses": [
          "both climbing the worn steps, hands reaching back",
          "both standing at the top, arms wide, the sun rising behind",
          "both clapping at the foot of the stones, listening for the echo"
        ],
        "looks": [
          "linen shirts and sun hats each",
          "embroidered blouses and cotton trousers each",
          "practical explorer outfits and sturdy sandals each"
        ]
      },
      "border vs. homeland": {
        "locs": [
          "Baja peninsula road trip",
          "Copper Canyon train Chihuahua",
          "Creel Tarahumara area Chihuahua"
        ],
        "poses": [
          "both leaning out of the train window, hair streaming",
          "both standing at the rim, arms around each other",
          "both sitting on the car's bonnet, sharing a taco"
        ],
        "looks": [
          "wide-brimmed hats and denim jackets each",
          "woven ponchos and boots each",
          "dusty travel clothes and bandanas each"
        ]
      },
      "ocean vs. desert": {
        "locs": [
          "Puerto Escondido surf beach Oaxaca",
          "Huatulco bay beach Oaxaca",
          "Sayulita beach Nayarit village"
        ],
        "poses": [
          "both running into the surf, shoes in hand",
          "both sipping coconuts at the water's edge",
          "both watching the sun sink, wrapped in one towel"
        ],
        "looks": [
          "sundresses and light linen shirts each",
          "swimwear and sarongs each",
          "bright beach shirts and shorts each"
        ]
      },
      "market vs. mall": {
        "locs": [
          "Xochimilco trajinera canal flower boat",
          "Guadalajara Tlaquepaque craft market",
          "Guanajuato Festival Cervantino stage"
        ],
        "poses": [
          "both in luchador masks, mid play-fight",
          "both painting a pot, hands covered in colour",
          "both choosing flowers, heads together, laughing"
        ],
        "looks": [
          "embroidered huipiles and cotton shirts each",
          "artisan aprons over bright clothes each",
          "rainbow-striped serapes and straw hats each"
        ]
      },
      "family vs. solitude": {
        "locs": [
          "Tulum cenote swim jungle",
          "Bacalar lake colours Quintana Roo",
          "Valladolid cenote swim Yucatan"
        ],
        "poses": [
          "both floating in the clear blue, looking up at the green",
          "both leaping together, hands joined",
          "both sitting on the ledge, feet dangling in the cool"
        ],
        "looks": [
          "swimwear and water shoes each",
          "light cotton cover-ups and sun hats each",
          "simple bathing suits and shell necklaces each"
        ]
      },
      "marigolds vs. music": {
        "locs": [
          "Pátzcuaro Day of Dead lake",
          "Janitzio island midnight ceremony"
        ],
        "poses": [
          "both carrying candles through the dark, faces glowing",
          "both placing marigolds on the altar, smiling",
          "both gazing across the glittering water, hand in hand"
        ],
        "looks": [
          "embroidered shawls and dark clothes each",
          "calavera face paint and white outfits each",
          "flower crowns and black dresses each"
        ]
      },
      "mural vs. canvas": {
        "locs": [
          "Guanajuato callejón del Beso lane",
          "San Miguel de Allende jardin",
          "Izamal yellow town Yucatan"
        ],
        "poses": [
          "both leaning from a balcony, flowers spilling around them",
          "both dancing a slow step to a distant guitar",
          "one buying a flower from a vendor for the other"
        ],
        "looks": [
          "white cotton outfits and straw hats each",
          "colourful printed dresses and guayaberas each",
          "bright embroidered dresses and linen shirts each"
        ]
      },
      "spice vs. sweet": {
        "locs": [
          "Campeche colonial colour walls",
          "Xalapa anthro museum Veracruz",
          "Tlaxcala smallest state capital"
        ],
        "poses": [
          "both dancing a slow step to a distant guitar",
          "one buying a flower from a vendor for the other",
          "both strolling the cobbled lanes, ice creams in hand"
        ],
        "looks": [
          "colourful printed dresses and guayaberas each",
          "bright embroidered dresses and linen shirts each",
          "white cotton outfits and straw hats each"
        ]
      },
      "local vs. tourist": {
        "locs": [
          "Morelia cathedral evening Michoacán",
          "Puebla Azulejo tile building",
          "Taxco silver town hilltop"
        ],
        "poses": [
          "one buying a flower from a vendor for the other",
          "both strolling the cobbled lanes, ice creams in hand",
          "both leaning from a balcony, flowers spilling around them"
        ],
        "looks": [
          "bright embroidered dresses and linen shirts each",
          "white cotton outfits and straw hats each",
          "colourful printed dresses and guayaberas each"
        ]
      },
      "colonial vs. indigenous": {
        "locs": [
          "Palenque jungle ruins Chiapas",
          "Uxmal Yucatan ruins",
          "Tulum ruins cliff sea below"
        ],
        "poses": [
          "both standing at the top, arms wide, the sun rising behind",
          "both clapping at the foot of the stones, listening for the echo",
          "both sitting in the shade of an ancient wall, sharing a mango"
        ],
        "looks": [
          "embroidered blouses and cotton trousers each",
          "practical explorer outfits and sturdy sandals each",
          "linen shirts and sun hats each"
        ]
      },
      "siesta vs. hustle": {
        "locs": [
          "Mexico City Zócalo plaza evening",
          "Merida colonial plaza Sunday",
          "San Cristóbal de las Casas highland"
        ],
        "poses": [
          "both strolling the cobbled lanes, ice creams in hand",
          "both leaning from a balcony, flowers spilling around them",
          "both dancing a slow step to a distant guitar"
        ],
        "looks": [
          "white cotton outfits and straw hats each",
          "colourful printed dresses and guayaberas each",
          "bright embroidered dresses and linen shirts each"
        ]
      },
      "carnival vs. quiet": {
        "locs": [
          "Puerto Vallarta old town Jalisco",
          "Veracruz malecon evening",
          "Acapulco cliff diver platform"
        ],
        "poses": [
          "both sipping coconuts at the water's edge",
          "both watching the sun sink, wrapped in one towel",
          "both dancing barefoot on the sand"
        ],
        "looks": [
          "swimwear and sarongs each",
          "bright beach shirts and shorts each",
          "sundresses and light linen shirts each"
        ]
      },
      "north vs. south": {
        "locs": [
          "Baja peninsula road trip",
          "Copper Canyon train Chihuahua",
          "Creel Tarahumara area Chihuahua"
        ],
        "poses": [
          "both standing at the rim, arms around each other",
          "both sitting on the car's bonnet, sharing a taco",
          "both walking the dusty track, hats pulled low"
        ],
        "looks": [
          "woven ponchos and boots each",
          "dusty travel clothes and bandanas each",
          "wide-brimmed hats and denim jackets each"
        ]
      },
      "coast vs. highlands": {
        "locs": [
          "Mazatlán old town Sinaloa",
          "Los Cabos arch sea rock",
          "Puerto Escondido surf beach Oaxaca"
        ],
        "poses": [
          "both watching the sun sink, wrapped in one towel",
          "both dancing barefoot on the sand",
          "both running into the surf, shoes in hand"
        ],
        "looks": [
          "bright beach shirts and shorts each",
          "sundresses and light linen shirts each",
          "swimwear and sarongs each"
        ]
      },
      "artisan vs. factory": {
        "locs": [
          "Oaxacan market stall morning colour",
          "Lucha libre arena ring between bouts",
          "Frida Kahlo blue house Coyoacán"
        ],
        "poses": [
          "both painting a pot, hands covered in colour",
          "both choosing flowers, heads together, laughing",
          "both haggling cheerfully, arms full of bright goods"
        ],
        "looks": [
          "artisan aprons over bright clothes each",
          "rainbow-striped serapes and straw hats each",
          "embroidered huipiles and cotton shirts each"
        ]
      },
      "sacred vs. street": {
        "locs": [
          "Coba pyramid climb top jungle",
          "Cholula pyramid church top",
          "Chichen Itza pyramid sunrise empty"
        ],
        "poses": [
          "both clapping at the foot of the stones, listening for the echo",
          "both sitting in the shade of an ancient wall, sharing a mango",
          "both climbing the worn steps, hands reaching back"
        ],
        "looks": [
          "practical explorer outfits and sturdy sandals each",
          "linen shirts and sun hats each",
          "embroidered blouses and cotton trousers each"
        ]
      },
      "migrant vs. rooted": {
        "locs": [
          "Baja peninsula road trip",
          "Copper Canyon train Chihuahua",
          "Creel Tarahumara area Chihuahua"
        ],
        "poses": [
          "both sitting on the car's bonnet, sharing a taco",
          "both walking the dusty track, hats pulled low",
          "both leaning out of the train window, hair streaming"
        ],
        "looks": [
          "dusty travel clothes and bandanas each",
          "wide-brimmed hats and denim jackets each",
          "woven ponchos and boots each"
        ]
      },
      "celebration vs. serenade": {
        "locs": [
          "Janitzio island midnight ceremony",
          "Pátzcuaro Day of Dead lake"
        ],
        "poses": [
          "both placing marigolds on the altar, smiling",
          "both gazing across the glittering water, hand in hand",
          "both beaming among the flowers, arms full of blooms"
        ],
        "looks": [
          "calavera face paint and white outfits each",
          "flower crowns and black dresses each",
          "embroidered shawls and dark clothes each"
        ]
      }
    },
    "promptSuffix": "Colour grade: saturated and warm — the palette of painted walls, terracotta, marigold, deep shadow under brilliant sun."
  },
  {
    "id": "usa",
    "name": "THE USA",
    "sub": "American Life & Culture",
    "color": "#3355aa",
    "tensions": [
      "small town vs. big city",
      "east coast vs. west coast",
      "dream vs. reality",
      "road trip vs. roots",
      "diner vs. fine dining",
      "suburb vs. downtown",
      "national park vs. strip mall",
      "college town vs. working town",
      "coast vs. heartland",
      "fast vs. slow America",
      "old money vs. new hustle",
      "neon vs. nature",
      "tailgate vs. gallery opening",
      "porch vs. penthouse",
      "freedom vs. constraint",
      "rust belt vs. sun belt",
      "immigrant dream vs. local tradition",
      "sports bar vs. jazz club",
      "highway vs. main street",
      "flag vs. frontier"
    ],
    "locs": [
      "New York Times Square 5am empty",
      "Brooklyn rooftop summer Manhattan behind",
      "San Francisco Lombard Street",
      "Chicago Bean Millennium Park reflection",
      "Seattle Pike Place Market dawn",
      "Portland Oregon Powell's Books exterior",
      "Hollywood Sign hillside view",
      "Super Bowl adjacent city street",
      "Nashville Broadway honky-tonk stage exterior",
      "New Orleans French Quarter Bourbon exterior",
      "Austin 6th Street music row",
      "New Orleans Garden District mansion",
      "Savannah mossy square Georgia",
      "Charleston Rainbow Row South Carolina",
      "Bourbon Street parade day",
      "Mardi Gras New Orleans crowd",
      "LA Venice Beach boardwalk morning",
      "Miami South Beach art deco morning",
      "Annapolis harbour Maryland",
      "Cape Cod beach Massachusetts summer",
      "Maine Portland lobster pier",
      "Hawaii Na Pali coast Kauai",
      "Pacific Coast Highway Big Sur",
      "Malibu beach LA adjacent",
      "Santa Monica pier evening",
      "Alaska Denali clear day base",
      "Grand Canyon south rim early",
      "Bryce Canyon hoodoos Utah dawn",
      "Zion Narrows Utah hiking",
      "Arches Utah Delicate Arch sunrise",
      "Monument Valley Arizona Navajo",
      "Death Valley salt pan California",
      "Yosemite Valley El Capitan view",
      "Sequoia forest drive-through tree",
      "Route 66 Cadillac Ranch Texas art",
      "Vermont fall foliage road General Store",
      "New Hampshire White Mountains",
      "NBA Finals watch party bar",
      "Black Friday mall opening queue",
      "American diner any state any time",
      "Fourth of July fireworks open",
      "the Thanksgiving parade in New York",
      "county fair midway at dusk",
      "high school football stadium Friday night",
      "small-town Main Street parade"
    ],
    "poses": [
      "both striding across the crossing, mid-laugh, the city rushing past",
      "both sitting on the ledge, legs dangling, the skyline behind",
      "both taking a selfie, arms outstretched, grinning",
      "both hailing a cab, one whistling, one waving",
      "both dancing in the street to a brass band",
      "both sipping iced tea on the porch swing",
      "one strumming a guitar, the other singing along",
      "both leaning on the iron railing, watching the world go by",
      "both riding bikes along the water, laughing, hair streaming",
      "both eating ice cream on the rail",
      "both barefoot on the sand, shoes in hand",
      "both posing against the sunset, arms around each other",
      "both standing at the rim, arms wide, tiny in the vastness",
      "both hiking side by side, packs bouncing",
      "both sitting on a rock, feet dangling, sharing trail mix",
      "both looking up in awe at the towering stone",
      "both leaning on the car, sharing a milkshake",
      "both sitting on the porch step, waving at a passing truck",
      "both dancing in the aisle, shopping bags swinging",
      "both squeezing into a booth, laughing",
      "both with sparklers, writing in the dark",
      "both waving flags, cheering a passing float",
      "both eating corn dogs, mustard on their chins",
      "both clapping in the stands, popcorn flying"
    ],
    "looks": [
      "trench coats and sneakers each",
      "denim jackets and white tees each",
      "smart casual and scarves each",
      "sundresses and seersucker jackets each",
      "cowboy boots and denim each",
      "vintage Southern outfits each",
      "bright summer shirts and sundresses each",
      "preppy polos and linen shorts each",
      "retro swimwear and sun hats each",
      "hiking boots and puffer vests each",
      "flannel shirts and trail shorts each",
      "sun hats and technical jackets each",
      "flannel and jeans each",
      "vintage diner outfits each",
      "varsity jackets and chinos each",
      "red white and blue outfits each",
      "festive sweaters and jeans each",
      "team jerseys and caps each"
    ],
    "affinities": {
      "small town vs. big city": {
        "locs": [
          "New York Times Square 5am empty",
          "Brooklyn rooftop summer Manhattan behind",
          "San Francisco Lombard Street"
        ],
        "poses": [
          "both striding across the crossing, mid-laugh, the city rushing past",
          "both sitting on the ledge, legs dangling, the skyline behind",
          "both taking a selfie, arms outstretched, grinning"
        ],
        "looks": [
          "trench coats and sneakers each",
          "denim jackets and white tees each",
          "smart casual and scarves each"
        ]
      },
      "east coast vs. west coast": {
        "locs": [
          "LA Venice Beach boardwalk morning",
          "Miami South Beach art deco morning",
          "Annapolis harbour Maryland"
        ],
        "poses": [
          "both riding bikes along the water, laughing, hair streaming",
          "both eating ice cream on the rail",
          "both barefoot on the sand, shoes in hand"
        ],
        "looks": [
          "bright summer shirts and sundresses each",
          "preppy polos and linen shorts each",
          "retro swimwear and sun hats each"
        ]
      },
      "dream vs. reality": {
        "locs": [
          "Chicago Bean Millennium Park reflection",
          "Seattle Pike Place Market dawn",
          "Portland Oregon Powell's Books exterior"
        ],
        "poses": [
          "both sitting on the ledge, legs dangling, the skyline behind",
          "both taking a selfie, arms outstretched, grinning",
          "both hailing a cab, one whistling, one waving"
        ],
        "looks": [
          "denim jackets and white tees each",
          "smart casual and scarves each",
          "trench coats and sneakers each"
        ]
      },
      "road trip vs. roots": {
        "locs": [
          "Route 66 Cadillac Ranch Texas art",
          "Vermont fall foliage road General Store",
          "New Hampshire White Mountains"
        ],
        "poses": [
          "both leaning on the car, sharing a milkshake",
          "both sitting on the porch step, waving at a passing truck",
          "both dancing in the aisle, shopping bags swinging"
        ],
        "looks": [
          "flannel and jeans each",
          "vintage diner outfits each",
          "varsity jackets and chinos each"
        ]
      },
      "diner vs. fine dining": {
        "locs": [
          "NBA Finals watch party bar",
          "Black Friday mall opening queue",
          "American diner any state any time"
        ],
        "poses": [
          "both sitting on the porch step, waving at a passing truck",
          "both dancing in the aisle, shopping bags swinging",
          "both squeezing into a booth, laughing"
        ],
        "looks": [
          "vintage diner outfits each",
          "varsity jackets and chinos each",
          "flannel and jeans each"
        ]
      },
      "suburb vs. downtown": {
        "locs": [
          "Hollywood Sign hillside view",
          "Super Bowl adjacent city street",
          "New York Times Square 5am empty"
        ],
        "poses": [
          "both taking a selfie, arms outstretched, grinning",
          "both hailing a cab, one whistling, one waving",
          "both striding across the crossing, mid-laugh, the city rushing past"
        ],
        "looks": [
          "smart casual and scarves each",
          "trench coats and sneakers each",
          "denim jackets and white tees each"
        ]
      },
      "national park vs. strip mall": {
        "locs": [
          "Alaska Denali clear day base",
          "Grand Canyon south rim early",
          "Bryce Canyon hoodoos Utah dawn"
        ],
        "poses": [
          "both standing at the rim, arms wide, tiny in the vastness",
          "both hiking side by side, packs bouncing",
          "both sitting on a rock, feet dangling, sharing trail mix"
        ],
        "looks": [
          "hiking boots and puffer vests each",
          "flannel shirts and trail shorts each",
          "sun hats and technical jackets each"
        ]
      },
      "college town vs. working town": {
        "locs": [
          "Nashville Broadway honky-tonk stage exterior",
          "New Orleans French Quarter Bourbon exterior",
          "Austin 6th Street music row"
        ],
        "poses": [
          "both dancing in the street to a brass band",
          "both sipping iced tea on the porch swing",
          "one strumming a guitar, the other singing along"
        ],
        "looks": [
          "sundresses and seersucker jackets each",
          "cowboy boots and denim each",
          "vintage Southern outfits each"
        ]
      },
      "coast vs. heartland": {
        "locs": [
          "Cape Cod beach Massachusetts summer",
          "Maine Portland lobster pier",
          "Hawaii Na Pali coast Kauai"
        ],
        "poses": [
          "both eating ice cream on the rail",
          "both barefoot on the sand, shoes in hand",
          "both posing against the sunset, arms around each other"
        ],
        "looks": [
          "preppy polos and linen shorts each",
          "retro swimwear and sun hats each",
          "bright summer shirts and sundresses each"
        ]
      },
      "fast vs. slow America": {
        "locs": [
          "New Orleans Garden District mansion",
          "Savannah mossy square Georgia",
          "Charleston Rainbow Row South Carolina"
        ],
        "poses": [
          "both sipping iced tea on the porch swing",
          "one strumming a guitar, the other singing along",
          "both leaning on the iron railing, watching the world go by"
        ],
        "looks": [
          "cowboy boots and denim each",
          "vintage Southern outfits each",
          "sundresses and seersucker jackets each"
        ]
      },
      "old money vs. new hustle": {
        "locs": [
          "Bourbon Street parade day",
          "Mardi Gras New Orleans crowd",
          "Nashville Broadway honky-tonk stage exterior"
        ],
        "poses": [
          "one strumming a guitar, the other singing along",
          "both leaning on the iron railing, watching the world go by",
          "both dancing in the street to a brass band"
        ],
        "looks": [
          "vintage Southern outfits each",
          "sundresses and seersucker jackets each",
          "cowboy boots and denim each"
        ]
      },
      "neon vs. nature": {
        "locs": [
          "Pacific Coast Highway Big Sur",
          "Malibu beach LA adjacent",
          "Santa Monica pier evening"
        ],
        "poses": [
          "both barefoot on the sand, shoes in hand",
          "both posing against the sunset, arms around each other",
          "both riding bikes along the water, laughing, hair streaming"
        ],
        "looks": [
          "retro swimwear and sun hats each",
          "bright summer shirts and sundresses each",
          "preppy polos and linen shorts each"
        ]
      },
      "tailgate vs. gallery opening": {
        "locs": [
          "Fourth of July fireworks open",
          "the Thanksgiving parade in New York",
          "county fair midway at dusk"
        ],
        "poses": [
          "both with sparklers, writing in the dark",
          "both waving flags, cheering a passing float",
          "both eating corn dogs, mustard on their chins"
        ],
        "looks": [
          "red white and blue outfits each",
          "festive sweaters and jeans each",
          "team jerseys and caps each"
        ]
      },
      "porch vs. penthouse": {
        "locs": [
          "New Orleans French Quarter Bourbon exterior",
          "Austin 6th Street music row",
          "New Orleans Garden District mansion"
        ],
        "poses": [
          "both leaning on the iron railing, watching the world go by",
          "both dancing in the street to a brass band",
          "both sipping iced tea on the porch swing"
        ],
        "looks": [
          "sundresses and seersucker jackets each",
          "cowboy boots and denim each",
          "vintage Southern outfits each"
        ]
      },
      "freedom vs. constraint": {
        "locs": [
          "Zion Narrows Utah hiking",
          "Arches Utah Delicate Arch sunrise",
          "Monument Valley Arizona Navajo"
        ],
        "poses": [
          "both hiking side by side, packs bouncing",
          "both sitting on a rock, feet dangling, sharing trail mix",
          "both looking up in awe at the towering stone"
        ],
        "looks": [
          "flannel shirts and trail shorts each",
          "sun hats and technical jackets each",
          "hiking boots and puffer vests each"
        ]
      },
      "rust belt vs. sun belt": {
        "locs": [
          "Brooklyn rooftop summer Manhattan behind",
          "San Francisco Lombard Street",
          "Chicago Bean Millennium Park reflection"
        ],
        "poses": [
          "both hailing a cab, one whistling, one waving",
          "both striding across the crossing, mid-laugh, the city rushing past",
          "both sitting on the ledge, legs dangling, the skyline behind"
        ],
        "looks": [
          "trench coats and sneakers each",
          "denim jackets and white tees each",
          "smart casual and scarves each"
        ]
      },
      "immigrant dream vs. local tradition": {
        "locs": [
          "high school football stadium Friday night",
          "small-town Main Street parade",
          "Fourth of July fireworks open"
        ],
        "poses": [
          "both waving flags, cheering a passing float",
          "both eating corn dogs, mustard on their chins",
          "both clapping in the stands, popcorn flying"
        ],
        "looks": [
          "festive sweaters and jeans each",
          "team jerseys and caps each",
          "red white and blue outfits each"
        ]
      },
      "sports bar vs. jazz club": {
        "locs": [
          "Route 66 Cadillac Ranch Texas art",
          "Vermont fall foliage road General Store",
          "New Hampshire White Mountains"
        ],
        "poses": [
          "both dancing in the aisle, shopping bags swinging",
          "both squeezing into a booth, laughing",
          "both leaning on the car, sharing a milkshake"
        ],
        "looks": [
          "varsity jackets and chinos each",
          "flannel and jeans each",
          "vintage diner outfits each"
        ]
      },
      "highway vs. main street": {
        "locs": [
          "NBA Finals watch party bar",
          "Black Friday mall opening queue",
          "American diner any state any time"
        ],
        "poses": [
          "both squeezing into a booth, laughing",
          "both leaning on the car, sharing a milkshake",
          "both sitting on the porch step, waving at a passing truck"
        ],
        "looks": [
          "flannel and jeans each",
          "vintage diner outfits each",
          "varsity jackets and chinos each"
        ]
      },
      "flag vs. frontier": {
        "locs": [
          "Death Valley salt pan California",
          "Yosemite Valley El Capitan view",
          "Sequoia forest drive-through tree"
        ],
        "poses": [
          "both sitting on a rock, feet dangling, sharing trail mix",
          "both looking up in awe at the towering stone",
          "both standing at the rim, arms wide, tiny in the vastness"
        ],
        "looks": [
          "sun hats and technical jackets each",
          "hiking boots and puffer vests each",
          "flannel shirts and trail shorts each"
        ]
      }
    },
    "promptSuffix": "Colour grade: American vernacular — the particular flatness of strip-lit diners, the blue-white of parking lots, the warm amber of the golden hour on open highway."
  },
  {
    "id": "rooftop",
    "name": "THE ROOFTOP",
    "sub": "Havana Lines, Tokyo Neon & the City from Above",
    "color": "#2a6a5a",
    "tensions": [
      "above vs. below",
      "escape vs. city",
      "private vs. public height",
      "the city vs. the person on it",
      "seen from above vs. unseen",
      "the roof vs. the world beneath",
      "freedom vs. exposure",
      "the edge vs. the centre",
      "dawn vs. dusk from above",
      "small vs. vast city spread"
    ],
    "affinities": {
      "above vs. below": {
        "locs": [
          "New York water tower rooftop Manhattan skyline dawn",
          "Brooklyn rooftop Manhattan bridge view sunset",
          "New York rooftop 1970s vintage city behind"
        ],
        "poses": [
          "both stretched out on a blanket, the skyline beyond",
          "both leaning on the tank watching the light change",
          "both clinking bottles at the edge"
        ],
        "looks": [
          "denim jacket and white tee each",
          "leather jacket and boots each",
          "knit sweater and jeans each"
        ]
      },
      "escape vs. city": {
        "locs": [
          "Tokyo neon rooftop water tank city spread night dense",
          "Hong Kong cage home rooftop dense city beyond dramatic",
          "Seoul rooftop Han River beyond night neon"
        ],
        "poses": [
          "both silhouetted against glowing signs, shoulder to shoulder",
          "both sitting on a water tank, sharing a drink",
          "both leaning on the railing, faces lit by neon"
        ],
        "looks": [
          "oversized streetwear jacket and sneakers each",
          "layered black techwear each",
          "bomber jacket and pleated skirt each"
        ]
      },
      "private vs. public height": {
        "locs": [
          "Paris Haussmann rooftop chimney zinc dawn golden",
          "Paris rooftop Eiffel visible golden light",
          "Paris rooftop 6th arrondissement zinc slate dawn"
        ],
        "poses": [
          "both with coffee cups, leaning on the chimney stack",
          "both perched by the skylight in the early light",
          "both pointing out landmarks, arms around each other"
        ],
        "looks": [
          "striped breton top and trench coat each",
          "silk scarf and tailored jacket each",
          "wool coat and beret each"
        ]
      },
      "the city vs. the person on it": {
        "locs": [
          "a Havana rooftop with washing lines and the colourful old city below",
          "Havana rooftop 1950s Chevrolet visible below dawn",
          "a Havana rooftop with the Malecón and the sea beyond"
        ],
        "poses": [
          "both leaning on the parapet beside a line of washing, laughing",
          "both sitting on a crumbling ledge, legs dangling",
          "both hanging a sheet on the line together"
        ],
        "looks": [
          "thin cotton shirt and rolled trousers each",
          "summer dress and sandals each",
          "vest and linen shorts each"
        ]
      },
      "seen from above vs. unseen": {
        "locs": [
          "an industrial rooftop above the city at dawn",
          "rooftop garden city dawn first light plants",
          "rooftop pool city below luxury night reflection"
        ],
        "poses": [
          "both wrapped in blankets at the edge, watching the night",
          "both walking the edge with arms out for balance",
          "both lying back, looking at the sky"
        ],
        "looks": [
          "workwear jacket and boots each",
          "oversized sweater and jeans each",
          "puffer jacket and beanie each"
        ]
      },
      "the roof vs. the world beneath": {
        "locs": [
          "an Istanbul rooftop among mosque minarets",
          "São Paulo rooftop favela meets glass tower",
          "a Beirut rooftop above the Mediterranean at sunset"
        ],
        "poses": [
          "both framed against the sprawling skyline, quiet",
          "both listening to the city's evening noise rise from below",
          "both leaning out over the edge, hair blowing, the city roaring far below"
        ],
        "looks": [
          "loose cotton shirt and scarf each",
          "long tunic and light trousers each",
          "simple dress and shawl each"
        ]
      },
      "freedom vs. exposure": {
        "locs": [
          "Lisbon Alfama rooftop tile fado city below",
          "Porto rooftop azulejo tile city below river",
          "Rome rooftop terracotta dome city eternal"
        ],
        "poses": [
          "both lounging on warm tiles, sun on their faces",
          "both sharing grapes on the terrace",
          "both laughing as a church bell rings"
        ],
        "looks": [
          "linen shirt and straw hat each",
          "sundress and espadrilles each",
          "rolled-sleeve shirt and light trousers each"
        ]
      },
      "the edge vs. the centre": {
        "locs": [
          "rooftop helipad empty city spread dramatic",
          "rooftop solar panels practical city beyond",
          "an industrial rooftop above the city at dawn"
        ],
        "poses": [
          "both wrapped in blankets at the edge, watching the night",
          "both walking the edge with arms out for balance",
          "both lying back, looking at the sky"
        ],
        "looks": [
          "workwear jacket and boots each",
          "oversized sweater and jeans each",
          "puffer jacket and beanie each"
        ]
      },
      "dawn vs. dusk from above": {
        "locs": [
          "Paris Haussmann rooftop chimney zinc dawn golden",
          "Paris rooftop Eiffel visible golden light",
          "Paris rooftop 6th arrondissement zinc slate dawn"
        ],
        "poses": [
          "both with coffee cups, leaning on the chimney stack",
          "both perched by the skylight in the early light",
          "both pointing out landmarks, arms around each other"
        ],
        "looks": [
          "striped breton top and trench coat each",
          "silk scarf and tailored jacket each",
          "wool coat and beret each"
        ]
      },
      "small vs. vast city spread": {
        "locs": [
          "a Havana rooftop with washing lines and the colourful old city below",
          "Havana rooftop 1950s Chevrolet visible below dawn",
          "a Havana rooftop with the Malecón and the sea beyond"
        ],
        "poses": [
          "both leaning on the parapet beside a line of washing, laughing",
          "both sitting on a crumbling ledge, legs dangling",
          "both hanging a sheet on the line together"
        ],
        "looks": [
          "thin cotton shirt and rolled trousers each",
          "summer dress and sandals each",
          "vest and linen shorts each"
        ]
      }
    },
    "locs": [
      "a Havana rooftop with washing lines and the colourful old city below",
      "Havana rooftop 1950s Chevrolet visible below dawn",
      "a Havana rooftop with the Malecón and the sea beyond",
      "Tokyo neon rooftop water tank city spread night dense",
      "Hong Kong cage home rooftop dense city beyond dramatic",
      "Seoul rooftop Han River beyond night neon",
      "Osaka rooftop dense city night neon sign",
      "New York water tower rooftop Manhattan skyline dawn",
      "Brooklyn rooftop Manhattan bridge view sunset",
      "New York rooftop 1970s vintage city behind",
      "New York rooftop party night skyline",
      "Chicago water tower rooftop industrial city",
      "Paris Haussmann rooftop chimney zinc dawn golden",
      "Paris rooftop Eiffel visible golden light",
      "Paris rooftop 6th arrondissement zinc slate dawn",
      "Lisbon Alfama rooftop tile fado city below",
      "Porto rooftop azulejo tile city below river",
      "Rome rooftop terracotta dome city eternal",
      "Naples rooftop Vesuvius beyond city below",
      "Athens rooftop Acropolis visible dramatic dusk",
      "an Istanbul rooftop among mosque minarets",
      "São Paulo rooftop favela meets glass tower",
      "a Beirut rooftop above the Mediterranean at sunset",
      "Cairo rooftop minaret city ancient sprawl",
      "a Mumbai rooftop with the city sprawling to the sea at dusk",
      "an industrial rooftop above the city at dawn",
      "rooftop garden city dawn first light plants",
      "rooftop pool city below luxury night reflection",
      "rooftop helipad empty city spread dramatic",
      "rooftop solar panels practical city beyond"
    ],
    "poses": [
      "both leaning on the parapet beside a line of washing, laughing",
      "both sitting on a crumbling ledge, legs dangling",
      "both hanging a sheet on the line together",
      "both silhouetted against glowing signs, shoulder to shoulder",
      "both sitting on a water tank, sharing a drink",
      "both leaning on the railing, faces lit by neon",
      "both stretched out on a blanket, the skyline beyond",
      "both leaning on the tank watching the light change",
      "both clinking bottles at the edge",
      "both with coffee cups, leaning on the chimney stack",
      "both perched by the skylight in the early light",
      "both pointing out landmarks, arms around each other",
      "both lounging on warm tiles, sun on their faces",
      "both sharing grapes on the terrace",
      "both laughing as a church bell rings",
      "both framed against the sprawling skyline, quiet",
      "both listening to the city's evening noise rise from below",
      "both leaning out over the edge, hair blowing, the city roaring far below",
      "both wrapped in blankets at the edge, watching the night",
      "both walking the edge with arms out for balance",
      "both lying back, looking at the sky"
    ],
    "looks": [
      "thin cotton shirt and rolled trousers each",
      "summer dress and sandals each",
      "vest and linen shorts each",
      "oversized streetwear jacket and sneakers each",
      "layered black techwear each",
      "bomber jacket and pleated skirt each",
      "denim jacket and white tee each",
      "leather jacket and boots each",
      "knit sweater and jeans each",
      "striped breton top and trench coat each",
      "silk scarf and tailored jacket each",
      "wool coat and beret each",
      "linen shirt and straw hat each",
      "sundress and espadrilles each",
      "rolled-sleeve shirt and light trousers each",
      "loose cotton shirt and scarf each",
      "long tunic and light trousers each",
      "simple dress and shawl each",
      "workwear jacket and boots each",
      "oversized sweater and jeans each",
      "puffer jacket and beanie each"
    ],
    "promptSuffix": "Colour grade: specific to each city rooftop — Havana ochre and decay, Tokyo neon dense, Paris zinc dawn gold, New York water tower dramatic. The city below is always part of the frame."
  },
  {
    "id": "mediterranean",
    "name": "MEDITERRANEAN SUMMER",
    "sub": "Sun, Sea & Wild Nights",
    "color": "#2f9fd8",
    "tensions": [
      "cliff jump vs. cool dip",
      "hairpin vs. horizon",
      "fireworks vs. firelight",
      "dawn rave vs. dusk toast",
      "spray vs. spritz",
      "Vespa vs. speedboat",
      "confetti vs. cobblestones",
      "grapes vs. grand prix",
      "siesta vs. sprint",
      "neon vs. sunset",
      "wave vs. whoop",
      "glam vs. grit",
      "midnight swim vs. morning sail",
      "tomato vs. truffle",
      "cave vs. clifftop",
      "party vs. harbour",
      "festival vs. feast",
      "roar vs. rest",
      "flag vs. flare",
      "one more jump vs. one more dance"
    ],
    "locs": [
      "a limestone cliff above a deep blue cove, jump rocks far below",
      "a sea cave with a glowing turquoise mouth",
      "a catamaran speeding across white-capped water",
      "a sea kayak line threading arched grottoes",
      "a clifftop path above crashing waves",
      "a rope swing off a rocky ledge into the sea",
      "a Vespa weaving through the narrow lanes of Rome at speed",
      "a corniche road above the sea, taking a hairpin bend",
      "a vintage Fiat bouncing down a cobbled Amalfi lane",
      "a harbour front where a speedboat race is starting",
      "a tunnel of lights on the coast road at dusk",
      "a ferry ramp as the engines roar",
      "a street ablaze with fireworks and drums at a fire festival",
      "a feria night of swirling polka dots and swinging lanterns",
      "a Venetian carnival canal of masks and gondolas",
      "a village procession of lights and brass bands",
      "a packed square of flags and cheering crowds at a horse-race festival",
      "a Greek island festival night of plates, drums and fireworks",
      "a cliffside club at sunrise with the dance floor open to the sea",
      "a beach bar with fire dancers and drums",
      "a rooftop party above the old town with a DJ and lanterns",
      "a harbour boat party under strings of lights",
      "a cave bar carved into the rock, glowing neon",
      "a midnight beach with glowing waves and torches",
      "a grand prix street with roaring cars and a packed harbour",
      "a casino terrace over the glittering sea",
      "a superyacht deck at a lively sunset party",
      "a villa pool at midnight lit from below",
      "a vintage seaplane skimming the bay",
      "an opera house on the waterfront with fireworks",
      "a heaving fish market with silver catch flying at dawn",
      "a vineyard harvest with grapes stomped in barrels",
      "a long-table feast with raised glasses and flying napkins",
      "a tomato-splattered square at a food-fight festival",
      "an olive mill with golden streams and laughter",
      "a windy hilltop with kites and a flapping sail"
    ],
    "poses": [
      "both leaping, mid-air, mouths open in a whoop",
      "both hauling themselves up, laughing and dripping",
      "both gripping tight as the spray hits, whooping",
      "both diving headfirst, grinning",
      "both arms flung out, the sea roaring below",
      "both holding on tight, hair streaming, laughing into the wind",
      "both leaning into the turn, grinning wildly",
      "both bouncing along, hands in the air",
      "both racing, arms pumping",
      "both waving wildly at passing strangers",
      "both with arms raised, faces lit by the fireworks",
      "both swirling through the crowd, laughing and whirling",
      "both ducking confetti, shrieking with joy",
      "both waving flags, shouting along",
      "both dancing on a table, hair flying",
      "both dancing as the sun breaks, arms spread wide",
      "both lit gold by the flames, grinning",
      "both bouncing in a crowd of friends, hair flying",
      "both lit neon blue and pink, shouting over the music",
      "both running toward the water, shrieking",
      "both leaning on the rail, watching it all blur past",
      "both striding out like they own the place",
      "both tossing their heads back, laughing",
      "both mid-leap, grinning",
      "both waving to the crowd, beaming",
      "both caught mid-laugh, juice and spray flying",
      "both ducking something flying, grinning",
      "both hoisting a prize, delighted",
      "both raising glasses over the feast, mid-roar",
      "both holding on tight, hair whipped by the wind"
    ],
    "looks": [
      "swimwear and rash guards each",
      "bikinis and board shorts each",
      "wet linen shirts and rolled shorts each",
      "wetsuit tops and bright shorts each",
      "vintage racing jackets and sunglasses each",
      "silk scarves, driving gloves and aviators each",
      "white shirts, rolled sleeves and loafers each",
      "bright sundresses and leather jackets each",
      "polka-dot dresses and fitted shirts each",
      "masks and flowing capes each",
      "festival whites with red scarves each",
      "bold prints and festive sashes each",
      "sleek linen shirts and silk dresses each",
      "sequin tops and white trousers each",
      "dark party clothes with gold accessories each",
      "white shirts and bold jewellery each",
      "tuxedos and bright silk gowns each",
      "white dinner jackets and cocktail dresses each",
      "bold tailoring and statement sunglasses each",
      "silk jumpsuits and gold jewellery each",
      "aprons over bright shirts each",
      "rolled-up linen trousers and tank tops each",
      "stained white shirts, grinning each",
      "straw hats and loose cotton each"
    ],
    "promptSuffix": "Colour grade: sun-bleached warm light, sea blues, terracotta and lemon yellow, high-energy and unposed.",
    "affinities": {
      "cliff jump vs. cool dip": {
        "locs": [
          "a limestone cliff above a deep blue cove, jump rocks far below",
          "a sea cave with a glowing turquoise mouth",
          "a catamaran speeding across white-capped water"
        ],
        "poses": [
          "both leaping, mid-air, mouths open in a whoop",
          "both hauling themselves up, laughing and dripping",
          "both gripping tight as the spray hits, whooping"
        ],
        "looks": [
          "swimwear and rash guards each",
          "bikinis and board shorts each",
          "wet linen shirts and rolled shorts each"
        ]
      },
      "hairpin vs. horizon": {
        "locs": [
          "a Vespa weaving through the narrow lanes of Rome at speed",
          "a corniche road above the sea, taking a hairpin bend",
          "a vintage Fiat bouncing down a cobbled Amalfi lane"
        ],
        "poses": [
          "both holding on tight, hair streaming, laughing into the wind",
          "both leaning into the turn, grinning wildly",
          "both bouncing along, hands in the air"
        ],
        "looks": [
          "vintage racing jackets and sunglasses each",
          "silk scarves, driving gloves and aviators each",
          "white shirts, rolled sleeves and loafers each"
        ]
      },
      "fireworks vs. firelight": {
        "locs": [
          "a street ablaze with fireworks and drums at a fire festival",
          "a feria night of swirling polka dots and swinging lanterns",
          "a Venetian carnival canal of masks and gondolas"
        ],
        "poses": [
          "both with arms raised, faces lit by the fireworks",
          "both swirling through the crowd, laughing and whirling",
          "both ducking confetti, shrieking with joy"
        ],
        "looks": [
          "polka-dot dresses and fitted shirts each",
          "masks and flowing capes each",
          "festival whites with red scarves each"
        ]
      },
      "dawn rave vs. dusk toast": {
        "locs": [
          "a cliffside club at sunrise with the dance floor open to the sea",
          "a beach bar with fire dancers and drums",
          "a rooftop party above the old town with a DJ and lanterns"
        ],
        "poses": [
          "both dancing as the sun breaks, arms spread wide",
          "both lit gold by the flames, grinning",
          "both bouncing in a crowd of friends, hair flying"
        ],
        "looks": [
          "sleek linen shirts and silk dresses each",
          "sequin tops and white trousers each",
          "dark party clothes with gold accessories each"
        ]
      },
      "spray vs. spritz": {
        "locs": [
          "a sea kayak line threading arched grottoes",
          "a clifftop path above crashing waves",
          "a rope swing off a rocky ledge into the sea"
        ],
        "poses": [
          "both hauling themselves up, laughing and dripping",
          "both gripping tight as the spray hits, whooping",
          "both diving headfirst, grinning"
        ],
        "looks": [
          "bikinis and board shorts each",
          "wet linen shirts and rolled shorts each",
          "wetsuit tops and bright shorts each"
        ]
      },
      "Vespa vs. speedboat": {
        "locs": [
          "a harbour front where a speedboat race is starting",
          "a tunnel of lights on the coast road at dusk",
          "a ferry ramp as the engines roar"
        ],
        "poses": [
          "both leaning into the turn, grinning wildly",
          "both bouncing along, hands in the air",
          "both racing, arms pumping"
        ],
        "looks": [
          "silk scarves, driving gloves and aviators each",
          "white shirts, rolled sleeves and loafers each",
          "bright sundresses and leather jackets each"
        ]
      },
      "confetti vs. cobblestones": {
        "locs": [
          "a village procession of lights and brass bands",
          "a packed square of flags and cheering crowds at a horse-race festival",
          "a Greek island festival night of plates, drums and fireworks"
        ],
        "poses": [
          "both swirling through the crowd, laughing and whirling",
          "both ducking confetti, shrieking with joy",
          "both waving flags, shouting along"
        ],
        "looks": [
          "masks and flowing capes each",
          "festival whites with red scarves each",
          "bold prints and festive sashes each"
        ]
      },
      "grapes vs. grand prix": {
        "locs": [
          "a grand prix street with roaring cars and a packed harbour",
          "a casino terrace over the glittering sea",
          "a superyacht deck at a lively sunset party"
        ],
        "poses": [
          "both leaning on the rail, watching it all blur past",
          "both striding out like they own the place",
          "both tossing their heads back, laughing"
        ],
        "looks": [
          "tuxedos and bright silk gowns each",
          "white dinner jackets and cocktail dresses each",
          "bold tailoring and statement sunglasses each"
        ]
      },
      "siesta vs. sprint": {
        "locs": [
          "a Vespa weaving through the narrow lanes of Rome at speed",
          "a corniche road above the sea, taking a hairpin bend",
          "a vintage Fiat bouncing down a cobbled Amalfi lane"
        ],
        "poses": [
          "both bouncing along, hands in the air",
          "both racing, arms pumping",
          "both waving wildly at passing strangers"
        ],
        "looks": [
          "white shirts, rolled sleeves and loafers each",
          "bright sundresses and leather jackets each",
          "vintage racing jackets and sunglasses each"
        ]
      },
      "neon vs. sunset": {
        "locs": [
          "a harbour boat party under strings of lights",
          "a cave bar carved into the rock, glowing neon",
          "a midnight beach with glowing waves and torches"
        ],
        "poses": [
          "both lit gold by the flames, grinning",
          "both bouncing in a crowd of friends, hair flying",
          "both lit neon blue and pink, shouting over the music"
        ],
        "looks": [
          "sequin tops and white trousers each",
          "dark party clothes with gold accessories each",
          "white shirts and bold jewellery each"
        ]
      },
      "wave vs. whoop": {
        "locs": [
          "a limestone cliff above a deep blue cove, jump rocks far below",
          "a sea cave with a glowing turquoise mouth",
          "a catamaran speeding across white-capped water"
        ],
        "poses": [
          "both gripping tight as the spray hits, whooping",
          "both diving headfirst, grinning",
          "both arms flung out, the sea roaring below"
        ],
        "looks": [
          "wet linen shirts and rolled shorts each",
          "wetsuit tops and bright shorts each",
          "swimwear and rash guards each"
        ]
      },
      "glam vs. grit": {
        "locs": [
          "a villa pool at midnight lit from below",
          "a vintage seaplane skimming the bay",
          "an opera house on the waterfront with fireworks"
        ],
        "poses": [
          "both striding out like they own the place",
          "both tossing their heads back, laughing",
          "both mid-leap, grinning"
        ],
        "looks": [
          "white dinner jackets and cocktail dresses each",
          "bold tailoring and statement sunglasses each",
          "silk jumpsuits and gold jewellery each"
        ]
      },
      "midnight swim vs. morning sail": {
        "locs": [
          "a cliffside club at sunrise with the dance floor open to the sea",
          "a beach bar with fire dancers and drums",
          "a rooftop party above the old town with a DJ and lanterns"
        ],
        "poses": [
          "both bouncing in a crowd of friends, hair flying",
          "both lit neon blue and pink, shouting over the music",
          "both running toward the water, shrieking"
        ],
        "looks": [
          "dark party clothes with gold accessories each",
          "white shirts and bold jewellery each",
          "sleek linen shirts and silk dresses each"
        ]
      },
      "tomato vs. truffle": {
        "locs": [
          "a heaving fish market with silver catch flying at dawn",
          "a vineyard harvest with grapes stomped in barrels",
          "a long-table feast with raised glasses and flying napkins"
        ],
        "poses": [
          "both caught mid-laugh, juice and spray flying",
          "both ducking something flying, grinning",
          "both hoisting a prize, delighted"
        ],
        "looks": [
          "aprons over bright shirts each",
          "rolled-up linen trousers and tank tops each",
          "stained white shirts, grinning each"
        ]
      },
      "cave vs. clifftop": {
        "locs": [
          "a sea kayak line threading arched grottoes",
          "a clifftop path above crashing waves",
          "a rope swing off a rocky ledge into the sea"
        ],
        "poses": [
          "both diving headfirst, grinning",
          "both arms flung out, the sea roaring below",
          "both leaping, mid-air, mouths open in a whoop"
        ],
        "looks": [
          "wetsuit tops and bright shorts each",
          "swimwear and rash guards each",
          "bikinis and board shorts each"
        ]
      },
      "party vs. harbour": {
        "locs": [
          "a harbour boat party under strings of lights",
          "a cave bar carved into the rock, glowing neon",
          "a midnight beach with glowing waves and torches"
        ],
        "poses": [
          "both lit neon blue and pink, shouting over the music",
          "both running toward the water, shrieking",
          "both dancing as the sun breaks, arms spread wide"
        ],
        "looks": [
          "white shirts and bold jewellery each",
          "sleek linen shirts and silk dresses each",
          "sequin tops and white trousers each"
        ]
      },
      "festival vs. feast": {
        "locs": [
          "a tomato-splattered square at a food-fight festival",
          "an olive mill with golden streams and laughter",
          "a windy hilltop with kites and a flapping sail"
        ],
        "poses": [
          "both ducking something flying, grinning",
          "both hoisting a prize, delighted",
          "both raising glasses over the feast, mid-roar"
        ],
        "looks": [
          "rolled-up linen trousers and tank tops each",
          "stained white shirts, grinning each",
          "straw hats and loose cotton each"
        ]
      },
      "roar vs. rest": {
        "locs": [
          "a grand prix street with roaring cars and a packed harbour",
          "a casino terrace over the glittering sea",
          "a superyacht deck at a lively sunset party"
        ],
        "poses": [
          "both tossing their heads back, laughing",
          "both mid-leap, grinning",
          "both waving to the crowd, beaming"
        ],
        "looks": [
          "bold tailoring and statement sunglasses each",
          "silk jumpsuits and gold jewellery each",
          "tuxedos and bright silk gowns each"
        ]
      },
      "flag vs. flare": {
        "locs": [
          "a street ablaze with fireworks and drums at a fire festival",
          "a feria night of swirling polka dots and swinging lanterns",
          "a Venetian carnival canal of masks and gondolas"
        ],
        "poses": [
          "both ducking confetti, shrieking with joy",
          "both waving flags, shouting along",
          "both dancing on a table, hair flying"
        ],
        "looks": [
          "festival whites with red scarves each",
          "bold prints and festive sashes each",
          "polka-dot dresses and fitted shirts each"
        ]
      },
      "one more jump vs. one more dance": {
        "locs": [
          "a heaving fish market with silver catch flying at dawn",
          "a vineyard harvest with grapes stomped in barrels",
          "a long-table feast with raised glasses and flying napkins"
        ],
        "poses": [
          "both hoisting a prize, delighted",
          "both raising glasses over the feast, mid-roar",
          "both holding on tight, hair whipped by the wind"
        ],
        "looks": [
          "stained white shirts, grinning each",
          "straw hats and loose cotton each",
          "aprons over bright shirts each"
        ]
      }
    }
  },
  {
    "id": "japan",
    "name": "JAPAN",
    "sub": "Neon, Lanterns & Bullet Trains",
    "color": "#d6455d",
    "tensions": [
      "neon vs. rain",
      "bullet train vs. back alley",
      "lantern vs. laser",
      "drum vs. dazzle",
      "fireworks vs. fireflies",
      "skyline vs. summit",
      "robot vs. blossom",
      "steam vs. snow",
      "sprint vs. stroll",
      "crossing vs. crater",
      "arcade vs. avenue",
      "giant vs. tiny",
      "float vs. fireworks",
      "tuna vs. tempura",
      "pachinko vs. paper lantern",
      "snowstorm vs. spotlight",
      "capsule vs. castle",
      "umbrella vs. ice sculpture",
      "blossom vs. blaze",
      "one more train vs. one more bowl"
    ],
    "locs": [
      "the Shibuya crossing in a downpour of neon and umbrellas",
      "a tiny-bar alley of glowing doors, crowds spilling out",
      "an electronics street of flashing screens and giant robots",
      "a Shinjuku street of towering signs and steam from the grates",
      "a robot cabaret of lasers and shimmering costumes",
      "a rooftop with the whole electric skyline blazing",
      "a bullet train rocketing past Mount Fuji",
      "a midnight express platform lit like a movie set",
      "a mountain pass road with a car cornering above the clouds",
      "a ferry crossing in a roaring spray at dawn",
      "a capsule hotel corridor of glowing pods",
      "a lakeside cycle path with a bridge and bikes",
      "a night parade of enormous glowing lantern floats",
      "a summer fireworks night with the sky exploding over a river",
      "a drum festival with enormous drums pounding in a village square",
      "a snow festival of towering ice sculptures glowing blue",
      "a festival street of floats and lanterns",
      "a lantern-lit gate path during a night festival",
      "an immersive digital art room of falling light blossoms",
      "a mirrored infinity room of floating lanterns",
      "a giant robot statue towering over a port at dusk",
      "a pachinko hall of rushing silver balls and neon",
      "a themed café of cats and cartoon cakes",
      "a rainy neon alley reflected in puddles",
      "a snowy hot-spring valley with steaming snow monkeys",
      "a volcanic crater rim at sunrise with Mount Fuji beyond",
      "a rope bridge across a deep gorge in a blaze of autumn colour",
      "a coastal cliff with a lone lighthouse and crashing waves",
      "a thundering waterfall in a mossy ravine",
      "a blizzard-swept ski slope with a lone chairlift",
      "a canal glittering with giant food signs",
      "a fish market at dawn with tuna on ice and shouting vendors",
      "a ramen alley of steaming bowls and queues",
      "a rooftop skewer grill with smoke and lanterns",
      "a vending-machine street at midnight blazing in colour",
      "a dessert street of towering cream crepes"
    ],
    "poses": [
      "both leaping, arms wide, neon smearing behind",
      "both squeezing through the crowd, laughing",
      "both wide-eyed at the lights, shrieking with glee",
      "both striding through the glow, hair flying",
      "both with arms raised to the lights",
      "both pressed to the glass, wide-eyed, as the world blurs",
      "both sprinting, bags flying",
      "both leaning into the bend, laughing",
      "both whooping, arms out, hair streaming",
      "both peeking out, grinning",
      "both craning up at the giant floats, faces glowing",
      "both shouting with the crowd, fists raised",
      "both clapping to the thundering drums",
      "both running through the lantern light, hair flying",
      "both sliding, shrieking",
      "both reaching out to the glow, delighted",
      "both spinning, arms wide",
      "both staring up, jaws dropped, grinning",
      "both laughing, lit in neon",
      "both splashing, neon scattering",
      "both grinning, breath steaming",
      "both thrusting their arms wide at the view",
      "both wobbling and laughing",
      "both braced against the wind, hair streaming",
      "both whooping, snow flying",
      "both grabbing steaming food, laughing with their mouths full",
      "both wide-eyed at the sight, delighted",
      "both slurping, cheeks bulging",
      "both fanning the smoke, grinning",
      "both holding impossibly tall treats, cream everywhere"
    ],
    "looks": [
      "oversized streetwear jackets and bold sneakers each",
      "techwear layers and silver accents each",
      "anime-inspired outfits and bright wigs each",
      "pastel puffers and platform shoes each",
      "sleek travel jackets and trainers each",
      "trench coats and canvas sneakers each",
      "sporty windbreakers and caps each",
      "long coats and silk scarves each",
      "bright festival coats and a headband each",
      "summer robes with bold prints each",
      "padded winter jackets and bobble hats each",
      "festival happi coats and a sash each",
      "white clothes that catch the light each",
      "futuristic metallics and clear plastic each",
      "pastel streetwear and cartoon accessories each",
      "dark layers with neon accents each",
      "thick winter parkas and snow goggles each",
      "hiking jackets and sturdy boots each",
      "bright windbreakers and beanies each",
      "warm knit layers and thermal gloves each",
      "cosy jackets and scarves each",
      "denim jackets and bold sneakers each",
      "bomber jackets and baggy trousers each",
      "soft knits and long skirts each"
    ],
    "promptSuffix": "Colour grade: deep lantern reds, neon pinks and electric blues against clean light, vivid and alive.",
    "affinities": {
      "neon vs. rain": {
        "locs": [
          "the Shibuya crossing in a downpour of neon and umbrellas",
          "a tiny-bar alley of glowing doors, crowds spilling out",
          "an electronics street of flashing screens and giant robots"
        ],
        "poses": [
          "both leaping, arms wide, neon smearing behind",
          "both squeezing through the crowd, laughing",
          "both wide-eyed at the lights, shrieking with glee"
        ],
        "looks": [
          "oversized streetwear jackets and bold sneakers each",
          "techwear layers and silver accents each",
          "anime-inspired outfits and bright wigs each"
        ]
      },
      "bullet train vs. back alley": {
        "locs": [
          "a bullet train rocketing past Mount Fuji",
          "a midnight express platform lit like a movie set",
          "a mountain pass road with a car cornering above the clouds"
        ],
        "poses": [
          "both pressed to the glass, wide-eyed, as the world blurs",
          "both sprinting, bags flying",
          "both leaning into the bend, laughing"
        ],
        "looks": [
          "sleek travel jackets and trainers each",
          "trench coats and canvas sneakers each",
          "sporty windbreakers and caps each"
        ]
      },
      "lantern vs. laser": {
        "locs": [
          "an immersive digital art room of falling light blossoms",
          "a mirrored infinity room of floating lanterns",
          "a giant robot statue towering over a port at dusk"
        ],
        "poses": [
          "both reaching out to the glow, delighted",
          "both spinning, arms wide",
          "both staring up, jaws dropped, grinning"
        ],
        "looks": [
          "white clothes that catch the light each",
          "futuristic metallics and clear plastic each",
          "pastel streetwear and cartoon accessories each"
        ]
      },
      "drum vs. dazzle": {
        "locs": [
          "a night parade of enormous glowing lantern floats",
          "a summer fireworks night with the sky exploding over a river",
          "a drum festival with enormous drums pounding in a village square"
        ],
        "poses": [
          "both craning up at the giant floats, faces glowing",
          "both shouting with the crowd, fists raised",
          "both clapping to the thundering drums"
        ],
        "looks": [
          "bright festival coats and a headband each",
          "summer robes with bold prints each",
          "padded winter jackets and bobble hats each"
        ]
      },
      "fireworks vs. fireflies": {
        "locs": [
          "a snow festival of towering ice sculptures glowing blue",
          "a festival street of floats and lanterns",
          "a lantern-lit gate path during a night festival"
        ],
        "poses": [
          "both shouting with the crowd, fists raised",
          "both clapping to the thundering drums",
          "both running through the lantern light, hair flying"
        ],
        "looks": [
          "summer robes with bold prints each",
          "padded winter jackets and bobble hats each",
          "festival happi coats and a sash each"
        ]
      },
      "skyline vs. summit": {
        "locs": [
          "a snowy hot-spring valley with steaming snow monkeys",
          "a volcanic crater rim at sunrise with Mount Fuji beyond",
          "a rope bridge across a deep gorge in a blaze of autumn colour"
        ],
        "poses": [
          "both grinning, breath steaming",
          "both thrusting their arms wide at the view",
          "both wobbling and laughing"
        ],
        "looks": [
          "thick winter parkas and snow goggles each",
          "hiking jackets and sturdy boots each",
          "bright windbreakers and beanies each"
        ]
      },
      "robot vs. blossom": {
        "locs": [
          "a pachinko hall of rushing silver balls and neon",
          "a themed café of cats and cartoon cakes",
          "a rainy neon alley reflected in puddles"
        ],
        "poses": [
          "both spinning, arms wide",
          "both staring up, jaws dropped, grinning",
          "both laughing, lit in neon"
        ],
        "looks": [
          "futuristic metallics and clear plastic each",
          "pastel streetwear and cartoon accessories each",
          "dark layers with neon accents each"
        ]
      },
      "steam vs. snow": {
        "locs": [
          "a coastal cliff with a lone lighthouse and crashing waves",
          "a thundering waterfall in a mossy ravine",
          "a blizzard-swept ski slope with a lone chairlift"
        ],
        "poses": [
          "both thrusting their arms wide at the view",
          "both wobbling and laughing",
          "both braced against the wind, hair streaming"
        ],
        "looks": [
          "hiking jackets and sturdy boots each",
          "bright windbreakers and beanies each",
          "warm knit layers and thermal gloves each"
        ]
      },
      "sprint vs. stroll": {
        "locs": [
          "a ferry crossing in a roaring spray at dawn",
          "a capsule hotel corridor of glowing pods",
          "a lakeside cycle path with a bridge and bikes"
        ],
        "poses": [
          "both sprinting, bags flying",
          "both leaning into the bend, laughing",
          "both whooping, arms out, hair streaming"
        ],
        "looks": [
          "trench coats and canvas sneakers each",
          "sporty windbreakers and caps each",
          "long coats and silk scarves each"
        ]
      },
      "crossing vs. crater": {
        "locs": [
          "a Shinjuku street of towering signs and steam from the grates",
          "a robot cabaret of lasers and shimmering costumes",
          "a rooftop with the whole electric skyline blazing"
        ],
        "poses": [
          "both squeezing through the crowd, laughing",
          "both wide-eyed at the lights, shrieking with glee",
          "both striding through the glow, hair flying"
        ],
        "looks": [
          "techwear layers and silver accents each",
          "anime-inspired outfits and bright wigs each",
          "pastel puffers and platform shoes each"
        ]
      },
      "arcade vs. avenue": {
        "locs": [
          "the Shibuya crossing in a downpour of neon and umbrellas",
          "a tiny-bar alley of glowing doors, crowds spilling out",
          "an electronics street of flashing screens and giant robots"
        ],
        "poses": [
          "both wide-eyed at the lights, shrieking with glee",
          "both striding through the glow, hair flying",
          "both with arms raised to the lights"
        ],
        "looks": [
          "anime-inspired outfits and bright wigs each",
          "pastel puffers and platform shoes each",
          "oversized streetwear jackets and bold sneakers each"
        ]
      },
      "giant vs. tiny": {
        "locs": [
          "an immersive digital art room of falling light blossoms",
          "a mirrored infinity room of floating lanterns",
          "a giant robot statue towering over a port at dusk"
        ],
        "poses": [
          "both staring up, jaws dropped, grinning",
          "both laughing, lit in neon",
          "both splashing, neon scattering"
        ],
        "looks": [
          "pastel streetwear and cartoon accessories each",
          "dark layers with neon accents each",
          "white clothes that catch the light each"
        ]
      },
      "float vs. fireworks": {
        "locs": [
          "a night parade of enormous glowing lantern floats",
          "a summer fireworks night with the sky exploding over a river",
          "a drum festival with enormous drums pounding in a village square"
        ],
        "poses": [
          "both clapping to the thundering drums",
          "both running through the lantern light, hair flying",
          "both sliding, shrieking"
        ],
        "looks": [
          "padded winter jackets and bobble hats each",
          "festival happi coats and a sash each",
          "bright festival coats and a headband each"
        ]
      },
      "tuna vs. tempura": {
        "locs": [
          "a canal glittering with giant food signs",
          "a fish market at dawn with tuna on ice and shouting vendors",
          "a ramen alley of steaming bowls and queues"
        ],
        "poses": [
          "both grabbing steaming food, laughing with their mouths full",
          "both wide-eyed at the sight, delighted",
          "both slurping, cheeks bulging"
        ],
        "looks": [
          "cosy jackets and scarves each",
          "denim jackets and bold sneakers each",
          "bomber jackets and baggy trousers each"
        ]
      },
      "pachinko vs. paper lantern": {
        "locs": [
          "a rooftop skewer grill with smoke and lanterns",
          "a vending-machine street at midnight blazing in colour",
          "a dessert street of towering cream crepes"
        ],
        "poses": [
          "both wide-eyed at the sight, delighted",
          "both slurping, cheeks bulging",
          "both fanning the smoke, grinning"
        ],
        "looks": [
          "denim jackets and bold sneakers each",
          "bomber jackets and baggy trousers each",
          "soft knits and long skirts each"
        ]
      },
      "snowstorm vs. spotlight": {
        "locs": [
          "a snowy hot-spring valley with steaming snow monkeys",
          "a volcanic crater rim at sunrise with Mount Fuji beyond",
          "a rope bridge across a deep gorge in a blaze of autumn colour"
        ],
        "poses": [
          "both wobbling and laughing",
          "both braced against the wind, hair streaming",
          "both whooping, snow flying"
        ],
        "looks": [
          "bright windbreakers and beanies each",
          "warm knit layers and thermal gloves each",
          "thick winter parkas and snow goggles each"
        ]
      },
      "capsule vs. castle": {
        "locs": [
          "a bullet train rocketing past Mount Fuji",
          "a midnight express platform lit like a movie set",
          "a mountain pass road with a car cornering above the clouds"
        ],
        "poses": [
          "both leaning into the bend, laughing",
          "both whooping, arms out, hair streaming",
          "both peeking out, grinning"
        ],
        "looks": [
          "sporty windbreakers and caps each",
          "long coats and silk scarves each",
          "sleek travel jackets and trainers each"
        ]
      },
      "umbrella vs. ice sculpture": {
        "locs": [
          "a snow festival of towering ice sculptures glowing blue",
          "a festival street of floats and lanterns",
          "a lantern-lit gate path during a night festival"
        ],
        "poses": [
          "both running through the lantern light, hair flying",
          "both sliding, shrieking",
          "both craning up at the giant floats, faces glowing"
        ],
        "looks": [
          "festival happi coats and a sash each",
          "bright festival coats and a headband each",
          "summer robes with bold prints each"
        ]
      },
      "blossom vs. blaze": {
        "locs": [
          "a Shinjuku street of towering signs and steam from the grates",
          "a robot cabaret of lasers and shimmering costumes",
          "a rooftop with the whole electric skyline blazing"
        ],
        "poses": [
          "both striding through the glow, hair flying",
          "both with arms raised to the lights",
          "both leaping, arms wide, neon smearing behind"
        ],
        "looks": [
          "pastel puffers and platform shoes each",
          "oversized streetwear jackets and bold sneakers each",
          "techwear layers and silver accents each"
        ]
      },
      "one more train vs. one more bowl": {
        "locs": [
          "a canal glittering with giant food signs",
          "a fish market at dawn with tuna on ice and shouting vendors",
          "a ramen alley of steaming bowls and queues"
        ],
        "poses": [
          "both slurping, cheeks bulging",
          "both fanning the smoke, grinning",
          "both holding impossibly tall treats, cream everywhere"
        ],
        "looks": [
          "bomber jackets and baggy trousers each",
          "soft knits and long skirts each",
          "cosy jackets and scarves each"
        ]
      }
    }
  },
  {
    "id": "music",
    "name": "THE MUSIC",
    "sub": "Listening & Playing",
    "color": "#aa5a9a",
    "tensions": [
      "sound vs. silence",
      "rhythm vs. chaos",
      "heard vs. felt",
      "solo vs. duet",
      "practiced vs. raw",
      "loud vs. intimate",
      "note vs. noise",
      "memory vs. melody",
      "analog vs. digital",
      "lyrics vs. wordless",
      "stage vs. bedroom",
      "tuned vs. wild",
      "beat vs. breath",
      "record vs. live",
      "echo vs. origin",
      "high vs. low",
      "major vs. minor",
      "crowd vs. soundcheck",
      "instrument vs. voice",
      "ending vs. encore"
    ],
    "locs": [
      "garage band practice space",
      "piano shop showroom evening",
      "rooftop speaker setup",
      "busker pitch underground empty",
      "acoustic session stairwell",
      "music school practice room",
      "recording studio control room",
      "a mixing desk mid-session",
      "Abbey Road Studios crosswalk London",
      "Sun Studio Memphis empty",
      "Electric Lady Studio New York",
      "Muscle Shoals Alabama studio",
      "Criteria Studios Miami",
      "Capitol Studios Los Angeles",
      "Olympic Studios Barnes London",
      "Hansa Tonstudio Berlin",
      "Polar Studios Stockholm",
      "RAK Studios London",
      "Rockfield Studios Wales",
      "Rockfield Quadrangle Wales",
      "Konk Studios London",
      "Maida Vale Studios BBC London",
      "Air Studios Lyndhurst Hall London",
      "British Grove London",
      "Metropolis London",
      "Master Rock London",
      "empty concert hall seats",
      "Madison Square Garden empty",
      "O2 Arena London empty",
      "Radio City Music Hall empty",
      "Royal Albert Hall stage level",
      "Wembley Arena empty",
      "La Cigale Paris empty",
      "Olympia Paris empty",
      "Zenith Paris empty",
      "Berghain Berlin empty",
      "Fabric London empty",
      "Printworks London empty",
      "Tobacco Dock London empty",
      "The Warehouse Leeds empty",
      "Sub Club Glasgow empty",
      "SWG3 Glasgow warehouse",
      "live venue empty soundcheck",
      "tour bus bunk corridor",
      "backstage catering area quiet",
      "green room pre-gig",
      "jazz club stage between sets",
      "Barrowland Glasgow stage",
      "King Tut's Glasgow stage",
      "vinyl record store aisle",
      "vinyl pressing plant, records stacked to the ceiling",
      "wall of tour posters in a back alley",
      "Latitude Festival stage dawn",
      "festival camping field at golden hour",
      "outdoor festival crowd at sunset"
    ],
    "poses": [
      "both squeezed onto one stool, playing the same guitar",
      "one on keys, the other leaning over, singing harmony",
      "both hammering a rhythm on whatever's nearby, laughing",
      "both listening with eyes closed, heads tilted together",
      "both leaning over the console, grinning at a playback",
      "both in the booth, headphones on, one singing, one conducting",
      "both lying on the floor, eyes closed, soaking in the sound",
      "both in a classic album-cover pose, side by side",
      "both wearing headphones, nodding in sync",
      "one tracking a guitar line, the other conducting from behind the glass",
      "both sitting on the sofa, listening to the mix with huge grins",
      "both laughing over a botched take",
      "both standing centre stage, arms raised to the empty seats",
      "one singing into the mic, the other taking a bow",
      "both sitting on the edge, legs dangling into the pit",
      "both blowing kisses to an imagined crowd",
      "both dancing wildly in the middle of the floor, arms in the air",
      "both leaning on the barrier, bass rattling their ribs",
      "both sharing headphones, lost in the beat",
      "both mid-jump, hair flying",
      "both sharing a mic, face to face, mid-song",
      "one behind the drum kit, the other leaning on a speaker",
      "both sitting on the amp, sharing a beer after the set",
      "both headbanging side by side",
      "both flipping through the crates, grinning at a find",
      "both holding one sleeve between them, heads together",
      "one holding up a record, the other pretending to be unimpressed",
      "both bopping along to a spinning disc, headphones on",
      "both crowd-surfing, hands reaching up",
      "both dancing in the field, arms around each other",
      "both on each other's shoulders above the crowd, cheering",
      "both lying on the grass, watching the sky turn pink"
    ],
    "looks": [
      "band tees and ripped jeans each",
      "vintage cardigans and corduroys each",
      "oversized flannels and beanies each",
      "60s mod outfits each",
      "vintage leather and denim each",
      "retro suits and shift dresses each",
      "jumpers and corduroys each",
      "artist-casual layers each",
      "vintage band jackets and jeans each",
      "glittering stage outfits each",
      "tailored velvet suits and gowns each",
      "rock-star leather and sequins each",
      "all-black club wear each",
      "sparkling tops and cargo trousers each",
      "mesh and metallic outfits each",
      "leather jackets and band tees each",
      "vintage tour shirts and jeans each",
      "punk patches and denim each",
      "thrifted band tees and corduroys each",
      "vintage jackets and flared jeans each",
      "retro windbreakers and round glasses each",
      "festival layers and wellies each",
      "glitter and denim cut-offs each",
      "rain ponchos and bucket hats each"
    ],
    "affinities": {
      "sound vs. silence": {
        "locs": [
          "garage band practice space",
          "piano shop showroom evening",
          "rooftop speaker setup"
        ],
        "poses": [
          "both squeezed onto one stool, playing the same guitar",
          "one on keys, the other leaning over, singing harmony",
          "both hammering a rhythm on whatever's nearby, laughing"
        ],
        "looks": [
          "band tees and ripped jeans each",
          "vintage cardigans and corduroys each",
          "oversized flannels and beanies each"
        ]
      },
      "rhythm vs. chaos": {
        "locs": [
          "Berghain Berlin empty",
          "Fabric London empty",
          "Printworks London empty"
        ],
        "poses": [
          "both dancing wildly in the middle of the floor, arms in the air",
          "both leaning on the barrier, bass rattling their ribs",
          "both sharing headphones, lost in the beat"
        ],
        "looks": [
          "all-black club wear each",
          "sparkling tops and cargo trousers each",
          "mesh and metallic outfits each"
        ]
      },
      "heard vs. felt": {
        "locs": [
          "Tobacco Dock London empty",
          "The Warehouse Leeds empty",
          "Sub Club Glasgow empty"
        ],
        "poses": [
          "both leaning on the barrier, bass rattling their ribs",
          "both sharing headphones, lost in the beat",
          "both mid-jump, hair flying"
        ],
        "looks": [
          "sparkling tops and cargo trousers each",
          "mesh and metallic outfits each",
          "all-black club wear each"
        ]
      },
      "solo vs. duet": {
        "locs": [
          "busker pitch underground empty",
          "acoustic session stairwell",
          "music school practice room"
        ],
        "poses": [
          "one on keys, the other leaning over, singing harmony",
          "both hammering a rhythm on whatever's nearby, laughing",
          "both listening with eyes closed, heads tilted together"
        ],
        "looks": [
          "vintage cardigans and corduroys each",
          "oversized flannels and beanies each",
          "band tees and ripped jeans each"
        ]
      },
      "practiced vs. raw": {
        "locs": [
          "live venue empty soundcheck",
          "tour bus bunk corridor",
          "backstage catering area quiet"
        ],
        "poses": [
          "both sharing a mic, face to face, mid-song",
          "one behind the drum kit, the other leaning on a speaker",
          "both sitting on the amp, sharing a beer after the set"
        ],
        "looks": [
          "leather jackets and band tees each",
          "vintage tour shirts and jeans each",
          "punk patches and denim each"
        ]
      },
      "loud vs. intimate": {
        "locs": [
          "green room pre-gig",
          "jazz club stage between sets",
          "Barrowland Glasgow stage"
        ],
        "poses": [
          "one behind the drum kit, the other leaning on a speaker",
          "both sitting on the amp, sharing a beer after the set",
          "both headbanging side by side"
        ],
        "looks": [
          "vintage tour shirts and jeans each",
          "punk patches and denim each",
          "leather jackets and band tees each"
        ]
      },
      "note vs. noise": {
        "locs": [
          "Hansa Tonstudio Berlin",
          "Polar Studios Stockholm",
          "RAK Studios London"
        ],
        "poses": [
          "both wearing headphones, nodding in sync",
          "one tracking a guitar line, the other conducting from behind the glass",
          "both sitting on the sofa, listening to the mix with huge grins"
        ],
        "looks": [
          "jumpers and corduroys each",
          "artist-casual layers each",
          "vintage band jackets and jeans each"
        ]
      },
      "memory vs. melody": {
        "locs": [
          "vinyl record store aisle",
          "vinyl pressing plant, records stacked to the ceiling",
          "wall of tour posters in a back alley"
        ],
        "poses": [
          "both flipping through the crates, grinning at a find",
          "both holding one sleeve between them, heads together",
          "one holding up a record, the other pretending to be unimpressed"
        ],
        "looks": [
          "thrifted band tees and corduroys each",
          "vintage jackets and flared jeans each",
          "retro windbreakers and round glasses each"
        ]
      },
      "analog vs. digital": {
        "locs": [
          "recording studio control room",
          "a mixing desk mid-session",
          "Abbey Road Studios crosswalk London"
        ],
        "poses": [
          "both leaning over the console, grinning at a playback",
          "both in the booth, headphones on, one singing, one conducting",
          "both lying on the floor, eyes closed, soaking in the sound"
        ],
        "looks": [
          "60s mod outfits each",
          "vintage leather and denim each",
          "retro suits and shift dresses each"
        ]
      },
      "lyrics vs. wordless": {
        "locs": [
          "Rockfield Studios Wales",
          "Rockfield Quadrangle Wales",
          "Konk Studios London"
        ],
        "poses": [
          "one tracking a guitar line, the other conducting from behind the glass",
          "both sitting on the sofa, listening to the mix with huge grins",
          "both laughing over a botched take"
        ],
        "looks": [
          "artist-casual layers each",
          "vintage band jackets and jeans each",
          "jumpers and corduroys each"
        ]
      },
      "stage vs. bedroom": {
        "locs": [
          "garage band practice space",
          "piano shop showroom evening",
          "rooftop speaker setup"
        ],
        "poses": [
          "both hammering a rhythm on whatever's nearby, laughing",
          "both listening with eyes closed, heads tilted together",
          "both squeezed onto one stool, playing the same guitar"
        ],
        "looks": [
          "oversized flannels and beanies each",
          "band tees and ripped jeans each",
          "vintage cardigans and corduroys each"
        ]
      },
      "tuned vs. wild": {
        "locs": [
          "King Tut's Glasgow stage",
          "live venue empty soundcheck",
          "tour bus bunk corridor"
        ],
        "poses": [
          "both sitting on the amp, sharing a beer after the set",
          "both headbanging side by side",
          "both sharing a mic, face to face, mid-song"
        ],
        "looks": [
          "punk patches and denim each",
          "leather jackets and band tees each",
          "vintage tour shirts and jeans each"
        ]
      },
      "beat vs. breath": {
        "locs": [
          "SWG3 Glasgow warehouse",
          "Berghain Berlin empty",
          "Fabric London empty"
        ],
        "poses": [
          "both sharing headphones, lost in the beat",
          "both mid-jump, hair flying",
          "both dancing wildly in the middle of the floor, arms in the air"
        ],
        "looks": [
          "mesh and metallic outfits each",
          "all-black club wear each",
          "sparkling tops and cargo trousers each"
        ]
      },
      "record vs. live": {
        "locs": [
          "Sun Studio Memphis empty",
          "Electric Lady Studio New York",
          "Muscle Shoals Alabama studio"
        ],
        "poses": [
          "both in the booth, headphones on, one singing, one conducting",
          "both lying on the floor, eyes closed, soaking in the sound",
          "both in a classic album-cover pose, side by side"
        ],
        "looks": [
          "vintage leather and denim each",
          "retro suits and shift dresses each",
          "60s mod outfits each"
        ]
      },
      "echo vs. origin": {
        "locs": [
          "empty concert hall seats",
          "Madison Square Garden empty",
          "O2 Arena London empty"
        ],
        "poses": [
          "both standing centre stage, arms raised to the empty seats",
          "one singing into the mic, the other taking a bow",
          "both sitting on the edge, legs dangling into the pit"
        ],
        "looks": [
          "glittering stage outfits each",
          "tailored velvet suits and gowns each",
          "rock-star leather and sequins each"
        ]
      },
      "high vs. low": {
        "locs": [
          "Radio City Music Hall empty",
          "Royal Albert Hall stage level",
          "Wembley Arena empty"
        ],
        "poses": [
          "one singing into the mic, the other taking a bow",
          "both sitting on the edge, legs dangling into the pit",
          "both blowing kisses to an imagined crowd"
        ],
        "looks": [
          "tailored velvet suits and gowns each",
          "rock-star leather and sequins each",
          "glittering stage outfits each"
        ]
      },
      "major vs. minor": {
        "locs": [
          "Criteria Studios Miami",
          "Capitol Studios Los Angeles",
          "Olympic Studios Barnes London"
        ],
        "poses": [
          "both lying on the floor, eyes closed, soaking in the sound",
          "both in a classic album-cover pose, side by side",
          "both leaning over the console, grinning at a playback"
        ],
        "looks": [
          "retro suits and shift dresses each",
          "60s mod outfits each",
          "vintage leather and denim each"
        ]
      },
      "crowd vs. soundcheck": {
        "locs": [
          "La Cigale Paris empty",
          "Olympia Paris empty",
          "Zenith Paris empty"
        ],
        "poses": [
          "both sitting on the edge, legs dangling into the pit",
          "both blowing kisses to an imagined crowd",
          "both standing centre stage, arms raised to the empty seats"
        ],
        "looks": [
          "rock-star leather and sequins each",
          "glittering stage outfits each",
          "tailored velvet suits and gowns each"
        ]
      },
      "instrument vs. voice": {
        "locs": [
          "Maida Vale Studios BBC London",
          "Air Studios Lyndhurst Hall London",
          "British Grove London"
        ],
        "poses": [
          "both sitting on the sofa, listening to the mix with huge grins",
          "both laughing over a botched take",
          "both wearing headphones, nodding in sync"
        ],
        "looks": [
          "vintage band jackets and jeans each",
          "jumpers and corduroys each",
          "artist-casual layers each"
        ]
      },
      "ending vs. encore": {
        "locs": [
          "Latitude Festival stage dawn",
          "festival camping field at golden hour",
          "outdoor festival crowd at sunset"
        ],
        "poses": [
          "both crowd-surfing, hands reaching up",
          "both dancing in the field, arms around each other",
          "both on each other's shoulders above the crowd, cheering"
        ],
        "looks": [
          "festival layers and wellies each",
          "glitter and denim cut-offs each",
          "rain ponchos and bucket hats each"
        ]
      }
    },
    "promptSuffix": "Colour grade: stage-adjacent — practical light from monitors or spots, deep shadow between, the subjects lit as if mid-performance."
  },
  {
    "id": "court",
    "name": "THE COURT",
    "sub": "Sport, Obsession & the Arena",
    "color": "#c8820a",
    "tensions": [
      "winning vs. losing",
      "the match vs. the life",
      "obsession vs. balance",
      "body vs. mind",
      "the opponent vs. the self",
      "peak vs. decline",
      "the crowd vs. the silence",
      "glory vs. aftermath",
      "control vs. surrender",
      "the last set vs. everything after"
    ],
    "affinities": {
      "winning vs. losing": {
        "locs": [
          "1970s Roland Garros clay court red dust late afternoon",
          "Wimbledon grass court morning dew empty pre-match",
          "1960s Flushing Meadows hard court crowd behind"
        ],
        "poses": [
          "both mid-rally, dust kicking up",
          "both leaning on their rackets, out of breath and laughing",
          "one serving as the other watches, frozen"
        ],
        "looks": [
          "pleated whites and sweatbands each",
          "tennis dress and polo each",
          "dusty tennis shorts and headband each"
        ]
      },
      "the match vs. the life": {
        "locs": [
          "Harlem street basketball court chain-link night 1990s",
          "1990s school gymnasium basketball finals night",
          "outdoor basketball court Los Angeles sunset 1990s"
        ],
        "poses": [
          "both hands on knees, gasping for breath",
          "both leaping for the rim, arms stretched",
          "both sitting on the bench, towels over their heads"
        ],
        "looks": [
          "loose vest and long shorts each",
          "tracksuit top and high-tops each",
          "baggy shirt and headband each"
        ]
      },
      "obsession vs. balance": {
        "locs": [
          "1980s boxing gym ring ropes overhead single light",
          "Brooklyn boxing gym 1950s leather bag dust"
        ],
        "poses": [
          "both sparring playfully, gloves up, grinning",
          "one tying the other's gloves, focused",
          "both sitting on the stool, grinning, towels around their necks"
        ],
        "looks": [
          "boxing shorts and wrapped hands each",
          "hooded robe and gloves each",
          "vest and taped knuckles each"
        ]
      },
      "body vs. mind": {
        "locs": [
          "Soviet sports hall gymnasium late 1970s fluorescent",
          "squash court white walls echo 1970s",
          "wrestling mat gymnasium 1970s fluorescent"
        ],
        "poses": [
          "both warming up in parallel, concentrated",
          "both locked in a grapple, straining",
          "both chalking their hands, eyes fixed ahead"
        ],
        "looks": [
          "tracksuit and plimsolls each",
          "plain training kit each",
          "singlet and tape each"
        ]
      },
      "the opponent vs. the self": {
        "locs": [
          "fencing hall épée 1970s European championship",
          "Olympic velodrome track banking 1980s",
          "ice hockey rink empty practice dawn"
        ],
        "poses": [
          "both in a ready stance, eyes locked",
          "both sprinting flat out, leaning into the bend",
          "both resting on the rail, breath misting"
        ],
        "looks": [
          "white padded jacket and mask under one arm each",
          "race suit and helmet each",
          "padded kit and gloves each"
        ]
      },
      "peak vs. decline": {
        "locs": [
          "indoor tennis court 1980s green carpet empty",
          "Rolland Garros press box 1980s clay below",
          "1970s Roland Garros clay court red dust late afternoon"
        ],
        "poses": [
          "both mid-rally, dust kicking up",
          "both leaning on their rackets, out of breath and laughing",
          "one serving as the other watches, frozen"
        ],
        "looks": [
          "pleated whites and sweatbands each",
          "tennis dress and polo each",
          "dusty tennis shorts and headband each"
        ]
      },
      "the crowd vs. the silence": {
        "locs": [
          "street football pitch Brazil favela evening",
          "stadium corridor tunnel pre-match concrete"
        ],
        "poses": [
          "both kicking a ball in the dust, laughing",
          "both walking out into the roar of the crowd",
          "both sitting on the ball, sunburnt and happy"
        ],
        "looks": [
          "faded football shirt and shorts each",
          "team kit and muddy boots each",
          "bare feet and tatty shorts each"
        ]
      },
      "glory vs. aftermath": {
        "locs": [
          "Brooklyn boxing gym 1950s leather bag dust",
          "1980s boxing gym ring ropes overhead single light"
        ],
        "poses": [
          "both sparring playfully, gloves up, grinning",
          "one tying the other's gloves, focused",
          "both sitting on the stool, grinning, towels around their necks"
        ],
        "looks": [
          "boxing shorts and wrapped hands each",
          "hooded robe and gloves each",
          "vest and taped knuckles each"
        ]
      },
      "control vs. surrender": {
        "locs": [
          "horse racing paddock morning dew 1960s",
          "fencing hall épée 1970s European championship",
          "Olympic velodrome track banking 1980s"
        ],
        "poses": [
          "both in a ready stance, eyes locked",
          "both sprinting flat out, leaning into the bend",
          "both resting on the rail, breath misting"
        ],
        "looks": [
          "white padded jacket and mask under one arm each",
          "race suit and helmet each",
          "padded kit and gloves each"
        ]
      },
      "the last set vs. everything after": {
        "locs": [
          "Harlem street basketball court chain-link night 1990s",
          "1990s school gymnasium basketball finals night",
          "outdoor basketball court Los Angeles sunset 1990s"
        ],
        "poses": [
          "both hands on knees, gasping for breath",
          "both leaping for the rim, arms stretched",
          "both sitting on the bench, towels over their heads"
        ],
        "looks": [
          "loose vest and long shorts each",
          "tracksuit top and high-tops each",
          "baggy shirt and headband each"
        ]
      }
    },
    "locs": [
      "1970s Roland Garros clay court red dust late afternoon",
      "Wimbledon grass court morning dew empty pre-match",
      "1960s Flushing Meadows hard court crowd behind",
      "indoor tennis court 1980s green carpet empty",
      "Rolland Garros press box 1980s clay below",
      "Harlem street basketball court chain-link night 1990s",
      "1990s school gymnasium basketball finals night",
      "outdoor basketball court Los Angeles sunset 1990s",
      "1980s boxing gym ring ropes overhead single light",
      "Brooklyn boxing gym 1950s leather bag dust",
      "Soviet sports hall gymnasium late 1970s fluorescent",
      "squash court white walls echo 1970s",
      "wrestling mat gymnasium 1970s fluorescent",
      "snooker hall green baize single overhead lamp",
      "fencing hall épée 1970s European championship",
      "Olympic velodrome track banking 1980s",
      "ice hockey rink empty practice dawn",
      "horse racing paddock morning dew 1960s",
      "street football pitch Brazil favela evening",
      "stadium corridor tunnel pre-match concrete"
    ],
    "poses": [
      "both mid-rally, dust kicking up",
      "both leaning on their rackets, out of breath and laughing",
      "one serving as the other watches, frozen",
      "both hands on knees, gasping for breath",
      "both leaping for the rim, arms stretched",
      "both sitting on the bench, towels over their heads",
      "both sparring playfully, gloves up, grinning",
      "one tying the other's gloves, focused",
      "both sitting on the stool, grinning, towels around their necks",
      "both warming up in parallel, concentrated",
      "both locked in a grapple, straining",
      "both chalking their hands, eyes fixed ahead",
      "both in a ready stance, eyes locked",
      "both sprinting flat out, leaning into the bend",
      "both resting on the rail, breath misting",
      "both kicking a ball in the dust, laughing",
      "both walking out into the roar of the crowd",
      "both sitting on the ball, sunburnt and happy"
    ],
    "looks": [
      "pleated whites and sweatbands each",
      "tennis dress and polo each",
      "dusty tennis shorts and headband each",
      "loose vest and long shorts each",
      "tracksuit top and high-tops each",
      "baggy shirt and headband each",
      "boxing shorts and wrapped hands each",
      "hooded robe and gloves each",
      "vest and taped knuckles each",
      "tracksuit and plimsolls each",
      "plain training kit each",
      "singlet and tape each",
      "white padded jacket and mask under one arm each",
      "race suit and helmet each",
      "padded kit and gloves each",
      "faded football shirt and shorts each",
      "team kit and muddy boots each",
      "bare feet and tatty shorts each"
    ],
    "promptSuffix": "Colour grade: clay dust red, gymnasium fluorescent, boxing ring single overhead light. Gritty and physical."
  },
  {
    "id": "circus",
    "name": "THE CIRCUS",
    "sub": "Big Top, Soviet Ring & the Art of Impossible",
    "color": "#c41464",
    "tensions": [
      "performance vs. reality",
      "risk vs. safety",
      "applause vs. silence",
      "the act vs. the life",
      "grace vs. danger",
      "spectacle vs. ordinary",
      "the big top vs. the world outside",
      "peak vs. descent",
      "duo vs. spotlight",
      "the crowd vs. the performer"
    ],
    "affinities": {
      "performance vs. reality": {
        "locs": [
          "Soviet state circus ring red spotlight 1960s",
          "Soviet circus animal trainer ring 1960s",
          "Moscow State Circus dressing room backstage 1970s"
        ],
        "poses": [
          "both stepping into the red spotlight, arms flung wide",
          "one balanced on the other's shoulders, hands steady",
          "both bowing deeply to a roaring crowd"
        ],
        "looks": [
          "red sequined leotard and stiff gold collar each",
          "tailored ringmaster tailcoat with braid each",
          "white training leotard and ballet shoes each"
        ]
      },
      "risk vs. safety": {
        "locs": [
          "Cirque du Soleil contemporary rig dramatic",
          "aerial silks rig warehouse rehearsal contemporary",
          "wire act high above no net ring below"
        ],
        "poses": [
          "both suspended high on silks, limbs entwined",
          "one hanging by the knees reaching down to the other",
          "both balanced on the wire, arms out"
        ],
        "looks": [
          "sleek body-hugging performance suit each",
          "flowing silk costume with long ribbons each",
          "minimal pale leotard and chalked hands each"
        ]
      },
      "applause vs. silence": {
        "locs": [
          "clown alley backstage dressing tables",
          "circus ring empty between shows sawdust",
          "circus ring single spotlight performer dust"
        ],
        "poses": [
          "both at a mirror applying makeup, side by side",
          "both sitting on the edge, glowing after the act",
          "one painting the other's face with careful hands"
        ],
        "looks": [
          "half-done clown makeup and baggy costume each",
          "cardigan over a sequined costume each",
          "robe over a rhinestone costume each"
        ]
      },
      "the act vs. the life": {
        "locs": [
          "Depression-era big top sawdust 1930s",
          "Depression water for elephants register 1930s",
          "Barnum Bailey travelling circus poster backdrop 1920s"
        ],
        "poses": [
          "both leaning on a painted wagon, radiant and proud",
          "both walking beside a line of elephants, dust rising",
          "both sharing a tin cup of coffee on the steps, glowing"
        ],
        "looks": [
          "patched wool jacket and faded sequins each",
          "striped performer's costume and worn boots each",
          "ringmaster's coat with tarnished braid each"
        ]
      },
      "grace vs. danger": {
        "locs": [
          "flying trapeze platform height big top",
          "Cirque du Soleil contemporary rig dramatic",
          "aerial silks rig warehouse rehearsal contemporary"
        ],
        "poses": [
          "both suspended high on silks, limbs entwined",
          "one hanging by the knees reaching down to the other",
          "both balanced on the wire, arms out"
        ],
        "looks": [
          "sleek body-hugging performance suit each",
          "flowing silk costume with long ribbons each",
          "minimal pale leotard and chalked hands each"
        ]
      },
      "spectacle vs. ordinary": {
        "locs": [
          "big top exterior night lights",
          "1950s Italian circus Fellini register outdoor",
          "big top rippling in the wind at dusk"
        ],
        "poses": [
          "both small before the glowing tent, hand in hand",
          "both dancing in the sawdust, humming a tune",
          "both standing proudly in the ring, arms raised to the sky"
        ],
        "looks": [
          "faded finery and an oversized coat each",
          "dark coat over a bright costume each",
          "simple street clothes with a tinsel scarf each"
        ]
      },
      "the big top vs. the world outside": {
        "locs": [
          "big top exterior night lights",
          "1950s Italian circus Fellini register outdoor",
          "big top rippling in the wind at dusk"
        ],
        "poses": [
          "both small before the glowing tent, hand in hand",
          "both dancing in the sawdust, humming a tune",
          "both standing proudly in the ring, arms raised to the sky"
        ],
        "looks": [
          "faded finery and an oversized coat each",
          "dark coat over a bright costume each",
          "simple street clothes with a tinsel scarf each"
        ]
      },
      "peak vs. descent": {
        "locs": [
          "clown alley backstage dressing tables",
          "circus ring empty between shows sawdust",
          "circus ring single spotlight performer dust"
        ],
        "poses": [
          "both at a mirror applying makeup, side by side",
          "both sitting on the edge, glowing after the act",
          "one painting the other's face with careful hands"
        ],
        "looks": [
          "half-done clown makeup and baggy costume each",
          "cardigan over a sequined costume each",
          "robe over a rhinestone costume each"
        ]
      },
      "duo vs. spotlight": {
        "locs": [
          "circus train car siding dawn performers",
          "circus parade street 1920s elephants",
          "circus wagon painted carved travelling"
        ],
        "poses": [
          "both leaning on a painted wagon, radiant and proud",
          "both walking beside a line of elephants, dust rising",
          "both sharing a tin cup of coffee on the steps, glowing"
        ],
        "looks": [
          "patched wool jacket and faded sequins each",
          "striped performer's costume and worn boots each",
          "ringmaster's coat with tarnished braid each"
        ]
      },
      "the crowd vs. the performer": {
        "locs": [
          "Moscow circus school practice hall",
          "Soviet state circus ring red spotlight 1960s",
          "Soviet circus animal trainer ring 1960s"
        ],
        "poses": [
          "both stepping into the red spotlight, arms flung wide",
          "one balanced on the other's shoulders, hands steady",
          "both bowing deeply to a roaring crowd"
        ],
        "looks": [
          "red sequined leotard and stiff gold collar each",
          "tailored ringmaster tailcoat with braid each",
          "white training leotard and ballet shoes each"
        ]
      }
    },
    "locs": [
      "Soviet state circus ring red spotlight 1960s",
      "Soviet circus animal trainer ring 1960s",
      "Moscow State Circus dressing room backstage 1970s",
      "Moscow circus school practice hall",
      "Depression-era big top sawdust 1930s",
      "Depression water for elephants register 1930s",
      "Barnum Bailey travelling circus poster backdrop 1920s",
      "circus train car siding dawn performers",
      "circus parade street 1920s elephants",
      "circus wagon painted carved travelling",
      "Cirque du Soleil contemporary rig dramatic",
      "aerial silks rig warehouse rehearsal contemporary",
      "wire act high above no net ring below",
      "flying trapeze platform height big top",
      "clown alley backstage dressing tables",
      "circus ring empty between shows sawdust",
      "circus ring single spotlight performer dust",
      "big top exterior night lights",
      "1950s Italian circus Fellini register outdoor",
      "big top rippling in the wind at dusk"
    ],
    "poses": [
      "both stepping into the red spotlight, arms flung wide",
      "one balanced on the other's shoulders, hands steady",
      "both bowing deeply to a roaring crowd",
      "both leaning on a painted wagon, radiant and proud",
      "both walking beside a line of elephants, dust rising",
      "both sharing a tin cup of coffee on the steps, glowing",
      "both suspended high on silks, limbs entwined",
      "one hanging by the knees reaching down to the other",
      "both balanced on the wire, arms out",
      "both at a mirror applying makeup, side by side",
      "both sitting on the edge, glowing after the act",
      "one painting the other's face with careful hands",
      "both small before the glowing tent, hand in hand",
      "both dancing in the sawdust, humming a tune",
      "both standing proudly in the ring, arms raised to the sky"
    ],
    "looks": [
      "red sequined leotard and stiff gold collar each",
      "tailored ringmaster tailcoat with braid each",
      "white training leotard and ballet shoes each",
      "patched wool jacket and faded sequins each",
      "striped performer's costume and worn boots each",
      "ringmaster's coat with tarnished braid each",
      "sleek body-hugging performance suit each",
      "flowing silk costume with long ribbons each",
      "minimal pale leotard and chalked hands each",
      "half-done clown makeup and baggy costume each",
      "cardigan over a sequined costume each",
      "robe over a rhinestone costume each",
      "faded finery and an oversized coat each",
      "dark coat over a bright costume each",
      "simple street clothes with a tinsel scarf each"
    ],
    "promptSuffix": "Colour grade: big top red and gold, Soviet poster primary, Depression sepia and dust, single ring spotlight darkness."
  },
  {
    "id": "hero",
    "name": "THE HERO",
    "sub": "Spaghetti Western, Noir, Samurai & the Last Stand",
    "color": "#5a3a1a",
    "tensions": [
      "the code vs. the cost",
      "honour vs. survival",
      "the mission vs. the person",
      "solo vs. squad",
      "the last stand vs. the first step",
      "justice vs. vengeance",
      "the hero vs. what made them",
      "past vs. redemption",
      "the gun vs. the choice",
      "walking away vs. staying"
    ],
    "affinities": {
      "the code vs. the cost": {
        "locs": [
          "a dusty western main street at high noon",
          "a saloon with swinging doors and a piano gone quiet",
          "a canyon of red rocks at dawn, an ambush"
        ],
        "poses": [
          "both shoulder to shoulder facing an unseen gunman, hands near their holsters",
          "both bursting through the doors with guns drawn",
          "both crouched behind rocks, firing back"
        ],
        "looks": [
          "dusty poncho duster and wide-brimmed hat each",
          "leather vest bandana and gun belt each",
          "long coat spurs and scuffed boots each"
        ]
      },
      "honour vs. survival": {
        "locs": [
          "a misty field at dawn, long grass and drifting fog",
          "a bamboo forest in falling rain",
          "a feudal village churned to mud as a storm breaks"
        ],
        "poses": [
          "both in a low drawing stance, blades half out of the scabbard",
          "both mid-cut, rain spraying off the steel",
          "both back to back, circled by unseen foes"
        ],
        "looks": [
          "worn kimono hakama and sword at the hip each",
          "straw hat and rain cape each",
          "dark layered robes and bandaged hands each"
        ]
      },
      "the mission vs. the person": {
        "locs": [
          "a rain-slick alley under a flickering streetlamp",
          "a detective's office striped with blind shadows",
          "a rooftop in the rain above a neon city"
        ],
        "poses": [
          "both running through the rain, coats flying",
          "one gripping the other's arm in the shadows, pistols drawn",
          "both pinned against the wall as headlights sweep past"
        ],
        "looks": [
          "trench coat and fedora each",
          "rumpled suit with a loosened tie each",
          "long dark coat with the collar turned up each"
        ]
      },
      "solo vs. squad": {
        "locs": [
          "a wooden training hall of dummies and paper screens",
          "a neon-lit rooftop at night",
          "a crowded market street mid-brawl"
        ],
        "poses": [
          "one mid flying kick, the other blocking",
          "both in fighting stances, back to back",
          "both mid-spin, sweeping through attackers"
        ],
        "looks": [
          "white training gi and bare feet each",
          "silk jacket and flared trousers each",
          "simple black kung fu suit each"
        ]
      },
      "the last stand vs. the first step": {
        "locs": [
          "a chapel full of white doves and flying splinters",
          "a warehouse of splintering crates and spent shells",
          "a stairwell under flashing alarm lights, boots pounding"
        ],
        "poses": [
          "both firing a pistol in each hand, coats flaring",
          "both diving sideways through the air in slow motion",
          "both sliding across the floor, guns raised"
        ],
        "looks": [
          "black suit white shirt and sunglasses each",
          "long dark coat and slicked-back hair each",
          "tailored suit with a flower in the lapel each"
        ]
      },
      "justice vs. vengeance": {
        "locs": [
          "a storm-tossed ship deck of swinging ropes",
          "a harbour tavern mid-brawl",
          "a sea cave of treasure and torchlight"
        ],
        "poses": [
          "both crossing swords in a duel up in the rigging",
          "both swinging across on a rope, blades out",
          "both back to back, circled by pirates"
        ],
        "looks": [
          "billowing white shirt tricorn hat and sash each",
          "ragged waistcoat boots and cutlass each",
          "embroidered captain's coat and feathered hat each"
        ]
      },
      "the hero vs. what made them": {
        "locs": [
          "a city skyline at night cut by a searchlight beam",
          "a rooftop ledge above a rain of neon",
          "a crumbling bridge mid-collapse"
        ],
        "poses": [
          "one leaping from the ledge, the other catching the cape",
          "both landing in a crouch, fists on the ground",
          "both standing heroic, capes snapping in the wind"
        ],
        "looks": [
          "bold costume cape and mask each",
          "armoured suit with a glowing chest emblem each",
          "tattered cape over street clothes each"
        ]
      },
      "past vs. redemption": {
        "locs": [
          "a dust-choked highway of wrecked cars",
          "a scrap-built fortress under a blood-orange sky",
          "a salt flat crossed by armoured vehicles"
        ],
        "poses": [
          "both hanging off the side of a speeding armoured truck",
          "both standing atop the wreck scanning the horizon",
          "both sprinting across the sand, dragging supplies"
        ],
        "looks": [
          "scavenged leather and goggles each",
          "patched armour and tattered scarves each",
          "rags and bandages with a heavy weapon each"
        ]
      },
      "the gun vs. the choice": {
        "locs": [
          "a night city street of screeching tyres",
          "a graffiti-covered parking structure under flickering lights",
          "a fire escape above a steaming alley"
        ],
        "poses": [
          "both sprinting after a speeding car",
          "one leaping the bonnet, the other already behind the wheel",
          "both vaulting a fence mid-chase"
        ],
        "looks": [
          "wide-collared leather jacket and flared jeans each",
          "afro and bell-bottoms with a big belt each",
          "sharp 70s suit and aviator sunglasses each"
        ]
      },
      "walking away vs. staying": {
        "locs": [
          "a misty mountain peak above a sea of cloud",
          "a bamboo canopy high above the forest floor",
          "a courtyard of falling cherry blossom"
        ],
        "poses": [
          "both leaping weightless through the treetops",
          "both mid-spin, robes streaming like banners",
          "both balanced on the tip of a sword"
        ],
        "looks": [
          "flowing silk robes and long sleeves each",
          "white and indigo costume each",
          "embroidered tunic and trailing sash each"
        ]
      }
    },
    "locs": [
      "a dusty western main street at high noon",
      "a saloon with swinging doors and a piano gone quiet",
      "a canyon of red rocks at dawn, an ambush",
      "a misty field at dawn, long grass and drifting fog",
      "a bamboo forest in falling rain",
      "a feudal village churned to mud as a storm breaks",
      "a rain-slick alley under a flickering streetlamp",
      "a detective's office striped with blind shadows",
      "a rooftop in the rain above a neon city",
      "a wooden training hall of dummies and paper screens",
      "a neon-lit rooftop at night",
      "a crowded market street mid-brawl",
      "a chapel full of white doves and flying splinters",
      "a warehouse of splintering crates and spent shells",
      "a stairwell under flashing alarm lights, boots pounding",
      "a storm-tossed ship deck of swinging ropes",
      "a harbour tavern mid-brawl",
      "a sea cave of treasure and torchlight",
      "a city skyline at night cut by a searchlight beam",
      "a rooftop ledge above a rain of neon",
      "a crumbling bridge mid-collapse",
      "a dust-choked highway of wrecked cars",
      "a scrap-built fortress under a blood-orange sky",
      "a salt flat crossed by armoured vehicles",
      "a night city street of screeching tyres",
      "a graffiti-covered parking structure under flickering lights",
      "a fire escape above a steaming alley",
      "a misty mountain peak above a sea of cloud",
      "a bamboo canopy high above the forest floor",
      "a courtyard of falling cherry blossom"
    ],
    "poses": [
      "both shoulder to shoulder facing an unseen gunman, hands near their holsters",
      "both bursting through the doors with guns drawn",
      "both crouched behind rocks, firing back",
      "both in a low drawing stance, blades half out of the scabbard",
      "both mid-cut, rain spraying off the steel",
      "both back to back, circled by unseen foes",
      "both running through the rain, coats flying",
      "one gripping the other's arm in the shadows, pistols drawn",
      "both pinned against the wall as headlights sweep past",
      "one mid flying kick, the other blocking",
      "both in fighting stances, back to back",
      "both mid-spin, sweeping through attackers",
      "both firing a pistol in each hand, coats flaring",
      "both diving sideways through the air in slow motion",
      "both sliding across the floor, guns raised",
      "both crossing swords in a duel up in the rigging",
      "both swinging across on a rope, blades out",
      "both back to back, circled by pirates",
      "one leaping from the ledge, the other catching the cape",
      "both landing in a crouch, fists on the ground",
      "both standing heroic, capes snapping in the wind",
      "both hanging off the side of a speeding armoured truck",
      "both standing atop the wreck scanning the horizon",
      "both sprinting across the sand, dragging supplies",
      "both sprinting after a speeding car",
      "one leaping the bonnet, the other already behind the wheel",
      "both vaulting a fence mid-chase",
      "both leaping weightless through the treetops",
      "both mid-spin, robes streaming like banners",
      "both balanced on the tip of a sword"
    ],
    "looks": [
      "dusty poncho duster and wide-brimmed hat each",
      "leather vest bandana and gun belt each",
      "long coat spurs and scuffed boots each",
      "worn kimono hakama and sword at the hip each",
      "straw hat and rain cape each",
      "dark layered robes and bandaged hands each",
      "trench coat and fedora each",
      "rumpled suit with a loosened tie each",
      "long dark coat with the collar turned up each",
      "white training gi and bare feet each",
      "silk jacket and flared trousers each",
      "simple black kung fu suit each",
      "black suit white shirt and sunglasses each",
      "long dark coat and slicked-back hair each",
      "tailored suit with a flower in the lapel each",
      "billowing white shirt tricorn hat and sash each",
      "ragged waistcoat boots and cutlass each",
      "embroidered captain's coat and feathered hat each",
      "bold costume cape and mask each",
      "armoured suit with a glowing chest emblem each",
      "tattered cape over street clothes each",
      "scavenged leather and goggles each",
      "patched armour and tattered scarves each",
      "rags and bandages with a heavy weapon each",
      "wide-collared leather jacket and flared jeans each",
      "afro and bell-bottoms with a big belt each",
      "sharp 70s suit and aviator sunglasses each",
      "flowing silk robes and long sleeves each",
      "white and indigo costume each",
      "embroidered tunic and trailing sash each"
    ],
    "promptPrefix": "Cinematic action genre still — mid-action, movement implied — ",
    "promptSuffix": "A frame from the action, not a poster: the subjects are in motion or about to move.",
    "variantDirectives": [
      "Wide action frame, the figures small against the vast landscape or street: ",
      "Full-body low-angle frame mid-movement, action carries the drama: ",
      "Extreme close-up, eyes and tension fill the frame: ",
      "Stark silhouette composition, one hard light, minimal detail: ",
      "The setting dominates the frame, the figures secondary to the place: ",
      "Costume and gear take centre stage, the figures framed to show them: "
    ]
  },
  {
    "id": "carnival",
    "name": "THE CARNIVAL",
    "sub": "Neon Rides, Sugar & Thrills",
    "color": "#d4156a",
    "tensions": [
      "joy vs. mischief",
      "real vs. performance",
      "beautiful vs. ugly",
      "childhood vs. adulthood",
      "winning vs. losing",
      "bright vs. dark",
      "us vs. the crowd",
      "magical vs. mechanical",
      "freedom vs. routine",
      "laughter vs. thrills",
      "season vs. end of season",
      "spectacle vs. ordinary",
      "sugar vs. spice",
      "anticipation vs. adrenaline",
      "last night vs. first night",
      "seen vs. overlooked in the crowd",
      "love vs. midway magic",
      "gaudy vs. sublime",
      "passing vs. permanent",
      "innocent vs. knowing"
    ],
    "affinities": {
      "joy vs. mischief": {
        "locs": [
          "funfair at closing time lights going out",
          "carnival field dawn before opening",
          "carousel empty morning after"
        ],
        "poses": [
          "both walking hand in hand through the fading lights, smiling",
          "both sitting on the carousel's edge, swinging their legs",
          "both watching the lights go out, one resting a head on the other"
        ],
        "looks": [
          "couple nostalgic casual each",
          "locals casual modest each",
          "childhood nostalgia casual, simple each"
        ]
      },
      "real vs. performance": {
        "locs": [
          "a ghost train entrance at the carnival at night",
          "hall of mirrors funfair interior",
          "a fortune teller's caravan at the carnival"
        ],
        "poses": [
          "both reflected a hundred times, startled",
          "one hiding behind the other, laughing and scared",
          "one having a palm read, the other sceptical"
        ],
        "looks": [
          "costume-contest dressed up each",
          "first-date dressed up each",
          "dark fortune-telling shawls and jewellery each"
        ]
      },
      "beautiful vs. ugly": {
        "locs": [
          "inside a ghost train car in the dark",
          "hall of mirrors reflection infinite",
          "a carnival performance area with a fire eater"
        ],
        "poses": [
          "one hiding behind the other, laughing and scared",
          "one having a palm read, the other sceptical",
          "both gaping at the flames, lit orange"
        ],
        "looks": [
          "first-date dressed up each",
          "dark fortune-telling shawls and jewellery each",
          "vintage 1970s-style outfit each"
        ]
      },
      "childhood vs. adulthood": {
        "locs": [
          "a candyfloss stall glowing pink at dusk",
          "hook-a-duck stall fairground lights",
          "a coconut shy under string lights"
        ],
        "poses": [
          "both sharing a stick of candy, sticky-fingered and laughing",
          "one handing the other a giant prize, grinning",
          "both competing fiercely, tongues out in concentration"
        ],
        "looks": [
          "summer dress and shorts each, casual",
          "school-holiday casual clothes each, young",
          "date-night casual, a little effort made each"
        ]
      },
      "winning vs. losing": {
        "locs": [
          "a carnival food van selling toffee apples at dusk",
          "a toffee apple stall in amber light",
          "a test-your-strength tower"
        ],
        "poses": [
          "one handing the other a giant prize, grinning",
          "both competing fiercely, tongues out in concentration",
          "both licking toffee apples, eyes closed in delight"
        ],
        "looks": [
          "school-holiday casual clothes each, young",
          "date-night casual, a little effort made each",
          "tourist casual family clothes each"
        ]
      },
      "bright vs. dark": {
        "locs": [
          "a carnival midway at night, lit along every side",
          "a neon carnival entrance arch at night",
          "a carnival crowd on the midway at night"
        ],
        "poses": [
          "both in the crowd, looking at each other, the world blurring",
          "both looking up at the sky bursting with colour, faces lit",
          "both waiting in the queue, hands entwined"
        ],
        "looks": [
          "night-out dressed up each",
          "couple-anniversary nostalgic outfits each",
          "hooded top and jeans, night chill each"
        ]
      },
      "us vs. the crowd": {
        "locs": [
          "a carnival ticket booth with a queue at night",
          "carnival arc lights blazing at full night",
          "carnival fireworks above ferris wheel"
        ],
        "poses": [
          "both looking up at the sky bursting with colour, faces lit",
          "both waiting in the queue, hands entwined",
          "both walking arm in arm, lights streaking past"
        ],
        "looks": [
          "couple-anniversary nostalgic outfits each",
          "hooded top and jeans, night chill each",
          "festival casual layers each, evening"
        ]
      },
      "magical vs. mechanical": {
        "locs": [
          "the top of a Ferris wheel above a glowing city at night",
          "waltzers spinning in a neon blur at night",
          "big wheel base looking up night"
        ],
        "poses": [
          "both with arms in the air, mouths open in a scream of joy",
          "both clinging to the rail, laughing, hair streaming",
          "both leaning together in the moving seat, neon smearing past"
        ],
        "looks": [
          "denim jacket and sundress each",
          "hooded top and jeans each",
          "festival casual layers each"
        ]
      },
      "freedom vs. routine": {
        "locs": [
          "carnival back lot behind rides",
          "the back area of a carnival with a generator truck",
          "the carnival workers' trailer park"
        ],
        "poses": [
          "both sitting on the steps, glowing, sharing a flask",
          "both laughing as one hauls a heavy cable",
          "both leaning on a truck, grinning at the lights"
        ],
        "looks": [
          "worker practical clothes each, uniform",
          "worker off shift casual, relaxed each",
          "travelling show worker practical each"
        ]
      },
      "laughter vs. thrills": {
        "locs": [
          "a carnival field on the last night of the season",
          "funfair entrance gates in the daytime",
          "carnival midway dawn packing up"
        ],
        "poses": [
          "both sitting on the carousel's edge, swinging their legs",
          "both watching the lights go out, one resting a head on the other",
          "both standing at the gates, the day not yet begun"
        ],
        "looks": [
          "locals casual modest each",
          "childhood nostalgia casual, simple each",
          "hoodie and coat against the cold each"
        ]
      },
      "season vs. end of season": {
        "locs": [
          "a carnival field at first light",
          "a fairground organ playing beside the carousel",
          "funfair at closing time lights going out"
        ],
        "poses": [
          "both watching the lights go out, one resting a head on the other",
          "both standing at the gates, the day not yet begun",
          "both walking hand in hand through the fading lights, smiling"
        ],
        "looks": [
          "childhood nostalgia casual, simple each",
          "hoodie and coat against the cold each",
          "couple nostalgic casual each"
        ]
      },
      "spectacle vs. ordinary": {
        "locs": [
          "an empty carnival back lot in the evening",
          "a funfair field in the afternoon, rides being set up",
          "carnival back lot behind rides"
        ],
        "poses": [
          "both laughing as one hauls a heavy cable",
          "both leaning on a truck, grinning at the lights",
          "one repairing a ride, the other holding the torch"
        ],
        "looks": [
          "worker off shift casual, relaxed each",
          "travelling show worker practical each",
          "local teen casual, cheeky each"
        ]
      },
      "sugar vs. spice": {
        "locs": [
          "a neon shooting gallery full of prizes",
          "a prize stall piled high with soft toys",
          "a cotton candy machine spinning pink"
        ],
        "poses": [
          "both competing fiercely, tongues out in concentration",
          "both licking toffee apples, eyes closed in delight",
          "both sharing a stick of candy, sticky-fingered and laughing"
        ],
        "looks": [
          "date-night casual, a little effort made each",
          "tourist casual family clothes each",
          "summer dress and shorts each, casual"
        ]
      },
      "anticipation vs. adrenaline": {
        "locs": [
          "carousel horses spinning under night lights",
          "a big wheel gondola hanging high in the night",
          "bumper cars with sparks flying overhead at night"
        ],
        "poses": [
          "both clinging to the rail, laughing, hair streaming",
          "both leaning together in the moving seat, neon smearing past",
          "one waving down at the crowd, the other holding on tight"
        ],
        "looks": [
          "hooded top and jeans each",
          "festival casual layers each",
          "vintage fairground-style dress and shirt each"
        ]
      },
      "last night vs. first night": {
        "locs": [
          "carnival field dawn before opening",
          "carousel empty morning after",
          "a carnival field on the last night of the season"
        ],
        "poses": [
          "both standing at the gates, the day not yet begun",
          "both walking hand in hand through the fading lights, smiling",
          "both sitting on the carousel's edge, swinging their legs"
        ],
        "looks": [
          "hoodie and coat against the cold each",
          "couple nostalgic casual each",
          "locals casual modest each"
        ]
      },
      "seen vs. overlooked in the crowd": {
        "locs": [
          "a Ferris wheel reflected in a rain puddle",
          "a carnival midway at night, lit along every side",
          "a neon carnival entrance arch at night"
        ],
        "poses": [
          "both waiting in the queue, hands entwined",
          "both walking arm in arm, lights streaking past",
          "both in the crowd, looking at each other, the world blurring"
        ],
        "looks": [
          "hooded top and jeans, night chill each",
          "festival casual layers each, evening",
          "night-out dressed up each"
        ]
      },
      "love vs. midway magic": {
        "locs": [
          "a neon dodgems arena",
          "the base of a helter skelter at night",
          "a waltzer operator's platform at night"
        ],
        "poses": [
          "both leaning together in the moving seat, neon smearing past",
          "one waving down at the crowd, the other holding on tight",
          "both with arms in the air, mouths open in a scream of joy"
        ],
        "looks": [
          "festival casual layers each",
          "vintage fairground-style dress and shirt each",
          "denim jacket and sundress each"
        ]
      },
      "gaudy vs. sublime": {
        "locs": [
          "a carnival crowd on the midway at night",
          "a carnival ticket booth with a queue at night",
          "carnival arc lights blazing at full night"
        ],
        "poses": [
          "both walking arm in arm, lights streaking past",
          "both in the crowd, looking at each other, the world blurring",
          "both looking up at the sky bursting with colour, faces lit"
        ],
        "looks": [
          "festival casual layers each, evening",
          "night-out dressed up each",
          "couple-anniversary nostalgic outfits each"
        ]
      },
      "passing vs. permanent": {
        "locs": [
          "the back area of a carnival with a generator truck",
          "the carnival workers' trailer park",
          "an empty carnival back lot in the evening"
        ],
        "poses": [
          "both leaning on a truck, grinning at the lights",
          "one repairing a ride, the other holding the torch",
          "both sitting on the steps, glowing, sharing a flask"
        ],
        "looks": [
          "travelling show worker practical each",
          "local teen casual, cheeky each",
          "worker practical clothes each, uniform"
        ]
      },
      "innocent vs. knowing": {
        "locs": [
          "inside a candy-striped carnival tent",
          "a carnival stage",
          "a ghost train entrance at the carnival at night"
        ],
        "poses": [
          "one having a palm read, the other sceptical",
          "both gaping at the flames, lit orange",
          "both reflected a hundred times, startled"
        ],
        "looks": [
          "dark fortune-telling shawls and jewellery each",
          "vintage 1970s-style outfit each",
          "costume-contest dressed up each"
        ]
      }
    },
    "locs": [
      "the top of a Ferris wheel above a glowing city at night",
      "waltzers spinning in a neon blur at night",
      "big wheel base looking up night",
      "carousel horses spinning under night lights",
      "a big wheel gondola hanging high in the night",
      "bumper cars with sparks flying overhead at night",
      "a neon dodgems arena",
      "the base of a helter skelter at night",
      "a waltzer operator's platform at night",
      "a dodgem car parked and waiting",
      "waltzer stationary between rides",
      "a candyfloss stall glowing pink at dusk",
      "hook-a-duck stall fairground lights",
      "a coconut shy under string lights",
      "a carnival food van selling toffee apples at dusk",
      "a toffee apple stall in amber light",
      "a test-your-strength tower",
      "a neon shooting gallery full of prizes",
      "a prize stall piled high with soft toys",
      "a cotton candy machine spinning pink",
      "hook-a-duck water reflection lights",
      "a neon prize wheel mid-spin",
      "a ghost train entrance at the carnival at night",
      "hall of mirrors funfair interior",
      "a fortune teller's caravan at the carnival",
      "inside a ghost train car in the dark",
      "hall of mirrors reflection infinite",
      "a carnival performance area with a fire eater",
      "inside a candy-striped carnival tent",
      "a carnival stage",
      "a carnival midway at night, lit along every side",
      "a neon carnival entrance arch at night",
      "a carnival crowd on the midway at night",
      "a carnival ticket booth with a queue at night",
      "carnival arc lights blazing at full night",
      "carnival fireworks above ferris wheel",
      "a Ferris wheel reflected in a rain puddle",
      "carnival back lot behind rides",
      "the back area of a carnival with a generator truck",
      "the carnival workers' trailer park",
      "an empty carnival back lot in the evening",
      "a funfair field in the afternoon, rides being set up",
      "funfair at closing time lights going out",
      "carnival field dawn before opening",
      "carousel empty morning after",
      "a carnival field on the last night of the season",
      "funfair entrance gates in the daytime",
      "carnival midway dawn packing up",
      "a carnival field at first light",
      "a fairground organ playing beside the carousel"
    ],
    "poses": [
      "both with arms in the air, mouths open in a scream of joy",
      "both clinging to the rail, laughing, hair streaming",
      "both leaning together in the moving seat, neon smearing past",
      "one waving down at the crowd, the other holding on tight",
      "both sharing a stick of candy, sticky-fingered and laughing",
      "one handing the other a giant prize, grinning",
      "both competing fiercely, tongues out in concentration",
      "both licking toffee apples, eyes closed in delight",
      "both reflected a hundred times, startled",
      "one hiding behind the other, laughing and scared",
      "one having a palm read, the other sceptical",
      "both gaping at the flames, lit orange",
      "both in the crowd, looking at each other, the world blurring",
      "both looking up at the sky bursting with colour, faces lit",
      "both waiting in the queue, hands entwined",
      "both walking arm in arm, lights streaking past",
      "both sitting on the steps, glowing, sharing a flask",
      "both laughing as one hauls a heavy cable",
      "both leaning on a truck, grinning at the lights",
      "one repairing a ride, the other holding the torch",
      "both walking hand in hand through the fading lights, smiling",
      "both sitting on the carousel's edge, swinging their legs",
      "both watching the lights go out, one resting a head on the other",
      "both standing at the gates, the day not yet begun"
    ],
    "looks": [
      "denim jacket and sundress each",
      "hooded top and jeans each",
      "festival casual layers each",
      "vintage fairground-style dress and shirt each",
      "summer dress and shorts each, casual",
      "school-holiday casual clothes each, young",
      "date-night casual, a little effort made each",
      "tourist casual family clothes each",
      "costume-contest dressed up each",
      "first-date dressed up each",
      "dark fortune-telling shawls and jewellery each",
      "vintage 1970s-style outfit each",
      "night-out dressed up each",
      "couple-anniversary nostalgic outfits each",
      "hooded top and jeans, night chill each",
      "festival casual layers each, evening",
      "worker practical clothes each, uniform",
      "worker off shift casual, relaxed each",
      "travelling show worker practical each",
      "local teen casual, cheeky each",
      "couple nostalgic casual each",
      "locals casual modest each",
      "childhood nostalgia casual, simple each",
      "hoodie and coat against the cold each"
    ],
    "promptSuffix": "Colour grade: saturated carnival neon — magenta, electric blue, acid yellow, warm amber of bulb strings. The beauty should feel slightly too much, slightly sad, the way carnival light always does."
  },
  {
    "id": "heist",
    "name": "THE HEIST",
    "sub": "Vaults, Velvet & Getaway Cars",
    "color": "#c9a24a",
    "tensions": [
      "plan vs. improvisation",
      "vault vs. velvet",
      "glamour vs. grit",
      "crew vs. mark",
      "silk vs. steel",
      "alibi vs. audacity",
      "disguise vs. dazzle",
      "lock vs. key",
      "spotlight vs. shadow",
      "bluff vs. brilliance",
      "getaway vs. grand exit",
      "loot vs. legend",
      "inside job vs. lucky break",
      "poker face vs. grin",
      "blueprint vs. bravado",
      "sleight vs. spectacle",
      "charm vs. code",
      "the score vs. the style",
      "close call vs. clean getaway",
      "last job vs. next adventure"
    ],
    "locs": [
      "a bank vault with criss-crossing laser beams",
      "a museum gallery with a velvet-roped diamond",
      "a jewellery store at midnight, one display glowing",
      "an air duct above a glittering casino floor",
      "a control room of blinking security monitors",
      "a private bank's marble lobby after hours",
      "a safe-deposit corridor with a door ajar",
      "a casino floor in full roar",
      "a high-roller room with green baize and chandeliers",
      "a roulette table ringed with onlookers",
      "a champagne bar in a grand hotel lobby",
      "a penthouse suite with a city view and a hidden safe",
      "a yacht deck at a billionaire's party",
      "an opera box with a view of the target",
      "a vintage convertible speeding along a coast road",
      "a garage of gleaming sports cars",
      "a helicopter pad on a skyscraper roof at dusk",
      "a neon-lit tunnel with tail lights streaking",
      "a train carriage at night with a stolen case",
      "a speedboat cutting across a harbour at night",
      "a dockside warehouse with a waiting van",
      "a smoky back room with blueprints pinned to the wall",
      "a rooftop above the city with a model of the plan",
      "a jazz bar corner booth with a conspiratorial candle",
      "a workshop of gadgets and gloves",
      "a diner booth at 3am with coffee and a map",
      "a boxing gym office with a chalkboard plan",
      "a tailor's shop with a hidden door",
      "a masquerade ballroom with swirling gowns",
      "a backstage dressing room full of wigs and costumes",
      "a fashion show catwalk used as cover",
      "an embassy reception under chandeliers",
      "a gala dinner beneath a dome of lights",
      "a film premiere on the red carpet",
      "a ski chalet with a roaring fire",
      "a rooftop under the stars with a suitcase of loot",
      "a beach at dawn with a jeep and champagne",
      "a private jet cabin with feet up",
      "a balcony in Monaco overlooking the sea",
      "a fountain at night with confetti falling",
      "an alpine pass with a convertible",
      "a Venice canal with a water taxi at sunrise"
    ],
    "poses": [
      "both crouched beneath a web of lasers, grinning",
      "both slipping through a gap, perfect timing, eyes locked",
      "both creeping past a camera, pressed to the wall, cool as ice",
      "one lowering a gadget on a thread, the other holding a stopwatch, lips pursed",
      "both leaning on the table, chips stacked, utterly poised",
      "both toasting with champagne, eyes on the room",
      "both strolling through the crowd, pretending to be strangers",
      "one placing a bet, the other whispering a plan, both smirking",
      "both in a speeding car, hair streaming, whooping",
      "both leaning out of the window, laughing at the sirens behind them",
      "both sprinting toward the waiting car, bags swinging",
      "both leaping onto the moving train, hands reaching",
      "both leaning over blueprints, a wicked glint in their eyes",
      "one tapping the map, the other smiling slow and sly",
      "both pulling on black gloves in perfect sync",
      "both clinking glasses over the plan, eyes sparkling",
      "both sweeping into the room in disguise, chins high",
      "both exchanging a glance from behind their masks",
      "one adjusting the other's bow tie, both mischievous",
      "both waltzing, one slipping a key from a pocket",
      "both lounging among piles of loot, laughing",
      "both toasting the sunrise, feet up",
      "both tossing confetti-money in the air",
      "both leaning on the car, sunglasses on, victory grins"
    ],
    "looks": [
      "black catsuit and sleek black turtleneck each",
      "black tactical gear with a mask pushed up each",
      "cat-burglar black with a flash of glitter each",
      "tuxedo and sequin gown each",
      "white dinner jacket and silk gown each",
      "velvet jacket and cocktail dress each",
      "leather jackets and aviator sunglasses each",
      "driving gloves and silk scarves each",
      "bomber jackets and cool shades each",
      "black turtlenecks and tailored coats each",
      "rolled sleeves, dark waistcoats and gloves each",
      "chalk-stripe suits and fedoras each",
      "masquerade masks and ball gowns each",
      "wigs and elaborate disguises each",
      "embassy-formal with a flash of jewels each",
      "tuxedo with the bow tie undone and sequin gown each",
      "white linen and sunglasses each",
      "designer sunglasses and silk robes each"
    ],
    "promptSuffix": "Colour grade: cinematic and glossy: gold, deep shadow, neon and champagne sparkle, a heist-movie poster.",
    "affinities": {
      "plan vs. improvisation": {
        "locs": [
          "a smoky back room with blueprints pinned to the wall",
          "a rooftop above the city with a model of the plan",
          "a jazz bar corner booth with a conspiratorial candle"
        ],
        "poses": [
          "both leaning over blueprints, a wicked glint in their eyes",
          "one tapping the map, the other smiling slow and sly",
          "both pulling on black gloves in perfect sync"
        ],
        "looks": [
          "black turtlenecks and tailored coats each",
          "rolled sleeves, dark waistcoats and gloves each",
          "chalk-stripe suits and fedoras each"
        ]
      },
      "vault vs. velvet": {
        "locs": [
          "a bank vault with criss-crossing laser beams",
          "a museum gallery with a velvet-roped diamond",
          "a jewellery store at midnight, one display glowing"
        ],
        "poses": [
          "both crouched beneath a web of lasers, grinning",
          "both slipping through a gap, perfect timing, eyes locked",
          "both creeping past a camera, pressed to the wall, cool as ice"
        ],
        "looks": [
          "black catsuit and sleek black turtleneck each",
          "black tactical gear with a mask pushed up each",
          "cat-burglar black with a flash of glitter each"
        ]
      },
      "glamour vs. grit": {
        "locs": [
          "a casino floor in full roar",
          "a high-roller room with green baize and chandeliers",
          "a roulette table ringed with onlookers"
        ],
        "poses": [
          "both leaning on the table, chips stacked, utterly poised",
          "both toasting with champagne, eyes on the room",
          "both strolling through the crowd, pretending to be strangers"
        ],
        "looks": [
          "tuxedo and sequin gown each",
          "white dinner jacket and silk gown each",
          "velvet jacket and cocktail dress each"
        ]
      },
      "crew vs. mark": {
        "locs": [
          "a workshop of gadgets and gloves",
          "a diner booth at 3am with coffee and a map",
          "a boxing gym office with a chalkboard plan"
        ],
        "poses": [
          "one tapping the map, the other smiling slow and sly",
          "both pulling on black gloves in perfect sync",
          "both clinking glasses over the plan, eyes sparkling"
        ],
        "looks": [
          "rolled sleeves, dark waistcoats and gloves each",
          "chalk-stripe suits and fedoras each",
          "black turtlenecks and tailored coats each"
        ]
      },
      "silk vs. steel": {
        "locs": [
          "an air duct above a glittering casino floor",
          "a control room of blinking security monitors",
          "a private bank's marble lobby after hours"
        ],
        "poses": [
          "both slipping through a gap, perfect timing, eyes locked",
          "both creeping past a camera, pressed to the wall, cool as ice",
          "one lowering a gadget on a thread, the other holding a stopwatch, lips pursed"
        ],
        "looks": [
          "black tactical gear with a mask pushed up each",
          "cat-burglar black with a flash of glitter each",
          "black catsuit and sleek black turtleneck each"
        ]
      },
      "alibi vs. audacity": {
        "locs": [
          "a masquerade ballroom with swirling gowns",
          "a backstage dressing room full of wigs and costumes",
          "a fashion show catwalk used as cover"
        ],
        "poses": [
          "both sweeping into the room in disguise, chins high",
          "both exchanging a glance from behind their masks",
          "one adjusting the other's bow tie, both mischievous"
        ],
        "looks": [
          "masquerade masks and ball gowns each",
          "wigs and elaborate disguises each",
          "embassy-formal with a flash of jewels each"
        ]
      },
      "disguise vs. dazzle": {
        "locs": [
          "an embassy reception under chandeliers",
          "a gala dinner beneath a dome of lights",
          "a film premiere on the red carpet"
        ],
        "poses": [
          "both exchanging a glance from behind their masks",
          "one adjusting the other's bow tie, both mischievous",
          "both waltzing, one slipping a key from a pocket"
        ],
        "looks": [
          "wigs and elaborate disguises each",
          "embassy-formal with a flash of jewels each",
          "masquerade masks and ball gowns each"
        ]
      },
      "lock vs. key": {
        "locs": [
          "a safe-deposit corridor with a door ajar",
          "a bank vault with criss-crossing laser beams",
          "a museum gallery with a velvet-roped diamond"
        ],
        "poses": [
          "both creeping past a camera, pressed to the wall, cool as ice",
          "one lowering a gadget on a thread, the other holding a stopwatch, lips pursed",
          "both crouched beneath a web of lasers, grinning"
        ],
        "looks": [
          "cat-burglar black with a flash of glitter each",
          "black catsuit and sleek black turtleneck each",
          "black tactical gear with a mask pushed up each"
        ]
      },
      "spotlight vs. shadow": {
        "locs": [
          "a champagne bar in a grand hotel lobby",
          "a penthouse suite with a city view and a hidden safe",
          "a yacht deck at a billionaire's party"
        ],
        "poses": [
          "both toasting with champagne, eyes on the room",
          "both strolling through the crowd, pretending to be strangers",
          "one placing a bet, the other whispering a plan, both smirking"
        ],
        "looks": [
          "white dinner jacket and silk gown each",
          "velvet jacket and cocktail dress each",
          "tuxedo and sequin gown each"
        ]
      },
      "bluff vs. brilliance": {
        "locs": [
          "an opera box with a view of the target",
          "a casino floor in full roar",
          "a high-roller room with green baize and chandeliers"
        ],
        "poses": [
          "both strolling through the crowd, pretending to be strangers",
          "one placing a bet, the other whispering a plan, both smirking",
          "both leaning on the table, chips stacked, utterly poised"
        ],
        "looks": [
          "velvet jacket and cocktail dress each",
          "tuxedo and sequin gown each",
          "white dinner jacket and silk gown each"
        ]
      },
      "getaway vs. grand exit": {
        "locs": [
          "a vintage convertible speeding along a coast road",
          "a garage of gleaming sports cars",
          "a helicopter pad on a skyscraper roof at dusk"
        ],
        "poses": [
          "both in a speeding car, hair streaming, whooping",
          "both leaning out of the window, laughing at the sirens behind them",
          "both sprinting toward the waiting car, bags swinging"
        ],
        "looks": [
          "leather jackets and aviator sunglasses each",
          "driving gloves and silk scarves each",
          "bomber jackets and cool shades each"
        ]
      },
      "loot vs. legend": {
        "locs": [
          "a rooftop under the stars with a suitcase of loot",
          "a beach at dawn with a jeep and champagne",
          "a private jet cabin with feet up"
        ],
        "poses": [
          "both lounging among piles of loot, laughing",
          "both toasting the sunrise, feet up",
          "both tossing confetti-money in the air"
        ],
        "looks": [
          "tuxedo with the bow tie undone and sequin gown each",
          "white linen and sunglasses each",
          "designer sunglasses and silk robes each"
        ]
      },
      "inside job vs. lucky break": {
        "locs": [
          "a tailor's shop with a hidden door",
          "a smoky back room with blueprints pinned to the wall",
          "a rooftop above the city with a model of the plan"
        ],
        "poses": [
          "both pulling on black gloves in perfect sync",
          "both clinking glasses over the plan, eyes sparkling",
          "both leaning over blueprints, a wicked glint in their eyes"
        ],
        "looks": [
          "chalk-stripe suits and fedoras each",
          "black turtlenecks and tailored coats each",
          "rolled sleeves, dark waistcoats and gloves each"
        ]
      },
      "poker face vs. grin": {
        "locs": [
          "a roulette table ringed with onlookers",
          "a champagne bar in a grand hotel lobby",
          "a penthouse suite with a city view and a hidden safe"
        ],
        "poses": [
          "one placing a bet, the other whispering a plan, both smirking",
          "both leaning on the table, chips stacked, utterly poised",
          "both toasting with champagne, eyes on the room"
        ],
        "looks": [
          "tuxedo and sequin gown each",
          "white dinner jacket and silk gown each",
          "velvet jacket and cocktail dress each"
        ]
      },
      "blueprint vs. bravado": {
        "locs": [
          "a jazz bar corner booth with a conspiratorial candle",
          "a workshop of gadgets and gloves",
          "a diner booth at 3am with coffee and a map"
        ],
        "poses": [
          "both clinking glasses over the plan, eyes sparkling",
          "both leaning over blueprints, a wicked glint in their eyes",
          "one tapping the map, the other smiling slow and sly"
        ],
        "looks": [
          "black turtlenecks and tailored coats each",
          "rolled sleeves, dark waistcoats and gloves each",
          "chalk-stripe suits and fedoras each"
        ]
      },
      "sleight vs. spectacle": {
        "locs": [
          "a ski chalet with a roaring fire",
          "a masquerade ballroom with swirling gowns",
          "a backstage dressing room full of wigs and costumes"
        ],
        "poses": [
          "one adjusting the other's bow tie, both mischievous",
          "both waltzing, one slipping a key from a pocket",
          "both sweeping into the room in disguise, chins high"
        ],
        "looks": [
          "embassy-formal with a flash of jewels each",
          "masquerade masks and ball gowns each",
          "wigs and elaborate disguises each"
        ]
      },
      "charm vs. code": {
        "locs": [
          "a neon-lit tunnel with tail lights streaking",
          "a train carriage at night with a stolen case",
          "a speedboat cutting across a harbour at night"
        ],
        "poses": [
          "both leaning out of the window, laughing at the sirens behind them",
          "both sprinting toward the waiting car, bags swinging",
          "both leaping onto the moving train, hands reaching"
        ],
        "looks": [
          "driving gloves and silk scarves each",
          "bomber jackets and cool shades each",
          "leather jackets and aviator sunglasses each"
        ]
      },
      "the score vs. the style": {
        "locs": [
          "a balcony in Monaco overlooking the sea",
          "a fountain at night with confetti falling",
          "an alpine pass with a convertible"
        ],
        "poses": [
          "both toasting the sunrise, feet up",
          "both tossing confetti-money in the air",
          "both leaning on the car, sunglasses on, victory grins"
        ],
        "looks": [
          "white linen and sunglasses each",
          "designer sunglasses and silk robes each",
          "tuxedo with the bow tie undone and sequin gown each"
        ]
      },
      "close call vs. clean getaway": {
        "locs": [
          "a dockside warehouse with a waiting van",
          "a vintage convertible speeding along a coast road",
          "a garage of gleaming sports cars"
        ],
        "poses": [
          "both sprinting toward the waiting car, bags swinging",
          "both leaping onto the moving train, hands reaching",
          "both in a speeding car, hair streaming, whooping"
        ],
        "looks": [
          "bomber jackets and cool shades each",
          "leather jackets and aviator sunglasses each",
          "driving gloves and silk scarves each"
        ]
      },
      "last job vs. next adventure": {
        "locs": [
          "a Venice canal with a water taxi at sunrise",
          "a rooftop under the stars with a suitcase of loot",
          "a beach at dawn with a jeep and champagne"
        ],
        "poses": [
          "both tossing confetti-money in the air",
          "both leaning on the car, sunglasses on, victory grins",
          "both lounging among piles of loot, laughing"
        ],
        "looks": [
          "designer sunglasses and silk robes each",
          "tuxedo with the bow tie undone and sequin gown each",
          "white linen and sunglasses each"
        ]
      }
    }
  },
  {
    "id": "dancefloor",
    "name": "THE DANCE FLOOR",
    "sub": "Salsa, Swing & Spotlights",
    "color": "#ff3d6e",
    "tensions": [
      "rhythm vs. rapture",
      "spin vs. stillness",
      "footwork vs. feeling",
      "spotlight vs. sweat",
      "lead vs. follow",
      "beat vs. breath",
      "swing vs. sway",
      "heels vs. bare feet",
      "drum vs. dazzle",
      "step vs. spark",
      "twirl vs. tumble",
      "mirror vs. moment",
      "applause vs. afterglow",
      "jazz vs. joy",
      "slow song vs. fast song",
      "stage vs. street",
      "practice vs. party",
      "leap vs. land",
      "clap vs. stomp",
      "last dance vs. encore"
    ],
    "locs": [
      "a courtyard with a live horn band and strings of bulbs",
      "a candlelit dance hall with polished wooden floors",
      "a rooftop night under string lights with a salsa band",
      "a street corner with a speaker and a gathering crowd",
      "a colourful plaza with drummers",
      "a dance hall with red velvet curtains and a mirror ball",
      "a 1940s hall with a big band on stage",
      "a grand ballroom with a chandelier and a sprung floor",
      "a rooftop jazz terrace with lanterns",
      "an art-deco club with a checkerboard floor",
      "a town hall dance with bunting",
      "a vintage cruise-ship ballroom with porthole windows",
      "an airport terminal turned flash mob, luggage everywhere",
      "a library aisle with books flying",
      "a rain-soaked street where everyone is dancing under umbrellas",
      "a laundromat with spinning machines and soap bubbles",
      "a supermarket aisle at midnight with a boombox",
      "an empty swimming pool with echoing music",
      "a concrete plaza with a speaker and a circle of dancers",
      "a graffiti-covered underpass with a cardboard floor",
      "a rooftop dance battle at sunset",
      "a warehouse studio with a mirror wall",
      "a basketball court turned dance floor at dusk",
      "a metro station with a busker and echo",
      "a disco with a mirror ball and a glittering floor",
      "a neon-lit club with a smoke machine and lasers",
      "a beach party at sunset with a DJ on the sand",
      "a silent disco under the stars with glowing headphones",
      "a roller rink with disco lights and polished boards",
      "a festival tent swaying with confetti and bass",
      "a ballet studio with a barre and tall windows",
      "a sun-filled rehearsal room with a wooden floor",
      "a theatre stage with a spotlight and a velvet curtain",
      "a dance school corridor of mirrors and posters",
      "an open-air amphitheatre at golden hour",
      "a quiet empty stage lit by a single bulb"
    ],
    "poses": [
      "both mid-spin, laughing, arms wide",
      "both stepping with sharp precision, chins high",
      "both laughing, hips swaying to the horns",
      "both striking a dramatic pose, heads snapped to the side",
      "both clapping to the beat, shoulders rolling",
      "both swinging into a turn, laughing",
      "both kicking up their heels, arms swinging",
      "both gliding across the floor, light as air",
      "both bowing to applause, flushed and grinning",
      "both twirling under the lights, delighted",
      "both spinning, arms wide, grinning",
      "both sliding across the floor in socks, arms wide",
      "both stomping and splashing, whooping",
      "both leaping, hair streaming",
      "both dancing in the chaos, laughing",
      "both freezing mid-move, one leg kicked high",
      "both dropping low, then springing up, laughing",
      "both rolling their shoulders to the beat, cool as ice",
      "both throwing their arms wide, mid-jump",
      "both busting a move, big grins",
      "both with arms in the air, lost in the beat",
      "both jumping in time, hair flying",
      "both gliding on skates, spinning under the lights",
      "both bouncing in a sea of dancers, grinning",
      "both dancing in the confetti, eyes shut with joy",
      "both rising on tiptoe, arms lifted gracefully",
      "both leaping, legs stretched wide, hair streaming",
      "both stretching at the barre, smiling",
      "both holding a pose, perfectly poised",
      "both bowing deeply, glowing from the applause"
    ],
    "looks": [
      "red satin dress and a fitted black suit each",
      "white linen shirts and flowing skirts each",
      "sequin tops and high-waisted trousers each",
      "black dance outfits with a flash of red each",
      "vintage swing dresses and braces each",
      "dinner jackets and swirling evening gowns each",
      "polka-dot dresses and two-tone shoes each",
      "high-waisted trousers and shirts with rolled sleeves each",
      "travel clothes and sneakers each",
      "pyjamas and big coats each",
      "smart-casual office clothes each",
      "raincoats and boots each",
      "oversized hoodies and cargo trousers each",
      "bomber jackets and white sneakers each",
      "tracksuits and bucket hats each",
      "cropped jackets and baggy jeans each",
      "sequin tops and glittering trousers each",
      "satin jumpsuits and platform shoes each",
      "neon sportswear and mesh each",
      "metallic dresses and shiny jackets each",
      "leotards and wrap skirts each",
      "tailored rehearsal clothes and soft shoes each",
      "flowing practice dresses and leg warmers each",
      "black tights and loose white shirts each"
    ],
    "promptSuffix": "Colour grade: warm stage light, motion and colour, joyful and alive.",
    "affinities": {
      "rhythm vs. rapture": {
        "locs": [
          "a courtyard with a live horn band and strings of bulbs",
          "a candlelit dance hall with polished wooden floors",
          "a rooftop night under string lights with a salsa band"
        ],
        "poses": [
          "both mid-spin, laughing, arms wide",
          "both stepping with sharp precision, chins high",
          "both laughing, hips swaying to the horns"
        ],
        "looks": [
          "red satin dress and a fitted black suit each",
          "white linen shirts and flowing skirts each",
          "sequin tops and high-waisted trousers each"
        ]
      },
      "spin vs. stillness": {
        "locs": [
          "a ballet studio with a barre and tall windows",
          "a sun-filled rehearsal room with a wooden floor",
          "a theatre stage with a spotlight and a velvet curtain"
        ],
        "poses": [
          "both rising on tiptoe, arms lifted gracefully",
          "both leaping, legs stretched wide, hair streaming",
          "both stretching at the barre, smiling"
        ],
        "looks": [
          "leotards and wrap skirts each",
          "tailored rehearsal clothes and soft shoes each",
          "flowing practice dresses and leg warmers each"
        ]
      },
      "footwork vs. feeling": {
        "locs": [
          "a street corner with a speaker and a gathering crowd",
          "a colourful plaza with drummers",
          "a dance hall with red velvet curtains and a mirror ball"
        ],
        "poses": [
          "both stepping with sharp precision, chins high",
          "both laughing, hips swaying to the horns",
          "both striking a dramatic pose, heads snapped to the side"
        ],
        "looks": [
          "white linen shirts and flowing skirts each",
          "sequin tops and high-waisted trousers each",
          "black dance outfits with a flash of red each"
        ]
      },
      "spotlight vs. sweat": {
        "locs": [
          "a dance school corridor of mirrors and posters",
          "an open-air amphitheatre at golden hour",
          "a quiet empty stage lit by a single bulb"
        ],
        "poses": [
          "both leaping, legs stretched wide, hair streaming",
          "both stretching at the barre, smiling",
          "both holding a pose, perfectly poised"
        ],
        "looks": [
          "tailored rehearsal clothes and soft shoes each",
          "flowing practice dresses and leg warmers each",
          "black tights and loose white shirts each"
        ]
      },
      "lead vs. follow": {
        "locs": [
          "a courtyard with a live horn band and strings of bulbs",
          "a candlelit dance hall with polished wooden floors",
          "a rooftop night under string lights with a salsa band"
        ],
        "poses": [
          "both laughing, hips swaying to the horns",
          "both striking a dramatic pose, heads snapped to the side",
          "both clapping to the beat, shoulders rolling"
        ],
        "looks": [
          "sequin tops and high-waisted trousers each",
          "black dance outfits with a flash of red each",
          "red satin dress and a fitted black suit each"
        ]
      },
      "beat vs. breath": {
        "locs": [
          "a disco with a mirror ball and a glittering floor",
          "a neon-lit club with a smoke machine and lasers",
          "a beach party at sunset with a DJ on the sand"
        ],
        "poses": [
          "both with arms in the air, lost in the beat",
          "both jumping in time, hair flying",
          "both gliding on skates, spinning under the lights"
        ],
        "looks": [
          "sequin tops and glittering trousers each",
          "satin jumpsuits and platform shoes each",
          "neon sportswear and mesh each"
        ]
      },
      "swing vs. sway": {
        "locs": [
          "a 1940s hall with a big band on stage",
          "a grand ballroom with a chandelier and a sprung floor",
          "a rooftop jazz terrace with lanterns"
        ],
        "poses": [
          "both swinging into a turn, laughing",
          "both kicking up their heels, arms swinging",
          "both gliding across the floor, light as air"
        ],
        "looks": [
          "vintage swing dresses and braces each",
          "dinner jackets and swirling evening gowns each",
          "polka-dot dresses and two-tone shoes each"
        ]
      },
      "heels vs. bare feet": {
        "locs": [
          "an airport terminal turned flash mob, luggage everywhere",
          "a library aisle with books flying",
          "a rain-soaked street where everyone is dancing under umbrellas"
        ],
        "poses": [
          "both spinning, arms wide, grinning",
          "both sliding across the floor in socks, arms wide",
          "both stomping and splashing, whooping"
        ],
        "looks": [
          "travel clothes and sneakers each",
          "pyjamas and big coats each",
          "smart-casual office clothes each"
        ]
      },
      "drum vs. dazzle": {
        "locs": [
          "a laundromat with spinning machines and soap bubbles",
          "a supermarket aisle at midnight with a boombox",
          "an empty swimming pool with echoing music"
        ],
        "poses": [
          "both sliding across the floor in socks, arms wide",
          "both stomping and splashing, whooping",
          "both leaping, hair streaming"
        ],
        "looks": [
          "pyjamas and big coats each",
          "smart-casual office clothes each",
          "raincoats and boots each"
        ]
      },
      "step vs. spark": {
        "locs": [
          "a concrete plaza with a speaker and a circle of dancers",
          "a graffiti-covered underpass with a cardboard floor",
          "a rooftop dance battle at sunset"
        ],
        "poses": [
          "both freezing mid-move, one leg kicked high",
          "both dropping low, then springing up, laughing",
          "both rolling their shoulders to the beat, cool as ice"
        ],
        "looks": [
          "oversized hoodies and cargo trousers each",
          "bomber jackets and white sneakers each",
          "tracksuits and bucket hats each"
        ]
      },
      "twirl vs. tumble": {
        "locs": [
          "an art-deco club with a checkerboard floor",
          "a town hall dance with bunting",
          "a vintage cruise-ship ballroom with porthole windows"
        ],
        "poses": [
          "both kicking up their heels, arms swinging",
          "both gliding across the floor, light as air",
          "both bowing to applause, flushed and grinning"
        ],
        "looks": [
          "dinner jackets and swirling evening gowns each",
          "polka-dot dresses and two-tone shoes each",
          "high-waisted trousers and shirts with rolled sleeves each"
        ]
      },
      "mirror vs. moment": {
        "locs": [
          "a ballet studio with a barre and tall windows",
          "a sun-filled rehearsal room with a wooden floor",
          "a theatre stage with a spotlight and a velvet curtain"
        ],
        "poses": [
          "both stretching at the barre, smiling",
          "both holding a pose, perfectly poised",
          "both bowing deeply, glowing from the applause"
        ],
        "looks": [
          "flowing practice dresses and leg warmers each",
          "black tights and loose white shirts each",
          "leotards and wrap skirts each"
        ]
      },
      "applause vs. afterglow": {
        "locs": [
          "a 1940s hall with a big band on stage",
          "a grand ballroom with a chandelier and a sprung floor",
          "a rooftop jazz terrace with lanterns"
        ],
        "poses": [
          "both gliding across the floor, light as air",
          "both bowing to applause, flushed and grinning",
          "both twirling under the lights, delighted"
        ],
        "looks": [
          "polka-dot dresses and two-tone shoes each",
          "high-waisted trousers and shirts with rolled sleeves each",
          "vintage swing dresses and braces each"
        ]
      },
      "jazz vs. joy": {
        "locs": [
          "a silent disco under the stars with glowing headphones",
          "a roller rink with disco lights and polished boards",
          "a festival tent swaying with confetti and bass"
        ],
        "poses": [
          "both jumping in time, hair flying",
          "both gliding on skates, spinning under the lights",
          "both bouncing in a sea of dancers, grinning"
        ],
        "looks": [
          "satin jumpsuits and platform shoes each",
          "neon sportswear and mesh each",
          "metallic dresses and shiny jackets each"
        ]
      },
      "slow song vs. fast song": {
        "locs": [
          "a street corner with a speaker and a gathering crowd",
          "a colourful plaza with drummers",
          "a dance hall with red velvet curtains and a mirror ball"
        ],
        "poses": [
          "both striking a dramatic pose, heads snapped to the side",
          "both clapping to the beat, shoulders rolling",
          "both mid-spin, laughing, arms wide"
        ],
        "looks": [
          "black dance outfits with a flash of red each",
          "red satin dress and a fitted black suit each",
          "white linen shirts and flowing skirts each"
        ]
      },
      "stage vs. street": {
        "locs": [
          "a warehouse studio with a mirror wall",
          "a basketball court turned dance floor at dusk",
          "a metro station with a busker and echo"
        ],
        "poses": [
          "both dropping low, then springing up, laughing",
          "both rolling their shoulders to the beat, cool as ice",
          "both throwing their arms wide, mid-jump"
        ],
        "looks": [
          "bomber jackets and white sneakers each",
          "tracksuits and bucket hats each",
          "cropped jackets and baggy jeans each"
        ]
      },
      "practice vs. party": {
        "locs": [
          "a disco with a mirror ball and a glittering floor",
          "a neon-lit club with a smoke machine and lasers",
          "a beach party at sunset with a DJ on the sand"
        ],
        "poses": [
          "both gliding on skates, spinning under the lights",
          "both bouncing in a sea of dancers, grinning",
          "both dancing in the confetti, eyes shut with joy"
        ],
        "looks": [
          "neon sportswear and mesh each",
          "metallic dresses and shiny jackets each",
          "sequin tops and glittering trousers each"
        ]
      },
      "leap vs. land": {
        "locs": [
          "a concrete plaza with a speaker and a circle of dancers",
          "a graffiti-covered underpass with a cardboard floor",
          "a rooftop dance battle at sunset"
        ],
        "poses": [
          "both rolling their shoulders to the beat, cool as ice",
          "both throwing their arms wide, mid-jump",
          "both busting a move, big grins"
        ],
        "looks": [
          "tracksuits and bucket hats each",
          "cropped jackets and baggy jeans each",
          "oversized hoodies and cargo trousers each"
        ]
      },
      "clap vs. stomp": {
        "locs": [
          "an airport terminal turned flash mob, luggage everywhere",
          "a library aisle with books flying",
          "a rain-soaked street where everyone is dancing under umbrellas"
        ],
        "poses": [
          "both stomping and splashing, whooping",
          "both leaping, hair streaming",
          "both dancing in the chaos, laughing"
        ],
        "looks": [
          "smart-casual office clothes each",
          "raincoats and boots each",
          "travel clothes and sneakers each"
        ]
      },
      "last dance vs. encore": {
        "locs": [
          "a silent disco under the stars with glowing headphones",
          "a roller rink with disco lights and polished boards",
          "a festival tent swaying with confetti and bass"
        ],
        "poses": [
          "both bouncing in a sea of dancers, grinning",
          "both dancing in the confetti, eyes shut with joy",
          "both with arms in the air, lost in the beat"
        ],
        "looks": [
          "metallic dresses and shiny jackets each",
          "sequin tops and glittering trousers each",
          "satin jumpsuits and platform shoes each"
        ]
      }
    }
  },
  {
    "id": "crew",
    "name": "THE CREW",
    "sub": "Friends, Fun & Full Throttle",
    "color": "#ff9f1c",
    "tensions": [
      "chaos vs. comfort",
      "karaoke vs. quiet",
      "snack vs. feast",
      "group chat vs. face to face",
      "plan vs. spontaneity",
      "ride vs. rest",
      "drop vs. dive",
      "bonfire vs. blanket",
      "cheer vs. chill",
      "good vibes vs. great stories",
      "playlist vs. silence",
      "road vs. roof",
      "mess vs. memory",
      "one more round vs. one more song",
      "laughs vs. leftovers",
      "bestie vs. buddy",
      "front row vs. back row",
      "inside joke vs. outside adventure",
      "speed vs. splash",
      "pizza vs. pancakes"
    ],
    "locs": [
      "a neon karaoke room with a glowing screen and tambourines",
      "a living room game night with board games and snacks everywhere",
      "a bowling alley with glowing lanes and a messy scoreboard",
      "an arcade with air hockey and claw machines",
      "a pub quiz table with a chalkboard and pints",
      "a pizza-night kitchen with flour everywhere",
      "a battered camper van at a lookout with the doors flung open",
      "a convertible on an open road with the radio blaring",
      "a petrol station snack run at midnight",
      "a desert roadside with a picnic table and a cooler",
      "a ferry deck with wind in the hair and bags of crisps",
      "a mountain pass viewpoint with a thermos and a map",
      "a go-kart track with tyre walls and a chequered flag",
      "a trampoline park mid-air with foam pits",
      "a water park slide launching into a splash",
      "a zipline platform above a green canyon",
      "a roller coaster front row at the top of the drop",
      "a laser-tag arena of fog and neon",
      "a house party with fairy lights and a crowded kitchen",
      "a rooftop birthday with balloons and a cake",
      "a long dinner table with candles, wine and too many dishes",
      "a dinner-party hallway with coats piled everywhere",
      "a picnic in the park with a speaker and bunting",
      "a cosy pub corner with a fire and a basket of chips",
      "a rooftop with a skyline view and takeaway boxes",
      "a street food market with steam and string lights",
      "a thrift store with racks of silly hats",
      "a photo booth with a curtain and four frames",
      "a fairground carousel at dusk",
      "a graffiti alley with a boombox and chalk",
      "a festival crowd at sunset with confetti cannons and hands in the air",
      "a concert barrier with lights and a roaring stage",
      "a street party with a brass band and flying streamers",
      "a stadium stand with flags, face paint and chanting",
      "a rooftop pool party with neon floats and a DJ",
      "a bonfire night on the beach with fire spinners"
    ],
    "poses": [
      "both whooping, arms up, mid-celebration",
      "both doubled over laughing, hands on their knees",
      "both high-fiving, grinning wildly",
      "both pulling ridiculous faces, eyes wide",
      "both leaping up in triumph, fists in the air",
      "both singing at the top of their lungs, hair flying",
      "both leaning out into the wind, whooping",
      "both laughing, snacks in hand",
      "both pointing at something wonderful, mouths open",
      "both dancing wildly, music blasting",
      "both screaming with joy, arms up",
      "both bouncing sky-high, hair flying",
      "both mid-air, whooping",
      "both gripping tight, wide-eyed, grinning",
      "both crouching low, grinning, ready to go",
      "both raising glasses, mouths open mid-cheer",
      "both mid-toast, eyes bright",
      "both laughing so hard they can't stand",
      "both dancing, mid-spin",
      "both leaning back, belly-laughing",
      "both pulling faces, mugging for the camera",
      "both squeezing close, pulling faces",
      "both spinning round, arms wide",
      "both eating, delighted, mouths full",
      "both dancing to the music, grinning",
      "both on each other's shoulders, hands in the air",
      "both belting along, arms around the crowd",
      "both waving flags, faces painted, roaring",
      "both jumping in time, hair flying",
      "both dancing, sparks and confetti flying"
    ],
    "looks": [
      "retro bowling shirts and sneakers each",
      "cosy hoodies and joggers each",
      "vintage band tees and jeans each",
      "oversized jumpers and bright socks each",
      "denim jackets and retro sunglasses each",
      "tie-dye tees and cut-off shorts each",
      "flannel shirts and beanies each",
      "windbreakers and bucket hats each",
      "racing jackets and trainers each",
      "bright sports gear and headbands each",
      "swimwear and goggles each",
      "hoodies and sneakers, ready for anything each",
      "party shirts and bright dresses each",
      "smart-casual with a statement piece each",
      "glittery tops and denim each",
      "knitwear and good jeans each",
      "thrifted jackets and mismatched colours each",
      "streetwear and chunky trainers each",
      "vintage dresses and leather jackets each",
      "bright puffers and beanies each",
      "festival outfits and glitter each",
      "team shirts and face paint each",
      "tie-dye and bucket hats each",
      "swimwear and bright shirts each"
    ],
    "promptSuffix": "Colour grade: warm, bright and candid: the energy of friends having the time of their lives.",
    "affinities": {
      "chaos vs. comfort": {
        "locs": [
          "a festival crowd at sunset with confetti cannons and hands in the air",
          "a concert barrier with lights and a roaring stage",
          "a street party with a brass band and flying streamers"
        ],
        "poses": [
          "both on each other's shoulders, hands in the air",
          "both belting along, arms around the crowd",
          "both waving flags, faces painted, roaring"
        ],
        "looks": [
          "festival outfits and glitter each",
          "team shirts and face paint each",
          "tie-dye and bucket hats each"
        ]
      },
      "karaoke vs. quiet": {
        "locs": [
          "a neon karaoke room with a glowing screen and tambourines",
          "a living room game night with board games and snacks everywhere",
          "a bowling alley with glowing lanes and a messy scoreboard"
        ],
        "poses": [
          "both whooping, arms up, mid-celebration",
          "both doubled over laughing, hands on their knees",
          "both high-fiving, grinning wildly"
        ],
        "looks": [
          "retro bowling shirts and sneakers each",
          "cosy hoodies and joggers each",
          "vintage band tees and jeans each"
        ]
      },
      "snack vs. feast": {
        "locs": [
          "a house party with fairy lights and a crowded kitchen",
          "a rooftop birthday with balloons and a cake",
          "a long dinner table with candles, wine and too many dishes"
        ],
        "poses": [
          "both raising glasses, mouths open mid-cheer",
          "both mid-toast, eyes bright",
          "both laughing so hard they can't stand"
        ],
        "looks": [
          "party shirts and bright dresses each",
          "smart-casual with a statement piece each",
          "glittery tops and denim each"
        ]
      },
      "group chat vs. face to face": {
        "locs": [
          "an arcade with air hockey and claw machines",
          "a pub quiz table with a chalkboard and pints",
          "a pizza-night kitchen with flour everywhere"
        ],
        "poses": [
          "both doubled over laughing, hands on their knees",
          "both high-fiving, grinning wildly",
          "both pulling ridiculous faces, eyes wide"
        ],
        "looks": [
          "cosy hoodies and joggers each",
          "vintage band tees and jeans each",
          "oversized jumpers and bright socks each"
        ]
      },
      "plan vs. spontaneity": {
        "locs": [
          "a battered camper van at a lookout with the doors flung open",
          "a convertible on an open road with the radio blaring",
          "a petrol station snack run at midnight"
        ],
        "poses": [
          "both singing at the top of their lungs, hair flying",
          "both leaning out into the wind, whooping",
          "both laughing, snacks in hand"
        ],
        "looks": [
          "denim jackets and retro sunglasses each",
          "tie-dye tees and cut-off shorts each",
          "flannel shirts and beanies each"
        ]
      },
      "ride vs. rest": {
        "locs": [
          "a desert roadside with a picnic table and a cooler",
          "a ferry deck with wind in the hair and bags of crisps",
          "a mountain pass viewpoint with a thermos and a map"
        ],
        "poses": [
          "both leaning out into the wind, whooping",
          "both laughing, snacks in hand",
          "both pointing at something wonderful, mouths open"
        ],
        "looks": [
          "tie-dye tees and cut-off shorts each",
          "flannel shirts and beanies each",
          "windbreakers and bucket hats each"
        ]
      },
      "drop vs. dive": {
        "locs": [
          "a stadium stand with flags, face paint and chanting",
          "a rooftop pool party with neon floats and a DJ",
          "a bonfire night on the beach with fire spinners"
        ],
        "poses": [
          "both belting along, arms around the crowd",
          "both waving flags, faces painted, roaring",
          "both jumping in time, hair flying"
        ],
        "looks": [
          "team shirts and face paint each",
          "tie-dye and bucket hats each",
          "swimwear and bright shirts each"
        ]
      },
      "bonfire vs. blanket": {
        "locs": [
          "a go-kart track with tyre walls and a chequered flag",
          "a trampoline park mid-air with foam pits",
          "a water park slide launching into a splash"
        ],
        "poses": [
          "both screaming with joy, arms up",
          "both bouncing sky-high, hair flying",
          "both mid-air, whooping"
        ],
        "looks": [
          "racing jackets and trainers each",
          "bright sports gear and headbands each",
          "swimwear and goggles each"
        ]
      },
      "cheer vs. chill": {
        "locs": [
          "a dinner-party hallway with coats piled everywhere",
          "a picnic in the park with a speaker and bunting",
          "a cosy pub corner with a fire and a basket of chips"
        ],
        "poses": [
          "both mid-toast, eyes bright",
          "both laughing so hard they can't stand",
          "both dancing, mid-spin"
        ],
        "looks": [
          "smart-casual with a statement piece each",
          "glittery tops and denim each",
          "knitwear and good jeans each"
        ]
      },
      "good vibes vs. great stories": {
        "locs": [
          "a rooftop with a skyline view and takeaway boxes",
          "a street food market with steam and string lights",
          "a thrift store with racks of silly hats"
        ],
        "poses": [
          "both pulling faces, mugging for the camera",
          "both squeezing close, pulling faces",
          "both spinning round, arms wide"
        ],
        "looks": [
          "thrifted jackets and mismatched colours each",
          "streetwear and chunky trainers each",
          "vintage dresses and leather jackets each"
        ]
      },
      "playlist vs. silence": {
        "locs": [
          "a neon karaoke room with a glowing screen and tambourines",
          "a living room game night with board games and snacks everywhere",
          "a bowling alley with glowing lanes and a messy scoreboard"
        ],
        "poses": [
          "both high-fiving, grinning wildly",
          "both pulling ridiculous faces, eyes wide",
          "both leaping up in triumph, fists in the air"
        ],
        "looks": [
          "vintage band tees and jeans each",
          "oversized jumpers and bright socks each",
          "retro bowling shirts and sneakers each"
        ]
      },
      "road vs. roof": {
        "locs": [
          "a battered camper van at a lookout with the doors flung open",
          "a convertible on an open road with the radio blaring",
          "a petrol station snack run at midnight"
        ],
        "poses": [
          "both laughing, snacks in hand",
          "both pointing at something wonderful, mouths open",
          "both dancing wildly, music blasting"
        ],
        "looks": [
          "flannel shirts and beanies each",
          "windbreakers and bucket hats each",
          "denim jackets and retro sunglasses each"
        ]
      },
      "mess vs. memory": {
        "locs": [
          "a house party with fairy lights and a crowded kitchen",
          "a rooftop birthday with balloons and a cake",
          "a long dinner table with candles, wine and too many dishes"
        ],
        "poses": [
          "both laughing so hard they can't stand",
          "both dancing, mid-spin",
          "both leaning back, belly-laughing"
        ],
        "looks": [
          "glittery tops and denim each",
          "knitwear and good jeans each",
          "party shirts and bright dresses each"
        ]
      },
      "one more round vs. one more song": {
        "locs": [
          "an arcade with air hockey and claw machines",
          "a pub quiz table with a chalkboard and pints",
          "a pizza-night kitchen with flour everywhere"
        ],
        "poses": [
          "both pulling ridiculous faces, eyes wide",
          "both leaping up in triumph, fists in the air",
          "both whooping, arms up, mid-celebration"
        ],
        "looks": [
          "oversized jumpers and bright socks each",
          "retro bowling shirts and sneakers each",
          "cosy hoodies and joggers each"
        ]
      },
      "laughs vs. leftovers": {
        "locs": [
          "a zipline platform above a green canyon",
          "a roller coaster front row at the top of the drop",
          "a laser-tag arena of fog and neon"
        ],
        "poses": [
          "both bouncing sky-high, hair flying",
          "both mid-air, whooping",
          "both gripping tight, wide-eyed, grinning"
        ],
        "looks": [
          "bright sports gear and headbands each",
          "swimwear and goggles each",
          "hoodies and sneakers, ready for anything each"
        ]
      },
      "bestie vs. buddy": {
        "locs": [
          "a photo booth with a curtain and four frames",
          "a fairground carousel at dusk",
          "a graffiti alley with a boombox and chalk"
        ],
        "poses": [
          "both squeezing close, pulling faces",
          "both spinning round, arms wide",
          "both eating, delighted, mouths full"
        ],
        "looks": [
          "streetwear and chunky trainers each",
          "vintage dresses and leather jackets each",
          "bright puffers and beanies each"
        ]
      },
      "front row vs. back row": {
        "locs": [
          "a festival crowd at sunset with confetti cannons and hands in the air",
          "a concert barrier with lights and a roaring stage",
          "a street party with a brass band and flying streamers"
        ],
        "poses": [
          "both waving flags, faces painted, roaring",
          "both jumping in time, hair flying",
          "both dancing, sparks and confetti flying"
        ],
        "looks": [
          "tie-dye and bucket hats each",
          "swimwear and bright shirts each",
          "festival outfits and glitter each"
        ]
      },
      "inside joke vs. outside adventure": {
        "locs": [
          "a rooftop with a skyline view and takeaway boxes",
          "a street food market with steam and string lights",
          "a thrift store with racks of silly hats"
        ],
        "poses": [
          "both spinning round, arms wide",
          "both eating, delighted, mouths full",
          "both dancing to the music, grinning"
        ],
        "looks": [
          "vintage dresses and leather jackets each",
          "bright puffers and beanies each",
          "thrifted jackets and mismatched colours each"
        ]
      },
      "speed vs. splash": {
        "locs": [
          "a go-kart track with tyre walls and a chequered flag",
          "a trampoline park mid-air with foam pits",
          "a water park slide launching into a splash"
        ],
        "poses": [
          "both mid-air, whooping",
          "both gripping tight, wide-eyed, grinning",
          "both crouching low, grinning, ready to go"
        ],
        "looks": [
          "swimwear and goggles each",
          "hoodies and sneakers, ready for anything each",
          "racing jackets and trainers each"
        ]
      },
      "pizza vs. pancakes": {
        "locs": [
          "a dinner-party hallway with coats piled everywhere",
          "a picnic in the park with a speaker and bunting",
          "a cosy pub corner with a fire and a basket of chips"
        ],
        "poses": [
          "both dancing, mid-spin",
          "both leaning back, belly-laughing",
          "both raising glasses, mouths open mid-cheer"
        ],
        "looks": [
          "knitwear and good jeans each",
          "party shirts and bright dresses each",
          "smart-casual with a statement piece each"
        ]
      }
    }
  },
  {
    "id": "gold",
    "name": "THE GOLD",
    "sub": "Blasé Opulence & Morning-After Luxury",
    "color": "#c8a800",
    "tensions": [
      "excess vs. ease",
      "champagne vs. cereal",
      "diamonds vs. denim",
      "ritz vs. rumpled",
      "gold vs. glitter",
      "caviar vs. crisps",
      "penthouse vs. pyjamas",
      "couture vs. comfy",
      "blasé vs. bold",
      "party vs. afterparty",
      "dawn vs. do-not-disturb",
      "spoiled vs. delighted",
      "oysters vs. omelette",
      "jet vs. jammies",
      "sparkle vs. sprawl",
      "chic vs. chaos",
      "silk vs. sweatpants",
      "gilded vs. giggling",
      "heirloom vs. hoodie",
      "more vs. more please"
    ],
    "affinities": {
      "excess vs. ease": {
        "locs": [
          "private yacht sundeck at dawn, deflated balloons and empty flutes",
          "yacht saloon after the party, canapés and confetti underfoot",
          "yacht back deck with a jacuzzi and floating champagne bottles"
        ],
        "poses": [
          "both sprawled on the deck, a bottle within reach",
          "both squinting at the sunrise, hair wild, grinning",
          "one asleep on a lounger with a flute still in hand, the other laughing and taking a photo"
        ],
        "looks": [
          "tuxedo shirt half unbuttoned and a loosened bow tie each",
          "last night's evening dress under a rumpled blazer each",
          "silk robe, sunglasses and gold jewellery each"
        ]
      },
      "champagne vs. cereal": {
        "locs": [
          "a huge hotel bed with a lobster dinner on a silver tray",
          "a penthouse bed covered in room service and champagne",
          "a suite's marble bathtub with a bottle on the edge"
        ],
        "poses": [
          "both propped on the pillows, cracking open claws, laughing",
          "one feeding the other a forkful, both a complete mess",
          "both lounging, a tray across their knees, utterly unbothered"
        ],
        "looks": [
          "silk pyjamas and a diamond necklace each",
          "terry robe over swimwear, sunglasses on each",
          "silk slip dress and an oversized cardigan each"
        ]
      },
      "diamonds vs. denim": {
        "locs": [
          "a penthouse living room after the party, a toppled ice bucket",
          "a mansion staircase with a trail of shoes and a tuxedo jacket",
          "a sunken lounge of cushions and half-eaten desserts"
        ],
        "poses": [
          "both slumped on the sofa, shoes off, mid-yawn",
          "both raiding the fridge, grinning",
          "both perched on the stairs, laughing at nothing"
        ],
        "looks": [
          "tuxedo trousers and an untucked white shirt each",
          "sequin gown with bare feet and a man's coat each",
          "evening wear worn like pyjamas each"
        ]
      },
      "ritz vs. rumpled": {
        "locs": [
          "an infinity pool with a floating champagne bar",
          "a villa terrace with a half-eaten brunch spread",
          "a hot tub strung with fairy lights and a bottle in a bucket"
        ],
        "poses": [
          "both floating on inflatables, champagne held high",
          "both sprawled on loungers, arms flung wide",
          "both cannonballing in, mid-air, shrieking with joy"
        ],
        "looks": [
          "tennis whites and a diamond bracelet each",
          "linen shirt and silk shorts with gold chains each",
          "sundress and oversized sunglasses each"
        ]
      },
      "gold vs. glitter": {
        "locs": [
          "a private jet cabin with a caviar spread",
          "a convertible parked on a clifftop road, champagne in the cup holders",
          "a helicopter pad at sunrise"
        ],
        "poses": [
          "both with their shoes off, feet up, a caviar tin open on a knee",
          "both leaning out of the car, hair flying, laughing at the road",
          "both stepping off the jet, rumpled and unbothered, sunglasses on"
        ],
        "looks": [
          "cashmere tracksuit and oversized sunglasses each",
          "rolled-up trousers, loafers without socks and a gold chain each",
          "silk scarf, trench coat and big sunglasses each"
        ]
      },
      "caviar vs. crisps": {
        "locs": [
          "a casino lounge at 5am, chips scattered and a loosened bow tie",
          "a rooftop bar at closing time, glasses abandoned",
          "a boutique after hours, trying on everything with champagne"
        ],
        "poses": [
          "both slumped in the booth, eyes half closed, grinning",
          "both barefoot, shoes in hand, arm in arm",
          "both trying on hats, champagne in hand, giggling"
        ],
        "looks": [
          "last night's black tie, a little wrecked each",
          "sequin dress and a borrowed leather jacket each",
          "velvet blazer with the shirt open each"
        ]
      },
      "penthouse vs. pyjamas": {
        "locs": [
          "a tender speeding to shore at sunrise, glitter still on their skin",
          "yacht galley at 4am, raiding the lobster tails",
          "yacht bow at golden hour, towels and sunglasses strewn about"
        ],
        "poses": [
          "both squinting at the sunrise, hair wild, grinning",
          "one asleep on a lounger with a flute still in hand, the other laughing and taking a photo",
          "both dangling their feet off the edge, a bottle open beside them, mid-laugh"
        ],
        "looks": [
          "last night's evening dress under a rumpled blazer each",
          "silk robe, sunglasses and gold jewellery each",
          "linen shirt open to the chest and a gold watch each"
        ]
      },
      "couture vs. comfy": {
        "locs": [
          "a hotel balcony laid for a breakfast of caviar on toast",
          "a four-poster bed with rumpled silk sheets and a tray of oysters",
          "a hotel corridor with a trolley of abandoned champagne bottles"
        ],
        "poses": [
          "one feeding the other a forkful, both a complete mess",
          "both lounging, a tray across their knees, utterly unbothered",
          "both in the bath with champagne on the edge, bubbles up to their chins"
        ],
        "looks": [
          "terry robe over swimwear, sunglasses on each",
          "silk slip dress and an oversized cardigan each",
          "cashmere loungewear and pearls each"
        ]
      },
      "blasé vs. bold": {
        "locs": [
          "a billiard room at dawn, the table covered in glasses",
          "a library with a chandelier and a pizza box on the antique desk",
          "a ballroom emptied of guests, serving trays still full"
        ],
        "poses": [
          "both raiding the fridge, grinning",
          "both perched on the stairs, laughing at nothing",
          "both with their feet up, eating cereal from the box"
        ],
        "looks": [
          "sequin gown with bare feet and a man's coat each",
          "evening wear worn like pyjamas each",
          "designer tracksuit and pearls each"
        ]
      },
      "party vs. afterparty": {
        "locs": [
          "a cabana with sunhats, tennis whites and an upturned bottle",
          "a Riviera lawn with croquet mallets and a toppled champagne tower",
          "a tennis bench with champagne instead of water"
        ],
        "poses": [
          "both sprawled on loungers, arms flung wide",
          "both cannonballing in, mid-air, shrieking with joy",
          "both eating a late brunch, hair wild, wonderfully unbothered"
        ],
        "looks": [
          "linen shirt and silk shorts with gold chains each",
          "sundress and oversized sunglasses each",
          "terry robe and bold sunglasses each"
        ]
      },
      "dawn vs. do-not-disturb": {
        "locs": [
          "a first-class lounge with a silver trolley of snacks",
          "the open boot of a vintage car laid out as a picnic",
          "a speedboat's seats strewn with designer bags"
        ],
        "poses": [
          "both leaning out of the car, hair flying, laughing at the road",
          "both stepping off the jet, rumpled and unbothered, sunglasses on",
          "both eating lobster from the boot of a vintage car, napkins tucked in"
        ],
        "looks": [
          "rolled-up trousers, loafers without socks and a gold chain each",
          "silk scarf, trench coat and big sunglasses each",
          "designer jeans and a silk shirt each"
        ]
      },
      "spoiled vs. delighted": {
        "locs": [
          "an opera box with feet on the rail and chocolates",
          "a gallery after-party on the floor",
          "a nightclub booth at dawn, sparklers burnt out"
        ],
        "poses": [
          "both barefoot, shoes in hand, arm in arm",
          "both trying on hats, champagne in hand, giggling",
          "both with their feet on the rail, eating chocolates, unbothered"
        ],
        "looks": [
          "sequin dress and a borrowed leather jacket each",
          "velvet blazer with the shirt open each",
          "silk shirt, tuxedo trousers and bare feet each"
        ]
      },
      "oysters vs. omelette": {
        "locs": [
          "a swim platform with feet dangling in the sea and a bottle of champagne",
          "private yacht sundeck at dawn, deflated balloons and empty flutes",
          "yacht saloon after the party, canapés and confetti underfoot"
        ],
        "poses": [
          "one asleep on a lounger with a flute still in hand, the other laughing and taking a photo",
          "both dangling their feet off the edge, a bottle open beside them, mid-laugh",
          "both slumped in deck chairs, out of energy and smiling"
        ],
        "looks": [
          "silk robe, sunglasses and gold jewellery each",
          "linen shirt open to the chest and a gold watch each",
          "tuxedo shirt half unbuttoned and a loosened bow tie each"
        ]
      },
      "jet vs. jammies": {
        "locs": [
          "a private jet bedroom with croissants and sunglasses",
          "a huge hotel bed with a lobster dinner on a silver tray",
          "a penthouse bed covered in room service and champagne"
        ],
        "poses": [
          "both lounging, a tray across their knees, utterly unbothered",
          "both in the bath with champagne on the edge, bubbles up to their chins",
          "both sprawled in wicker chairs, hair a mess, sipping coffee"
        ],
        "looks": [
          "silk slip dress and an oversized cardigan each",
          "cashmere loungewear and pearls each",
          "silk pyjamas and a diamond necklace each"
        ]
      },
      "sparkle vs. sprawl": {
        "locs": [
          "a kitchen island strewn with caviar tins and a box of cereal",
          "a penthouse living room after the party, a toppled ice bucket",
          "a mansion staircase with a trail of shoes and a tuxedo jacket"
        ],
        "poses": [
          "both perched on the stairs, laughing at nothing",
          "both with their feet up, eating cereal from the box",
          "both sitting on the floor against the sofa, half asleep and happy"
        ],
        "looks": [
          "evening wear worn like pyjamas each",
          "designer tracksuit and pearls each",
          "tuxedo trousers and an untucked white shirt each"
        ]
      },
      "chic vs. chaos": {
        "locs": [
          "an infinity pool with a floating champagne bar",
          "a villa terrace with a half-eaten brunch spread",
          "a hot tub strung with fairy lights and a bottle in a bucket"
        ],
        "poses": [
          "both cannonballing in, mid-air, shrieking with joy",
          "both eating a late brunch, hair wild, wonderfully unbothered",
          "both lying on the grass among the mallets, laughing at the sky"
        ],
        "looks": [
          "sundress and oversized sunglasses each",
          "terry robe and bold sunglasses each",
          "tennis whites and a diamond bracelet each"
        ]
      },
      "silk vs. sweatpants": {
        "locs": [
          "a private jet cabin with a caviar spread",
          "a convertible parked on a clifftop road, champagne in the cup holders",
          "a helicopter pad at sunrise"
        ],
        "poses": [
          "both stepping off the jet, rumpled and unbothered, sunglasses on",
          "both eating lobster from the boot of a vintage car, napkins tucked in",
          "both lounging in the leather seats, arms behind their heads"
        ],
        "looks": [
          "silk scarf, trench coat and big sunglasses each",
          "designer jeans and a silk shirt each",
          "cashmere tracksuit and oversized sunglasses each"
        ]
      },
      "gilded vs. giggling": {
        "locs": [
          "a casino lounge at 5am, chips scattered and a loosened bow tie",
          "a rooftop bar at closing time, glasses abandoned",
          "a boutique after hours, trying on everything with champagne"
        ],
        "poses": [
          "both trying on hats, champagne in hand, giggling",
          "both with their feet on the rail, eating chocolates, unbothered",
          "both dancing slowly in an empty room, one shoe on, one off"
        ],
        "looks": [
          "velvet blazer with the shirt open each",
          "silk shirt, tuxedo trousers and bare feet each",
          "last night's black tie, a little wrecked each"
        ]
      },
      "heirloom vs. hoodie": {
        "locs": [
          "yacht back deck with a jacuzzi and floating champagne bottles",
          "a tender speeding to shore at sunrise, glitter still on their skin",
          "yacht galley at 4am, raiding the lobster tails"
        ],
        "poses": [
          "both dangling their feet off the edge, a bottle open beside them, mid-laugh",
          "both slumped in deck chairs, out of energy and smiling",
          "both sprawled on the deck, a bottle within reach"
        ],
        "looks": [
          "linen shirt open to the chest and a gold watch each",
          "tuxedo shirt half unbuttoned and a loosened bow tie each",
          "last night's evening dress under a rumpled blazer each"
        ]
      },
      "more vs. more please": {
        "locs": [
          "a suite's marble bathtub with a bottle on the edge",
          "a hotel balcony laid for a breakfast of caviar on toast",
          "a four-poster bed with rumpled silk sheets and a tray of oysters"
        ],
        "poses": [
          "both in the bath with champagne on the edge, bubbles up to their chins",
          "both sprawled in wicker chairs, hair a mess, sipping coffee",
          "both propped on the pillows, cracking open claws, laughing"
        ],
        "looks": [
          "cashmere loungewear and pearls each",
          "silk pyjamas and a diamond necklace each",
          "terry robe over swimwear, sunglasses on each"
        ]
      }
    },
    "locs": [
      "private yacht sundeck at dawn, deflated balloons and empty flutes",
      "yacht saloon after the party, canapés and confetti underfoot",
      "yacht back deck with a jacuzzi and floating champagne bottles",
      "a tender speeding to shore at sunrise, glitter still on their skin",
      "yacht galley at 4am, raiding the lobster tails",
      "yacht bow at golden hour, towels and sunglasses strewn about",
      "a swim platform with feet dangling in the sea and a bottle of champagne",
      "a huge hotel bed with a lobster dinner on a silver tray",
      "a penthouse bed covered in room service and champagne",
      "a suite's marble bathtub with a bottle on the edge",
      "a hotel balcony laid for a breakfast of caviar on toast",
      "a four-poster bed with rumpled silk sheets and a tray of oysters",
      "a hotel corridor with a trolley of abandoned champagne bottles",
      "a private jet bedroom with croissants and sunglasses",
      "a penthouse living room after the party, a toppled ice bucket",
      "a mansion staircase with a trail of shoes and a tuxedo jacket",
      "a sunken lounge of cushions and half-eaten desserts",
      "a billiard room at dawn, the table covered in glasses",
      "a library with a chandelier and a pizza box on the antique desk",
      "a ballroom emptied of guests, serving trays still full",
      "a kitchen island strewn with caviar tins and a box of cereal",
      "an infinity pool with a floating champagne bar",
      "a villa terrace with a half-eaten brunch spread",
      "a hot tub strung with fairy lights and a bottle in a bucket",
      "a cabana with sunhats, tennis whites and an upturned bottle",
      "a Riviera lawn with croquet mallets and a toppled champagne tower",
      "a tennis bench with champagne instead of water",
      "a private jet cabin with a caviar spread",
      "a convertible parked on a clifftop road, champagne in the cup holders",
      "a helicopter pad at sunrise",
      "a first-class lounge with a silver trolley of snacks",
      "the open boot of a vintage car laid out as a picnic",
      "a speedboat's seats strewn with designer bags",
      "a casino lounge at 5am, chips scattered and a loosened bow tie",
      "a rooftop bar at closing time, glasses abandoned",
      "a boutique after hours, trying on everything with champagne",
      "an opera box with feet on the rail and chocolates",
      "a gallery after-party on the floor",
      "a nightclub booth at dawn, sparklers burnt out"
    ],
    "poses": [
      "both sprawled on the deck, a bottle within reach",
      "both squinting at the sunrise, hair wild, grinning",
      "one asleep on a lounger with a flute still in hand, the other laughing and taking a photo",
      "both dangling their feet off the edge, a bottle open beside them, mid-laugh",
      "both slumped in deck chairs, out of energy and smiling",
      "both propped on the pillows, cracking open claws, laughing",
      "one feeding the other a forkful, both a complete mess",
      "both lounging, a tray across their knees, utterly unbothered",
      "both in the bath with champagne on the edge, bubbles up to their chins",
      "both sprawled in wicker chairs, hair a mess, sipping coffee",
      "both slumped on the sofa, shoes off, mid-yawn",
      "both raiding the fridge, grinning",
      "both perched on the stairs, laughing at nothing",
      "both with their feet up, eating cereal from the box",
      "both sitting on the floor against the sofa, half asleep and happy",
      "both floating on inflatables, champagne held high",
      "both sprawled on loungers, arms flung wide",
      "both cannonballing in, mid-air, shrieking with joy",
      "both eating a late brunch, hair wild, wonderfully unbothered",
      "both lying on the grass among the mallets, laughing at the sky",
      "both with their shoes off, feet up, a caviar tin open on a knee",
      "both leaning out of the car, hair flying, laughing at the road",
      "both stepping off the jet, rumpled and unbothered, sunglasses on",
      "both eating lobster from the boot of a vintage car, napkins tucked in",
      "both lounging in the leather seats, arms behind their heads",
      "both slumped in the booth, eyes half closed, grinning",
      "both barefoot, shoes in hand, arm in arm",
      "both trying on hats, champagne in hand, giggling",
      "both with their feet on the rail, eating chocolates, unbothered",
      "both dancing slowly in an empty room, one shoe on, one off"
    ],
    "looks": [
      "tuxedo shirt half unbuttoned and a loosened bow tie each",
      "last night's evening dress under a rumpled blazer each",
      "silk robe, sunglasses and gold jewellery each",
      "linen shirt open to the chest and a gold watch each",
      "silk pyjamas and a diamond necklace each",
      "terry robe over swimwear, sunglasses on each",
      "silk slip dress and an oversized cardigan each",
      "cashmere loungewear and pearls each",
      "tuxedo trousers and an untucked white shirt each",
      "sequin gown with bare feet and a man's coat each",
      "evening wear worn like pyjamas each",
      "designer tracksuit and pearls each",
      "tennis whites and a diamond bracelet each",
      "linen shirt and silk shorts with gold chains each",
      "sundress and oversized sunglasses each",
      "terry robe and bold sunglasses each",
      "cashmere tracksuit and oversized sunglasses each",
      "rolled-up trousers, loafers without socks and a gold chain each",
      "silk scarf, trench coat and big sunglasses each",
      "designer jeans and a silk shirt each",
      "last night's black tie, a little wrecked each",
      "sequin dress and a borrowed leather jacket each",
      "velvet blazer with the shirt open each",
      "silk shirt, tuxedo trousers and bare feet each"
    ],
    "promptSuffix": "Colour grade: warm golden light and sun-washed luxury, candid and lived-in, nothing staged."
  },
  {
    "id": "art",
    "name": "THE ART",
    "sub": "Masters, Movements & Visual Language",
    "color": "#7a5c2e",
    "tensions": [
      "Rembrandt",
      "Caravaggio",
      "Velázquez",
      "Chagall",
      "Vermeer",
      "Rubens",
      "Van Gogh",
      "Klimt",
      "Picasso",
      "Matisse",
      "Modigliani",
      "Gauguin",
      "Toulouse-Lautrec",
      "Hopper",
      "Kusama",
      "Warhol",
      "Lichtenstein",
      "Banksy",
      "Mucha",
      "caricature",
      "Monet",
      "Frida Kahlo",
      "Dalí",
      "Magritte",
      "Hokusai",
      "Basquiat",
      "Keith Haring",
      "Tamara de Lempicka",
      "Leonardo",
      "Renoir",
      "Studio Ghibli",
      "Byzantine mosaic",
      "Pre-Raphaelites",
      "Norman Rockwell",
      "Hergé"
    ],
    "affinities": {
      "Rembrandt": {
        "locs": [
          "a dark candlelit interior with a deep brown ground",
          "a grand biblical scene with figures emerging from darkness",
          "a bare winter landscape under a cold grey Dutch sky"
        ],
        "poses": [
          "both close together in an intimate three-quarter portrait",
          "both mid dramatic gesture caught in a shaft of light",
          "both small figures walking a frozen path"
        ],
        "looks": [
          "dark velvet doublet with a white lace collar each",
          "simple linen working dress and cap each",
          "loose draped cloth and a gold chain each"
        ]
      },
      "Caravaggio": {
        "locs": [
          "a stone-floored room lit by a single candle",
          "a sunlit yard with deep diagonal shadows",
          "a tavern table in dramatic low light"
        ],
        "poses": [
          "both emerging from the darkness lit from one side",
          "both reaching mid-gesture hands in the light",
          "both caught mid-action at the table"
        ],
        "looks": [
          "rough linen shirt and loose cloth each",
          "16th century Roman dress with billowing sleeves each",
          "draped red cloth and plain tunic each"
        ]
      },
      "Velázquez": {
        "locs": [
          "a grand Spanish court room receding into shadow",
          "a working kitchen with one bright window",
          "airy Spanish countryside under a pale sky"
        ],
        "poses": [
          "both formal and dignified in a full-length court portrait",
          "both busy at kitchen work caught naturally",
          "both relaxed in hunting poses outdoors"
        ],
        "looks": [
          "black Habsburg court dress with a white ruff each",
          "plain working clothes and apron each",
          "hunting coat and boots each"
        ]
      },
      "Chagall": {
        "locs": [
          "a night sky over a little village of tilted rooftops",
          "a garden of enormous bouquets and a glowing moon",
          "a violinist's rooftop above the clouds"
        ],
        "poses": [
          "both floating above the rooftops, wrapped around each other",
          "one flying, the other holding the other's hand like a kite string",
          "both dancing in the air beside a giant bouquet"
        ],
        "looks": [
          "flowing blue and red clothes each",
          "embroidered folk dress and waistcoat each",
          "bridal veil and dark suit floating behind each"
        ]
      },
      "Vermeer": {
        "locs": [
          "a tiled-floor Dutch room lit by a left-hand window",
          "a quiet corner with a map on the wall and a table",
          "a window over a canal with the room in soft shadow"
        ],
        "poses": [
          "both absorbed in a quiet task lit from the window",
          "one reading a letter other glancing over",
          "both seated at the window looking out"
        ],
        "looks": [
          "yellow jacket and blue skirt each",
          "white linen cap and simple dress each",
          "dark merchant coat and white collar each"
        ]
      },
      "Rubens": {
        "locs": [
          "a mythological landscape under a stormy golden sky",
          "a hunt with galloping horses",
          "an allegorical interior hung with rich drapery"
        ],
        "poses": [
          "both in dynamic mid-movement poses wrapped in cloth",
          "both riding hard in the hunt",
          "both embracing amid swirling drapery"
        ],
        "looks": [
          "flowing silk and velvet in deep reds each",
          "riding coat and plumed hat each",
          "classical draped robes each"
        ]
      },
      "Van Gogh": {
        "locs": [
          "a wheat field under a swirling sky at noon",
          "a night café lit by yellow gaslight",
          "a small bedroom of tilted flat colour walls"
        ],
        "poses": [
          "both standing close as the swirling field spins around them, wide-eyed",
          "both at a café table under yellow light",
          "both seated on the narrow bed"
        ],
        "looks": [
          "straw hat and blue work clothes each",
          "rough jacket and cap each",
          "plain shirt and waistcoat each"
        ]
      },
      "Klimt": {
        "locs": [
          "a gold ornamental background of swirling patterns",
          "a flat golden tree of life with scrolling branches",
          "a patterned Viennese interior of gold and mosaic"
        ],
        "poses": [
          "both locked in a tender embrace wrapped in robes",
          "one standing tall other leaning close in a tall vertical composition",
          "both small against the swirling golden tree"
        ],
        "looks": [
          "gold patterned robes with geometric mosaic motifs each",
          "long ornamental gown and patterned coat each",
          "Vienna Secession dress with gold detail each"
        ]
      },
      "Picasso": {
        "locs": [
          "an ochre and grey interior of fractured planes",
          "a sparse blue-toned room with a guitar and a window",
          "a warm terracotta circus ring in soft light"
        ],
        "poses": [
          "both shown front and profile at once, faces split",
          "both close together, one strumming a guitar",
          "both tender as travelling acrobats"
        ],
        "looks": [
          "geometric fractured clothes in angular shapes each",
          "soft blue clothes with a striped scarf each",
          "soft harlequin acrobat costume each"
        ]
      },
      "Matisse": {
        "locs": [
          "an interior of clashing patterned fabrics and wallpaper",
          "an open blue sky with dancing figures",
          "abstract cut-paper shapes in bright flat colour"
        ],
        "poses": [
          "both reclining among cushions in flat colour",
          "both dancing hand in hand mid-movement",
          "both reduced to bold simple silhouettes"
        ],
        "looks": [
          "patterned robe in bold flat colour each",
          "simple draped cloth each",
          "plain silhouettes in vivid colour each"
        ]
      },
      "Modigliani": {
        "locs": [
          "a warm ochre wall of a Paris studio",
          "a plain warm ground behind a reclining figure",
          "a bare room with one chair in warm earth tones"
        ],
        "poses": [
          "both with long necks and tilted heads side by side",
          "one reclining on cushions, the other perched beside, watching",
          "both facing each other close, oval faces"
        ],
        "looks": [
          "open-collared simple shirt each",
          "soft draped cloth in muted tones each",
          "1910s Parisian jacket and dress each"
        ]
      },
      "Gauguin": {
        "locs": [
          "a lush tropical clearing in flat bold colour",
          "a hut interior with a woven mat floor",
          "a Brittany village green in flat colour"
        ],
        "poses": [
          "both seated frontal and still amid tropical colour",
          "both sharing a mat on the floor",
          "both standing outlined against flat green"
        ],
        "looks": [
          "bright wrapped cloth sarong each",
          "simple cotton dress and shirt each",
          "Breton traditional dress and cap each"
        ]
      },
      "Toulouse-Lautrec": {
        "locs": [
          "a cabaret stage with a red glow and a dancing crowd",
          "a cluttered intimate backstage dressing room",
          "a lamplit café table at night"
        ],
        "poses": [
          "both mid-dance in a flat graphic silhouette",
          "both seated at a dressing table, intimate",
          "both leaning at a café table watching the room"
        ],
        "looks": [
          "can-can dress with frilly petticoats each",
          "loose dressing gown each",
          "1890s Parisian bourgeois dress and coat each"
        ]
      },
      "Hopper": {
        "locs": [
          "a late-night diner with a glaring fluorescent glow",
          "a sunlit bedroom with a bare window",
          "a white clapboard house under harsh sunlight"
        ],
        "poses": [
          "both at the counter, sharing a slice of pie, smiling",
          "one seated by the window, the other leaning close with two cups of coffee",
          "both on the porch, feet up, sunlit and easy"
        ],
        "looks": [
          "1940s working coat and hat each",
          "simple 1940s dress and cardigan each",
          "1930s casual jacket and slacks each"
        ]
      },
      "Kusama": {
        "locs": [
          "a mirrored infinity room of glowing lights",
          "a field of giant polka-dotted pumpkins",
          "a white room blooming with red and white dots"
        ],
        "poses": [
          "both sitting among the pumpkins, dotted from head to toe",
          "both reaching toward the endless reflections, grinning",
          "both spinning in the dotted room, arms wide"
        ],
        "looks": [
          "polka-dot jumpsuits matching the walls each",
          "red and white dotted dresses and suits each",
          "bright dotted coats and wigs each"
        ]
      },
      "Warhol": {
        "locs": [
          "a grid of four repeated panels in clashing colours",
          "a silver foil walled factory room",
          "a flat newsprint background in stark black and white"
        ],
        "poses": [
          "both frontal and flat, repeated in four panels",
          "both lounging in a silver room, 1960s",
          "both stark and still against the newsprint"
        ],
        "looks": [
          "1960s mod dress and turtleneck each",
          "black polo neck and sunglasses each",
          "plain clothes flattened to bold colour each"
        ]
      },
      "Lichtenstein": {
        "locs": [
          "a comic panel with a speech bubble and dotted background",
          "a war comic explosion in red and yellow",
          "a giant brushstroke painted as a comic"
        ],
        "poses": [
          "one gasping dramatically, the other grinning, inside a single comic panel",
          "both in dramatic action mid-explosion",
          "both posed like a parody of abstract painting"
        ],
        "looks": [
          "comic book dress with thick outlines each",
          "pilot uniform and helmet each",
          "simple clothes drawn in bold dots each"
        ]
      },
      "Banksy": {
        "locs": [
          "a peeling brick wall with a stencilled rat",
          "a seaside wall with a red balloon",
          "a museum wall hung with a stencilled scene"
        ],
        "poses": [
          "both holding protest signs in stencil silhouette",
          "one reaching for a balloon other watching",
          "both pushing a shopping trolley like cave dwellers"
        ],
        "looks": [
          "plain hoodie and cap in stencil black each",
          "simple child-like clothes each",
          "dark silhouettes with one splash of red each"
        ]
      },
      "Mucha": {
        "locs": [
          "an ornate floral border with a gold halo",
          "a circular four-seasons panel with ornamental border",
          "a theatre poster frame with space for lettering"
        ],
        "poses": [
          "both with flowing hair framed by flowers",
          "both posed in a circular panel of the seasons",
          "both striking a dramatic theatrical pose"
        ],
        "looks": [
          "flowing gown with botanical ornament each",
          "draped robes with flower crowns each",
          "theatrical costume in muted pastels each"
        ]
      },
      "caricature": {
        "locs": [
          "a broadsheet page with a bold inked border",
          "a Paris street scene in lithograph shading",
          "an over-the-top Georgian parlour"
        ],
        "poses": [
          "both with giant heads exaggerating their best features",
          "both bickering over a cartoon street",
          "both bloated with pomp and excess"
        ],
        "looks": [
          "exaggerated costume swollen with pomp each",
          "19th century top hat and frock coat each",
          "ridiculous Georgian wig and silks each"
        ]
      },
      "Monet": {
        "locs": [
          "a water lily pond with a Japanese bridge",
          "a sunlit poppy field in soft haze",
          "a harbour at dawn in pastel mist"
        ],
        "poses": [
          "both strolling the bridge under parasols",
          "both lying in the poppies in the sun",
          "both standing at the water's edge, reflected"
        ],
        "looks": [
          "white summer dress and straw hat each",
          "light linen suit and boater hat each",
          "pastel dress and parasol each"
        ]
      },
      "Frida Kahlo": {
        "locs": [
          "a garden of giant tropical leaves and flowers",
          "a blue house courtyard with parrots",
          "a bed surrounded by symbols and roots"
        ],
        "poses": [
          "both frontal and unflinching with joined hands",
          "both with monkeys and parrots at the shoulders",
          "both facing us with twined roots between them"
        ],
        "looks": [
          "Tehuana dress with a braided flower crown each",
          "embroidered blouse and rebozo each",
          "bright folk dress and heavy jewellery each"
        ]
      },
      "Dalí": {
        "locs": [
          "an empty desert plain under a golden sky with melted clocks",
          "a dream landscape of floating objects and crutches",
          "a long-shadowed beach of impossible rocks"
        ],
        "poses": [
          "both watching the strange horizon, small and still",
          "both draped over a melting shape",
          "both striding toward the vast shadow, hand in hand, undaunted"
        ],
        "looks": [
          "tailored suit and long gown each, surreal calm",
          "white shirt and trousers each",
          "1930s evening wear each"
        ]
      },
      "Magritte": {
        "locs": [
          "a blue sky of white clouds above a quiet street",
          "an ordinary room where a green apple floats",
          "a seaside with a bird-shaped sky"
        ],
        "poses": [
          "both standing blankly in bowler hats, faces hidden",
          "both with a floating apple in front of their faces",
          "both calm as day turns to night in the same frame"
        ],
        "looks": [
          "dark overcoat and bowler hat each",
          "plain suit and white shirt each",
          "1930s office clothes each"
        ]
      },
      "Hokusai": {
        "locs": [
          "a towering wave about to crash with Mount Fuji beyond",
          "a cherry blossom bridge in flat colour",
          "a snowy village under a pale sky"
        ],
        "poses": [
          "both in a small boat facing the huge wave",
          "both on the bridge looking up at the blossom",
          "both walking hand in hand through the snow"
        ],
        "looks": [
          "silk kimono and obi in indigo and white each",
          "straw rain cape and hat each",
          "traditional Edo-period dress each"
        ]
      },
      "Basquiat": {
        "locs": [
          "a scrawled graffiti ground with handwritten words",
          "a crowded canvas of crowns and symbols",
          "an orange and blue background with crossed-out text"
        ],
        "poses": [
          "both as raw figures with gaping eyes",
          "both under a three-point crown",
          "both side by side as skeletal totems"
        ],
        "looks": [
          "paint-splattered oversized suit each",
          "bold coloured scrawled outfit each",
          "street clothes covered in drawings each"
        ]
      },
      "Keith Haring": {
        "locs": [
          "a bright flat colour background with radiating lines",
          "a dance floor of dancing outlines",
          "a subway-wall style chalk drawing"
        ],
        "poses": [
          "both dancing as outlined figures with radiating lines",
          "both holding up a glowing baby figure",
          "both mid-leap in bold line"
        ],
        "looks": [
          "solid bright jumpsuits outlined in black each",
          "simple stick-figure style clothing each",
          "bold colour block outfits each"
        ]
      },
      "Tamara de Lempicka": {
        "locs": [
          "an Art Deco skyline of silver skyscrapers",
          "a sleek open-top car in gleaming chrome",
          "a night terrace of geometric shadows"
        ],
        "poses": [
          "both elegant and aloof, leaning together",
          "one at the wheel other draped over the door",
          "both silhouetted in dramatic glamour"
        ],
        "looks": [
          "metallic silk gown and tailored tuxedo each",
          "leather driving cap and scarf each",
          "evening dress with feathers each"
        ]
      },
      "Leonardo": {
        "locs": [
          "a hazy blue mountain landscape behind a balcony",
          "a rocky grotto in soft light",
          "a plain dark ground with delicate shadows"
        ],
        "poses": [
          "both with a faint mysterious smile, hands folded",
          "one turned in three-quarter profile other watching",
          "both seated close in a calm pyramid composition"
        ],
        "looks": [
          "Renaissance dress with gathered sleeves each",
          "dark robe and veil each",
          "simple 15th century tunic and cloak each"
        ]
      },
      "Renoir": {
        "locs": [
          "a sunlit garden party under dappled leaves",
          "a Parisian cafe terrace in the golden hour",
          "a riverside dance floor strung with lanterns"
        ],
        "poses": [
          "both waltzing, skirts and coats swirling, laughing",
          "both sharing a table, heads together, glasses raised",
          "both leaning on the railing, relaxed and glowing"
        ],
        "looks": [
          "pastel summer dress and boater hat each",
          "striped jacket and flowered hat each",
          "soft blue gown and straw hat each"
        ]
      },
      "Studio Ghibli": {
        "locs": [
          "a green hill under towering clouds and a breeze",
          "a small seaside town with a train running on the water",
          "a forest clearing of glowing spirits"
        ],
        "poses": [
          "both on a hillside with wind in their hair",
          "both on a train over shimmering water",
          "both meeting a giant gentle spirit in the forest"
        ],
        "looks": [
          "simple cotton dress and satchel each",
          "school-style shirt and shorts each",
          "woollen scarf and coat in soft pastels each"
        ]
      },
      "Byzantine mosaic": {
        "locs": [
          "a gold mosaic apse under a starry dome",
          "a jewelled arch with peacocks and vines",
          "a church wall of blue and gold tiles"
        ],
        "poses": [
          "both frontal and still with halos",
          "both holding hands flanked by angels",
          "both enthroned side by side"
        ],
        "looks": [
          "jewelled imperial robes and crowns each",
          "long embroidered tunics each",
          "gold-trimmed cloaks with pearls each"
        ]
      },
      "Pre-Raphaelites": {
        "locs": [
          "a river of floating flowers in dense detail",
          "a tapestried medieval chamber",
          "a woodland glade of ivy and wildflowers"
        ],
        "poses": [
          "both gazing at each other, hair loose, smiling",
          "both lying among the floating flowers, laughing",
          "both reading in the glade, lost in the pages, dappled light on their faces"
        ],
        "looks": [
          "flowing velvet gown with long hair each",
          "medieval tunic and hose each",
          "draped green silk dress and floral crown each"
        ]
      },
      "Norman Rockwell": {
        "locs": [
          "a warm 1950s kitchen with a family table",
          "a small-town soda fountain counter",
          "a front porch on a sunny afternoon"
        ],
        "poses": [
          "both caught in a gently comic moment, wide-eyed",
          "both sharing a milkshake with two straws",
          "both on the porch swing waving"
        ],
        "looks": [
          "1950s aprons and shirtsleeves each",
          "varsity sweater and poodle skirt each",
          "Sunday best coat and hat each"
        ]
      },
      "Hergé": {
        "locs": [
          "a clear-sky harbour with a steamship",
          "a desert of flat yellow sand and a tiny plane",
          "a busy cobbled European street in neat colour"
        ],
        "poses": [
          "both running in an adventure-comic stride",
          "both peering at a clue through a magnifying glass",
          "both leaning from the rail of a ship"
        ],
        "looks": [
          "tan trench coat and plus fours each",
          "sailor jumper and boots each",
          "1930s travel suit and hat each"
        ]
      }
    },
    "locs": [
      "a dark candlelit interior with a deep brown ground",
      "a grand biblical scene with figures emerging from darkness",
      "a bare winter landscape under a cold grey Dutch sky",
      "a stone-floored room lit by a single candle",
      "a sunlit yard with deep diagonal shadows",
      "a tavern table in dramatic low light",
      "a grand Spanish court room receding into shadow",
      "a working kitchen with one bright window",
      "airy Spanish countryside under a pale sky",
      "a night sky over a little village of tilted rooftops",
      "a garden of enormous bouquets and a glowing moon",
      "a violinist's rooftop above the clouds",
      "a tiled-floor Dutch room lit by a left-hand window",
      "a quiet corner with a map on the wall and a table",
      "a window over a canal with the room in soft shadow",
      "a mythological landscape under a stormy golden sky",
      "a hunt with galloping horses",
      "an allegorical interior hung with rich drapery",
      "a wheat field under a swirling sky at noon",
      "a night café lit by yellow gaslight",
      "a small bedroom of tilted flat colour walls",
      "a gold ornamental background of swirling patterns",
      "a flat golden tree of life with scrolling branches",
      "a patterned Viennese interior of gold and mosaic",
      "an ochre and grey interior of fractured planes",
      "a sparse blue-toned room with a guitar and a window",
      "a warm terracotta circus ring in soft light",
      "an interior of clashing patterned fabrics and wallpaper",
      "an open blue sky with dancing figures",
      "abstract cut-paper shapes in bright flat colour",
      "a warm ochre wall of a Paris studio",
      "a plain warm ground behind a reclining figure",
      "a bare room with one chair in warm earth tones",
      "a lush tropical clearing in flat bold colour",
      "a hut interior with a woven mat floor",
      "a Brittany village green in flat colour",
      "a cabaret stage with a red glow and a dancing crowd",
      "a cluttered intimate backstage dressing room",
      "a lamplit café table at night",
      "a late-night diner with a glaring fluorescent glow",
      "a sunlit bedroom with a bare window",
      "a white clapboard house under harsh sunlight",
      "a mirrored infinity room of glowing lights",
      "a field of giant polka-dotted pumpkins",
      "a white room blooming with red and white dots",
      "a grid of four repeated panels in clashing colours",
      "a silver foil walled factory room",
      "a flat newsprint background in stark black and white",
      "a comic panel with a speech bubble and dotted background",
      "a war comic explosion in red and yellow",
      "a giant brushstroke painted as a comic",
      "a peeling brick wall with a stencilled rat",
      "a seaside wall with a red balloon",
      "a museum wall hung with a stencilled scene",
      "an ornate floral border with a gold halo",
      "a circular four-seasons panel with ornamental border",
      "a theatre poster frame with space for lettering",
      "a broadsheet page with a bold inked border",
      "a Paris street scene in lithograph shading",
      "an over-the-top Georgian parlour",
      "a water lily pond with a Japanese bridge",
      "a sunlit poppy field in soft haze",
      "a harbour at dawn in pastel mist",
      "a garden of giant tropical leaves and flowers",
      "a blue house courtyard with parrots",
      "a bed surrounded by symbols and roots",
      "an empty desert plain under a golden sky with melted clocks",
      "a dream landscape of floating objects and crutches",
      "a long-shadowed beach of impossible rocks",
      "a blue sky of white clouds above a quiet street",
      "an ordinary room where a green apple floats",
      "a seaside with a bird-shaped sky",
      "a towering wave about to crash with Mount Fuji beyond",
      "a cherry blossom bridge in flat colour",
      "a snowy village under a pale sky",
      "a scrawled graffiti ground with handwritten words",
      "a crowded canvas of crowns and symbols",
      "an orange and blue background with crossed-out text",
      "a bright flat colour background with radiating lines",
      "a dance floor of dancing outlines",
      "a subway-wall style chalk drawing",
      "an Art Deco skyline of silver skyscrapers",
      "a sleek open-top car in gleaming chrome",
      "a night terrace of geometric shadows",
      "a hazy blue mountain landscape behind a balcony",
      "a rocky grotto in soft light",
      "a plain dark ground with delicate shadows",
      "a sunlit garden party under dappled leaves",
      "a Parisian cafe terrace in the golden hour",
      "a riverside dance floor strung with lanterns",
      "a green hill under towering clouds and a breeze",
      "a small seaside town with a train running on the water",
      "a forest clearing of glowing spirits",
      "a gold mosaic apse under a starry dome",
      "a jewelled arch with peacocks and vines",
      "a church wall of blue and gold tiles",
      "a river of floating flowers in dense detail",
      "a tapestried medieval chamber",
      "a woodland glade of ivy and wildflowers",
      "a warm 1950s kitchen with a family table",
      "a small-town soda fountain counter",
      "a front porch on a sunny afternoon",
      "a clear-sky harbour with a steamship",
      "a desert of flat yellow sand and a tiny plane",
      "a busy cobbled European street in neat colour"
    ],
    "poses": [
      "both close together in an intimate three-quarter portrait",
      "both mid dramatic gesture caught in a shaft of light",
      "both small figures walking a frozen path",
      "both emerging from the darkness lit from one side",
      "both reaching mid-gesture hands in the light",
      "both caught mid-action at the table",
      "both formal and dignified in a full-length court portrait",
      "both busy at kitchen work caught naturally",
      "both relaxed in hunting poses outdoors",
      "both floating above the rooftops, wrapped around each other",
      "one flying, the other holding the other's hand like a kite string",
      "both dancing in the air beside a giant bouquet",
      "both absorbed in a quiet task lit from the window",
      "one reading a letter other glancing over",
      "both seated at the window looking out",
      "both in dynamic mid-movement poses wrapped in cloth",
      "both riding hard in the hunt",
      "both embracing amid swirling drapery",
      "both standing close as the swirling field spins around them, wide-eyed",
      "both at a café table under yellow light",
      "both seated on the narrow bed",
      "both locked in a tender embrace wrapped in robes",
      "one standing tall other leaning close in a tall vertical composition",
      "both small against the swirling golden tree",
      "both shown front and profile at once, faces split",
      "both close together, one strumming a guitar",
      "both tender as travelling acrobats",
      "both reclining among cushions in flat colour",
      "both dancing hand in hand mid-movement",
      "both reduced to bold simple silhouettes",
      "both with long necks and tilted heads side by side",
      "one reclining on cushions, the other perched beside, watching",
      "both facing each other close, oval faces",
      "both seated frontal and still amid tropical colour",
      "both sharing a mat on the floor",
      "both standing outlined against flat green",
      "both mid-dance in a flat graphic silhouette",
      "both seated at a dressing table, intimate",
      "both leaning at a café table watching the room",
      "both at the counter, sharing a slice of pie, smiling",
      "one seated by the window, the other leaning close with two cups of coffee",
      "both on the porch, feet up, sunlit and easy",
      "both sitting among the pumpkins, dotted from head to toe",
      "both reaching toward the endless reflections, grinning",
      "both spinning in the dotted room, arms wide",
      "both frontal and flat, repeated in four panels",
      "both lounging in a silver room, 1960s",
      "both stark and still against the newsprint",
      "one gasping dramatically, the other grinning, inside a single comic panel",
      "both in dramatic action mid-explosion",
      "both posed like a parody of abstract painting",
      "both holding protest signs in stencil silhouette",
      "one reaching for a balloon other watching",
      "both pushing a shopping trolley like cave dwellers",
      "both with flowing hair framed by flowers",
      "both posed in a circular panel of the seasons",
      "both striking a dramatic theatrical pose",
      "both with giant heads exaggerating their best features",
      "both bickering over a cartoon street",
      "both bloated with pomp and excess",
      "both strolling the bridge under parasols",
      "both lying in the poppies in the sun",
      "both standing at the water's edge, reflected",
      "both frontal and unflinching with joined hands",
      "both with monkeys and parrots at the shoulders",
      "both facing us with twined roots between them",
      "both watching the strange horizon, small and still",
      "both draped over a melting shape",
      "both striding toward the vast shadow, hand in hand, undaunted",
      "both standing blankly in bowler hats, faces hidden",
      "both with a floating apple in front of their faces",
      "both calm as day turns to night in the same frame",
      "both in a small boat facing the huge wave",
      "both on the bridge looking up at the blossom",
      "both walking hand in hand through the snow",
      "both as raw figures with gaping eyes",
      "both under a three-point crown",
      "both side by side as skeletal totems",
      "both dancing as outlined figures with radiating lines",
      "both holding up a glowing baby figure",
      "both mid-leap in bold line",
      "both elegant and aloof, leaning together",
      "one at the wheel other draped over the door",
      "both silhouetted in dramatic glamour",
      "both with a faint mysterious smile, hands folded",
      "one turned in three-quarter profile other watching",
      "both seated close in a calm pyramid composition",
      "both waltzing, skirts and coats swirling, laughing",
      "both sharing a table, heads together, glasses raised",
      "both leaning on the railing, relaxed and glowing",
      "both on a hillside with wind in their hair",
      "both on a train over shimmering water",
      "both meeting a giant gentle spirit in the forest",
      "both frontal and still with halos",
      "both holding hands flanked by angels",
      "both enthroned side by side",
      "both gazing at each other, hair loose, smiling",
      "both lying among the floating flowers, laughing",
      "both reading in the glade, lost in the pages, dappled light on their faces",
      "both caught in a gently comic moment, wide-eyed",
      "both sharing a milkshake with two straws",
      "both on the porch swing waving",
      "both running in an adventure-comic stride",
      "both peering at a clue through a magnifying glass",
      "both leaning from the rail of a ship"
    ],
    "looks": [
      "dark velvet doublet with a white lace collar each",
      "simple linen working dress and cap each",
      "loose draped cloth and a gold chain each",
      "rough linen shirt and loose cloth each",
      "16th century Roman dress with billowing sleeves each",
      "draped red cloth and plain tunic each",
      "black Habsburg court dress with a white ruff each",
      "plain working clothes and apron each",
      "hunting coat and boots each",
      "flowing blue and red clothes each",
      "embroidered folk dress and waistcoat each",
      "bridal veil and dark suit floating behind each",
      "yellow jacket and blue skirt each",
      "white linen cap and simple dress each",
      "dark merchant coat and white collar each",
      "flowing silk and velvet in deep reds each",
      "riding coat and plumed hat each",
      "classical draped robes each",
      "straw hat and blue work clothes each",
      "rough jacket and cap each",
      "plain shirt and waistcoat each",
      "gold patterned robes with geometric mosaic motifs each",
      "long ornamental gown and patterned coat each",
      "Vienna Secession dress with gold detail each",
      "geometric fractured clothes in angular shapes each",
      "soft blue clothes with a striped scarf each",
      "soft harlequin acrobat costume each",
      "patterned robe in bold flat colour each",
      "simple draped cloth each",
      "plain silhouettes in vivid colour each",
      "open-collared simple shirt each",
      "soft draped cloth in muted tones each",
      "1910s Parisian jacket and dress each",
      "bright wrapped cloth sarong each",
      "simple cotton dress and shirt each",
      "Breton traditional dress and cap each",
      "can-can dress with frilly petticoats each",
      "loose dressing gown each",
      "1890s Parisian bourgeois dress and coat each",
      "1940s working coat and hat each",
      "simple 1940s dress and cardigan each",
      "1930s casual jacket and slacks each",
      "polka-dot jumpsuits matching the walls each",
      "red and white dotted dresses and suits each",
      "bright dotted coats and wigs each",
      "1960s mod dress and turtleneck each",
      "black polo neck and sunglasses each",
      "plain clothes flattened to bold colour each",
      "comic book dress with thick outlines each",
      "pilot uniform and helmet each",
      "simple clothes drawn in bold dots each",
      "plain hoodie and cap in stencil black each",
      "simple child-like clothes each",
      "dark silhouettes with one splash of red each",
      "flowing gown with botanical ornament each",
      "draped robes with flower crowns each",
      "theatrical costume in muted pastels each",
      "exaggerated costume swollen with pomp each",
      "19th century top hat and frock coat each",
      "ridiculous Georgian wig and silks each",
      "white summer dress and straw hat each",
      "light linen suit and boater hat each",
      "pastel dress and parasol each",
      "Tehuana dress with a braided flower crown each",
      "embroidered blouse and rebozo each",
      "bright folk dress and heavy jewellery each",
      "tailored suit and long gown each, surreal calm",
      "white shirt and trousers each",
      "1930s evening wear each",
      "dark overcoat and bowler hat each",
      "plain suit and white shirt each",
      "1930s office clothes each",
      "silk kimono and obi in indigo and white each",
      "straw rain cape and hat each",
      "traditional Edo-period dress each",
      "paint-splattered oversized suit each",
      "bold coloured scrawled outfit each",
      "street clothes covered in drawings each",
      "solid bright jumpsuits outlined in black each",
      "simple stick-figure style clothing each",
      "bold colour block outfits each",
      "metallic silk gown and tailored tuxedo each",
      "leather driving cap and scarf each",
      "evening dress with feathers each",
      "Renaissance dress with gathered sleeves each",
      "dark robe and veil each",
      "simple 15th century tunic and cloak each",
      "pastel summer dress and boater hat each",
      "striped jacket and flowered hat each",
      "soft blue gown and straw hat each",
      "simple cotton dress and satchel each",
      "school-style shirt and shorts each",
      "woollen scarf and coat in soft pastels each",
      "jewelled imperial robes and crowns each",
      "long embroidered tunics each",
      "gold-trimmed cloaks with pearls each",
      "flowing velvet gown with long hair each",
      "medieval tunic and hose each",
      "draped green silk dress and floral crown each",
      "1950s aprons and shirtsleeves each",
      "varsity sweater and poodle skirt each",
      "Sunday best coat and hat each",
      "tan trench coat and plus fours each",
      "sailor jumper and boots each",
      "1930s travel suit and hat each"
    ],
    "tensionIsStyle": true,
    "variantDirectives": [
      "Full-length double portrait, the figures small within a grand painted setting: ",
      "Three-quarter length double portrait, posture and gesture carry the feeling: ",
      "Tight head-and-shoulders portrait, faces fill the canvas: ",
      "Bold simplified composition, one dominant shape, minimal detail: ",
      "The setting dominates the canvas, the figures secondary to the scene: ",
      "Costume and fabric take centre stage, the figures posed to show the dress: "
    ],
    "promptPrefix": "Fine art portrait as an original artwork — ",
    "promptSuffix": "The subjects exist inside the artwork, not in front of it."
  },
  {
    "id": "runway",
    "name": "THE RUNWAY",
    "sub": "Tailoring, Silk & Quiet Luxury",
    "color": "#cc44aa",
    "tensions": [
      "cut vs. drape",
      "editorial vs. everyday",
      "trend vs. timeless",
      "polished vs. effortless",
      "camera vs. mirror",
      "season vs. off-season",
      "tailor vs. street",
      "front row vs. backstage",
      "beauty vs. restraint",
      "couture vs. everyday elegance",
      "styled vs. unstudied",
      "poise vs. personality",
      "motion vs. pose",
      "haute couture vs. ready-to-wear",
      "collection vs. single look",
      "luxury vs. ease",
      "ornate vs. minimal",
      "body vs. silhouette",
      "label vs. person",
      "moment vs. campaign"
    ],
    "locs": [
      "Paris fashion week backstage Palais Royal",
      "empty runway post-show dust settling",
      "Milan Brera showroom white space",
      "studio white cyc wall full-length",
      "New York garment district loft",
      "Lagos Lagos Fashion Week backstage",
      "Copenhagen show space industrial",
      "Berlin show space former power plant",
      "Shanghai former factory show space",
      "Brooklyn Navy Yard show space",
      "BFI Southbank show London",
      "Barbican Centre show London",
      "Roundhouse show London",
      "Birmingham Custard Factory show",
      "Manchester Victoria Warehouse show",
      "Glasgow SWG3 show",
      "Lisbon LX Factory show",
      "Barcelona Palo Alto show",
      "London Somerset House courtyard show",
      "Palais de Tokyo Paris show",
      "Grand Palais Paris interior nave",
      "Louvre Cour Carrée show Paris",
      "Guggenheim rotunda show New York",
      "Whitney Biennial adjacent show",
      "MoMA garden show New York",
      "Tate Modern Bankside show London",
      "V&A Cromwell Road steps London",
      "Natural History Museum London show",
      "Edinburgh Dovecot Studios show",
      "Dublin National Museum show",
      "Seoul DDP show exterior",
      "Tokyo Rainbow Bridge show exterior",
      "Champs-Elysées midnight show",
      "Eiffel Tower platform show Paris",
      "Versailles garden show Paris",
      "Uffizi Piazzale Michelangelo show Florence",
      "Colosseum exterior show Rome",
      "Hudson Yards public show New York",
      "Met Stairs show New York",
      "BAFTA 195 Piccadilly show London",
      "Selfridges rooftop show London",
      "Fashion East venue London",
      "Goldsmiths show London",
      "Central Saint Martins BA show",
      "RCA show London",
      "LCF MA show London"
    ],
    "poses": [
      "one adjusting the other's lapel, both composed and polished",
      "one smoothing the other's collar from behind, a final touch",
      "both checking their reflection in the mirror, shoulders squared, elegant",
      "both laughing softly, caught between looks, perfectly put together",
      "both in a confident stride, mid-step, coats falling in clean lines",
      "back to back, coats falling in clean lines",
      "one reaching back, a gesture the other answers, easy and elegant",
      "both standing tall in a pool of space, composed and poised",
      "both posed with quiet confidence, fabric falling just so",
      "both standing in elegant symmetry, perfectly poised",
      "both looking over their shoulders, exactly in sync",
      "one stepping forward, the other holding the hem behind",
      "both striding through, hair and fabric flowing",
      "both seated on the steps, feet hanging, composed",
      "both in a final-look pose, arms by their sides, elegant",
      "one fanning the other's train, both hiding a smile",
      "both mid-laugh, brief and genuine",
      "one holding a garment detail up, the other examining it",
      "both reading a stylist's notes, absorbed",
      "both in matching looks, with one tiny difference"
    ],
    "looks": [
      "fitted black wool suit with a crisp white shirt each",
      "silk slip dress under a tailored camel coat each",
      "navy double-breasted blazer and cream trousers each",
      "black tuxedo with satin lapels and a bias-cut silk gown each",
      "charcoal three-piece suit and a satin evening dress each",
      "tailored grey suit with a fine-knit polo each",
      "long black coat over a cashmere turtleneck each",
      "slim black trousers, white shirt and leather loafers each",
      "charcoal pinstripe suit and a silk blouse each",
      "black lace dress with a corseted bodice and a sharp black suit each",
      "ivory tailoring and a silk shirt in soft neutrals each",
      "deep green velvet blazer and a cream silk dress each",
      "camel overcoat, cashmere knit and tailored trousers each",
      "black column gown and a sharply cut dinner jacket each",
      "nipped-waist jacket and full midi skirt each",
      "trench coat over a tailored suit each",
      "structured wool coat and silk scarf each",
      "fitted tweed-trimmed jacket and a pleated skirt each",
      "white shirt, navy blazer and gold-buttoned details each",
      "evening gown with a fitted bodice and a black tuxedo each",
      "crisp white shirt, fitted waistcoat and black trousers each",
      "minimal black dress and a tailored blazer each",
      "soft cashmere layers in oatmeal and grey each",
      "wool coat, silk shirt and polished leather shoes each",
      "rich burgundy tailoring and a silk shirt each"
    ],
    "affinities": {
      "cut vs. drape": {
        "locs": [
          "London Somerset House courtyard show",
          "Palais de Tokyo Paris show",
          "Grand Palais Paris interior nave"
        ],
        "poses": [
          "both posed with quiet confidence, fabric falling just so",
          "both standing in elegant symmetry, perfectly poised",
          "both looking over their shoulders, exactly in sync"
        ],
        "looks": [
          "ivory tailoring and a silk shirt in soft neutrals each",
          "deep green velvet blazer and a cream silk dress each",
          "camel overcoat, cashmere knit and tailored trousers each"
        ]
      },
      "editorial vs. everyday": {
        "locs": [
          "BAFTA 195 Piccadilly show London",
          "Selfridges rooftop show London",
          "Fashion East venue London"
        ],
        "poses": [
          "both mid-laugh, brief and genuine",
          "one holding a garment detail up, the other examining it",
          "both reading a stylist's notes, absorbed"
        ],
        "looks": [
          "crisp white shirt, fitted waistcoat and black trousers each",
          "minimal black dress and a tailored blazer each",
          "soft cashmere layers in oatmeal and grey each"
        ]
      },
      "trend vs. timeless": {
        "locs": [
          "Louvre Cour Carrée show Paris",
          "Guggenheim rotunda show New York",
          "Whitney Biennial adjacent show"
        ],
        "poses": [
          "both standing in elegant symmetry, perfectly poised",
          "both looking over their shoulders, exactly in sync",
          "one stepping forward, the other holding the hem behind"
        ],
        "looks": [
          "deep green velvet blazer and a cream silk dress each",
          "camel overcoat, cashmere knit and tailored trousers each",
          "black column gown and a sharply cut dinner jacket each"
        ]
      },
      "polished vs. effortless": {
        "locs": [
          "Paris fashion week backstage Palais Royal",
          "empty runway post-show dust settling",
          "Milan Brera showroom white space"
        ],
        "poses": [
          "one adjusting the other's lapel, both composed and polished",
          "one smoothing the other's collar from behind, a final touch",
          "both checking their reflection in the mirror, shoulders squared, elegant"
        ],
        "looks": [
          "fitted black wool suit with a crisp white shirt each",
          "silk slip dress under a tailored camel coat each",
          "navy double-breasted blazer and cream trousers each"
        ]
      },
      "camera vs. mirror": {
        "locs": [
          "studio white cyc wall full-length",
          "New York garment district loft",
          "Lagos Lagos Fashion Week backstage"
        ],
        "poses": [
          "one smoothing the other's collar from behind, a final touch",
          "both checking their reflection in the mirror, shoulders squared, elegant",
          "both laughing softly, caught between looks, perfectly put together"
        ],
        "looks": [
          "silk slip dress under a tailored camel coat each",
          "navy double-breasted blazer and cream trousers each",
          "black tuxedo with satin lapels and a bias-cut silk gown each"
        ]
      },
      "season vs. off-season": {
        "locs": [
          "Goldsmiths show London",
          "Central Saint Martins BA show",
          "RCA show London"
        ],
        "poses": [
          "one holding a garment detail up, the other examining it",
          "both reading a stylist's notes, absorbed",
          "both in matching looks, with one tiny difference"
        ],
        "looks": [
          "minimal black dress and a tailored blazer each",
          "soft cashmere layers in oatmeal and grey each",
          "wool coat, silk shirt and polished leather shoes each"
        ]
      },
      "tailor vs. street": {
        "locs": [
          "Copenhagen show space industrial",
          "Berlin show space former power plant",
          "Shanghai former factory show space"
        ],
        "poses": [
          "both in a confident stride, mid-step, coats falling in clean lines",
          "back to back, coats falling in clean lines",
          "one reaching back, a gesture the other answers, easy and elegant"
        ],
        "looks": [
          "tailored grey suit with a fine-knit polo each",
          "long black coat over a cashmere turtleneck each",
          "slim black trousers, white shirt and leather loafers each"
        ]
      },
      "front row vs. backstage": {
        "locs": [
          "Paris fashion week backstage Palais Royal",
          "empty runway post-show dust settling",
          "Milan Brera showroom white space"
        ],
        "poses": [
          "both checking their reflection in the mirror, shoulders squared, elegant",
          "both laughing softly, caught between looks, perfectly put together",
          "one adjusting the other's lapel, both composed and polished"
        ],
        "looks": [
          "navy double-breasted blazer and cream trousers each",
          "black tuxedo with satin lapels and a bias-cut silk gown each",
          "charcoal three-piece suit and a satin evening dress each"
        ]
      },
      "beauty vs. restraint": {
        "locs": [
          "Seoul DDP show exterior",
          "Tokyo Rainbow Bridge show exterior",
          "Champs-Elysées midnight show"
        ],
        "poses": [
          "both striding through, hair and fabric flowing",
          "both seated on the steps, feet hanging, composed",
          "both in a final-look pose, arms by their sides, elegant"
        ],
        "looks": [
          "trench coat over a tailored suit each",
          "structured wool coat and silk scarf each",
          "fitted tweed-trimmed jacket and a pleated skirt each"
        ]
      },
      "couture vs. everyday elegance": {
        "locs": [
          "Brooklyn Navy Yard show space",
          "BFI Southbank show London",
          "Barbican Centre show London"
        ],
        "poses": [
          "back to back, coats falling in clean lines",
          "one reaching back, a gesture the other answers, easy and elegant",
          "both standing tall in a pool of space, composed and poised"
        ],
        "looks": [
          "long black coat over a cashmere turtleneck each",
          "slim black trousers, white shirt and leather loafers each",
          "charcoal pinstripe suit and a silk blouse each"
        ]
      },
      "styled vs. unstudied": {
        "locs": [
          "LCF MA show London",
          "BAFTA 195 Piccadilly show London",
          "Selfridges rooftop show London"
        ],
        "poses": [
          "both reading a stylist's notes, absorbed",
          "both in matching looks, with one tiny difference",
          "both mid-laugh, brief and genuine"
        ],
        "looks": [
          "soft cashmere layers in oatmeal and grey each",
          "wool coat, silk shirt and polished leather shoes each",
          "rich burgundy tailoring and a silk shirt each"
        ]
      },
      "poise vs. personality": {
        "locs": [
          "Eiffel Tower platform show Paris",
          "Versailles garden show Paris",
          "Uffizi Piazzale Michelangelo show Florence"
        ],
        "poses": [
          "both seated on the steps, feet hanging, composed",
          "both in a final-look pose, arms by their sides, elegant",
          "one fanning the other's train, both hiding a smile"
        ],
        "looks": [
          "structured wool coat and silk scarf each",
          "fitted tweed-trimmed jacket and a pleated skirt each",
          "white shirt, navy blazer and gold-buttoned details each"
        ]
      },
      "motion vs. pose": {
        "locs": [
          "Roundhouse show London",
          "Birmingham Custard Factory show",
          "Manchester Victoria Warehouse show"
        ],
        "poses": [
          "one reaching back, a gesture the other answers, easy and elegant",
          "both standing tall in a pool of space, composed and poised",
          "both in a confident stride, mid-step, coats falling in clean lines"
        ],
        "looks": [
          "slim black trousers, white shirt and leather loafers each",
          "charcoal pinstripe suit and a silk blouse each",
          "black lace dress with a corseted bodice and a sharp black suit each"
        ]
      },
      "haute couture vs. ready-to-wear": {
        "locs": [
          "MoMA garden show New York",
          "Tate Modern Bankside show London",
          "V&A Cromwell Road steps London"
        ],
        "poses": [
          "both looking over their shoulders, exactly in sync",
          "one stepping forward, the other holding the hem behind",
          "both posed with quiet confidence, fabric falling just so"
        ],
        "looks": [
          "camel overcoat, cashmere knit and tailored trousers each",
          "black column gown and a sharply cut dinner jacket each",
          "nipped-waist jacket and full midi skirt each"
        ]
      },
      "collection vs. single look": {
        "locs": [
          "Colosseum exterior show Rome",
          "Hudson Yards public show New York",
          "Met Stairs show New York"
        ],
        "poses": [
          "both in a final-look pose, arms by their sides, elegant",
          "one fanning the other's train, both hiding a smile",
          "both striding through, hair and fabric flowing"
        ],
        "looks": [
          "fitted tweed-trimmed jacket and a pleated skirt each",
          "white shirt, navy blazer and gold-buttoned details each",
          "evening gown with a fitted bodice and a black tuxedo each"
        ]
      },
      "luxury vs. ease": {
        "locs": [
          "Glasgow SWG3 show",
          "Lisbon LX Factory show",
          "Barcelona Palo Alto show"
        ],
        "poses": [
          "both standing tall in a pool of space, composed and poised",
          "both in a confident stride, mid-step, coats falling in clean lines",
          "back to back, coats falling in clean lines"
        ],
        "looks": [
          "charcoal pinstripe suit and a silk blouse each",
          "black lace dress with a corseted bodice and a sharp black suit each",
          "tailored grey suit with a fine-knit polo each"
        ]
      },
      "ornate vs. minimal": {
        "locs": [
          "Natural History Museum London show",
          "Edinburgh Dovecot Studios show",
          "Dublin National Museum show"
        ],
        "poses": [
          "one stepping forward, the other holding the hem behind",
          "both posed with quiet confidence, fabric falling just so",
          "both standing in elegant symmetry, perfectly poised"
        ],
        "looks": [
          "black column gown and a sharply cut dinner jacket each",
          "nipped-waist jacket and full midi skirt each",
          "ivory tailoring and a silk shirt in soft neutrals each"
        ]
      },
      "body vs. silhouette": {
        "locs": [
          "Seoul DDP show exterior",
          "Tokyo Rainbow Bridge show exterior",
          "Champs-Elysées midnight show"
        ],
        "poses": [
          "one fanning the other's train, both hiding a smile",
          "both striding through, hair and fabric flowing",
          "both seated on the steps, feet hanging, composed"
        ],
        "looks": [
          "white shirt, navy blazer and gold-buttoned details each",
          "evening gown with a fitted bodice and a black tuxedo each",
          "trench coat over a tailored suit each"
        ]
      },
      "label vs. person": {
        "locs": [
          "Fashion East venue London",
          "Goldsmiths show London",
          "Central Saint Martins BA show"
        ],
        "poses": [
          "both in matching looks, with one tiny difference",
          "both mid-laugh, brief and genuine",
          "one holding a garment detail up, the other examining it"
        ],
        "looks": [
          "wool coat, silk shirt and polished leather shoes each",
          "rich burgundy tailoring and a silk shirt each",
          "crisp white shirt, fitted waistcoat and black trousers each"
        ]
      },
      "moment vs. campaign": {
        "locs": [
          "Copenhagen show space industrial",
          "Berlin show space former power plant",
          "Shanghai former factory show space"
        ],
        "poses": [
          "both in a confident stride, mid-step, coats falling in clean lines",
          "back to back, coats falling in clean lines",
          "one reaching back, a gesture the other answers, easy and elegant"
        ],
        "looks": [
          "black lace dress with a corseted bodice and a sharp black suit each",
          "tailored grey suit with a fine-knit polo each",
          "long black coat over a cashmere turtleneck each"
        ]
      }
    },
    "promptPrefix": "Refined luxury fashion editorial photograph, quiet-luxury elegance, impeccable tailoring, fashion house campaign quality — ",
    "promptSuffix": "Every element of the frame is considered: impeccable tailoring and fine fabrics are the protagonist, the lighting soft, rich and flattering.",
    "variantDirectives": [
      "Wide runway frame, the figures small within the show space: ",
      "Full-length editorial frame, movement and posture carry the mood: ",
      "Tight beauty close-up, faces fill the frame: ",
      "One soft key light on a clean set, quiet and minimal: ",
      "The set and architecture dominate the frame, the figures secondary: ",
      "Full-length lookbook frame, every detail of the garments visible: "
    ]
  },
  {
    "id": "studio",
    "name": "THE STUDIO",
    "sub": "Light, Form & Intention",
    "color": "#8a8a8a",
    "tensions": [
      "composed vs. candid",
      "power vs. vulnerability",
      "distance vs. closeness",
      "formal vs. intimate",
      "performance vs. presence",
      "controlled vs. unravelling",
      "strength vs. tenderness",
      "seen vs. hidden",
      "stillness vs. tension",
      "classical vs. raw",
      "surface vs. depth",
      "together vs. spotlit",
      "eye contact vs. avoidance",
      "dressed vs. undressed",
      "public self vs. private self",
      "confidence vs. swagger",
      "connection vs. isolation",
      "beauty vs. truth",
      "light vs. shadow",
      "past vs. present"
    ],
    "affinities": {
      "composed vs. candid": {
        "locs": [
          "seamless white paper backdrop studio infinity curve",
          "seamless black paper backdrop studio infinity curve",
          "seamless mid-grey paper backdrop studio"
        ],
        "poses": [
          "both facing the camera, upright and radiant",
          "one seated, one standing behind with hands on the shoulders",
          "both in profile, foreheads almost touching"
        ],
        "looks": [
          "all black, tonal and sleek each",
          "all white, tonal and soft each",
          "cream and ivory tailoring each"
        ]
      },
      "power vs. vulnerability": {
        "locs": [
          "studio wall mirror full length floor to ceiling",
          "a mirrored room reflecting them endlessly",
          "a Hollywood glamour set with a velvet sofa and champagne"
        ],
        "poses": [
          "both lounging, glamorous and aloof",
          "one reaching for the other's face in the reflection",
          "both close, chins lifted, a film-star stare"
        ],
        "looks": [
          "black-tie tuxedo and evening gown each",
          "satin slip dress and velvet jacket each",
          "sequin gown and white dinner jacket each"
        ]
      },
      "distance vs. closeness": {
        "locs": [
          "white painted studio floor with white backdrop seamless",
          "black painted studio floor with black backdrop seamless",
          "light wood studio floor with white backdrop"
        ],
        "poses": [
          "one reclining, the other leaning over the arm",
          "both perched on one seat, knees touching",
          "one seated, the other sitting on the arm"
        ],
        "looks": [
          "tailored suits, sharp and professional each",
          "mid-century wool jackets and trousers each",
          "architectural shoulders and structured jackets each"
        ]
      },
      "formal vs. intimate": {
        "locs": [
          "seamless cream paper backdrop studio",
          "seamless pale blush paper backdrop studio",
          "seamless forest green paper backdrop studio"
        ],
        "poses": [
          "one seated, one standing behind with hands on the shoulders",
          "both in profile, foreheads almost touching",
          "back to back, each looking over a shoulder"
        ],
        "looks": [
          "all white, tonal and soft each",
          "cream and ivory tailoring each",
          "navy and white, clean lines each"
        ]
      },
      "performance vs. presence": {
        "locs": [
          "a 1970s living room set with shag carpet and a lava lamp",
          "a retro diner booth built on the studio floor",
          "a striped circus-tent set with a single spotlight"
        ],
        "poses": [
          "both striking a retro pose, deadpan and deliberate",
          "one lounging, the other posing like a catalogue model",
          "both mid-laugh, caught in the set's fantasy"
        ],
        "looks": [
          "1970s printed shirt and flares each",
          "striped circus-inspired outfits each",
          "vintage cocktail dress and dinner jacket each"
        ]
      },
      "controlled vs. unravelling": {
        "locs": [
          "a black set with a confetti cannon mid-burst",
          "a white cyc with a wind machine and flowing fabric",
          "a haze-filled black set cut by a single beam of light"
        ],
        "poses": [
          "both leaping, hair and fabric flying",
          "both caught mid-spin, fabric streaming",
          "both with arms thrown up, laughing in the burst"
        ],
        "looks": [
          "flowing white dress and loose shirt each",
          "long coats caught in the wind each",
          "sheer layers and billowing sleeves each"
        ]
      },
      "strength vs. tenderness": {
        "locs": [
          "hand-painted grey muslin backdrop studio",
          "hand-painted white-to-dark graduated muslin studio",
          "cream linen textured backdrop studio"
        ],
        "poses": [
          "both wrapped in the same long length of cloth",
          "one half-hidden behind the fabric, the other reaching for it",
          "both seated in a drift of material, heads together"
        ],
        "looks": [
          "sheer layers and heavy knit each, a contrast of textures",
          "raw-hem deconstructed jackets each",
          "soft draped fabric falling loosely each"
        ]
      },
      "seen vs. hidden": {
        "locs": [
          "seamless silver reflective backdrop studio",
          "seamless gold reflective backdrop studio warm",
          "frosted perspex panel backlit studio white glow"
        ],
        "poses": [
          "both lit in two colours, faces split by the light",
          "one in shadow, the other glowing, hands almost touching",
          "both leaning in, backlit, outlines glowing"
        ],
        "looks": [
          "bold block colours each, saturated",
          "white shirts catching the coloured light each",
          "metallic fabrics and sequins each"
        ]
      },
      "stillness vs. tension": {
        "locs": [
          "dark wood studio floor with dark backdrop",
          "white studio floor posing platform raised",
          "plain wooden stool studio white backdrop"
        ],
        "poses": [
          "both perched on one seat, knees touching",
          "one seated, the other sitting on the arm",
          "both on the raised block, one standing, one kneeling"
        ],
        "looks": [
          "mid-century wool jackets and trousers each",
          "architectural shoulders and structured jackets each",
          "smart turtlenecks and pleated trousers each"
        ]
      },
      "classical vs. raw": {
        "locs": [
          "a hall of draped red velvet curtains",
          "a pastel inflatable set of giant soft shapes",
          "a wall of stacked vintage televisions flickering"
        ],
        "poses": [
          "one lounging, the other posing like a catalogue model",
          "both mid-laugh, caught in the set's fantasy",
          "both sitting poised, pretending nothing is odd, fighting a grin"
        ],
        "looks": [
          "striped circus-inspired outfits each",
          "vintage cocktail dress and dinner jacket each",
          "candy pastels and big collars each"
        ]
      },
      "surface vs. depth": {
        "locs": [
          "dark velvet fabric backdrop studio deep black",
          "raw canvas unpainted backdrop studio neutral",
          "draped silk fabric backdrop studio ivory"
        ],
        "poses": [
          "one half-hidden behind the fabric, the other reaching for it",
          "both seated in a drift of material, heads together",
          "one draped across the other's lap, eyes closed"
        ],
        "looks": [
          "raw-hem deconstructed jackets each",
          "soft draped fabric falling loosely each",
          "wool coat over bare shoulders each"
        ]
      },
      "together vs. spotlit": {
        "locs": [
          "director's chair canvas studio grey backdrop",
          "mid-century posing chair studio neutral backdrop",
          "chaise longue upholstered studio white backdrop"
        ],
        "poses": [
          "one seated, the other sitting on the arm",
          "both on the raised block, one standing, one kneeling",
          "one reclining, the other leaning over the arm"
        ],
        "looks": [
          "architectural shoulders and structured jackets each",
          "smart turtlenecks and pleated trousers each",
          "tailored suits, sharp and professional each"
        ]
      },
      "eye contact vs. avoidance": {
        "locs": [
          "coloured gel background studio deep blue",
          "coloured gel background studio deep red",
          "split gel backdrop in hot pink and electric blue"
        ],
        "poses": [
          "one in shadow, the other glowing, hands almost touching",
          "both leaning in, backlit, outlines glowing",
          "both gazing at the camera, saturated and still"
        ],
        "looks": [
          "white shirts catching the coloured light each",
          "metallic fabrics and sequins each",
          "jewel tones, rich and saturated each"
        ]
      },
      "dressed vs. undressed": {
        "locs": [
          "a boudoir set with lace curtains and a vanity mirror",
          "a black-and-white checkerboard floor with a single chair",
          "a wall of glowing neon tubes in solid colour"
        ],
        "poses": [
          "one reaching for the other's face in the reflection",
          "both close, chins lifted, a film-star stare",
          "one fixing the other's collar, eyes on the camera"
        ],
        "looks": [
          "satin slip dress and velvet jacket each",
          "sequin gown and white dinner jacket each",
          "fur-trimmed coat and silk gown each"
        ]
      },
      "public self vs. private self": {
        "locs": [
          "a faux-marble staircase set with a gold balustrade",
          "a 1970s living room set with shag carpet and a lava lamp",
          "a retro diner booth built on the studio floor"
        ],
        "poses": [
          "both mid-laugh, caught in the set's fantasy",
          "both sitting poised, pretending nothing is odd, fighting a grin",
          "both striking a retro pose, deadpan and deliberate"
        ],
        "looks": [
          "vintage cocktail dress and dinner jacket each",
          "candy pastels and big collars each",
          "1970s printed shirt and flares each"
        ]
      },
      "confidence vs. swagger": {
        "locs": [
          "a set drenched in a curtain of falling droplets",
          "a coloured powder cloud against a clean backdrop",
          "a bubble machine filling a pastel set"
        ],
        "poses": [
          "both caught mid-spin, fabric streaming",
          "both with arms thrown up, laughing in the burst",
          "one lifting the other, both caught in motion"
        ],
        "looks": [
          "long coats caught in the wind each",
          "sheer layers and billowing sleeves each",
          "light colours that catch the movement each"
        ]
      },
      "connection vs. isolation": {
        "locs": [
          "saturated yellow backdrop with a hard graphic shadow",
          "rainbow gel wash across a white cyc",
          "green and magenta gel crossfire on a dark set"
        ],
        "poses": [
          "both leaning in, backlit, outlines glowing",
          "both gazing at the camera, saturated and still",
          "both lit in two colours, faces split by the light"
        ],
        "looks": [
          "metallic fabrics and sequins each",
          "jewel tones, rich and saturated each",
          "bold block colours each, saturated"
        ]
      },
      "beauty vs. truth": {
        "locs": [
          "studio wall mirror full length floor to ceiling",
          "a mirrored room reflecting them endlessly",
          "a Hollywood glamour set with a velvet sofa and champagne"
        ],
        "poses": [
          "both close, chins lifted, a film-star stare",
          "one fixing the other's collar, eyes on the camera",
          "both lounging, glamorous and aloof"
        ],
        "looks": [
          "sequin gown and white dinner jacket each",
          "fur-trimmed coat and silk gown each",
          "black-tie tuxedo and evening gown each"
        ]
      },
      "light vs. shadow": {
        "locs": [
          "seamless silver reflective backdrop studio",
          "seamless gold reflective backdrop studio warm",
          "frosted perspex panel backlit studio white glow"
        ],
        "poses": [
          "both gazing at the camera, saturated and still",
          "both lit in two colours, faces split by the light",
          "one in shadow, the other glowing, hands almost touching"
        ],
        "looks": [
          "jewel tones, rich and saturated each",
          "bold block colours each, saturated",
          "white shirts catching the coloured light each"
        ]
      },
      "past vs. present": {
        "locs": [
          "a striped circus-tent set with a single spotlight",
          "a hall of draped red velvet curtains",
          "a pastel inflatable set of giant soft shapes"
        ],
        "poses": [
          "both sitting poised, pretending nothing is odd, fighting a grin",
          "both striking a retro pose, deadpan and deliberate",
          "one lounging, the other posing like a catalogue model"
        ],
        "looks": [
          "candy pastels and big collars each",
          "1970s printed shirt and flares each",
          "striped circus-inspired outfits each"
        ]
      }
    },
    "locs": [
      "seamless white paper backdrop studio infinity curve",
      "seamless black paper backdrop studio infinity curve",
      "seamless mid-grey paper backdrop studio",
      "seamless cream paper backdrop studio",
      "seamless pale blush paper backdrop studio",
      "seamless forest green paper backdrop studio",
      "seamless dusty blue paper backdrop studio",
      "seamless burgundy paper backdrop studio",
      "bare off-white plaster studio wall textured",
      "raw concrete studio wall exposed aggregate",
      "painted brick interior studio wall white",
      "dark painted studio wall charcoal matte",
      "hand-painted grey muslin backdrop studio",
      "hand-painted white-to-dark graduated muslin studio",
      "cream linen textured backdrop studio",
      "dark velvet fabric backdrop studio deep black",
      "raw canvas unpainted backdrop studio neutral",
      "draped silk fabric backdrop studio ivory",
      "torn edge paper backdrop studio textured white",
      "layered fabric draped backdrop studio improvised dark",
      "white painted studio floor with white backdrop seamless",
      "black painted studio floor with black backdrop seamless",
      "light wood studio floor with white backdrop",
      "dark wood studio floor with dark backdrop",
      "white studio floor posing platform raised",
      "plain wooden stool studio white backdrop",
      "director's chair canvas studio grey backdrop",
      "mid-century posing chair studio neutral backdrop",
      "chaise longue upholstered studio white backdrop",
      "chaise longue upholstered studio dark backdrop",
      "a white studio at floor level",
      "minimal white cube set studio",
      "minimal black plinth set studio",
      "clear perspex block prop studio white backdrop",
      "seamless silver reflective backdrop studio",
      "seamless gold reflective backdrop studio warm",
      "frosted perspex panel backlit studio white glow",
      "coloured gel background studio deep blue",
      "coloured gel background studio deep red",
      "split gel backdrop in hot pink and electric blue",
      "saturated yellow backdrop with a hard graphic shadow",
      "rainbow gel wash across a white cyc",
      "green and magenta gel crossfire on a dark set",
      "a 1970s living room set with shag carpet and a lava lamp",
      "a retro diner booth built on the studio floor",
      "a striped circus-tent set with a single spotlight",
      "a hall of draped red velvet curtains",
      "a pastel inflatable set of giant soft shapes",
      "a wall of stacked vintage televisions flickering",
      "a faux-marble staircase set with a gold balustrade",
      "a black set with a confetti cannon mid-burst",
      "a white cyc with a wind machine and flowing fabric",
      "a haze-filled black set cut by a single beam of light",
      "a set drenched in a curtain of falling droplets",
      "a coloured powder cloud against a clean backdrop",
      "a bubble machine filling a pastel set",
      "a hanging foil curtain shimmering",
      "studio wall mirror full length floor to ceiling",
      "a mirrored room reflecting them endlessly",
      "a Hollywood glamour set with a velvet sofa and champagne",
      "a boudoir set with lace curtains and a vanity mirror",
      "a black-and-white checkerboard floor with a single chair",
      "a wall of glowing neon tubes in solid colour"
    ],
    "poses": [
      "both facing the camera, upright and radiant",
      "one seated, one standing behind with hands on the shoulders",
      "both in profile, foreheads almost touching",
      "back to back, each looking over a shoulder",
      "both wrapped in the same long length of cloth",
      "one half-hidden behind the fabric, the other reaching for it",
      "both seated in a drift of material, heads together",
      "one draped across the other's lap, eyes closed",
      "one reclining, the other leaning over the arm",
      "both perched on one seat, knees touching",
      "one seated, the other sitting on the arm",
      "both on the raised block, one standing, one kneeling",
      "both lit in two colours, faces split by the light",
      "one in shadow, the other glowing, hands almost touching",
      "both leaning in, backlit, outlines glowing",
      "both gazing at the camera, saturated and still",
      "both striking a retro pose, deadpan and deliberate",
      "one lounging, the other posing like a catalogue model",
      "both mid-laugh, caught in the set's fantasy",
      "both sitting poised, pretending nothing is odd, fighting a grin",
      "both leaping, hair and fabric flying",
      "both caught mid-spin, fabric streaming",
      "both with arms thrown up, laughing in the burst",
      "one lifting the other, both caught in motion",
      "both lounging, glamorous and aloof",
      "one reaching for the other's face in the reflection",
      "both close, chins lifted, a film-star stare",
      "one fixing the other's collar, eyes on the camera"
    ],
    "looks": [
      "all black, tonal and sleek each",
      "all white, tonal and soft each",
      "cream and ivory tailoring each",
      "navy and white, clean lines each",
      "sheer layers and heavy knit each, a contrast of textures",
      "raw-hem deconstructed jackets each",
      "soft draped fabric falling loosely each",
      "wool coat over bare shoulders each",
      "tailored suits, sharp and professional each",
      "mid-century wool jackets and trousers each",
      "architectural shoulders and structured jackets each",
      "smart turtlenecks and pleated trousers each",
      "bold block colours each, saturated",
      "white shirts catching the coloured light each",
      "metallic fabrics and sequins each",
      "jewel tones, rich and saturated each",
      "1970s printed shirt and flares each",
      "striped circus-inspired outfits each",
      "vintage cocktail dress and dinner jacket each",
      "candy pastels and big collars each",
      "flowing white dress and loose shirt each",
      "long coats caught in the wind each",
      "sheer layers and billowing sleeves each",
      "light colours that catch the movement each",
      "black-tie tuxedo and evening gown each",
      "satin slip dress and velvet jacket each",
      "sequin gown and white dinner jacket each",
      "fur-trimmed coat and silk gown each"
    ],
    "promptPrefix": "Professional studio portrait, artificial studio lighting only, no natural light, no windows — ",
    "promptSuffix": "The setting is built inside the studio: backdrop, set or wall, nothing else. Render in rich colour or high-contrast black and white, whichever suits the mood.",
    "variantDirectives": [
      "Full-length on a wide backdrop, the figures small in an empty studio: ",
      "Three-quarter length, hands and posture carry the feeling: ",
      "Tight close portrait, faces fill the frame: ",
      "One light, one backdrop, stark simplicity: ",
      "The backdrop and set dominate the frame, the figures secondary: ",
      "Fashion editorial framing, the garments are the protagonist: "
    ]
  },
  {
    "id": "archive",
    "name": "THE PHOTOGRAPH",
    "sub": "Portraiture Across the Ages",
    "color": "#8a7355",
    "tensions": [
      "formal vs. candid",
      "posed vs. caught",
      "preserved vs. restored",
      "public face vs. private moment",
      "stiff vs. tender",
      "the sitter vs. the subject",
      "performance vs. presence",
      "past vs. present",
      "remembered vs. forgotten",
      "the person vs. the image",
      "together vs. separate in time",
      "dignity vs. vulnerability",
      "dressed up vs. undone",
      "looking vs. looked at",
      "light vs. shadow",
      "known vs. unrecognised",
      "held vs. released",
      "the face given vs. the face kept",
      "then vs. now",
      "love vs. loss"
    ],
    "affinities": {
      "formal vs. candid": {
        "locs": [
          "Victorian photographer studio painted garden backdrop",
          "Victorian cabinet card studio velvet chair",
          "Victorian studio painted landscape backdrop"
        ],
        "poses": [
          "both formally posed, one seated, one standing behind",
          "both in profile, facing each other with a hint of a smile",
          "one holding a parasol, the other's hand resting on a column"
        ],
        "looks": [
          "lace blouse and long skirt with a dark jacket each",
          "striped blazer and boater hat each",
          "white summer dress and linen suit each"
        ]
      },
      "posed vs. caught": {
        "locs": [
          "1960s portrait studio soft focus colour",
          "1960s snapshot garden party Kodak",
          "1960s photobooth strip four frames"
        ],
        "poses": [
          "both laughing, looking away from the camera",
          "both mid-conversation, unaware of the lens",
          "both caught off guard, mid-sentence"
        ],
        "looks": [
          "mod mini dress and slim suit each",
          "shift dress and cardigan each",
          "polo neck and tailored trousers each"
        ]
      },
      "preserved vs. restored": {
        "locs": [
          "daguerreotype studio 1850s painted backdrop column",
          "early photography studio plate camera 1850s",
          "Victorian parlour formal sitting 1860s"
        ],
        "poses": [
          "both seated upright, hands folded, calm and proud",
          "one seated, the other standing with a hand on the chair back",
          "both slightly blurred, unable to hold still for the long exposure"
        ],
        "looks": [
          "high-collared black dress and dark frock coat each",
          "heavy wool coat and bonnet each",
          "stiff white collar and buttoned waistcoat each"
        ]
      },
      "public face vs. private moment": {
        "locs": [
          "1970s Polaroid instant kitchen casual",
          "1970s family portrait velvet studio backdrop",
          "1970s snapshot holiday beach Kodak"
        ],
        "poses": [
          "both relaxed, laughing at something off-frame",
          "both leaning on each other, easy and unposed",
          "both squinting into the sun, arms around each other"
        ],
        "looks": [
          "wide-lapel suit and maxi dress each",
          "flared jeans and patterned shirt each",
          "knitted tank top and corduroy trousers each"
        ]
      },
      "stiff vs. tender": {
        "locs": [
          "1940s studio portrait wartime formal",
          "1940s press photo studio flash powder",
          "1940s railway platform homecoming platform station"
        ],
        "poses": [
          "both confident, looking straight into the lens",
          "one holding the other's hand, composed and formal",
          "both standing close, a warm smile in their eyes"
        ],
        "looks": [
          "utility dress and military uniform each",
          "Sunday best coat and hat each",
          "tailored suit and victory-roll hair each"
        ]
      },
      "the sitter vs. the subject": {
        "locs": [
          "1920s glamour portrait studio dramatic light",
          "1930s Hollywood studio portrait backdrop",
          "1920s art deco portrait studio"
        ],
        "poses": [
          "both glamorous and aloof, chins tilted to the light",
          "both seated close, intimate and poised",
          "one resting a chin on the other's shoulder, eyes to camera"
        ],
        "looks": [
          "beaded flapper dress and dinner suit each",
          "bias-cut satin gown and slim tuxedo each",
          "sleek finger waves and pinstripe suit each"
        ]
      },
      "performance vs. presence": {
        "locs": [
          "1980s portrait studio laser background",
          "1980s snapshot disposable camera party",
          "1980s passport photograph strip booth"
        ],
        "poses": [
          "both striking a confident pose, shoulders squared",
          "both laughing mid-party, flash-lit and red-eyed",
          "both posed upright and proud, chins lifted, utterly still"
        ],
        "looks": [
          "power-shoulder dress and double-breasted suit each",
          "neon sweatshirt and acid-wash jeans each",
          "permed hair and pastel suit each"
        ]
      },
      "past vs. present": {
        "locs": [
          "early 2000s digital camera party low resolution",
          "2000s photo print kiosk portrait",
          "2000s candid phone photograph first generation"
        ],
        "poses": [
          "both leaning in for a selfie, arms outstretched",
          "both captured mid-laugh, a little blurred",
          "both posing with peace signs, grainy and low-resolution"
        ],
        "looks": [
          "low-rise jeans and fitted tee each",
          "hoodie and skinny jeans each",
          "casual everyday clothes each"
        ]
      },
      "remembered vs. forgotten": {
        "locs": [
          "Victorian conservatory glass light 1860s",
          "cyanotype portrait early experimental",
          "daguerreotype studio 1850s painted backdrop column"
        ],
        "poses": [
          "one seated, the other standing with a hand on the chair back",
          "both slightly blurred, unable to hold still for the long exposure",
          "both seated upright, hands folded, calm and proud"
        ],
        "looks": [
          "heavy wool coat and bonnet each",
          "stiff white collar and buttoned waistcoat each",
          "high-collared black dress and dark frock coat each"
        ]
      },
      "the person vs. the image": {
        "locs": [
          "1990s disposable camera snapshot casual",
          "1990s portrait studio soft focus",
          "1990s photobooth mall strip"
        ],
        "poses": [
          "both pulling faces at the camera, flash-lit",
          "both slouched together, casual and cheeky",
          "both squeezed into the frame, laughing"
        ],
        "looks": [
          "slip dress and flannel shirt each",
          "baggy jeans and baby tee each",
          "chunky trainers and tracksuit each"
        ]
      },
      "together vs. separate in time": {
        "locs": [
          "1950s colour portrait studio Kodachrome",
          "1950s suburban garden snapshot summer",
          "1950s school portrait individual backdrop"
        ],
        "poses": [
          "both smiling brightly at the camera, close together",
          "one's arm around the other, casual and cheerful",
          "both seated, hands neatly folded, grinning"
        ],
        "looks": [
          "full-skirted dress and sport coat each",
          "polka dot blouse and cuffed trousers each",
          "cardigan and pleated skirt each"
        ]
      },
      "dignity vs. vulnerability": {
        "locs": [
          "1940s family portrait studio Sunday best",
          "large format studio portrait 1940s sharp",
          "black and white film portrait studio grain"
        ],
        "poses": [
          "one holding the other's hand, composed and formal",
          "both standing close, a warm smile in their eyes",
          "both confident, looking straight into the lens"
        ],
        "looks": [
          "Sunday best coat and hat each",
          "tailored suit and victory-roll hair each",
          "utility dress and military uniform each"
        ]
      },
      "dressed up vs. undone": {
        "locs": [
          "1930s press photograph studio flash",
          "1930s documentary press photograph street",
          "1920s glamour portrait studio dramatic light"
        ],
        "poses": [
          "both seated close, intimate and poised",
          "one resting a chin on the other's shoulder, eyes to camera",
          "both glamorous and aloof, chins tilted to the light"
        ],
        "looks": [
          "bias-cut satin gown and slim tuxedo each",
          "sleek finger waves and pinstripe suit each",
          "beaded flapper dress and dinner suit each"
        ]
      },
      "looking vs. looked at": {
        "locs": [
          "1980s wedding portrait formal studio",
          "35mm film grain portrait casual snapshot",
          "1980s portrait studio laser background"
        ],
        "poses": [
          "both laughing mid-party, flash-lit and red-eyed",
          "both posed upright and proud, chins lifted, utterly still",
          "both striking a confident pose, shoulders squared"
        ],
        "looks": [
          "neon sweatshirt and acid-wash jeans each",
          "permed hair and pastel suit each",
          "power-shoulder dress and double-breasted suit each"
        ]
      },
      "light vs. shadow": {
        "locs": [
          "Edwardian seaside portrait studio pier",
          "Edwardian country house drawing room formal",
          "Edwardian portrait studio electric light early"
        ],
        "poses": [
          "both in profile, facing each other with a hint of a smile",
          "one holding a parasol, the other's hand resting on a column",
          "both formally posed, one seated, one standing behind"
        ],
        "looks": [
          "striped blazer and boater hat each",
          "white summer dress and linen suit each",
          "lace blouse and long skirt with a dark jacket each"
        ]
      },
      "known vs. unrecognised": {
        "locs": [
          "1960s news photograph street candid",
          "1960s photojournalism candid street",
          "colour slide transparency 1960s portrait"
        ],
        "poses": [
          "both mid-conversation, unaware of the lens",
          "both caught off guard, mid-sentence",
          "both laughing, looking away from the camera"
        ],
        "looks": [
          "shift dress and cardigan each",
          "polo neck and tailored trousers each",
          "mod mini dress and slim suit each"
        ]
      },
      "held vs. released": {
        "locs": [
          "1950s department store portrait studio",
          "1950s news agency portrait flash",
          "medium format portrait studio sharp"
        ],
        "poses": [
          "one's arm around the other, casual and cheerful",
          "both seated, hands neatly folded, grinning",
          "both smiling brightly at the camera, close together"
        ],
        "looks": [
          "polka dot blouse and cuffed trousers each",
          "cardigan and pleated skirt each",
          "full-skirted dress and sport coat each"
        ]
      },
      "the face given vs. the face kept": {
        "locs": [
          "1990s school portrait blue gradient backdrop",
          "1990s disposable camera snapshot casual",
          "1990s portrait studio soft focus"
        ],
        "poses": [
          "both slouched together, casual and cheeky",
          "both squeezed into the frame, laughing",
          "both pulling faces at the camera, flash-lit"
        ],
        "looks": [
          "baggy jeans and baby tee each",
          "chunky trainers and tracksuit each",
          "slip dress and flannel shirt each"
        ]
      },
      "then vs. now": {
        "locs": [
          "2010s instagram square portrait early",
          "early 2000s digital camera party low resolution",
          "2000s photo print kiosk portrait"
        ],
        "poses": [
          "both captured mid-laugh, a little blurred",
          "both posing with peace signs, grainy and low-resolution",
          "both leaning in for a selfie, arms outstretched"
        ],
        "looks": [
          "hoodie and skinny jeans each",
          "casual everyday clothes each",
          "low-rise jeans and fitted tee each"
        ]
      },
      "love vs. loss": {
        "locs": [
          "1970s school photograph class outdoor",
          "1970s documentary portrait natural light",
          "instant Polaroid border white portrait"
        ],
        "poses": [
          "both leaning on each other, easy and unposed",
          "both squinting into the sun, arms around each other",
          "both relaxed, laughing at something off-frame"
        ],
        "looks": [
          "flared jeans and patterned shirt each",
          "knitted tank top and corduroy trousers each",
          "wide-lapel suit and maxi dress each"
        ]
      }
    },
    "locs": [
      "daguerreotype studio 1850s painted backdrop column",
      "early photography studio plate camera 1850s",
      "Victorian parlour formal sitting 1860s",
      "Victorian conservatory glass light 1860s",
      "cyanotype portrait early experimental",
      "Victorian photographer studio painted garden backdrop",
      "Victorian cabinet card studio velvet chair",
      "Victorian studio painted landscape backdrop",
      "Edwardian seaside portrait studio pier",
      "Edwardian country house drawing room formal",
      "Edwardian portrait studio electric light early",
      "sepia toned portrait formal studio",
      "1920s glamour portrait studio dramatic light",
      "1930s Hollywood studio portrait backdrop",
      "1920s art deco portrait studio",
      "1930s press photograph studio flash",
      "1930s documentary press photograph street",
      "1940s studio portrait wartime formal",
      "1940s press photo studio flash powder",
      "1940s railway platform homecoming platform station",
      "1940s family portrait studio Sunday best",
      "large format studio portrait 1940s sharp",
      "black and white film portrait studio grain",
      "1950s colour portrait studio Kodachrome",
      "1950s suburban garden snapshot summer",
      "1950s school portrait individual backdrop",
      "1950s department store portrait studio",
      "1950s news agency portrait flash",
      "medium format portrait studio sharp",
      "1960s portrait studio soft focus colour",
      "1960s snapshot garden party Kodak",
      "1960s photobooth strip four frames",
      "1960s news photograph street candid",
      "1960s photojournalism candid street",
      "colour slide transparency 1960s portrait",
      "1970s Polaroid instant kitchen casual",
      "1970s family portrait velvet studio backdrop",
      "1970s snapshot holiday beach Kodak",
      "1970s school photograph class outdoor",
      "1970s documentary portrait natural light",
      "instant Polaroid border white portrait",
      "1980s portrait studio laser background",
      "1980s snapshot disposable camera party",
      "1980s passport photograph strip booth",
      "1980s wedding portrait formal studio",
      "35mm film grain portrait casual snapshot",
      "1990s disposable camera snapshot casual",
      "1990s portrait studio soft focus",
      "1990s photobooth mall strip",
      "1990s school portrait blue gradient backdrop",
      "early 2000s digital camera party low resolution",
      "2000s photo print kiosk portrait",
      "2000s candid phone photograph first generation",
      "2010s instagram square portrait early"
    ],
    "poses": [
      "both seated upright, hands folded, calm and proud",
      "one seated, the other standing with a hand on the chair back",
      "both slightly blurred, unable to hold still for the long exposure",
      "both formally posed, one seated, one standing behind",
      "both in profile, facing each other with a hint of a smile",
      "one holding a parasol, the other's hand resting on a column",
      "both glamorous and aloof, chins tilted to the light",
      "both seated close, intimate and poised",
      "one resting a chin on the other's shoulder, eyes to camera",
      "both confident, looking straight into the lens",
      "one holding the other's hand, composed and formal",
      "both standing close, a warm smile in their eyes",
      "both smiling brightly at the camera, close together",
      "one's arm around the other, casual and cheerful",
      "both seated, hands neatly folded, grinning",
      "both laughing, looking away from the camera",
      "both mid-conversation, unaware of the lens",
      "both caught off guard, mid-sentence",
      "both relaxed, laughing at something off-frame",
      "both leaning on each other, easy and unposed",
      "both squinting into the sun, arms around each other",
      "both striking a confident pose, shoulders squared",
      "both laughing mid-party, flash-lit and red-eyed",
      "both posed upright and proud, chins lifted, utterly still",
      "both pulling faces at the camera, flash-lit",
      "both slouched together, casual and cheeky",
      "both squeezed into the frame, laughing",
      "both leaning in for a selfie, arms outstretched",
      "both captured mid-laugh, a little blurred",
      "both posing with peace signs, grainy and low-resolution"
    ],
    "looks": [
      "high-collared black dress and dark frock coat each",
      "heavy wool coat and bonnet each",
      "stiff white collar and buttoned waistcoat each",
      "lace blouse and long skirt with a dark jacket each",
      "striped blazer and boater hat each",
      "white summer dress and linen suit each",
      "beaded flapper dress and dinner suit each",
      "bias-cut satin gown and slim tuxedo each",
      "sleek finger waves and pinstripe suit each",
      "utility dress and military uniform each",
      "Sunday best coat and hat each",
      "tailored suit and victory-roll hair each",
      "full-skirted dress and sport coat each",
      "polka dot blouse and cuffed trousers each",
      "cardigan and pleated skirt each",
      "mod mini dress and slim suit each",
      "shift dress and cardigan each",
      "polo neck and tailored trousers each",
      "wide-lapel suit and maxi dress each",
      "flared jeans and patterned shirt each",
      "knitted tank top and corduroy trousers each",
      "power-shoulder dress and double-breasted suit each",
      "neon sweatshirt and acid-wash jeans each",
      "permed hair and pastel suit each",
      "slip dress and flannel shirt each",
      "baggy jeans and baby tee each",
      "chunky trainers and tracksuit each",
      "low-rise jeans and fitted tee each",
      "hoodie and skinny jeans each",
      "casual everyday clothes each"
    ],
    "promptPrefix": "Authentic period portrait photograph, historically accurate to the era and photographic technology depicted — ",
    "promptSuffix": "Period-accurate photographic format, lighting, costume and aesthetic throughout, as if genuinely taken then.",
    "variantDirectives": [
      "Wide period frame, the sitters small within the studio or street: ",
      "Full-length period frame, posture and gesture carry the feeling: ",
      "Tight period portrait, faces fill the frame: ",
      "Stark single-light period composition, plain and minimal: ",
      "The period setting dominates the frame, the sitters secondary: ",
      "Period clothing takes centre stage, the sitters framed to show the dress: "
    ]
  },
  {
    "id": "retro",
    "name": "THE RETRO",
    "sub": "Disco, Arcades & Mixtape Magic",
    "color": "#e84a9c",
    "tensions": [
      "rewind vs. fast-forward",
      "analog vs. glitter",
      "nostalgia vs. now",
      "mixtape vs. playlist",
      "cool vs. cheesy",
      "disco vs. dream",
      "pixel vs. neon",
      "sock hop vs. slow dance",
      "jukebox vs. boombox",
      "scrunchie vs. sweatband",
      "retro vs. future",
      "golden age vs. golden hour",
      "mall vs. moon",
      "slow dance vs. high score",
      "vinyl vs. VHS",
      "sleepover vs. spotlight",
      "kodachrome vs. glitter",
      "dial-up vs. disco ball",
      "then vs. tonight",
      "trend vs. timeless"
    ],
    "locs": [
      "roller disco rink under a mirror ball",
      "1970s disco floor lit from below",
      "roller rink snack bar with checkerboard tiles",
      "skate shop wall of neon wheels and posters",
      "retro bowling alley with glowing scoreboards",
      "1970s conversation pit lounge with shag carpet",
      "velvet rope entrance of a glittering nightclub",
      "neon arcade lined with glowing cabinets",
      "80s shopping mall fountain with potted palms",
      "mall food court under skylights",
      "record and cassette shop with walls of tapes",
      "video rental store aisle of VHS covers",
      "photo booth at the mall entrance",
      "mini-golf course with neon obstacles",
      "drive-in movie lot with a giant screen",
      "1950s diner booth with a jukebox",
      "convertible parked under a neon motel sign",
      "sock hop gym with streamers",
      "malt shop counter with striped awnings",
      "tailfin car on an empty desert road",
      "vintage gas pump forecourt at sunset",
      "90s sitcom-style living room with a plaid couch",
      "teen bedroom plastered with posters",
      "slumber party in a fairy-lit bedroom",
      "stairwell covered in rave flyers",
      "internet cafe with chunky monitors",
      "Y2K mall escalator under glitter lights",
      "skate park with 90s graffiti",
      "swinging-sixties London street with a phone box",
      "mod scooter rally on a seafront",
      "go-go club with a checkerboard floor",
      "psychedelic poster-covered flat",
      "record shop listening booth",
      "Carnaby-style boutique with mini-skirts",
      "hippie van parked in a flower field",
      "atomic-age living room with a starburst clock",
      "retro-futurist diner with chrome and neon",
      "world's fair pavilion with a silver rocket",
      "showroom of glowing television sets",
      "suburban lawn party with a transistor radio",
      "vintage airport lounge with tulip chairs"
    ],
    "poses": [
      "both skating hand in hand, one backward, one laughing",
      "both striking a disco pointing pose, sparkles raining down",
      "one spinning the other under an arm, both grinning",
      "both gliding in sync, arms swinging",
      "both leaning over a joystick, tongues out, mid-game",
      "both squeezed behind the curtain, making silly faces",
      "one handing the other a giant prize, grinning",
      "both striking a pose against a wall of colour",
      "both sharing one milkshake with two straws",
      "both dancing the twist, knees bent, hair flying",
      "both lounging on the hood, shades on",
      "both striking a cool pose, cool as ice",
      "both sprawled on the cushions, sharing a bowl of cereal",
      "both on the carpet with a boombox, mid-dance",
      "both on a skateboard, one riding, one hanging on",
      "both holding up a chunky phone, posing for a selfie",
      "both leaning on their ride, cool and carefree",
      "both doing the Watusi, arms swinging",
      "both flashing peace signs, flowers in their hair",
      "one in the passenger seat, the other perched on the bonnet",
      "both gazing up at the gleaming silver spire, delighted",
      "both posing like a catalogue cover, perfect smiles",
      "both mid-twist, laughing, skirts flaring",
      "both toasting with cocktails, shoulders touching"
    ],
    "looks": [
      "bell-bottoms and platform shoes each",
      "sequin halter tops and flared suits each",
      "satin jumpsuits and big collars each",
      "acid-wash denim and neon windbreakers each",
      "pastel suits with shoulder pads and big hair each",
      "legwarmers, sweatbands and bright tracksuits each",
      "poodle skirt and letterman jacket each",
      "pompadour, leather jacket and cuffed jeans each",
      "polka dot dress and rolled-up denim each",
      "flannel, baggy jeans and chokers each",
      "bucket hats, tracksuits and butterfly clips each",
      "low-rise jeans, glitter and baby tees each",
      "mini dress and slim suit each",
      "tie-dye and flared jeans each",
      "mod parka and shift dress each",
      "space-age silver and white outfits each",
      "atomic-print dresses and skinny ties each",
      "1960s jumpsuits and go-go boots each"
    ],
    "promptSuffix": "Colour grade: warm saturated vintage film colour, soft flash glow, gentle grain.",
    "affinities": {
      "rewind vs. fast-forward": {
        "locs": [
          "90s sitcom-style living room with a plaid couch",
          "teen bedroom plastered with posters",
          "slumber party in a fairy-lit bedroom"
        ],
        "poses": [
          "both sprawled on the cushions, sharing a bowl of cereal",
          "both on the carpet with a boombox, mid-dance",
          "both on a skateboard, one riding, one hanging on"
        ],
        "looks": [
          "flannel, baggy jeans and chokers each",
          "bucket hats, tracksuits and butterfly clips each",
          "low-rise jeans, glitter and baby tees each"
        ]
      },
      "analog vs. glitter": {
        "locs": [
          "roller disco rink under a mirror ball",
          "1970s disco floor lit from below",
          "roller rink snack bar with checkerboard tiles"
        ],
        "poses": [
          "both skating hand in hand, one backward, one laughing",
          "both striking a disco pointing pose, sparkles raining down",
          "one spinning the other under an arm, both grinning"
        ],
        "looks": [
          "bell-bottoms and platform shoes each",
          "sequin halter tops and flared suits each",
          "satin jumpsuits and big collars each"
        ]
      },
      "nostalgia vs. now": {
        "locs": [
          "stairwell covered in rave flyers",
          "internet cafe with chunky monitors",
          "Y2K mall escalator under glitter lights"
        ],
        "poses": [
          "both on the carpet with a boombox, mid-dance",
          "both on a skateboard, one riding, one hanging on",
          "both holding up a chunky phone, posing for a selfie"
        ],
        "looks": [
          "bucket hats, tracksuits and butterfly clips each",
          "low-rise jeans, glitter and baby tees each",
          "flannel, baggy jeans and chokers each"
        ]
      },
      "mixtape vs. playlist": {
        "locs": [
          "neon arcade lined with glowing cabinets",
          "80s shopping mall fountain with potted palms",
          "mall food court under skylights"
        ],
        "poses": [
          "both leaning over a joystick, tongues out, mid-game",
          "both squeezed behind the curtain, making silly faces",
          "one handing the other a giant prize, grinning"
        ],
        "looks": [
          "acid-wash denim and neon windbreakers each",
          "pastel suits with shoulder pads and big hair each",
          "legwarmers, sweatbands and bright tracksuits each"
        ]
      },
      "cool vs. cheesy": {
        "locs": [
          "drive-in movie lot with a giant screen",
          "1950s diner booth with a jukebox",
          "convertible parked under a neon motel sign"
        ],
        "poses": [
          "both sharing one milkshake with two straws",
          "both dancing the twist, knees bent, hair flying",
          "both lounging on the hood, shades on"
        ],
        "looks": [
          "poodle skirt and letterman jacket each",
          "pompadour, leather jacket and cuffed jeans each",
          "polka dot dress and rolled-up denim each"
        ]
      },
      "disco vs. dream": {
        "locs": [
          "skate shop wall of neon wheels and posters",
          "retro bowling alley with glowing scoreboards",
          "1970s conversation pit lounge with shag carpet"
        ],
        "poses": [
          "both striking a disco pointing pose, sparkles raining down",
          "one spinning the other under an arm, both grinning",
          "both gliding in sync, arms swinging"
        ],
        "looks": [
          "sequin halter tops and flared suits each",
          "satin jumpsuits and big collars each",
          "bell-bottoms and platform shoes each"
        ]
      },
      "pixel vs. neon": {
        "locs": [
          "record and cassette shop with walls of tapes",
          "video rental store aisle of VHS covers",
          "photo booth at the mall entrance"
        ],
        "poses": [
          "both squeezed behind the curtain, making silly faces",
          "one handing the other a giant prize, grinning",
          "both striking a pose against a wall of colour"
        ],
        "looks": [
          "pastel suits with shoulder pads and big hair each",
          "legwarmers, sweatbands and bright tracksuits each",
          "acid-wash denim and neon windbreakers each"
        ]
      },
      "sock hop vs. slow dance": {
        "locs": [
          "sock hop gym with streamers",
          "malt shop counter with striped awnings",
          "tailfin car on an empty desert road"
        ],
        "poses": [
          "both dancing the twist, knees bent, hair flying",
          "both lounging on the hood, shades on",
          "both striking a cool pose, cool as ice"
        ],
        "looks": [
          "pompadour, leather jacket and cuffed jeans each",
          "polka dot dress and rolled-up denim each",
          "poodle skirt and letterman jacket each"
        ]
      },
      "jukebox vs. boombox": {
        "locs": [
          "vintage gas pump forecourt at sunset",
          "drive-in movie lot with a giant screen",
          "1950s diner booth with a jukebox"
        ],
        "poses": [
          "both lounging on the hood, shades on",
          "both striking a cool pose, cool as ice",
          "both sharing one milkshake with two straws"
        ],
        "looks": [
          "polka dot dress and rolled-up denim each",
          "poodle skirt and letterman jacket each",
          "pompadour, leather jacket and cuffed jeans each"
        ]
      },
      "scrunchie vs. sweatband": {
        "locs": [
          "skate park with 90s graffiti",
          "90s sitcom-style living room with a plaid couch",
          "teen bedroom plastered with posters"
        ],
        "poses": [
          "both on a skateboard, one riding, one hanging on",
          "both holding up a chunky phone, posing for a selfie",
          "both sprawled on the cushions, sharing a bowl of cereal"
        ],
        "looks": [
          "low-rise jeans, glitter and baby tees each",
          "flannel, baggy jeans and chokers each",
          "bucket hats, tracksuits and butterfly clips each"
        ]
      },
      "retro vs. future": {
        "locs": [
          "atomic-age living room with a starburst clock",
          "retro-futurist diner with chrome and neon",
          "world's fair pavilion with a silver rocket"
        ],
        "poses": [
          "both gazing up at the gleaming silver spire, delighted",
          "both posing like a catalogue cover, perfect smiles",
          "both mid-twist, laughing, skirts flaring"
        ],
        "looks": [
          "space-age silver and white outfits each",
          "atomic-print dresses and skinny ties each",
          "1960s jumpsuits and go-go boots each"
        ]
      },
      "golden age vs. golden hour": {
        "locs": [
          "convertible parked under a neon motel sign",
          "sock hop gym with streamers",
          "malt shop counter with striped awnings"
        ],
        "poses": [
          "both striking a cool pose, cool as ice",
          "both sharing one milkshake with two straws",
          "both dancing the twist, knees bent, hair flying"
        ],
        "looks": [
          "poodle skirt and letterman jacket each",
          "pompadour, leather jacket and cuffed jeans each",
          "polka dot dress and rolled-up denim each"
        ]
      },
      "mall vs. moon": {
        "locs": [
          "showroom of glowing television sets",
          "suburban lawn party with a transistor radio",
          "vintage airport lounge with tulip chairs"
        ],
        "poses": [
          "both posing like a catalogue cover, perfect smiles",
          "both mid-twist, laughing, skirts flaring",
          "both toasting with cocktails, shoulders touching"
        ],
        "looks": [
          "atomic-print dresses and skinny ties each",
          "1960s jumpsuits and go-go boots each",
          "space-age silver and white outfits each"
        ]
      },
      "slow dance vs. high score": {
        "locs": [
          "mini-golf course with neon obstacles",
          "neon arcade lined with glowing cabinets",
          "80s shopping mall fountain with potted palms"
        ],
        "poses": [
          "one handing the other a giant prize, grinning",
          "both striking a pose against a wall of colour",
          "both leaning over a joystick, tongues out, mid-game"
        ],
        "looks": [
          "legwarmers, sweatbands and bright tracksuits each",
          "acid-wash denim and neon windbreakers each",
          "pastel suits with shoulder pads and big hair each"
        ]
      },
      "vinyl vs. VHS": {
        "locs": [
          "mall food court under skylights",
          "record and cassette shop with walls of tapes",
          "video rental store aisle of VHS covers"
        ],
        "poses": [
          "both striking a pose against a wall of colour",
          "both leaning over a joystick, tongues out, mid-game",
          "both squeezed behind the curtain, making silly faces"
        ],
        "looks": [
          "acid-wash denim and neon windbreakers each",
          "pastel suits with shoulder pads and big hair each",
          "legwarmers, sweatbands and bright tracksuits each"
        ]
      },
      "sleepover vs. spotlight": {
        "locs": [
          "slumber party in a fairy-lit bedroom",
          "stairwell covered in rave flyers",
          "internet cafe with chunky monitors"
        ],
        "poses": [
          "both holding up a chunky phone, posing for a selfie",
          "both sprawled on the cushions, sharing a bowl of cereal",
          "both on the carpet with a boombox, mid-dance"
        ],
        "looks": [
          "flannel, baggy jeans and chokers each",
          "bucket hats, tracksuits and butterfly clips each",
          "low-rise jeans, glitter and baby tees each"
        ]
      },
      "kodachrome vs. glitter": {
        "locs": [
          "swinging-sixties London street with a phone box",
          "mod scooter rally on a seafront",
          "go-go club with a checkerboard floor"
        ],
        "poses": [
          "both leaning on their ride, cool and carefree",
          "both doing the Watusi, arms swinging",
          "both flashing peace signs, flowers in their hair"
        ],
        "looks": [
          "mini dress and slim suit each",
          "tie-dye and flared jeans each",
          "mod parka and shift dress each"
        ]
      },
      "dial-up vs. disco ball": {
        "locs": [
          "velvet rope entrance of a glittering nightclub",
          "roller disco rink under a mirror ball",
          "1970s disco floor lit from below"
        ],
        "poses": [
          "one spinning the other under an arm, both grinning",
          "both gliding in sync, arms swinging",
          "both skating hand in hand, one backward, one laughing"
        ],
        "looks": [
          "satin jumpsuits and big collars each",
          "bell-bottoms and platform shoes each",
          "sequin halter tops and flared suits each"
        ]
      },
      "then vs. tonight": {
        "locs": [
          "psychedelic poster-covered flat",
          "record shop listening booth",
          "Carnaby-style boutique with mini-skirts"
        ],
        "poses": [
          "both doing the Watusi, arms swinging",
          "both flashing peace signs, flowers in their hair",
          "one in the passenger seat, the other perched on the bonnet"
        ],
        "looks": [
          "tie-dye and flared jeans each",
          "mod parka and shift dress each",
          "mini dress and slim suit each"
        ]
      },
      "trend vs. timeless": {
        "locs": [
          "hippie van parked in a flower field",
          "swinging-sixties London street with a phone box",
          "mod scooter rally on a seafront"
        ],
        "poses": [
          "both flashing peace signs, flowers in their hair",
          "one in the passenger seat, the other perched on the bonnet",
          "both leaning on their ride, cool and carefree"
        ],
        "looks": [
          "mod parka and shift dress each",
          "mini dress and slim suit each",
          "tie-dye and flared jeans each"
        ]
      }
    }
  },
  {
    "id": "space",
    "name": "THE SPACE",
    "sub": "Mission Control, Pale Blue Dot & the Long Way Home",
    "color": "#0a1a4a",
    "tensions": [
      "the mission vs. the person",
      "vastness vs. the small craft",
      "home vs. the void",
      "the launch vs. the return",
      "earth vs. orbit",
      "the astronaut vs. the human",
      "technical vs. emotional",
      "the countdown vs. the silence",
      "going vs. coming back",
      "the pale blue dot vs. the infinite"
    ],
    "affinities": {
      "the mission vs. the person": {
        "locs": [
          "a 1969 mission control room of glowing consoles and cigarette smoke",
          "a flight control floor at the moment of success",
          "a control room doorway lit by the big screen's glow"
        ],
        "poses": [
          "both leaping up from their desks cheering, papers in the air",
          "both gripping headsets, waiting for the signal",
          "both shaking hands, grinning with relief"
        ],
        "looks": [
          "short-sleeved white shirt skinny tie and headset each",
          "horn-rimmed glasses and pocket protector each",
          "controller waistcoat and rolled sleeves each"
        ]
      },
      "vastness vs. the small craft": {
        "locs": [
          "a grey cratered lunar plain under a black sky",
          "a lander's leg and long shadows on grey dust",
          "a ridge of grey dust with a small planted flag"
        ],
        "poses": [
          "both bounding in low gravity, dust kicking up",
          "both planting a flag side by side",
          "both kneeling to collect rock samples"
        ],
        "looks": [
          "bulky white spacesuit, helmet under one arm each",
          "dust-grey suit with the visor raised each",
          "suit with gloved hands and a chest camera each"
        ]
      },
      "home vs. the void": {
        "locs": [
          "a cramped space station module crowded with cables",
          "a module wall of laptops and floating tools",
          "a sleeping nook of bags clipped to the wall"
        ],
        "poses": [
          "both floating weightless, hair drifting",
          "both upside down, laughing at a floating droplet",
          "both tethered at the wall, sharing a meal pouch"
        ],
        "looks": [
          "blue flight suit and soft cap each",
          "polo shirt and soft trousers each",
          "thermal long sleeves and socks each"
        ]
      },
      "the launch vs. the return": {
        "locs": [
          "a pre-launch suit-up room with white suits on racks",
          "a gantry walkway to a towering rocket at dawn",
          "a crew van beside the launch pad in pale light"
        ],
        "poses": [
          "both checking each other's suit seals, excited smiles",
          "both walking out arm in arm toward the gantry",
          "both waving as the van door closes"
        ],
        "looks": [
          "orange launch suit and white helmet each",
          "white pressure suit with a breathing hose each",
          "blue crew jacket and boots each"
        ]
      },
      "earth vs. orbit": {
        "locs": [
          "a station cupola window with Earth glowing blue below",
          "a dome of windows over the curve of the planet",
          "a porthole at sunrise over a vast ocean"
        ],
        "poses": [
          "both pressed to the glass, staring at the planet",
          "both floating together gazing down in wonder",
          "both hand in hand watching a sunrise from orbit"
        ],
        "looks": [
          "flight suit with mission patches each",
          "soft grey mission polo each",
          "thermal sleeves and name tag each"
        ]
      },
      "the astronaut vs. the human": {
        "locs": [
          "a 1960s canteen of formica tables and trays",
          "a suburban backyard barbecue near the space centre",
          "a motel pool near the launch site at dusk"
        ],
        "poses": [
          "both laughing over a tray of food",
          "both leaning on the grill, shirt sleeves rolled",
          "both sitting on the pool edge with drinks, watching the sky"
        ],
        "looks": [
          "short-sleeved shirt and slacks each, 1960s",
          "1960s summer dress and chinos each",
          "casual cardigan and slacks each"
        ]
      },
      "technical vs. emotional": {
        "locs": [
          "a huge training pool holding a submerged station mock-up",
          "a centrifuge room with a giant spinning arm",
          "a simulator cabin of switches and dials"
        ],
        "poses": [
          "both in diving suits mid-descent, bubbles rising",
          "both buckled in, cheeks pulled back by the spin",
          "both grinning in the simulator seats, thumbs up"
        ],
        "looks": [
          "bulky training suit and diving helmet each",
          "blue flight overalls and soft cap each",
          "white training suit with sensors each"
        ]
      },
      "the countdown vs. the silence": {
        "locs": [
          "a windswept Soviet launch site on the steppe",
          "a cosmonaut dressing room of heavy orange suits",
          "a steppe railway with a rocket rolling out at dawn"
        ],
        "poses": [
          "both standing proudly in full suits, helmets under their arms",
          "both saluting beside the rocket",
          "both walking the steppe toward the launch pad"
        ],
        "looks": [
          "orange cosmonaut suit with red lettering each",
          "grey flight overalls and leather cap each",
          "dress uniform with medals each"
        ]
      },
      "going vs. coming back": {
        "locs": [
          "an orange capsule bobbing in a calm ocean",
          "a navy recovery ship deck at sunrise",
          "a helicopter pad above a blue sea"
        ],
        "poses": [
          "both emerging from the hatch, squinting into the sun",
          "both embraced by rescue swimmers, grinning and triumphant",
          "both stepping onto the deck, legs wobbly"
        ],
        "looks": [
          "wrinkled flight suit and soaked hair each",
          "orange flotation collar over a flight suit each",
          "navy blanket over a flight suit each"
        ]
      },
      "the pale blue dot vs. the infinite": {
        "locs": [
          "a sleek white capsule interior with a huge window",
          "a launch viewing lounge of glass and screens",
          "a desert spaceport hangar at dawn"
        ],
        "poses": [
          "both gasping at the window in wonder",
          "both buckling in, hands clasped",
          "both floating with arms outstretched, laughing"
        ],
        "looks": [
          "sleek navy flight suit each",
          "minimalist white jumpsuit each",
          "tailored dark flight jacket each"
        ]
      }
    },
    "locs": [
      "a 1969 mission control room of glowing consoles and cigarette smoke",
      "a flight control floor at the moment of success",
      "a control room doorway lit by the big screen's glow",
      "a grey cratered lunar plain under a black sky",
      "a lander's leg and long shadows on grey dust",
      "a ridge of grey dust with a small planted flag",
      "a cramped space station module crowded with cables",
      "a module wall of laptops and floating tools",
      "a sleeping nook of bags clipped to the wall",
      "a pre-launch suit-up room with white suits on racks",
      "a gantry walkway to a towering rocket at dawn",
      "a crew van beside the launch pad in pale light",
      "a station cupola window with Earth glowing blue below",
      "a dome of windows over the curve of the planet",
      "a porthole at sunrise over a vast ocean",
      "a 1960s canteen of formica tables and trays",
      "a suburban backyard barbecue near the space centre",
      "a motel pool near the launch site at dusk",
      "a huge training pool holding a submerged station mock-up",
      "a centrifuge room with a giant spinning arm",
      "a simulator cabin of switches and dials",
      "a windswept Soviet launch site on the steppe",
      "a cosmonaut dressing room of heavy orange suits",
      "a steppe railway with a rocket rolling out at dawn",
      "an orange capsule bobbing in a calm ocean",
      "a navy recovery ship deck at sunrise",
      "a helicopter pad above a blue sea",
      "a sleek white capsule interior with a huge window",
      "a launch viewing lounge of glass and screens",
      "a desert spaceport hangar at dawn"
    ],
    "poses": [
      "both leaping up from their desks cheering, papers in the air",
      "both gripping headsets, waiting for the signal",
      "both shaking hands, grinning with relief",
      "both bounding in low gravity, dust kicking up",
      "both planting a flag side by side",
      "both kneeling to collect rock samples",
      "both floating weightless, hair drifting",
      "both upside down, laughing at a floating droplet",
      "both tethered at the wall, sharing a meal pouch",
      "both checking each other's suit seals, excited smiles",
      "both walking out arm in arm toward the gantry",
      "both waving as the van door closes",
      "both pressed to the glass, staring at the planet",
      "both floating together gazing down in wonder",
      "both hand in hand watching a sunrise from orbit",
      "both laughing over a tray of food",
      "both leaning on the grill, shirt sleeves rolled",
      "both sitting on the pool edge with drinks, watching the sky",
      "both in diving suits mid-descent, bubbles rising",
      "both buckled in, cheeks pulled back by the spin",
      "both grinning in the simulator seats, thumbs up",
      "both standing proudly in full suits, helmets under their arms",
      "both saluting beside the rocket",
      "both walking the steppe toward the launch pad",
      "both emerging from the hatch, squinting into the sun",
      "both embraced by rescue swimmers, grinning and triumphant",
      "both stepping onto the deck, legs wobbly",
      "both gasping at the window in wonder",
      "both buckling in, hands clasped",
      "both floating with arms outstretched, laughing"
    ],
    "looks": [
      "short-sleeved white shirt skinny tie and headset each",
      "horn-rimmed glasses and pocket protector each",
      "controller waistcoat and rolled sleeves each",
      "bulky white spacesuit, helmet under one arm each",
      "dust-grey suit with the visor raised each",
      "suit with gloved hands and a chest camera each",
      "blue flight suit and soft cap each",
      "polo shirt and soft trousers each",
      "thermal long sleeves and socks each",
      "orange launch suit and white helmet each",
      "white pressure suit with a breathing hose each",
      "blue crew jacket and boots each",
      "flight suit with mission patches each",
      "soft grey mission polo each",
      "thermal sleeves and name tag each",
      "short-sleeved shirt and slacks each, 1960s",
      "1960s summer dress and chinos each",
      "casual cardigan and slacks each",
      "bulky training suit and diving helmet each",
      "blue flight overalls and soft cap each",
      "white training suit with sensors each",
      "orange cosmonaut suit with red lettering each",
      "grey flight overalls and leather cap each",
      "dress uniform with medals each",
      "wrinkled flight suit and soaked hair each",
      "orange flotation collar over a flight suit each",
      "navy blanket over a flight suit each",
      "sleek navy flight suit each",
      "minimalist white jumpsuit each",
      "tailored dark flight jacket each"
    ],
    "promptPrefix": "Space photography aesthetic — the specific visual language of real space imagery from NASA, ESA and the Soviet programme — documentary candid quality — ",
    "promptSuffix": "Render with the quality of real space imagery: documentary, candid, human and warm despite the context. Not science fiction.",
    "variantDirectives": [
      "Wide frame of the whole room or vista, the figures small within it: ",
      "Full-length candid frame, posture and gesture carry the feeling: ",
      "Tight candid close-up, faces fill the frame: ",
      "Single source of light, stark and minimal: ",
      "The hardware and setting dominate the frame, the figures secondary: ",
      "Flight suits and period clothing take centre stage, the figures framed to show them: "
    ]
  },
  {
    "id": "surreal",
    "name": "THE SURREAL",
    "sub": "Impossible & Dreamlike",
    "color": "#9955cc",
    "tensions": [
      "real vs. impossible",
      "waking vs. dreaming",
      "gravity vs. float",
      "inside vs. outside",
      "scaled vs. vast",
      "whole vs. fragmented",
      "visible vs. transparent",
      "time vs. still",
      "organic vs. geometric",
      "self vs. mirror",
      "light vs. sourceless",
      "near vs. infinite",
      "familiar vs. wrong",
      "solid vs. dissolving",
      "one vs. many selves",
      "memory vs. place",
      "above vs. below reversed",
      "door vs. nowhere",
      "human vs. element",
      "silence vs. impossible sound"
    ],
    "locs": [
      "room floating in open sky above clouds",
      "staircase descending into ocean depth",
      "bed floating in dark space",
      "moon on ground everyone else ignores",
      "a window in an underground ceiling with the sun shining through",
      "a horizon so close you can walk up to it",
      "sky below feet walking on clouds solid",
      "a sky with two moons of different sizes",
      "corridor of infinite identical doors",
      "library with books falling upward slowly",
      "kitchen with ocean instead of floor",
      "office with desert instead of carpet",
      "train arriving through bedroom wall",
      "telephone booth inside out ringing",
      "a spiral staircase that goes up and down at once",
      "window looking at same room from inside",
      "door knob too large to turn reasonable",
      "forest growing on ceiling roots up",
      "a field of house-sized flowers",
      "door in middle of open field nowhere",
      "a wedding beneath the water, everyone somehow dry",
      "eye looking back from pond surface",
      "a tree growing sideways, defying gravity",
      "rain falling upward",
      "snow falling in one spot only precision",
      "an enormous clock face you can walk on",
      "mirror room reflecting into infinity",
      "a painting you can step into",
      "shadows that fall in the wrong direction",
      "melting clocks all showing different times",
      "a crowd all moving in one direction",
      "two of the same place at the same time",
      "echo of selves visible slight delay",
      "objects frozen mid-fall",
      "a full-size chessboard landscape",
      "city inverted above head walking",
      "mouth of cave that is a face enormous",
      "hands visible not the body they belong",
      "animals behaving like people",
      "architecture bending around you"
    ],
    "poses": [
      "both floating, arms at their sides, completely calm",
      "one sitting cross-legged on nothing, the other reading beside them",
      "both walking upward, as if it were the ordinary way",
      "both looking at the impossible with polite interest",
      "one opening a door to the room they just left",
      "both calmly sitting while the room rearranges around them",
      "one upside down, the other carrying on a normal conversation",
      "both reaching into a hole in the air, curious",
      "both standing in the rain that stops exactly at them",
      "one holding the sun like a balloon, the other holding the moon",
      "both lying back as the world turns slowly over them",
      "both eating something made of air, savouring it",
      "one waving at themselves from across the room",
      "both facing their own reflection, touching it",
      "one is the other's reflection, glitching slightly",
      "both standing in two places, both versions visible",
      "both enormous and tiny in the same frame",
      "one turning into a flock of birds, the other watching with interest",
      "both walking through each other, briefly",
      "both reading the same book, with different stories"
    ],
    "looks": [
      "clothes made of shifting watercolour each",
      "clouds worn as garments, casually each",
      "constellation patterns glowing subtly each",
      "pyjamas, perfectly calm in the wrong place each",
      "workwear in a wildly wrong place each",
      "formal wear with one surreal detail each",
      "outfits entirely of growing flowers each",
      "ocean as skirt and jacket respectively",
      "coats of frozen fog worn naturally each",
      "a suit of mirrored fragments each",
      "clothes in inverted colours each",
      "one fully dressed, one in white reflection each",
      "gowns dissolving into moths at the hem each",
      "outfit with one extra arm or sleeve each",
      "garments printed with something impossible each"
    ],
    "affinities": {
      "real vs. impossible": {
        "locs": [
          "corridor of infinite identical doors",
          "library with books falling upward slowly",
          "kitchen with ocean instead of floor"
        ],
        "poses": [
          "one opening a door to the room they just left",
          "both calmly sitting while the room rearranges around them",
          "one upside down, the other carrying on a normal conversation"
        ],
        "looks": [
          "pyjamas, perfectly calm in the wrong place each",
          "workwear in a wildly wrong place each",
          "formal wear with one surreal detail each"
        ]
      },
      "waking vs. dreaming": {
        "locs": [
          "room floating in open sky above clouds",
          "staircase descending into ocean depth",
          "bed floating in dark space"
        ],
        "poses": [
          "both floating, arms at their sides, completely calm",
          "one sitting cross-legged on nothing, the other reading beside them",
          "both walking upward, as if it were the ordinary way"
        ],
        "looks": [
          "clothes made of shifting watercolour each",
          "clouds worn as garments, casually each",
          "constellation patterns glowing subtly each"
        ]
      },
      "gravity vs. float": {
        "locs": [
          "moon on ground everyone else ignores",
          "a window in an underground ceiling with the sun shining through",
          "a horizon so close you can walk up to it"
        ],
        "poses": [
          "one sitting cross-legged on nothing, the other reading beside them",
          "both walking upward, as if it were the ordinary way",
          "both looking at the impossible with polite interest"
        ],
        "looks": [
          "clouds worn as garments, casually each",
          "constellation patterns glowing subtly each",
          "clothes made of shifting watercolour each"
        ]
      },
      "inside vs. outside": {
        "locs": [
          "office with desert instead of carpet",
          "train arriving through bedroom wall",
          "telephone booth inside out ringing"
        ],
        "poses": [
          "both calmly sitting while the room rearranges around them",
          "one upside down, the other carrying on a normal conversation",
          "both reaching into a hole in the air, curious"
        ],
        "looks": [
          "workwear in a wildly wrong place each",
          "formal wear with one surreal detail each",
          "pyjamas, perfectly calm in the wrong place each"
        ]
      },
      "scaled vs. vast": {
        "locs": [
          "a full-size chessboard landscape",
          "city inverted above head walking",
          "mouth of cave that is a face enormous"
        ],
        "poses": [
          "both enormous and tiny in the same frame",
          "one turning into a flock of birds, the other watching with interest",
          "both walking through each other, briefly"
        ],
        "looks": [
          "gowns dissolving into moths at the hem each",
          "outfit with one extra arm or sleeve each",
          "garments printed with something impossible each"
        ]
      },
      "whole vs. fragmented": {
        "locs": [
          "an enormous clock face you can walk on",
          "mirror room reflecting into infinity",
          "a painting you can step into"
        ],
        "poses": [
          "one waving at themselves from across the room",
          "both facing their own reflection, touching it",
          "one is the other's reflection, glitching slightly"
        ],
        "looks": [
          "a suit of mirrored fragments each",
          "clothes in inverted colours each",
          "one fully dressed, one in white reflection each"
        ]
      },
      "visible vs. transparent": {
        "locs": [
          "shadows that fall in the wrong direction",
          "melting clocks all showing different times",
          "a crowd all moving in one direction"
        ],
        "poses": [
          "both facing their own reflection, touching it",
          "one is the other's reflection, glitching slightly",
          "both standing in two places, both versions visible"
        ],
        "looks": [
          "clothes in inverted colours each",
          "one fully dressed, one in white reflection each",
          "a suit of mirrored fragments each"
        ]
      },
      "time vs. still": {
        "locs": [
          "two of the same place at the same time",
          "echo of selves visible slight delay",
          "objects frozen mid-fall"
        ],
        "poses": [
          "one is the other's reflection, glitching slightly",
          "both standing in two places, both versions visible",
          "one waving at themselves from across the room"
        ],
        "looks": [
          "one fully dressed, one in white reflection each",
          "a suit of mirrored fragments each",
          "clothes in inverted colours each"
        ]
      },
      "organic vs. geometric": {
        "locs": [
          "forest growing on ceiling roots up",
          "a field of house-sized flowers",
          "door in middle of open field nowhere"
        ],
        "poses": [
          "both standing in the rain that stops exactly at them",
          "one holding the sun like a balloon, the other holding the moon",
          "both lying back as the world turns slowly over them"
        ],
        "looks": [
          "outfits entirely of growing flowers each",
          "ocean as skirt and jacket respectively",
          "coats of frozen fog worn naturally each"
        ]
      },
      "self vs. mirror": {
        "locs": [
          "an enormous clock face you can walk on",
          "mirror room reflecting into infinity",
          "a painting you can step into"
        ],
        "poses": [
          "both standing in two places, both versions visible",
          "one waving at themselves from across the room",
          "both facing their own reflection, touching it"
        ],
        "looks": [
          "a suit of mirrored fragments each",
          "clothes in inverted colours each",
          "one fully dressed, one in white reflection each"
        ]
      },
      "light vs. sourceless": {
        "locs": [
          "sky below feet walking on clouds solid",
          "a sky with two moons of different sizes",
          "room floating in open sky above clouds"
        ],
        "poses": [
          "both walking upward, as if it were the ordinary way",
          "both looking at the impossible with polite interest",
          "both floating, arms at their sides, completely calm"
        ],
        "looks": [
          "constellation patterns glowing subtly each",
          "clothes made of shifting watercolour each",
          "clouds worn as garments, casually each"
        ]
      },
      "near vs. infinite": {
        "locs": [
          "staircase descending into ocean depth",
          "bed floating in dark space",
          "moon on ground everyone else ignores"
        ],
        "poses": [
          "both looking at the impossible with polite interest",
          "both floating, arms at their sides, completely calm",
          "one sitting cross-legged on nothing, the other reading beside them"
        ],
        "looks": [
          "clothes made of shifting watercolour each",
          "clouds worn as garments, casually each",
          "constellation patterns glowing subtly each"
        ]
      },
      "familiar vs. wrong": {
        "locs": [
          "a spiral staircase that goes up and down at once",
          "window looking at same room from inside",
          "door knob too large to turn reasonable"
        ],
        "poses": [
          "one upside down, the other carrying on a normal conversation",
          "both reaching into a hole in the air, curious",
          "one opening a door to the room they just left"
        ],
        "looks": [
          "formal wear with one surreal detail each",
          "pyjamas, perfectly calm in the wrong place each",
          "workwear in a wildly wrong place each"
        ]
      },
      "solid vs. dissolving": {
        "locs": [
          "hands visible not the body they belong",
          "animals behaving like people",
          "architecture bending around you"
        ],
        "poses": [
          "one turning into a flock of birds, the other watching with interest",
          "both walking through each other, briefly",
          "both reading the same book, with different stories"
        ],
        "looks": [
          "outfit with one extra arm or sleeve each",
          "garments printed with something impossible each",
          "gowns dissolving into moths at the hem each"
        ]
      },
      "one vs. many selves": {
        "locs": [
          "shadows that fall in the wrong direction",
          "melting clocks all showing different times",
          "a crowd all moving in one direction"
        ],
        "poses": [
          "one waving at themselves from across the room",
          "both facing their own reflection, touching it",
          "one is the other's reflection, glitching slightly"
        ],
        "looks": [
          "clothes in inverted colours each",
          "one fully dressed, one in white reflection each",
          "a suit of mirrored fragments each"
        ]
      },
      "memory vs. place": {
        "locs": [
          "a wedding beneath the water, everyone somehow dry",
          "eye looking back from pond surface",
          "a tree growing sideways, defying gravity"
        ],
        "poses": [
          "one holding the sun like a balloon, the other holding the moon",
          "both lying back as the world turns slowly over them",
          "both eating something made of air, savouring it"
        ],
        "looks": [
          "ocean as skirt and jacket respectively",
          "coats of frozen fog worn naturally each",
          "outfits entirely of growing flowers each"
        ]
      },
      "above vs. below reversed": {
        "locs": [
          "rain falling upward",
          "snow falling in one spot only precision",
          "forest growing on ceiling roots up"
        ],
        "poses": [
          "both lying back as the world turns slowly over them",
          "both eating something made of air, savouring it",
          "both standing in the rain that stops exactly at them"
        ],
        "looks": [
          "coats of frozen fog worn naturally each",
          "outfits entirely of growing flowers each",
          "ocean as skirt and jacket respectively"
        ]
      },
      "door vs. nowhere": {
        "locs": [
          "corridor of infinite identical doors",
          "library with books falling upward slowly",
          "kitchen with ocean instead of floor"
        ],
        "poses": [
          "both reaching into a hole in the air, curious",
          "one opening a door to the room they just left",
          "both calmly sitting while the room rearranges around them"
        ],
        "looks": [
          "pyjamas, perfectly calm in the wrong place each",
          "workwear in a wildly wrong place each",
          "formal wear with one surreal detail each"
        ]
      },
      "human vs. element": {
        "locs": [
          "a field of house-sized flowers",
          "door in middle of open field nowhere",
          "a wedding beneath the water, everyone somehow dry"
        ],
        "poses": [
          "both eating something made of air, savouring it",
          "both standing in the rain that stops exactly at them",
          "one holding the sun like a balloon, the other holding the moon"
        ],
        "looks": [
          "outfits entirely of growing flowers each",
          "ocean as skirt and jacket respectively",
          "coats of frozen fog worn naturally each"
        ]
      },
      "silence vs. impossible sound": {
        "locs": [
          "a full-size chessboard landscape",
          "city inverted above head walking",
          "mouth of cave that is a face enormous"
        ],
        "poses": [
          "both walking through each other, briefly",
          "both reading the same book, with different stories",
          "both enormous and tiny in the same frame"
        ],
        "looks": [
          "garments printed with something impossible each",
          "gowns dissolving into moths at the hem each",
          "outfit with one extra arm or sleeve each"
        ]
      }
    },
    "promptPrefix": "Surrealist fine art photograph, dreamlike and impossible, rendered with photographic realism but depicting something that cannot exist — ",
    "promptSuffix": "The impossible element should feel completely natural within the frame. Render with the crisp, hyper-real quality of fine art photography — the surrealism comes from the subject matter, not degraded image quality.",
    "variantDirectives": [
      "Wide frame, the figures small within the impossible scene: ",
      "Full-length frame, posture and gesture carry the strangeness: ",
      "Tight close-up, faces fill the frame: ",
      "Stark minimal composition, one calm light, nothing extra: ",
      "The impossible setting dominates the frame, the figures secondary: ",
      "Costume takes centre stage, the figures framed to show the clothes: "
    ]
  },
  {
    "id": "underground",
    "name": "THE UNDERGROUND",
    "sub": "Scenes, Crowds & Loud Rooms",
    "color": "#336655",
    "tensions": [
      "seen vs. invisible",
      "belong vs. outside",
      "mainstream vs. counter",
      "surface vs. depth",
      "loud vs. quiet rebellion",
      "known vs. discovered",
      "authentic vs. performed",
      "local vs. scene",
      "night vs. day identity",
      "old school vs. new wave",
      "pure vs. sold out",
      "insider vs. outsider",
      "crowd vs. crew",
      "signal vs. noise",
      "underground vs. above ground",
      "passion vs. cool",
      "raw vs. polished",
      "secret vs. shared",
      "found vs. lost in it",
      "now vs. then scene"
    ],
    "affinities": {
      "belong vs. outside": {
        "locs": [
          "punk DIY basement show crowd pressed against a tiny stage",
          "punk gig mosh pit crowd surfers hands in the air",
          "squat house gig graffiti walls mattress on the floor"
        ],
        "poses": [
          "both crowd surfing hands beneath them grinning",
          "one stage diving other catching mid-air",
          "both shouting lyrics fists raised sweat-soaked"
        ],
        "looks": [
          "studded leather jacket and patched vest each punk",
          "band tee ripped jeans and Docs each",
          "tartan trousers and dyed hair each punk"
        ]
      },
      "mainstream vs. counter": {
        "locs": [
          "free party warehouse rave strobe lasers packed dance floor",
          "field rave at sunrise speaker stack dancers in silhouette",
          "railway arch rave smoke machine green lasers"
        ],
        "poses": [
          "both arms raised dancing in strobe light crowd blurred behind",
          "both on each other's shoulders above the crowd glowsticks in hand",
          "both sitting on a speaker stack at dawn sweaty and smiling"
        ],
        "looks": [
          "fluoro windbreaker and bucket hat each glowsticks",
          "cargo trousers and mesh top each 90s raver",
          "holographic jacket and goggles each rave"
        ]
      },
      "surface vs. depth": {
        "locs": [
          "huge mural wall mid-paint scaffolding and spray cans below",
          "alley wheatpaste posters peeling in layers at night",
          "graffiti hall of fame wall colourful legal wall"
        ],
        "poses": [
          "one spray painting other holding the ladder looking out",
          "both pasting a poster together laughing at night",
          "both standing before the finished piece paint on their hands"
        ],
        "looks": [
          "paint-splattered overalls and respirator pulled down each",
          "black hoodie and paint-stained trousers each",
          "workwear and gloves streaked with paint each"
        ]
      },
      "loud vs. quiet rebellion": {
        "locs": [
          "grrrl punk gig tiny venue crowd singing along sweaty",
          "zine fair folding tables tote bags colourful",
          "photocopier shop at 2am copying flyers"
        ],
        "poses": [
          "both screaming lyrics front row arms around each other",
          "one handing other a zine still warm from the photocopier",
          "both sitting on the stage edge guitars across knees laughing"
        ],
        "looks": [
          "babydoll dress and combat boots with handwritten slogans each",
          "ripped tights and oversized band tee each riot grrrl",
          "thrifted floral dress and denim vest with patches each"
        ]
      },
      "known vs. discovered": {
        "locs": [
          "record fair hall crates stacked wall to wall",
          "basement record shop crates floor to ceiling gig posters",
          "flea market vinyl stall morning crates in the sun"
        ],
        "poses": [
          "both flipping crates hands touching the same record",
          "one holding a record up triumphant other grabbing for it",
          "both sharing one pair of headphones grinning"
        ],
        "looks": [
          "vintage band tee and corduroy jacket each",
          "thrifted jacket and rolled jeans each crate digger",
          "retro sportswear and beanie each record hunter"
        ]
      },
      "authentic vs. performed": {
        "locs": [
          "street cipher circle crowd ring boombox night",
          "cardboard breakdance floor park jam crowd ring",
          "90s block party fire hydrant sprinkler summer"
        ],
        "poses": [
          "one freezing mid-breakdance other cheering crowd ring around",
          "both mid-routine in sync crowd ring behind",
          "both hands up boombox between them block party"
        ],
        "looks": [
          "90s tracksuit gold chain and fitted cap each",
          "baggy jeans Timberlands and oversized hoodie each",
          "retro sportswear and bucket hat each old school hip-hop"
        ]
      },
      "local vs. scene": {
        "locs": [
          "lowrider car meet car park night chrome and candy paint",
          "boulevard cruising lowriders slow at sunset",
          "hydraulics hop contest crowd cheering"
        ],
        "poses": [
          "both leaning on a candy paint lowrider arms crossed proud",
          "both sitting on the car roof watching the hydraulics hop",
          "both cruising windows down one arm out laughing"
        ],
        "looks": [
          "pressed khakis white tee and bandana each lowrider",
          "vintage dress and sunglasses with flannel each car show",
          "pinstripe suit and fedora each classic car club"
        ]
      },
      "night vs. day identity": {
        "locs": [
          "goth club fog machine dance floor candelabras",
          "a goth picnic among old stone ruins at dusk",
          "dark fashion shop corset rack velvet curtains"
        ],
        "poses": [
          "both dancing slow in fog arms raised in silhouette",
          "both lounging on a gravestone with a picnic basket",
          "one lacing other's corset in the shop mirror"
        ],
        "looks": [
          "black lace and platform boots each gothic",
          "Victorian velvet and top hat each goth",
          "leather corset and fishnets each dark glam"
        ]
      },
      "old school vs. new wave": {
        "locs": [
          "seafront promenade scooters lined up mod rally",
          "ska club checkerboard floor skanking crowd",
          "scooter rally campsite Union Jack sunset"
        ],
        "poses": [
          "both sitting on a parked scooter, grinning, relaxed and cool",
          "both skanking mid-step ska crowd behind",
          "both posing on scooters covered in patches, chins up, cool as ice"
        ],
        "looks": [
          "green parka covered in patches and target badges each mod",
          "Fred Perry polo and Sta-Prest trousers each",
          "tonic suit and loafers each ska two-tone"
        ]
      },
      "pure vs. sold out": {
        "locs": [
          "tattoo convention hall booths buzzing machines",
          "tattoo studio flash walls neon sign buzzing",
          "tattoo chair mid-session artist leaning in"
        ],
        "poses": [
          "one getting tattooed gripping other's hand grinning",
          "both comparing fresh tattoos arms side by side",
          "both browsing the flash walls choosing a matching design"
        ],
        "looks": [
          "tattooed sleeves and sleeveless tee each",
          "vintage flannel rolled sleeves tattoos showing each",
          "leather vest and bare tattooed arms each"
        ]
      },
      "insider vs. outsider": {
        "locs": [
          "roller derby bout track jammers pack blur crowd",
          "roller rink disco ball neon retro",
          "roller derby locker room helmets pads and tape"
        ],
        "poses": [
          "both mid-jam elbow to elbow on roller skates",
          "both skating hand in hand under disco lights",
          "both lacing skates on the bench pre-bout fist bump"
        ],
        "looks": [
          "roller derby kit fishnet shorts pads and helmets each",
          "retro roller skate outfit and sweatbands each disco",
          "team jersey and knee pads each derby"
        ]
      },
      "crowd vs. crew": {
        "locs": [
          "concrete skate bowl DIY under a bridge covered in graffiti",
          "street skate spot handrail and stairs at dusk",
          "skate park pool coping floodlit night"
        ],
        "poses": [
          "one mid-air kickflip other watching from the ledge",
          "both dropping into the bowl side by side",
          "both sitting on their skateboards, laughing, scraped knees and all"
        ],
        "looks": [
          "baggy cargo shorts and skate shoes each",
          "oversized band tee and beanie each skater",
          "faded jeans and checkerboard Vans each"
        ]
      },
      "signal vs. noise": {
        "locs": [
          "towering speaker stack sound system carnival street bass",
          "pirate radio rooftop aerial city night",
          "dub dance basement sound system dripping ceiling"
        ],
        "poses": [
          "both feeling the bass against a speaker stack grinning",
          "both on the rooftop adjusting an aerial wire laughing",
          "one shouting over the music other cupping an ear"
        ],
        "looks": [
          "Caribbean carnival colours and sunglasses each",
          "tracksuit and headphones around neck each",
          "70s dub style knitted tam and bomber each"
        ]
      },
      "underground vs. above ground": {
        "locs": [
          "rooftop leap gap between buildings city sunrise",
          "concrete steps urban parkour spot at night",
          "construction site scaffold climb at dusk"
        ],
        "poses": [
          "one mid-leap across the gap other already landed grinning",
          "both vaulting a barrier in sync",
          "both hanging from a ledge looking down laughing"
        ],
        "looks": [
          "lightweight tracksuit and trainers each parkour",
          "tight joggers and tee chalked hands each",
          "windbreaker and beanie each urban runner"
        ]
      },
      "passion vs. cool": {
        "locs": [
          "backyard wrestling ring in a car park makeshift ropes crowd",
          "lucha libre arena masks ring crowd roaring",
          "basement wrestling ring plastic chairs fairy lights"
        ],
        "poses": [
          "one mid-flying-elbow off the top rope other braced below",
          "both in masks arms crossed ring corner",
          "both held aloft in the ring crowd roaring"
        ],
        "looks": [
          "lucha libre masks and capes each colourful",
          "wrestling cape and boots each backyard",
          "sequin mask and sparkle trunks each"
        ]
      },
      "raw vs. polished": {
        "locs": [
          "tiled underpass busker crowd echoing walls",
          "busy pedestrian street busking crowd hat on the ground",
          "open air market street band improvised dance"
        ],
        "poses": [
          "one playing guitar other dancing mid-twirl crowd around",
          "both singing into one mic crowd watching",
          "both juggling street performers crowd circle"
        ],
        "looks": [
          "patchwork waistcoat and flat cap each street performer",
          "vintage dress boots and scarf each busker",
          "colourful mismatched layers each troupe"
        ]
      },
      "secret vs. shared": {
        "locs": [
          "after-hours queer bar glitter disco ball packed floor",
          "drag show stage glitter curtain audience roaring",
          "bar back door smoking area rainbow neon sign"
        ],
        "poses": [
          "both dancing arm in arm glitter falling",
          "one tipping other mid-lipsync on stage",
          "both leaning out the back door laughing under the neon"
        ],
        "looks": [
          "sequin jacket and glitter makeup each",
          "mesh top and harness with boots each",
          "feather boa and tailored suit each"
        ]
      },
      "found vs. lost in it": {
        "locs": [
          "northern soul all-nighter ballroom talc on the floor",
          "1970s northern soul hall spin and drop dancers",
          "soul club basement wooden dance floor sweat"
        ],
        "poses": [
          "both mid-spin in a cloud of talc",
          "one sliding across the floor other clapping in time",
          "both leaning on the wall after the dance holding sports bags"
        ],
        "looks": [
          "baggy high-waisted trousers and vest each northern soul",
          "pleated skirt and flat shoes each 70s dancer",
          "badge-covered bowling shirt and baggy trousers each"
        ]
      },
      "now vs. then scene": {
        "locs": [
          "rockabilly dance hall jive floor bunting",
          "greaser car meet neon diner forecourt",
          "vintage car show pomade and flames paintwork"
        ],
        "poses": [
          "both mid-jive, spinning out, laughing",
          "both leaning on a vintage car quiff comb in hand",
          "both slow dancing barefoot between sets"
        ],
        "looks": [
          "polka dot dress victory rolls and cuffed jeans each",
          "greaser leather jacket quiff and pencil skirt each",
          "bowling shirt and cat-eye sunglasses each rockabilly"
        ]
      },
      "seen vs. invisible": {
        "locs": [
          "ballroom competition runway judges panel glitter spotlight",
          "queer ballroom house category walk packed audience",
          "backstage ballroom dressing room mirrors sequins"
        ],
        "poses": [
          "both mid-vogue dip one catching the other dramatic",
          "both striking a category pose judges behind",
          "one fixing other's feathers backstage both laughing"
        ],
        "looks": [
          "sequin couture ballgown and sequin suit each ballroom",
          "feather headpiece and crystal bodysuit each ballroom",
          "oversized glam jacket and thigh boots each ballroom"
        ]
      }
    },
    "locs": [
      "punk DIY basement show crowd pressed against a tiny stage",
      "punk gig mosh pit crowd surfers hands in the air",
      "squat house gig graffiti walls mattress on the floor",
      "free party warehouse rave strobe lasers packed dance floor",
      "field rave at sunrise speaker stack dancers in silhouette",
      "railway arch rave smoke machine green lasers",
      "huge mural wall mid-paint scaffolding and spray cans below",
      "alley wheatpaste posters peeling in layers at night",
      "graffiti hall of fame wall colourful legal wall",
      "grrrl punk gig tiny venue crowd singing along sweaty",
      "zine fair folding tables tote bags colourful",
      "photocopier shop at 2am copying flyers",
      "record fair hall crates stacked wall to wall",
      "basement record shop crates floor to ceiling gig posters",
      "flea market vinyl stall morning crates in the sun",
      "street cipher circle crowd ring boombox night",
      "cardboard breakdance floor park jam crowd ring",
      "90s block party fire hydrant sprinkler summer",
      "lowrider car meet car park night chrome and candy paint",
      "boulevard cruising lowriders slow at sunset",
      "hydraulics hop contest crowd cheering",
      "goth club fog machine dance floor candelabras",
      "a goth picnic among old stone ruins at dusk",
      "dark fashion shop corset rack velvet curtains",
      "seafront promenade scooters lined up mod rally",
      "ska club checkerboard floor skanking crowd",
      "scooter rally campsite Union Jack sunset",
      "tattoo convention hall booths buzzing machines",
      "tattoo studio flash walls neon sign buzzing",
      "tattoo chair mid-session artist leaning in",
      "roller derby bout track jammers pack blur crowd",
      "roller rink disco ball neon retro",
      "roller derby locker room helmets pads and tape",
      "concrete skate bowl DIY under a bridge covered in graffiti",
      "street skate spot handrail and stairs at dusk",
      "skate park pool coping floodlit night",
      "towering speaker stack sound system carnival street bass",
      "pirate radio rooftop aerial city night",
      "dub dance basement sound system dripping ceiling",
      "rooftop leap gap between buildings city sunrise",
      "concrete steps urban parkour spot at night",
      "construction site scaffold climb at dusk",
      "backyard wrestling ring in a car park makeshift ropes crowd",
      "lucha libre arena masks ring crowd roaring",
      "basement wrestling ring plastic chairs fairy lights",
      "tiled underpass busker crowd echoing walls",
      "busy pedestrian street busking crowd hat on the ground",
      "open air market street band improvised dance",
      "after-hours queer bar glitter disco ball packed floor",
      "drag show stage glitter curtain audience roaring",
      "bar back door smoking area rainbow neon sign",
      "northern soul all-nighter ballroom talc on the floor",
      "1970s northern soul hall spin and drop dancers",
      "soul club basement wooden dance floor sweat",
      "rockabilly dance hall jive floor bunting",
      "greaser car meet neon diner forecourt",
      "vintage car show pomade and flames paintwork",
      "ballroom competition runway judges panel glitter spotlight",
      "queer ballroom house category walk packed audience",
      "backstage ballroom dressing room mirrors sequins"
    ],
    "poses": [
      "both crowd surfing hands beneath them grinning",
      "one stage diving other catching mid-air",
      "both shouting lyrics fists raised sweat-soaked",
      "both arms raised dancing in strobe light crowd blurred behind",
      "both on each other's shoulders above the crowd glowsticks in hand",
      "both sitting on a speaker stack at dawn sweaty and smiling",
      "one spray painting other holding the ladder looking out",
      "both pasting a poster together laughing at night",
      "both standing before the finished piece paint on their hands",
      "both screaming lyrics front row arms around each other",
      "one handing other a zine still warm from the photocopier",
      "both sitting on the stage edge guitars across knees laughing",
      "both flipping crates hands touching the same record",
      "one holding a record up triumphant other grabbing for it",
      "both sharing one pair of headphones grinning",
      "one freezing mid-breakdance other cheering crowd ring around",
      "both mid-routine in sync crowd ring behind",
      "both hands up boombox between them block party",
      "both leaning on a candy paint lowrider arms crossed proud",
      "both sitting on the car roof watching the hydraulics hop",
      "both cruising windows down one arm out laughing",
      "both dancing slow in fog arms raised in silhouette",
      "both lounging on a gravestone with a picnic basket",
      "one lacing other's corset in the shop mirror",
      "both sitting on a parked scooter, grinning, relaxed and cool",
      "both skanking mid-step ska crowd behind",
      "both posing on scooters covered in patches, chins up, cool as ice",
      "one getting tattooed gripping other's hand grinning",
      "both comparing fresh tattoos arms side by side",
      "both browsing the flash walls choosing a matching design",
      "both mid-jam elbow to elbow on roller skates",
      "both skating hand in hand under disco lights",
      "both lacing skates on the bench pre-bout fist bump",
      "one mid-air kickflip other watching from the ledge",
      "both dropping into the bowl side by side",
      "both sitting on their skateboards, laughing, scraped knees and all",
      "both feeling the bass against a speaker stack grinning",
      "both on the rooftop adjusting an aerial wire laughing",
      "one shouting over the music other cupping an ear",
      "one mid-leap across the gap other already landed grinning",
      "both vaulting a barrier in sync",
      "both hanging from a ledge looking down laughing",
      "one mid-flying-elbow off the top rope other braced below",
      "both in masks arms crossed ring corner",
      "both held aloft in the ring crowd roaring",
      "one playing guitar other dancing mid-twirl crowd around",
      "both singing into one mic crowd watching",
      "both juggling street performers crowd circle",
      "both dancing arm in arm glitter falling",
      "one tipping other mid-lipsync on stage",
      "both leaning out the back door laughing under the neon",
      "both mid-spin in a cloud of talc",
      "one sliding across the floor other clapping in time",
      "both leaning on the wall after the dance holding sports bags",
      "both mid-jive, spinning out, laughing",
      "both leaning on a vintage car quiff comb in hand",
      "both slow dancing barefoot between sets",
      "both mid-vogue dip one catching the other dramatic",
      "both striking a category pose judges behind",
      "one fixing other's feathers backstage both laughing"
    ],
    "looks": [
      "studded leather jacket and patched vest each punk",
      "band tee ripped jeans and Docs each",
      "tartan trousers and dyed hair each punk",
      "fluoro windbreaker and bucket hat each glowsticks",
      "cargo trousers and mesh top each 90s raver",
      "holographic jacket and goggles each rave",
      "paint-splattered overalls and respirator pulled down each",
      "black hoodie and paint-stained trousers each",
      "workwear and gloves streaked with paint each",
      "babydoll dress and combat boots with handwritten slogans each",
      "ripped tights and oversized band tee each riot grrrl",
      "thrifted floral dress and denim vest with patches each",
      "vintage band tee and corduroy jacket each",
      "thrifted jacket and rolled jeans each crate digger",
      "retro sportswear and beanie each record hunter",
      "90s tracksuit gold chain and fitted cap each",
      "baggy jeans Timberlands and oversized hoodie each",
      "retro sportswear and bucket hat each old school hip-hop",
      "pressed khakis white tee and bandana each lowrider",
      "vintage dress and sunglasses with flannel each car show",
      "pinstripe suit and fedora each classic car club",
      "black lace and platform boots each gothic",
      "Victorian velvet and top hat each goth",
      "leather corset and fishnets each dark glam",
      "green parka covered in patches and target badges each mod",
      "Fred Perry polo and Sta-Prest trousers each",
      "tonic suit and loafers each ska two-tone",
      "tattooed sleeves and sleeveless tee each",
      "vintage flannel rolled sleeves tattoos showing each",
      "leather vest and bare tattooed arms each",
      "roller derby kit fishnet shorts pads and helmets each",
      "retro roller skate outfit and sweatbands each disco",
      "team jersey and knee pads each derby",
      "baggy cargo shorts and skate shoes each",
      "oversized band tee and beanie each skater",
      "faded jeans and checkerboard Vans each",
      "Caribbean carnival colours and sunglasses each",
      "tracksuit and headphones around neck each",
      "70s dub style knitted tam and bomber each",
      "lightweight tracksuit and trainers each parkour",
      "tight joggers and tee chalked hands each",
      "windbreaker and beanie each urban runner",
      "lucha libre masks and capes each colourful",
      "wrestling cape and boots each backyard",
      "sequin mask and sparkle trunks each",
      "patchwork waistcoat and flat cap each street performer",
      "vintage dress boots and scarf each busker",
      "colourful mismatched layers each troupe",
      "sequin jacket and glitter makeup each",
      "mesh top and harness with boots each",
      "feather boa and tailored suit each",
      "baggy high-waisted trousers and vest each northern soul",
      "pleated skirt and flat shoes each 70s dancer",
      "badge-covered bowling shirt and baggy trousers each",
      "polka dot dress victory rolls and cuffed jeans each",
      "greaser leather jacket quiff and pencil skirt each",
      "bowling shirt and cat-eye sunglasses each rockabilly",
      "sequin couture ballgown and sequin suit each ballroom",
      "feather headpiece and crystal bodysuit each ballroom",
      "oversized glam jacket and thigh boots each ballroom"
    ],
    "promptSuffix": "Colour grade: saturated practical light — strobe, neon, stage wash, sodium streetlight. Movement, sweat and energy over polish."
  },
  {
    "id": "expedition",
    "name": "THE EXPEDITION",
    "sub": "Lost Worlds, Impossible Geography & the Edge of the Map",
    "color": "#1a6a4a",
    "tensions": [
      "known vs. unknown",
      "discovery vs. intrusion",
      "the map vs. the territory",
      "the creature vs. the human",
      "ancient vs. present",
      "myth vs. reality",
      "the explorer vs. the explored",
      "wonder vs. danger",
      "found vs. lost",
      "the impossible vs. the real"
    ],
    "affinities": {
      "known vs. unknown": {
        "locs": [
          "a vast cave glowing electric blue",
          "a luminous sea bay glowing at night",
          "a crystal cave of giant glittering geodes"
        ],
        "poses": [
          "both small and awestruck on a ledge, faces lit blue",
          "both wading through glowing water, trailing light behind",
          "both reaching to touch a crystal taller than a house"
        ],
        "looks": [
          "caving helmets with headlamps and muddy overalls each",
          "waders and waterproof jackets each",
          "expedition layers with gloves and ropes each"
        ]
      },
      "discovery vs. intrusion": {
        "locs": [
          "a Victorian camp under strange towering trees",
          "a canvas tent lit by lantern beside a vast skeleton",
          "a map table at the edge of the known world"
        ],
        "poses": [
          "both bending over a field notebook, sketching something huge",
          "both peering at a giant bone through magnifying glasses",
          "both pointing off the map into the unknown"
        ],
        "looks": [
          "Victorian khaki jacket pith helmet and breeches each",
          "tweed jacket and leather satchel each",
          "long coat and explorer's hat each"
        ]
      },
      "the map vs. the territory": {
        "locs": [
          "a sunken city of coral-covered columns",
          "a deep sea vent field of glowing creatures",
          "a flooded cave of impossible blue darkness"
        ],
        "poses": [
          "both drifting down between the columns, lights sweeping",
          "both pressed to a viewport as a vast creature passes",
          "both signalling OK to each other in the dark water"
        ],
        "looks": [
          "deep sea diving suit each",
          "wetsuit and full dive gear each",
          "pressure suit with a bubble helmet each"
        ]
      },
      "the creature vs. the human": {
        "locs": [
          "a jungle clearing with a giant footprint filling with water",
          "a canopy hung with an enormous woven nest",
          "a riverbank scattered with giant eggshell"
        ],
        "poses": [
          "both standing small inside the footprint, looking up",
          "both climbing toward the nest on a rope",
          "both crouched over a fragment taller than they are"
        ],
        "looks": [
          "jungle expedition shirt and boots each",
          "khaki field gear with a machete each",
          "rain jacket and rope harness each"
        ]
      },
      "ancient vs. present": {
        "locs": [
          "a jungle temple strangled by roots and vines",
          "a cloud-forest city of terraces in mist",
          "a library cave of ancient books and dripping water"
        ],
        "poses": [
          "both stepping through a root-choked doorway",
          "both brushing moss from a carved wall",
          "both sweeping a torch over a mural of the lost people"
        ],
        "looks": [
          "worn field jacket and canvas pack each",
          "rain poncho and hiking boots each",
          "explorer's vest with a notebook each"
        ]
      },
      "myth vs. reality": {
        "locs": [
          "a chain of floating rock islands above the clouds",
          "a sky island with waterfalls pouring into nothing",
          "a rope bridge between drifting rocks"
        ],
        "poses": [
          "both crossing the bridge, clothes whipping in the wind",
          "both standing at the edge, the world far below",
          "both leaping between two drifting rocks"
        ],
        "looks": [
          "wind-whipped explorer coats and goggles each",
          "climbing harness and warm layers each",
          "scarves and leather gloves each"
        ]
      },
      "the explorer vs. the explored": {
        "locs": [
          "a waterfall pouring upward into the sky",
          "a huge door carved into a cliff of ancient stone",
          "a vertical forest hanging from a cliff"
        ],
        "poses": [
          "both staring up at the upside-down water",
          "both pushing the great door open together",
          "both rappelling beside the hanging trees"
        ],
        "looks": [
          "technical expedition gear and helmets each",
          "climbing jackets and chalk-dusted hands each",
          "rope harnesses and backpacks each"
        ]
      },
      "wonder vs. danger": {
        "locs": [
          "a volcano crater glowing with rivers of lava",
          "a glacier cave of blue ice and cracking sounds",
          "a thermal pool of steaming turquoise water"
        ],
        "poses": [
          "both leaning over the crater edge, faces glowing orange",
          "both edging along an ice ledge, roped together",
          "both stepping back from the steam, laughing in shock"
        ],
        "looks": [
          "heat-proof silver suit and visor each",
          "insulated jackets and crampons each",
          "fur-lined parka and goggles each"
        ]
      },
      "found vs. lost": {
        "locs": [
          "a polar ice shelf under swirling green light",
          "a high mountain ridge above the clouds",
          "a white-out camp of tents half-buried in snow"
        ],
        "poses": [
          "both huddled together, roped on the ridge",
          "both trudging toward a tent through the storm",
          "both gazing up at the colour above them, breath steaming"
        ],
        "looks": [
          "expedition down suit and oxygen mask each",
          "polar parka with fur hood each",
          "insulated overalls and goggles each"
        ]
      },
      "the impossible vs. the real": {
        "locs": [
          "an immense cavern with a tiny glowing city far below",
          "a cave wall of animated ancient paintings",
          "an underground ocean under a roof of stalactites"
        ],
        "poses": [
          "both on a high ledge, pointing at the lights below",
          "both pressing their hands to the glowing wall",
          "both rowing a tiny boat across the black water"
        ],
        "looks": [
          "caving gear and head torches each",
          "waterproof layers and hard hats each",
          "explorer coats and lanterns each"
        ]
      }
    },
    "locs": [
      "a vast cave glowing electric blue",
      "a luminous sea bay glowing at night",
      "a crystal cave of giant glittering geodes",
      "a Victorian camp under strange towering trees",
      "a canvas tent lit by lantern beside a vast skeleton",
      "a map table at the edge of the known world",
      "a sunken city of coral-covered columns",
      "a deep sea vent field of glowing creatures",
      "a flooded cave of impossible blue darkness",
      "a jungle clearing with a giant footprint filling with water",
      "a canopy hung with an enormous woven nest",
      "a riverbank scattered with giant eggshell",
      "a jungle temple strangled by roots and vines",
      "a cloud-forest city of terraces in mist",
      "a library cave of ancient books and dripping water",
      "a chain of floating rock islands above the clouds",
      "a sky island with waterfalls pouring into nothing",
      "a rope bridge between drifting rocks",
      "a waterfall pouring upward into the sky",
      "a huge door carved into a cliff of ancient stone",
      "a vertical forest hanging from a cliff",
      "a volcano crater glowing with rivers of lava",
      "a glacier cave of blue ice and cracking sounds",
      "a thermal pool of steaming turquoise water",
      "a polar ice shelf under swirling green light",
      "a high mountain ridge above the clouds",
      "a white-out camp of tents half-buried in snow",
      "an immense cavern with a tiny glowing city far below",
      "a cave wall of animated ancient paintings",
      "an underground ocean under a roof of stalactites"
    ],
    "poses": [
      "both small and awestruck on a ledge, faces lit blue",
      "both wading through glowing water, trailing light behind",
      "both reaching to touch a crystal taller than a house",
      "both bending over a field notebook, sketching something huge",
      "both peering at a giant bone through magnifying glasses",
      "both pointing off the map into the unknown",
      "both drifting down between the columns, lights sweeping",
      "both pressed to a viewport as a vast creature passes",
      "both signalling OK to each other in the dark water",
      "both standing small inside the footprint, looking up",
      "both climbing toward the nest on a rope",
      "both crouched over a fragment taller than they are",
      "both stepping through a root-choked doorway",
      "both brushing moss from a carved wall",
      "both sweeping a torch over a mural of the lost people",
      "both crossing the bridge, clothes whipping in the wind",
      "both standing at the edge, the world far below",
      "both leaping between two drifting rocks",
      "both staring up at the upside-down water",
      "both pushing the great door open together",
      "both rappelling beside the hanging trees",
      "both leaning over the crater edge, faces glowing orange",
      "both edging along an ice ledge, roped together",
      "both stepping back from the steam, laughing in shock",
      "both huddled together, roped on the ridge",
      "both trudging toward a tent through the storm",
      "both gazing up at the colour above them, breath steaming",
      "both on a high ledge, pointing at the lights below",
      "both pressing their hands to the glowing wall",
      "both rowing a tiny boat across the black water"
    ],
    "looks": [
      "caving helmets with headlamps and muddy overalls each",
      "waders and waterproof jackets each",
      "expedition layers with gloves and ropes each",
      "Victorian khaki jacket pith helmet and breeches each",
      "tweed jacket and leather satchel each",
      "long coat and explorer's hat each",
      "deep sea diving suit each",
      "wetsuit and full dive gear each",
      "pressure suit with a bubble helmet each",
      "jungle expedition shirt and boots each",
      "khaki field gear with a machete each",
      "rain jacket and rope harness each",
      "worn field jacket and canvas pack each",
      "rain poncho and hiking boots each",
      "explorer's vest with a notebook each",
      "wind-whipped explorer coats and goggles each",
      "climbing harness and warm layers each",
      "scarves and leather gloves each",
      "technical expedition gear and helmets each",
      "climbing jackets and chalk-dusted hands each",
      "rope harnesses and backpacks each",
      "heat-proof silver suit and visor each",
      "insulated jackets and crampons each",
      "fur-lined parka and goggles each",
      "expedition down suit and oxygen mask each",
      "polar parka with fur hood each",
      "insulated overalls and goggles each",
      "caving gear and head torches each",
      "waterproof layers and hard hats each",
      "explorer coats and lanterns each"
    ],
    "promptPrefix": "Documentary exploration photography at the edge of what is possible — impossible geography, lost worlds, fantastical natural phenomena, the sense of discovery of something that should not exist — ",
    "promptSuffix": "The world in this image should feel like it should not exist: bioluminescent, impossible in scale, ancient beyond reckoning, or simply too beautiful to be real. The subjects are the witnesses. Their scale against the impossible makes the image.",
    "variantDirectives": [
      "Vast wide frame, the figures tiny against the impossible landscape: ",
      "Full-length frame, wonder carried in posture and gesture: ",
      "Tight close-up on faces lit by the strange light: ",
      "Single strange light source, stark and minimal: ",
      "The impossible place dominates the frame, the figures secondary: ",
      "Expedition gear and clothing take centre stage, the figures framed to show them: "
    ]
  },
  {
    "id": "bmovie",
    "name": "THE B-MOVIE",
    "sub": "Sci-Fi & Monster-Movie Camp",
    "color": "#7a1a2e",
    "tensions": [
      "thrill vs. romance",
      "mad vs. brilliant",
      "human vs. other",
      "dash vs. dare",
      "rational vs. ridiculous",
      "known vs. unknown",
      "safety vs. thrill",
      "sidekick vs. star",
      "ordinary vs. monstrous",
      "love vs. adventure",
      "science vs. nature",
      "opening scene vs. finale",
      "chase vs. catch",
      "awake vs. dreaming",
      "duo vs. monster",
      "gasp vs. grin",
      "real vs. rubber suit",
      "trust vs. plot twist",
      "retro vs. futuristic",
      "escape vs. showdown"
    ],
    "affinities": {
      "thrill vs. romance": {
        "locs": [
          "motel room at night single lamp",
          "a roadside motel under a neon sign at night",
          "bowling alley at night empty"
        ],
        "poses": [
          "both mid-gasp, caught in a freeze frame, grinning",
          "one hiding behind the other, peeking over a shoulder",
          "both dancing, oblivious to what lurks behind"
        ],
        "looks": [
          "prom gown and tuxedo each, pristine",
          "glittering prom dress and dapper suit each",
          "varsity jacket and cheerleader skirt each"
        ]
      },
      "mad vs. brilliant": {
        "locs": [
          "a fog-covered graveyard lit by torches",
          "a dark forest lit by torches",
          "swamp at night fog mist"
        ],
        "poses": [
          "both creeping forward, torch held high",
          "one pulling the other out of the muck",
          "both jumping back, delighted, as a hand bursts from the ground"
        ],
        "looks": [
          "camping gear and muddy boots each",
          "rugged adventure clothes each",
          "hooded cloak and lantern each"
        ]
      },
      "human vs. other": {
        "locs": [
          "a flickering corridor of an abandoned space station",
          "an alien landscape under a painted sky",
          "a retro B-movie spaceship control room"
        ],
        "poses": [
          "both pointing ray guns at something off-frame, chins high",
          "both examining a glowing object, baffled",
          "one in a silver costume striking a villain pose, the other mock-saluting"
        ],
        "looks": [
          "silver jumpsuit and fishbowl helmet each",
          "retro space suit with chunky gloves each",
          "tin-foil costume and antenna headband each"
        ]
      },
      "dash vs. dare": {
        "locs": [
          "a factory at night lit by a green emergency exit sign",
          "power plant cooling towers at night",
          "a floodlit quarry at night"
        ],
        "poses": [
          "both sprinting down the corridor, doors slamming behind",
          "one carrying the other, rescued from danger",
          "both climbing a ladder, glancing back with comic alarm"
        ],
        "looks": [
          "police uniform and trench coat each",
          "nurse uniform and orderly whites each",
          "work overalls and hard hats each"
        ]
      },
      "rational vs. ridiculous": {
        "locs": [
          "a 1950s laboratory glowing neon green",
          "a mad scientist's laboratory of bubbling tubes",
          "an underground bunker lit by red emergency lights"
        ],
        "poses": [
          "one with arms thrown wide, cackling over the switch, the other pretending to faint",
          "both leaning over a bubbling flask, eyes gleaming with discovery",
          "one raising a glowing flask triumphantly, the other gasping in mock-alarm"
        ],
        "looks": [
          "white lab coat and wild hair each, goggles pushed up",
          "singed lab coat and rubber gloves each",
          "tailcoat and cape with a hunched assistant's vest each"
        ]
      },
      "known vs. unknown": {
        "locs": [
          "a retro rocket on its launch pad",
          "the blinking command deck of a retro alien mothership",
          "a smoking crater around a crashed UFO"
        ],
        "poses": [
          "both examining a glowing object, baffled",
          "one in a silver costume striking a villain pose, the other mock-saluting",
          "both bracing against the blast, hair blown back"
        ],
        "looks": [
          "retro space suit with chunky gloves each",
          "tin-foil costume and antenna headband each",
          "khaki military uniform each"
        ]
      },
      "safety vs. thrill": {
        "locs": [
          "suburban house at night exterior one light on",
          "a 1950s American street at night, something approaching",
          "a deserted small-town main street at night"
        ],
        "poses": [
          "both peering out through the curtains, flashlight in hand",
          "both running toward the camera, something looming behind",
          "both backing slowly away, hands raised"
        ],
        "looks": [
          "pastel full-skirted dress and letterman jacket each",
          "housewife dress and delivery uniform each",
          "denim jeans and a white tee each, rebel style"
        ]
      },
      "sidekick vs. star": {
        "locs": [
          "a warehouse district at night under one lamp",
          "rooftop at night city glow below",
          "a laboratory corridor under flashing red alarms"
        ],
        "poses": [
          "one carrying the other, rescued from danger",
          "both climbing a ladder, glancing back with comic alarm",
          "both back to back, ray guns raised, grinning"
        ],
        "looks": [
          "nurse uniform and orderly whites each",
          "work overalls and hard hats each",
          "trench coat and fedora each"
        ]
      },
      "ordinary vs. monstrous": {
        "locs": [
          "a trailer park at night with a single porch light",
          "an isolated rural gas station at night",
          "a 1960s diner glowing under fluorescent light"
        ],
        "poses": [
          "both running toward the camera, something looming behind",
          "both backing slowly away, hands raised",
          "one shielding the other, both striking a heroic pose"
        ],
        "looks": [
          "housewife dress and delivery uniform each",
          "denim jeans and a white tee each, rebel style",
          "sheriff's uniform and flowered dress each"
        ]
      },
      "love vs. adventure": {
        "locs": [
          "bowling alley night creature in shadows 1950s",
          "a high-school gym on prom night, a monster gate-crashing",
          "school corridor at night lockers"
        ],
        "poses": [
          "one hiding behind the other, peeking over a shoulder",
          "both dancing, oblivious to what lurks behind",
          "both gaping at something huge, popcorn spilling"
        ],
        "looks": [
          "glittering prom dress and dapper suit each",
          "varsity jacket and cheerleader skirt each",
          "pyjamas and slippers each, caught off guard"
        ]
      },
      "science vs. nature": {
        "locs": [
          "a crumbling mansion at night",
          "a vintage observatory dome at night",
          "a clock tower in a night storm"
        ],
        "poses": [
          "both leaning over a bubbling flask, eyes gleaming with discovery",
          "one raising a glowing flask triumphantly, the other gasping in mock-alarm",
          "both marvelling at the creation between them, high-fiving"
        ],
        "looks": [
          "singed lab coat and rubber gloves each",
          "tailcoat and cape with a hunched assistant's vest each",
          "Victorian doctor's coat and stethoscope each"
        ]
      },
      "opening scene vs. finale": {
        "locs": [
          "beach at night bonfirelight",
          "pier at night fog horn",
          "a lighthouse beam cutting through night fog"
        ],
        "poses": [
          "both standing at the edge, staring at something rising from the water",
          "one reading from an ancient book, the other lighting a candle",
          "both triumphant, one foot on the defeated monster"
        ],
        "looks": [
          "retro swimwear and sunglasses each",
          "sailor's uniform and oilskin coat each",
          "dark robes and a crucifix each"
        ]
      },
      "chase vs. catch": {
        "locs": [
          "a foggy cave entrance at night",
          "corn field at night path through",
          "a forest clearing strung with a giant glittering spider web"
        ],
        "poses": [
          "one pulling the other out of the muck",
          "both jumping back, delighted, as a hand bursts from the ground",
          "both dashing through the trees, laughing"
        ],
        "looks": [
          "rugged adventure clothes each",
          "hooded cloak and lantern each",
          "overalls and a farmer's hat each"
        ]
      },
      "awake vs. dreaming": {
        "locs": [
          "a carnival haunted house entrance",
          "a neon Ferris wheel at a night carnival",
          "a funfair ghost train entrance at night"
        ],
        "poses": [
          "both in theatrical costume, striking a dramatic tableau",
          "one swooning, the other catching them, Victorian-style",
          "both doing a monster mash, capes flying"
        ],
        "looks": [
          "Rocky Horror-style corset, fishnets and a tailcoat each",
          "vampire cape and fangs each",
          "ringmaster tailcoat and mask each"
        ]
      },
      "duo vs. monster": {
        "locs": [
          "an old mill at night",
          "church at night single candle interior",
          "a cramped submarine interior in red light"
        ],
        "poses": [
          "one reading from an ancient book, the other lighting a candle",
          "both triumphant, one foot on the defeated monster",
          "both at the controls as lights flash, high-fiving"
        ],
        "looks": [
          "sailor's uniform and oilskin coat each",
          "dark robes and a crucifix each",
          "bathing suit and sunglasses each"
        ]
      },
      "gasp vs. grin": {
        "locs": [
          "a theatre balcony under a single spotlight",
          "a carnival haunted house entrance",
          "a neon Ferris wheel at a night carnival"
        ],
        "poses": [
          "one swooning, the other catching them, Victorian-style",
          "both doing a monster mash, capes flying",
          "both arms raised in a B-movie climax pose"
        ],
        "looks": [
          "vampire cape and fangs each",
          "ringmaster tailcoat and mask each",
          "gothic ball gown and top hat each"
        ]
      },
      "real vs. rubber suit": {
        "locs": [
          "a funfair ghost train entrance at night",
          "a theatre balcony under a single spotlight",
          "a carnival haunted house entrance"
        ],
        "poses": [
          "both doing a monster mash, capes flying",
          "both arms raised in a B-movie climax pose",
          "both in theatrical costume, striking a dramatic tableau"
        ],
        "looks": [
          "ringmaster tailcoat and mask each",
          "gothic ball gown and top hat each",
          "Rocky Horror-style corset, fishnets and a tailcoat each"
        ]
      },
      "trust vs. plot twist": {
        "locs": [
          "basement stairs lit by a single bulb",
          "a 1950s suburban basement den at night",
          "a 1950s laboratory glowing neon green"
        ],
        "poses": [
          "one raising a glowing flask triumphantly, the other gasping in mock-alarm",
          "both marvelling at the creation between them, high-fiving",
          "one with arms thrown wide, cackling over the switch, the other pretending to faint"
        ],
        "looks": [
          "tailcoat and cape with a hunched assistant's vest each",
          "Victorian doctor's coat and stethoscope each",
          "white lab coat and wild hair each, goggles pushed up"
        ]
      },
      "retro vs. futuristic": {
        "locs": [
          "a fog-covered graveyard lit by torches",
          "a dark forest lit by torches",
          "swamp at night fog mist"
        ],
        "poses": [
          "both jumping back, delighted, as a hand bursts from the ground",
          "both dashing through the trees, laughing",
          "both creeping forward, torch held high"
        ],
        "looks": [
          "hooded cloak and lantern each",
          "overalls and a farmer's hat each",
          "camping gear and muddy boots each"
        ]
      },
      "escape vs. showdown": {
        "locs": [
          "a rural highway at night, headlights approaching",
          "a factory at night lit by a green emergency exit sign",
          "power plant cooling towers at night"
        ],
        "poses": [
          "both climbing a ladder, glancing back with comic alarm",
          "both back to back, ray guns raised, grinning",
          "both sprinting down the corridor, doors slamming behind"
        ],
        "looks": [
          "work overalls and hard hats each",
          "trench coat and fedora each",
          "police uniform and trench coat each"
        ]
      }
    },
    "locs": [
      "a 1950s laboratory glowing neon green",
      "a mad scientist's laboratory of bubbling tubes",
      "an underground bunker lit by red emergency lights",
      "a crumbling mansion at night",
      "a vintage observatory dome at night",
      "a clock tower in a night storm",
      "basement stairs lit by a single bulb",
      "a 1950s suburban basement den at night",
      "a flickering corridor of an abandoned space station",
      "an alien landscape under a painted sky",
      "a retro B-movie spaceship control room",
      "a retro rocket on its launch pad",
      "the blinking command deck of a retro alien mothership",
      "a smoking crater around a crashed UFO",
      "a restricted desert test site with warning signs",
      "research station arctic storm outside",
      "a radio tower blinking red at night",
      "suburban house at night exterior one light on",
      "a 1950s American street at night, something approaching",
      "a deserted small-town main street at night",
      "a trailer park at night with a single porch light",
      "an isolated rural gas station at night",
      "a 1960s diner glowing under fluorescent light",
      "motel room at night single lamp",
      "a roadside motel under a neon sign at night",
      "bowling alley at night empty",
      "bowling alley night creature in shadows 1950s",
      "a high-school gym on prom night, a monster gate-crashing",
      "school corridor at night lockers",
      "drive-in movie screen at night",
      "drive-in car park night",
      "a fog-covered graveyard lit by torches",
      "a dark forest lit by torches",
      "swamp at night fog mist",
      "a foggy cave entrance at night",
      "corn field at night path through",
      "a forest clearing strung with a giant glittering spider web",
      "a carnival haunted house entrance",
      "a neon Ferris wheel at a night carnival",
      "a funfair ghost train entrance at night",
      "a theatre balcony under a single spotlight",
      "a factory at night lit by a green emergency exit sign",
      "power plant cooling towers at night",
      "a floodlit quarry at night",
      "a warehouse district at night under one lamp",
      "rooftop at night city glow below",
      "a laboratory corridor under flashing red alarms",
      "a rural highway at night, headlights approaching",
      "beach at night bonfirelight",
      "pier at night fog horn",
      "a lighthouse beam cutting through night fog",
      "an old mill at night",
      "church at night single candle interior",
      "a cramped submarine interior in red light"
    ],
    "poses": [
      "one with arms thrown wide, cackling over the switch, the other pretending to faint",
      "both leaning over a bubbling flask, eyes gleaming with discovery",
      "one raising a glowing flask triumphantly, the other gasping in mock-alarm",
      "both marvelling at the creation between them, high-fiving",
      "both pointing ray guns at something off-frame, chins high",
      "both examining a glowing object, baffled",
      "one in a silver costume striking a villain pose, the other mock-saluting",
      "both bracing against the blast, hair blown back",
      "both peering out through the curtains, flashlight in hand",
      "both running toward the camera, something looming behind",
      "both backing slowly away, hands raised",
      "one shielding the other, both striking a heroic pose",
      "both mid-gasp, caught in a freeze frame, grinning",
      "one hiding behind the other, peeking over a shoulder",
      "both dancing, oblivious to what lurks behind",
      "both gaping at something huge, popcorn spilling",
      "both creeping forward, torch held high",
      "one pulling the other out of the muck",
      "both jumping back, delighted, as a hand bursts from the ground",
      "both dashing through the trees, laughing",
      "both in theatrical costume, striking a dramatic tableau",
      "one swooning, the other catching them, Victorian-style",
      "both doing a monster mash, capes flying",
      "both arms raised in a B-movie climax pose",
      "both sprinting down the corridor, doors slamming behind",
      "one carrying the other, rescued from danger",
      "both climbing a ladder, glancing back with comic alarm",
      "both back to back, ray guns raised, grinning",
      "both standing at the edge, staring at something rising from the water",
      "one reading from an ancient book, the other lighting a candle",
      "both triumphant, one foot on the defeated monster",
      "both at the controls as lights flash, high-fiving"
    ],
    "looks": [
      "white lab coat and wild hair each, goggles pushed up",
      "singed lab coat and rubber gloves each",
      "tailcoat and cape with a hunched assistant's vest each",
      "Victorian doctor's coat and stethoscope each",
      "silver jumpsuit and fishbowl helmet each",
      "retro space suit with chunky gloves each",
      "tin-foil costume and antenna headband each",
      "khaki military uniform each",
      "pastel full-skirted dress and letterman jacket each",
      "housewife dress and delivery uniform each",
      "denim jeans and a white tee each, rebel style",
      "sheriff's uniform and flowered dress each",
      "prom gown and tuxedo each, pristine",
      "glittering prom dress and dapper suit each",
      "varsity jacket and cheerleader skirt each",
      "pyjamas and slippers each, caught off guard",
      "camping gear and muddy boots each",
      "rugged adventure clothes each",
      "hooded cloak and lantern each",
      "overalls and a farmer's hat each",
      "Rocky Horror-style corset, fishnets and a tailcoat each",
      "vampire cape and fangs each",
      "ringmaster tailcoat and mask each",
      "gothic ball gown and top hat each",
      "police uniform and trench coat each",
      "nurse uniform and orderly whites each",
      "work overalls and hard hats each",
      "trench coat and fedora each",
      "retro swimwear and sunglasses each",
      "sailor's uniform and oilskin coat each",
      "dark robes and a crucifix each",
      "bathing suit and sunglasses each"
    ],
    "promptPrefix": "Vintage B-movie film still, Technicolor or grainy monochrome, theatrical lighting — ",
    "promptSuffix": "A frame from a real 1950s–1970s genre film: theatrical, deliberately camp, earnest acting and the cheerful, slightly cheesy charm of low-budget filmmaking.",
    "variantDirectives": [
      "Wide set frame showing the whole painted backdrop, the figures small: ",
      "Full-length theatrical pose, camp gesture carries the drama: ",
      "Dramatic close-up lit from below, faces fill the frame: ",
      "Stark high-contrast composition, one hard stage light, minimal detail: ",
      "The set and creature effects dominate the frame, the figures secondary: ",
      "Costume and monster suits take centre stage, the figures posed to show them: "
    ]
  },
  {
    "id": "legend",
    "name": "THE LEGEND",
    "sub": "Gods, Heroes & Golden Myths",
    "color": "#d4a017",
    "tensions": [
      "hero vs. destiny",
      "gods vs. mortals",
      "crown vs. quest",
      "glory vs. grace",
      "feast vs. flight",
      "legend vs. life",
      "sword vs. song",
      "dawn vs. dragon",
      "fortune vs. fate",
      "myth vs. morning",
      "temple vs. tavern",
      "oath vs. adventure",
      "gold vs. glory",
      "wonder vs. wisdom",
      "kingdom vs. cloud castle",
      "thunder vs. laughter",
      "star vs. sword",
      "journey vs. throne",
      "hero vs. heart",
      "moon vs. mountain"
    ],
    "locs": [
      "a marble palace on Mount Olympus above the clouds",
      "a golden banquet hall of the gods, laurel and wine",
      "a sunlit amphitheatre carved into a hillside",
      "a temple of white columns at the edge of the sea",
      "a laurel-lined chariot road in the sky",
      "an olive grove at dawn with a glowing oracle",
      "a great hall of Valhalla with a roaring fire",
      "the rainbow bridge Bifrost over the clouds",
      "a longship cutting through a golden sea",
      "a frozen fjord under a glowing aurora",
      "a mead hall with carved pillars and feasting",
      "a mountain peak crowned with a shining runestone",
      "Camelot's great hall with a round table",
      "an enchanted forest clearing with a sword in a stone",
      "a castle tower at sunset, banners flying",
      "a jousting field with colourful pavilions",
      "a misty lake with a hand holding a sword",
      "a fairy-lit orchard of Avalon",
      "a golden temple of the sun on the Nile at dawn",
      "a desert palace of lanterns and silk",
      "a garden of fountains and jewel-coloured tiles",
      "a mountain monastery above a sea of clouds",
      "a pagoda palace of red lacquer and gold",
      "a lotus lake before a glowing shrine",
      "a stepped sun temple of gold and jade at sunrise",
      "a jungle citadel crowned with feathers",
      "a Celtic hill fort under a rainbow",
      "a stone circle alive with fireflies",
      "a faerie mound glowing from within",
      "a sea cave of mermaids and pearls",
      "the back of a great dragon above the clouds",
      "a mountain of glittering treasure",
      "a floating island of waterfalls",
      "the gates of a city in the sky",
      "a moonlit crown of cloud with a phoenix nest",
      "a rainbow-lit cave of crystals"
    ],
    "poses": [
      "both standing tall in a shaft of sunlight, chins lifted",
      "one crowning the other with laurel, both laughing",
      "both raising jewelled cups, laughing with the whole table",
      "both striding forward, capes billowing, side by side",
      "both raising horns, laughing, foam spilling",
      "both standing on the prow, hair streaming, shields at their backs",
      "one lifting the other onto their shoulders in victory",
      "both gazing at the sky's green fire, wrapped in furs, grinning",
      "both raising a gleaming blade together, beaming",
      "one kneeling to be knighted, the other holding the blade, both grinning",
      "both toasting with clinking goblets, beaming",
      "both riding side by side, laughing, hair flying",
      "both seated on thrones, regal and amused",
      "both holding hands, bathed in a halo of light",
      "one fanning the other with a feathered fan, both smiling",
      "both stepping out through a glowing doorway, radiant",
      "both with arms raised to the sun, gleaming",
      "both dancing in a ring of light, laughing",
      "one placing a flower crown on the other",
      "both wading in glowing water, hand in hand, enchanted",
      "both riding on scaled wings, hair streaming, whooping",
      "both standing on a heap of coins, grinning",
      "one catching a shower of coins, the other tossing them",
      "both soaring weightlessly, arms wide"
    ],
    "looks": [
      "white draped togas and gold laurel each",
      "Greek chitons with gold sandals each",
      "gold-trimmed robes and winged sandals each",
      "fur-trimmed cloaks and braided hair each",
      "chainmail and bold embroidered tunics each",
      "leather armour and silver arm rings each",
      "knightly armour with flowing capes each",
      "velvet gowns and embroidered doublets each",
      "royal crowns and ermine-trimmed robes each",
      "gold collars and pleated white linen each",
      "silk robes in jewel colours each",
      "embroidered kimono and obi in red and gold each",
      "feathered headdresses and jade jewellery each",
      "green velvet cloaks and flower crowns each",
      "shell-and-pearl adorned gowns each",
      "dragon-scale armour and flowing capes each",
      "star-embroidered robes and crowns each",
      "shimmering gowns and gem-studded jackets each"
    ],
    "promptPrefix": "Epic mythological fine art portrait, painterly and luminous, heroic scale — ",
    "promptSuffix": "The subjects are the heroes of the legend, radiant and joyful.",
    "variantDirectives": [
      "Full-length double portrait, the figures small within a grand painted setting: ",
      "Three-quarter length double portrait, posture and gesture carry the feeling: ",
      "Tight head-and-shoulders portrait, faces fill the canvas: ",
      "Bold simplified composition, one dominant shape, minimal detail: ",
      "The setting dominates the canvas, the figures secondary to the scene: ",
      "Costume and fabric take centre stage, the figures posed to show the dress: "
    ],
    "affinities": {
      "hero vs. destiny": {
        "locs": [
          "Camelot's great hall with a round table",
          "an enchanted forest clearing with a sword in a stone",
          "a castle tower at sunset, banners flying"
        ],
        "poses": [
          "both raising a gleaming blade together, beaming",
          "one kneeling to be knighted, the other holding the blade, both grinning",
          "both toasting with clinking goblets, beaming"
        ],
        "looks": [
          "knightly armour with flowing capes each",
          "velvet gowns and embroidered doublets each",
          "royal crowns and ermine-trimmed robes each"
        ]
      },
      "gods vs. mortals": {
        "locs": [
          "a marble palace on Mount Olympus above the clouds",
          "a golden banquet hall of the gods, laurel and wine",
          "a sunlit amphitheatre carved into a hillside"
        ],
        "poses": [
          "both standing tall in a shaft of sunlight, chins lifted",
          "one crowning the other with laurel, both laughing",
          "both raising jewelled cups, laughing with the whole table"
        ],
        "looks": [
          "white draped togas and gold laurel each",
          "Greek chitons with gold sandals each",
          "gold-trimmed robes and winged sandals each"
        ]
      },
      "crown vs. quest": {
        "locs": [
          "a jousting field with colourful pavilions",
          "a misty lake with a hand holding a sword",
          "a fairy-lit orchard of Avalon"
        ],
        "poses": [
          "one kneeling to be knighted, the other holding the blade, both grinning",
          "both toasting with clinking goblets, beaming",
          "both riding side by side, laughing, hair flying"
        ],
        "looks": [
          "velvet gowns and embroidered doublets each",
          "royal crowns and ermine-trimmed robes each",
          "knightly armour with flowing capes each"
        ]
      },
      "glory vs. grace": {
        "locs": [
          "a temple of white columns at the edge of the sea",
          "a laurel-lined chariot road in the sky",
          "an olive grove at dawn with a glowing oracle"
        ],
        "poses": [
          "one crowning the other with laurel, both laughing",
          "both raising jewelled cups, laughing with the whole table",
          "both striding forward, capes billowing, side by side"
        ],
        "looks": [
          "Greek chitons with gold sandals each",
          "gold-trimmed robes and winged sandals each",
          "white draped togas and gold laurel each"
        ]
      },
      "feast vs. flight": {
        "locs": [
          "a great hall of Valhalla with a roaring fire",
          "the rainbow bridge Bifrost over the clouds",
          "a longship cutting through a golden sea"
        ],
        "poses": [
          "both raising horns, laughing, foam spilling",
          "both standing on the prow, hair streaming, shields at their backs",
          "one lifting the other onto their shoulders in victory"
        ],
        "looks": [
          "fur-trimmed cloaks and braided hair each",
          "chainmail and bold embroidered tunics each",
          "leather armour and silver arm rings each"
        ]
      },
      "legend vs. life": {
        "locs": [
          "a golden temple of the sun on the Nile at dawn",
          "a desert palace of lanterns and silk",
          "a garden of fountains and jewel-coloured tiles"
        ],
        "poses": [
          "both seated on thrones, regal and amused",
          "both holding hands, bathed in a halo of light",
          "one fanning the other with a feathered fan, both smiling"
        ],
        "looks": [
          "gold collars and pleated white linen each",
          "silk robes in jewel colours each",
          "embroidered kimono and obi in red and gold each"
        ]
      },
      "sword vs. song": {
        "locs": [
          "Camelot's great hall with a round table",
          "an enchanted forest clearing with a sword in a stone",
          "a castle tower at sunset, banners flying"
        ],
        "poses": [
          "both toasting with clinking goblets, beaming",
          "both riding side by side, laughing, hair flying",
          "both raising a gleaming blade together, beaming"
        ],
        "looks": [
          "royal crowns and ermine-trimmed robes each",
          "knightly armour with flowing capes each",
          "velvet gowns and embroidered doublets each"
        ]
      },
      "dawn vs. dragon": {
        "locs": [
          "the back of a great dragon above the clouds",
          "a mountain of glittering treasure",
          "a floating island of waterfalls"
        ],
        "poses": [
          "both riding on scaled wings, hair streaming, whooping",
          "both standing on a heap of coins, grinning",
          "one catching a shower of coins, the other tossing them"
        ],
        "looks": [
          "dragon-scale armour and flowing capes each",
          "star-embroidered robes and crowns each",
          "shimmering gowns and gem-studded jackets each"
        ]
      },
      "fortune vs. fate": {
        "locs": [
          "the gates of a city in the sky",
          "a moonlit crown of cloud with a phoenix nest",
          "a rainbow-lit cave of crystals"
        ],
        "poses": [
          "both standing on a heap of coins, grinning",
          "one catching a shower of coins, the other tossing them",
          "both soaring weightlessly, arms wide"
        ],
        "looks": [
          "star-embroidered robes and crowns each",
          "shimmering gowns and gem-studded jackets each",
          "dragon-scale armour and flowing capes each"
        ]
      },
      "myth vs. morning": {
        "locs": [
          "a marble palace on Mount Olympus above the clouds",
          "a golden banquet hall of the gods, laurel and wine",
          "a sunlit amphitheatre carved into a hillside"
        ],
        "poses": [
          "both raising jewelled cups, laughing with the whole table",
          "both striding forward, capes billowing, side by side",
          "both standing tall in a shaft of sunlight, chins lifted"
        ],
        "looks": [
          "gold-trimmed robes and winged sandals each",
          "white draped togas and gold laurel each",
          "Greek chitons with gold sandals each"
        ]
      },
      "temple vs. tavern": {
        "locs": [
          "a mountain monastery above a sea of clouds",
          "a pagoda palace of red lacquer and gold",
          "a lotus lake before a glowing shrine"
        ],
        "poses": [
          "both holding hands, bathed in a halo of light",
          "one fanning the other with a feathered fan, both smiling",
          "both stepping out through a glowing doorway, radiant"
        ],
        "looks": [
          "silk robes in jewel colours each",
          "embroidered kimono and obi in red and gold each",
          "gold collars and pleated white linen each"
        ]
      },
      "oath vs. adventure": {
        "locs": [
          "a frozen fjord under a glowing aurora",
          "a mead hall with carved pillars and feasting",
          "a mountain peak crowned with a shining runestone"
        ],
        "poses": [
          "both standing on the prow, hair streaming, shields at their backs",
          "one lifting the other onto their shoulders in victory",
          "both gazing at the sky's green fire, wrapped in furs, grinning"
        ],
        "looks": [
          "chainmail and bold embroidered tunics each",
          "leather armour and silver arm rings each",
          "fur-trimmed cloaks and braided hair each"
        ]
      },
      "gold vs. glory": {
        "locs": [
          "the back of a great dragon above the clouds",
          "a mountain of glittering treasure",
          "a floating island of waterfalls"
        ],
        "poses": [
          "one catching a shower of coins, the other tossing them",
          "both soaring weightlessly, arms wide",
          "both riding on scaled wings, hair streaming, whooping"
        ],
        "looks": [
          "shimmering gowns and gem-studded jackets each",
          "dragon-scale armour and flowing capes each",
          "star-embroidered robes and crowns each"
        ]
      },
      "wonder vs. wisdom": {
        "locs": [
          "a stepped sun temple of gold and jade at sunrise",
          "a jungle citadel crowned with feathers",
          "a Celtic hill fort under a rainbow"
        ],
        "poses": [
          "both with arms raised to the sun, gleaming",
          "both dancing in a ring of light, laughing",
          "one placing a flower crown on the other"
        ],
        "looks": [
          "feathered headdresses and jade jewellery each",
          "green velvet cloaks and flower crowns each",
          "shell-and-pearl adorned gowns each"
        ]
      },
      "kingdom vs. cloud castle": {
        "locs": [
          "the gates of a city in the sky",
          "a moonlit crown of cloud with a phoenix nest",
          "a rainbow-lit cave of crystals"
        ],
        "poses": [
          "both soaring weightlessly, arms wide",
          "both riding on scaled wings, hair streaming, whooping",
          "both standing on a heap of coins, grinning"
        ],
        "looks": [
          "dragon-scale armour and flowing capes each",
          "star-embroidered robes and crowns each",
          "shimmering gowns and gem-studded jackets each"
        ]
      },
      "thunder vs. laughter": {
        "locs": [
          "a great hall of Valhalla with a roaring fire",
          "the rainbow bridge Bifrost over the clouds",
          "a longship cutting through a golden sea"
        ],
        "poses": [
          "one lifting the other onto their shoulders in victory",
          "both gazing at the sky's green fire, wrapped in furs, grinning",
          "both raising horns, laughing, foam spilling"
        ],
        "looks": [
          "leather armour and silver arm rings each",
          "fur-trimmed cloaks and braided hair each",
          "chainmail and bold embroidered tunics each"
        ]
      },
      "star vs. sword": {
        "locs": [
          "a stone circle alive with fireflies",
          "a faerie mound glowing from within",
          "a sea cave of mermaids and pearls"
        ],
        "poses": [
          "both dancing in a ring of light, laughing",
          "one placing a flower crown on the other",
          "both wading in glowing water, hand in hand, enchanted"
        ],
        "looks": [
          "green velvet cloaks and flower crowns each",
          "shell-and-pearl adorned gowns each",
          "feathered headdresses and jade jewellery each"
        ]
      },
      "journey vs. throne": {
        "locs": [
          "a golden temple of the sun on the Nile at dawn",
          "a desert palace of lanterns and silk",
          "a garden of fountains and jewel-coloured tiles"
        ],
        "poses": [
          "one fanning the other with a feathered fan, both smiling",
          "both stepping out through a glowing doorway, radiant",
          "both seated on thrones, regal and amused"
        ],
        "looks": [
          "embroidered kimono and obi in red and gold each",
          "gold collars and pleated white linen each",
          "silk robes in jewel colours each"
        ]
      },
      "hero vs. heart": {
        "locs": [
          "a jousting field with colourful pavilions",
          "a misty lake with a hand holding a sword",
          "a fairy-lit orchard of Avalon"
        ],
        "poses": [
          "both riding side by side, laughing, hair flying",
          "both raising a gleaming blade together, beaming",
          "one kneeling to be knighted, the other holding the blade, both grinning"
        ],
        "looks": [
          "knightly armour with flowing capes each",
          "velvet gowns and embroidered doublets each",
          "royal crowns and ermine-trimmed robes each"
        ]
      },
      "moon vs. mountain": {
        "locs": [
          "a stepped sun temple of gold and jade at sunrise",
          "a jungle citadel crowned with feathers",
          "a Celtic hill fort under a rainbow"
        ],
        "poses": [
          "one placing a flower crown on the other",
          "both wading in glowing water, hand in hand, enchanted",
          "both with arms raised to the sun, gleaming"
        ],
        "looks": [
          "shell-and-pearl adorned gowns each",
          "feathered headdresses and jade jewellery each",
          "green velvet cloaks and flower crowns each"
        ]
      }
    }
  },
  {
    "id": "storybook",
    "name": "STORYBOOK",
    "sub": "Giants, Dragons & Midnight Magic",
    "color": "#7fb069",
    "tensions": [
      "beanstalk vs. balloon",
      "giant vs. gnome",
      "cauldron vs. castle",
      "dragon vs. daydream",
      "crystal vs. cloud",
      "pirate vs. prince",
      "flying ship vs. sleigh",
      "aurora vs. ember",
      "spell vs. spark",
      "treasure vs. tale",
      "goblin vs. glimmer",
      "storm vs. sparkle",
      "mirror vs. maze",
      "moat vs. moonlight",
      "hoard vs. hearth",
      "wish vs. whoosh",
      "legend vs. lantern",
      "ice vs. fire",
      "tower vs. tide",
      "once upon a time vs. right now"
    ],
    "locs": [
      "a beanstalk spiralling into the clouds toward a castle",
      "a giant's table with an enormous fork and a candle tall as a tower",
      "a cloud village of rope bridges and floating lanterns",
      "a hot-air balloon basket drifting through a golden sunrise",
      "a clifftop of enormous pumpkins and giant sunflowers",
      "a staircase made of giant stacked books",
      "a goblin market of glowing jars and hanging lanterns",
      "a witch's kitchen with bubbling cauldrons and flying brooms",
      "a crooked potion shop with shelves of sparkling bottles",
      "a midnight library of floating books",
      "a mirror maze that bends light into rainbows",
      "a lantern-lit bazaar of enchanted trinkets",
      "a dragon's cave of glittering treasure and curls of smoke",
      "a castle courtyard with a banner storm and cheering crowds",
      "a drawbridge as a great shadow passes overhead",
      "a mountain pass with an ancient stone dragon statue",
      "a jousting field of thundering hooves and flags",
      "a tower top with the dragon circling in a fiery sunset",
      "a pirate ship deck in a gale of spray and sails",
      "a flying ship sailing above a sea of clouds",
      "a mermaid lagoon with glowing shells and coral towers",
      "a lighthouse on a storm-lashed rock beaming across the waves",
      "a treasure island beach with a map-marked X",
      "a cave of glowing crystals beneath the waves",
      "an ice palace of glittering towers and snow-blown banners",
      "a snowy forest with a runaway sleigh and a lantern",
      "a frozen lake rink of mirrored light",
      "a polar night of dancing aurora over a village",
      "a snow-laden bridge beside a waterfall frozen midair",
      "a snow cave of glowing ice",
      "a candle-lit ballroom with a thousand floating lights",
      "a turret room of books and a spiral stair",
      "a banquet hall of golden goblets and living candelabra",
      "a rose-covered balcony above a misty valley",
      "a clock-tower with giant spinning gears",
      "a secret garden door in a high wall"
    ],
    "poses": [
      "both climbing, hair whipping, whooping",
      "both tiny in a giant world, wide-eyed, grinning",
      "both leaping between clouds, arms wide",
      "both leaning out into the wind, laughing",
      "both marching onward, determined and grinning",
      "both leaning in, eyes sparkling",
      "both ducking something flying, shrieking with laughter",
      "both holding up something glowing, delighted",
      "both reaching for a floating book, grinning",
      "both peering into the glass, mischievous",
      "both grinning at the glittering sight, wide-eyed",
      "both waving, shouting with the crowd",
      "both pointing at the sky, awestruck",
      "both striding forward, chins high, banners snapping",
      "both leaning on the stone, hair whipped by the wind",
      "both gripping tight, whooping into the wind",
      "both leaning over the edge, laughing at the view below",
      "both diving, grinning",
      "both reaching down, delighted",
      "both holding up a glittering find, wide-eyed",
      "both sliding on the ice, arms wide, shrieking with joy",
      "both clinging on, laughing as they speed",
      "both twirling beneath the sky's green fire, breath steaming",
      "both catching glittering snow, delighted",
      "both racing, hair flying",
      "both waltzing under the floating lights, delighted",
      "both climbing the spiral, trailing a hand along the wall",
      "both raising goblets, toasting the night",
      "both leaning from the balcony, waving at the valley",
      "both peering through the secret door, grinning"
    ],
    "looks": [
      "adventurer jackets and sturdy boots each",
      "patched waistcoats and wide trousers each",
      "explorer coats and goggles each",
      "bright capes and a leather satchel each",
      "velvet cloaks and pointed hats each",
      "patchwork coats and silver jewellery each",
      "dark robes with star embroidery each",
      "long waistcoats and mismatched gloves each",
      "knightly armour with flowing capes each",
      "royal tunics and leather boots each",
      "velvet gowns and embroidered coats each",
      "adventurer leathers and furs each",
      "swashbuckling coats and a wide belt each",
      "sailor tops and rolled trousers each",
      "bright waistcoats and a bandana each",
      "sea-green cloaks and shell jewellery each",
      "fur-trimmed coats and hats each",
      "long capes and thick boots each",
      "patterned jumpers and woolly mittens each",
      "white and silver coats with glittering trim each",
      "velvet gowns and embroidered waistcoats each",
      "royal-blue capes with gold trim each",
      "flowing dresses and jewelled circlets each",
      "brocade jackets and silk shirts each"
    ],
    "promptSuffix": "Colour grade: storybook colour with glowing magical light, adventurous and whimsical.",
    "affinities": {
      "beanstalk vs. balloon": {
        "locs": [
          "a beanstalk spiralling into the clouds toward a castle",
          "a giant's table with an enormous fork and a candle tall as a tower",
          "a cloud village of rope bridges and floating lanterns"
        ],
        "poses": [
          "both climbing, hair whipping, whooping",
          "both tiny in a giant world, wide-eyed, grinning",
          "both leaping between clouds, arms wide"
        ],
        "looks": [
          "adventurer jackets and sturdy boots each",
          "patched waistcoats and wide trousers each",
          "explorer coats and goggles each"
        ]
      },
      "giant vs. gnome": {
        "locs": [
          "a hot-air balloon basket drifting through a golden sunrise",
          "a clifftop of enormous pumpkins and giant sunflowers",
          "a staircase made of giant stacked books"
        ],
        "poses": [
          "both tiny in a giant world, wide-eyed, grinning",
          "both leaping between clouds, arms wide",
          "both leaning out into the wind, laughing"
        ],
        "looks": [
          "patched waistcoats and wide trousers each",
          "explorer coats and goggles each",
          "bright capes and a leather satchel each"
        ]
      },
      "cauldron vs. castle": {
        "locs": [
          "a goblin market of glowing jars and hanging lanterns",
          "a witch's kitchen with bubbling cauldrons and flying brooms",
          "a crooked potion shop with shelves of sparkling bottles"
        ],
        "poses": [
          "both leaning in, eyes sparkling",
          "both ducking something flying, shrieking with laughter",
          "both holding up something glowing, delighted"
        ],
        "looks": [
          "velvet cloaks and pointed hats each",
          "patchwork coats and silver jewellery each",
          "dark robes with star embroidery each"
        ]
      },
      "dragon vs. daydream": {
        "locs": [
          "a dragon's cave of glittering treasure and curls of smoke",
          "a castle courtyard with a banner storm and cheering crowds",
          "a drawbridge as a great shadow passes overhead"
        ],
        "poses": [
          "both grinning at the glittering sight, wide-eyed",
          "both waving, shouting with the crowd",
          "both pointing at the sky, awestruck"
        ],
        "looks": [
          "knightly armour with flowing capes each",
          "royal tunics and leather boots each",
          "velvet gowns and embroidered coats each"
        ]
      },
      "crystal vs. cloud": {
        "locs": [
          "a pirate ship deck in a gale of spray and sails",
          "a flying ship sailing above a sea of clouds",
          "a mermaid lagoon with glowing shells and coral towers"
        ],
        "poses": [
          "both gripping tight, whooping into the wind",
          "both leaning over the edge, laughing at the view below",
          "both diving, grinning"
        ],
        "looks": [
          "swashbuckling coats and a wide belt each",
          "sailor tops and rolled trousers each",
          "bright waistcoats and a bandana each"
        ]
      },
      "pirate vs. prince": {
        "locs": [
          "a lighthouse on a storm-lashed rock beaming across the waves",
          "a treasure island beach with a map-marked X",
          "a cave of glowing crystals beneath the waves"
        ],
        "poses": [
          "both leaning over the edge, laughing at the view below",
          "both diving, grinning",
          "both reaching down, delighted"
        ],
        "looks": [
          "sailor tops and rolled trousers each",
          "bright waistcoats and a bandana each",
          "sea-green cloaks and shell jewellery each"
        ]
      },
      "flying ship vs. sleigh": {
        "locs": [
          "an ice palace of glittering towers and snow-blown banners",
          "a snowy forest with a runaway sleigh and a lantern",
          "a frozen lake rink of mirrored light"
        ],
        "poses": [
          "both sliding on the ice, arms wide, shrieking with joy",
          "both clinging on, laughing as they speed",
          "both twirling beneath the sky's green fire, breath steaming"
        ],
        "looks": [
          "fur-trimmed coats and hats each",
          "long capes and thick boots each",
          "patterned jumpers and woolly mittens each"
        ]
      },
      "aurora vs. ember": {
        "locs": [
          "a polar night of dancing aurora over a village",
          "a snow-laden bridge beside a waterfall frozen midair",
          "a snow cave of glowing ice"
        ],
        "poses": [
          "both clinging on, laughing as they speed",
          "both twirling beneath the sky's green fire, breath steaming",
          "both catching glittering snow, delighted"
        ],
        "looks": [
          "long capes and thick boots each",
          "patterned jumpers and woolly mittens each",
          "white and silver coats with glittering trim each"
        ]
      },
      "spell vs. spark": {
        "locs": [
          "a midnight library of floating books",
          "a mirror maze that bends light into rainbows",
          "a lantern-lit bazaar of enchanted trinkets"
        ],
        "poses": [
          "both ducking something flying, shrieking with laughter",
          "both holding up something glowing, delighted",
          "both reaching for a floating book, grinning"
        ],
        "looks": [
          "patchwork coats and silver jewellery each",
          "dark robes with star embroidery each",
          "long waistcoats and mismatched gloves each"
        ]
      },
      "treasure vs. tale": {
        "locs": [
          "a mountain pass with an ancient stone dragon statue",
          "a jousting field of thundering hooves and flags",
          "a tower top with the dragon circling in a fiery sunset"
        ],
        "poses": [
          "both waving, shouting with the crowd",
          "both pointing at the sky, awestruck",
          "both striding forward, chins high, banners snapping"
        ],
        "looks": [
          "royal tunics and leather boots each",
          "velvet gowns and embroidered coats each",
          "adventurer leathers and furs each"
        ]
      },
      "goblin vs. glimmer": {
        "locs": [
          "a goblin market of glowing jars and hanging lanterns",
          "a witch's kitchen with bubbling cauldrons and flying brooms",
          "a crooked potion shop with shelves of sparkling bottles"
        ],
        "poses": [
          "both holding up something glowing, delighted",
          "both reaching for a floating book, grinning",
          "both peering into the glass, mischievous"
        ],
        "looks": [
          "dark robes with star embroidery each",
          "long waistcoats and mismatched gloves each",
          "velvet cloaks and pointed hats each"
        ]
      },
      "storm vs. sparkle": {
        "locs": [
          "a pirate ship deck in a gale of spray and sails",
          "a flying ship sailing above a sea of clouds",
          "a mermaid lagoon with glowing shells and coral towers"
        ],
        "poses": [
          "both diving, grinning",
          "both reaching down, delighted",
          "both holding up a glittering find, wide-eyed"
        ],
        "looks": [
          "bright waistcoats and a bandana each",
          "sea-green cloaks and shell jewellery each",
          "swashbuckling coats and a wide belt each"
        ]
      },
      "mirror vs. maze": {
        "locs": [
          "a candle-lit ballroom with a thousand floating lights",
          "a turret room of books and a spiral stair",
          "a banquet hall of golden goblets and living candelabra"
        ],
        "poses": [
          "both waltzing under the floating lights, delighted",
          "both climbing the spiral, trailing a hand along the wall",
          "both raising goblets, toasting the night"
        ],
        "looks": [
          "velvet gowns and embroidered waistcoats each",
          "royal-blue capes with gold trim each",
          "flowing dresses and jewelled circlets each"
        ]
      },
      "moat vs. moonlight": {
        "locs": [
          "a rose-covered balcony above a misty valley",
          "a clock-tower with giant spinning gears",
          "a secret garden door in a high wall"
        ],
        "poses": [
          "both climbing the spiral, trailing a hand along the wall",
          "both raising goblets, toasting the night",
          "both leaning from the balcony, waving at the valley"
        ],
        "looks": [
          "royal-blue capes with gold trim each",
          "flowing dresses and jewelled circlets each",
          "brocade jackets and silk shirts each"
        ]
      },
      "hoard vs. hearth": {
        "locs": [
          "a dragon's cave of glittering treasure and curls of smoke",
          "a castle courtyard with a banner storm and cheering crowds",
          "a drawbridge as a great shadow passes overhead"
        ],
        "poses": [
          "both pointing at the sky, awestruck",
          "both striding forward, chins high, banners snapping",
          "both leaning on the stone, hair whipped by the wind"
        ],
        "looks": [
          "velvet gowns and embroidered coats each",
          "adventurer leathers and furs each",
          "knightly armour with flowing capes each"
        ]
      },
      "wish vs. whoosh": {
        "locs": [
          "a beanstalk spiralling into the clouds toward a castle",
          "a giant's table with an enormous fork and a candle tall as a tower",
          "a cloud village of rope bridges and floating lanterns"
        ],
        "poses": [
          "both leaping between clouds, arms wide",
          "both leaning out into the wind, laughing",
          "both marching onward, determined and grinning"
        ],
        "looks": [
          "explorer coats and goggles each",
          "bright capes and a leather satchel each",
          "adventurer jackets and sturdy boots each"
        ]
      },
      "legend vs. lantern": {
        "locs": [
          "a candle-lit ballroom with a thousand floating lights",
          "a turret room of books and a spiral stair",
          "a banquet hall of golden goblets and living candelabra"
        ],
        "poses": [
          "both raising goblets, toasting the night",
          "both leaning from the balcony, waving at the valley",
          "both peering through the secret door, grinning"
        ],
        "looks": [
          "flowing dresses and jewelled circlets each",
          "brocade jackets and silk shirts each",
          "velvet gowns and embroidered waistcoats each"
        ]
      },
      "ice vs. fire": {
        "locs": [
          "an ice palace of glittering towers and snow-blown banners",
          "a snowy forest with a runaway sleigh and a lantern",
          "a frozen lake rink of mirrored light"
        ],
        "poses": [
          "both twirling beneath the sky's green fire, breath steaming",
          "both catching glittering snow, delighted",
          "both racing, hair flying"
        ],
        "looks": [
          "patterned jumpers and woolly mittens each",
          "white and silver coats with glittering trim each",
          "fur-trimmed coats and hats each"
        ]
      },
      "tower vs. tide": {
        "locs": [
          "a lighthouse on a storm-lashed rock beaming across the waves",
          "a treasure island beach with a map-marked X",
          "a cave of glowing crystals beneath the waves"
        ],
        "poses": [
          "both reaching down, delighted",
          "both holding up a glittering find, wide-eyed",
          "both gripping tight, whooping into the wind"
        ],
        "looks": [
          "sea-green cloaks and shell jewellery each",
          "swashbuckling coats and a wide belt each",
          "sailor tops and rolled trousers each"
        ]
      },
      "once upon a time vs. right now": {
        "locs": [
          "a mountain pass with an ancient stone dragon statue",
          "a jousting field of thundering hooves and flags",
          "a tower top with the dragon circling in a fiery sunset"
        ],
        "poses": [
          "both striding forward, chins high, banners snapping",
          "both leaning on the stone, hair whipped by the wind",
          "both grinning at the glittering sight, wide-eyed"
        ],
        "looks": [
          "adventurer leathers and furs each",
          "knightly armour with flowing capes each",
          "royal tunics and leather boots each"
        ]
      }
    }
  },
  {
    "id": "valentines",
    "name": "VALENTINE'S DAY",
    "sub": "Love, Longing & Red Roses",
    "color": "#c4143c",
    "tensions": [
      "love vs. butterflies",
      "given vs. received",
      "said vs. sung",
      "romantic vs. real",
      "expectation vs. presence",
      "desire vs. delight",
      "together vs. twirling",
      "first vs. last",
      "sweet vs. spicy",
      "hope vs. giddiness",
      "public vs. private love",
      "gesture vs. feeling",
      "passion vs. comfort",
      "new vs. familiar love",
      "the card vs. the truth"
    ],
    "affinities": {
      "love vs. butterflies": {
        "locs": [
          "a Paris bridge hung with love padlocks, the city glowing beyond",
          "a bridge with city lights reflected in the water below",
          "a harbour in the evening, lights reflected in the water"
        ],
        "poses": [
          "both walking close, shoulders touching, the city glittering",
          "both stopping at the rail, one resting a head on the other",
          "both laughing, one pulling the other into a kiss"
        ],
        "looks": [
          "long coat and silk scarf each",
          "dark overcoat and red scarf each",
          "wool coat and leather gloves each"
        ]
      },
      "given vs. received": {
        "locs": [
          "a table with a valentine card and envelope in the morning light",
          "a kitchen table with heart-shaped pancakes at breakfast",
          "bedroom morning light flowers on bedside"
        ],
        "poses": [
          "one presenting flowers, the other receiving them, eyes closed",
          "one reading a card, the other watching with a huge grin",
          "both laughing at a failed romantic gesture"
        ],
        "looks": [
          "pyjamas and robe each",
          "simple casual clothes each",
          "soft colours, hair tousled each"
        ]
      },
      "said vs. sung": {
        "locs": [
          "candlelit restaurant table for two red roses",
          "restaurant window table rain outside candlelight",
          "restaurant bar waiting evening dressed up"
        ],
        "poses": [
          "both leaning across the table toward each other, eyes locked",
          "one reading the menu, the other not looking away",
          "both raising their glasses in a quiet toast"
        ],
        "looks": [
          "red dress and dark suit each",
          "elegant black dress and tailored jacket each",
          "silk blouse and crisp shirt each"
        ]
      },
      "romantic vs. real": {
        "locs": [
          "a simple home dining table lit by candles",
          "a home sofa in the evening with candles and wine",
          "a home kitchen in the evening, dinner in progress"
        ],
        "poses": [
          "both on the sofa, facing each other, knees touching",
          "both cooking together, one tasting from the other's spoon",
          "both dancing slowly, no music"
        ],
        "looks": [
          "cosy knit and soft trousers each",
          "casual shirt and comfortable dress each",
          "soft jumper and jeans each"
        ]
      },
      "expectation vs. presence": {
        "locs": [
          "a small neighbourhood restaurant on an intimate evening",
          "table for two empty setting waiting",
          "a restaurant doorway in the evening, guests arriving dressed up"
        ],
        "poses": [
          "one reading the menu, the other not looking away",
          "both raising their glasses in a quiet toast",
          "both leaning across the table toward each other, eyes locked"
        ],
        "looks": [
          "elegant black dress and tailored jacket each",
          "silk blouse and crisp shirt each",
          "red dress and dark suit each"
        ]
      },
      "desire vs. delight": {
        "locs": [
          "an apartment balcony above the city lights",
          "a cinema queue on a cold evening",
          "a Paris bridge hung with love padlocks, the city glowing beyond"
        ],
        "poses": [
          "both stopping at the rail, one resting a head on the other",
          "both laughing, one pulling the other into a kiss",
          "both walking close, shoulders touching, the city glittering"
        ],
        "looks": [
          "dark overcoat and red scarf each",
          "wool coat and leather gloves each",
          "long coat and silk scarf each"
        ]
      },
      "together vs. twirling": {
        "locs": [
          "a park bench on a crisp winter afternoon",
          "park winter afternoon hand in hand",
          "a café window seat on a rainy afternoon"
        ],
        "poses": [
          "both walking hand in hand, breath misting",
          "both huddled over a shared drink, laughing",
          "both watching the rain run down the glass"
        ],
        "looks": [
          "winter coat and red mittens each",
          "wool coat and beanie each",
          "chunky scarf and padded jacket each"
        ]
      },
      "first vs. last": {
        "locs": [
          "a bridge with city lights reflected in the water below",
          "a harbour in the evening, lights reflected in the water",
          "an apartment balcony above the city lights"
        ],
        "poses": [
          "both laughing, one pulling the other into a kiss",
          "both walking close, shoulders touching, the city glittering",
          "both stopping at the rail, one resting a head on the other"
        ],
        "looks": [
          "wool coat and leather gloves each",
          "long coat and silk scarf each",
          "dark overcoat and red scarf each"
        ]
      },
      "sweet vs. spicy": {
        "locs": [
          "a letterbox with a valentine card poking out, found in the morning",
          "a writing desk under a lamp, a valentine card half written",
          "a doorstep with a bouquet of red roses delivered in the evening"
        ],
        "poses": [
          "one reading a card, the other watching with a huge grin",
          "both laughing at a failed romantic gesture",
          "one presenting flowers, the other receiving them, eyes closed"
        ],
        "looks": [
          "simple casual clothes each",
          "soft colours, hair tousled each",
          "pyjamas and robe each"
        ]
      },
      "hope vs. giddiness": {
        "locs": [
          "a park bench on a crisp winter afternoon",
          "park winter afternoon hand in hand",
          "a café window seat on a rainy afternoon"
        ],
        "poses": [
          "both huddled over a shared drink, laughing",
          "both watching the rain run down the glass",
          "both walking hand in hand, breath misting"
        ],
        "looks": [
          "wool coat and beanie each",
          "chunky scarf and padded jacket each",
          "winter coat and red mittens each"
        ]
      },
      "public vs. private love": {
        "locs": [
          "a rooftop restaurant with a city view in the evening",
          "an intimate corner of a wine bar in the evening",
          "candlelit restaurant table for two red roses"
        ],
        "poses": [
          "both raising their glasses in a quiet toast",
          "both leaning across the table toward each other, eyes locked",
          "one reading the menu, the other not looking away"
        ],
        "looks": [
          "silk blouse and crisp shirt each",
          "red dress and dark suit each",
          "elegant black dress and tailored jacket each"
        ]
      },
      "gesture vs. feeling": {
        "locs": [
          "a doorstep in the evening, flowers in hand",
          "a florist's shop in the morning, buckets of red roses",
          "a flower market in the morning, heaps of red roses"
        ],
        "poses": [
          "both laughing at a failed romantic gesture",
          "one presenting flowers, the other receiving them, eyes closed",
          "one reading a card, the other watching with a huge grin"
        ],
        "looks": [
          "soft colours, hair tousled each",
          "pyjamas and robe each",
          "simple casual clothes each"
        ]
      },
      "passion vs. comfort": {
        "locs": [
          "a dining room set for a special occasion with candles",
          "a hotel room strewn with rose petals and champagne",
          "a simple home dining table lit by candles"
        ],
        "poses": [
          "both cooking together, one tasting from the other's spoon",
          "both dancing slowly, no music",
          "both on the sofa, facing each other, knees touching"
        ],
        "looks": [
          "casual shirt and comfortable dress each",
          "soft jumper and jeans each",
          "cosy knit and soft trousers each"
        ]
      },
      "new vs. familiar love": {
        "locs": [
          "a home sofa in the evening with candles and wine",
          "a home kitchen in the evening, dinner in progress",
          "a dining room set for a special occasion with candles"
        ],
        "poses": [
          "both dancing slowly, no music",
          "both on the sofa, facing each other, knees touching",
          "both cooking together, one tasting from the other's spoon"
        ],
        "looks": [
          "soft jumper and jeans each",
          "cosy knit and soft trousers each",
          "casual shirt and comfortable dress each"
        ]
      },
      "the card vs. the truth": {
        "locs": [
          "a table with a valentine card and envelope in the morning light",
          "a kitchen table with heart-shaped pancakes at breakfast",
          "bedroom morning light flowers on bedside"
        ],
        "poses": [
          "one presenting flowers, the other receiving them, eyes closed",
          "one reading a card, the other watching with a huge grin",
          "both laughing at a failed romantic gesture"
        ],
        "looks": [
          "pyjamas and robe each",
          "simple casual clothes each",
          "soft colours, hair tousled each"
        ]
      }
    },
    "locs": [
      "candlelit restaurant table for two red roses",
      "restaurant window table rain outside candlelight",
      "restaurant bar waiting evening dressed up",
      "a small neighbourhood restaurant on an intimate evening",
      "table for two empty setting waiting",
      "a restaurant doorway in the evening, guests arriving dressed up",
      "a rooftop restaurant with a city view in the evening",
      "an intimate corner of a wine bar in the evening",
      "a Paris bridge hung with love padlocks, the city glowing beyond",
      "a bridge with city lights reflected in the water below",
      "a harbour in the evening, lights reflected in the water",
      "an apartment balcony above the city lights",
      "a cinema queue on a cold evening",
      "a simple home dining table lit by candles",
      "a home sofa in the evening with candles and wine",
      "a home kitchen in the evening, dinner in progress",
      "a dining room set for a special occasion with candles",
      "a hotel room strewn with rose petals and champagne",
      "a table with a valentine card and envelope in the morning light",
      "a kitchen table with heart-shaped pancakes at breakfast",
      "bedroom morning light flowers on bedside",
      "a letterbox with a valentine card poking out, found in the morning",
      "a writing desk under a lamp, a valentine card half written",
      "a doorstep with a bouquet of red roses delivered in the evening",
      "a doorstep in the evening, flowers in hand",
      "a florist's shop in the morning, buckets of red roses",
      "a flower market in the morning, heaps of red roses",
      "a park bench on a crisp winter afternoon",
      "park winter afternoon hand in hand",
      "a café window seat on a rainy afternoon"
    ],
    "poses": [
      "both leaning across the table toward each other, eyes locked",
      "one reading the menu, the other not looking away",
      "both raising their glasses in a quiet toast",
      "both walking close, shoulders touching, the city glittering",
      "both stopping at the rail, one resting a head on the other",
      "both laughing, one pulling the other into a kiss",
      "both on the sofa, facing each other, knees touching",
      "both cooking together, one tasting from the other's spoon",
      "both dancing slowly, no music",
      "one presenting flowers, the other receiving them, eyes closed",
      "one reading a card, the other watching with a huge grin",
      "both laughing at a failed romantic gesture",
      "both walking hand in hand, breath misting",
      "both huddled over a shared drink, laughing",
      "both watching the rain run down the glass"
    ],
    "looks": [
      "red dress and dark suit each",
      "elegant black dress and tailored jacket each",
      "silk blouse and crisp shirt each",
      "long coat and silk scarf each",
      "dark overcoat and red scarf each",
      "wool coat and leather gloves each",
      "cosy knit and soft trousers each",
      "casual shirt and comfortable dress each",
      "soft jumper and jeans each",
      "pyjamas and robe each",
      "simple casual clothes each",
      "soft colours, hair tousled each",
      "winter coat and red mittens each",
      "wool coat and beanie each",
      "chunky scarf and padded jacket each"
    ],
    "promptSuffix": "Colour grade: deep red, rose, candlelight amber — the palette of Valentine’s Day done with restraint. Warm and intimate, never garish."
  },
  {
    "id": "mothersday",
    "name": "MOTHER'S DAY",
    "sub": "Love Across Generations",
    "color": "#e8a0b4",
    "tensions": [
      "given vs. received",
      "past vs. present",
      "child vs. adult",
      "remembered vs. present",
      "gratitude vs. giggles",
      "love vs. time",
      "then vs. now",
      "the mother vs. the woman",
      "devotion vs. fun",
      "held vs. twirled"
    ],
    "affinities": {
      "given vs. received": {
        "locs": [
          "a bedroom with a breakfast tray and flowers in the morning",
          "a kitchen table with a bouquet on a Sunday morning",
          "a front door with flowers delivered in the morning"
        ],
        "poses": [
          "one carrying a tray, the other still in bed, beaming",
          "both at the table, one opening a card, tears of joy",
          "one arranging a vase, the other watching fondly"
        ],
        "looks": [
          "cosy dressing gown each",
          "soft pyjamas and cardigan each",
          "casual home clothes, hair loose each"
        ]
      },
      "past vs. present": {
        "locs": [
          "a dining table set for a Sunday spring lunch",
          "a restaurant on a spring Sunday afternoon",
          "café sunday morning flowers on table"
        ],
        "poses": [
          "both sharing a dessert, laughing",
          "both raising glasses, eyes shining",
          "both paging through an old album, heads together"
        ],
        "looks": [
          "smart blouse and tailored trousers each",
          "simple dress and blazer each",
          "pastel shirt and cardigan each"
        ]
      },
      "child vs. adult": {
        "locs": [
          "a spring garden in bloom in the morning sunlight",
          "a garden path lined with spring flowers",
          "a garden gate on a spring morning"
        ],
        "poses": [
          "both walking arm in arm, blossoms in their hands",
          "both sitting close, laughing at a shared memory",
          "both bending over the petals, heads together"
        ],
        "looks": [
          "soft floral dress and cardigan each",
          "pale shirt and light trousers each",
          "spring dress and sun hat each"
        ]
      },
      "remembered vs. present": {
        "locs": [
          "a living room in the spring afternoon light with flowers",
          "a florist's shop in the morning, buckets of spring flowers",
          "a dining table set for a Sunday spring lunch"
        ],
        "poses": [
          "both sharing a dessert, laughing",
          "both raising glasses, eyes shining",
          "both paging through an old album, heads together"
        ],
        "looks": [
          "smart blouse and tailored trousers each",
          "simple dress and blazer each",
          "pastel shirt and cardigan each"
        ]
      },
      "gratitude vs. giggles": {
        "locs": [
          "a kitchen with flowers in a vase in the morning light",
          "a bedroom in the morning light with flowers at the bedside",
          "sunday morning light through window flowers"
        ],
        "poses": [
          "one carrying a tray, the other still in bed, beaming",
          "both at the table, one opening a card, tears of joy",
          "one arranging a vase, the other watching fondly"
        ],
        "looks": [
          "cosy dressing gown each",
          "soft pyjamas and cardigan each",
          "casual home clothes, hair loose each"
        ]
      },
      "love vs. time": {
        "locs": [
          "a garden table laid for a spring lunch",
          "a home garden at golden hour in spring",
          "a conservatory full of morning light and spring flowers"
        ],
        "poses": [
          "both at a laid table, passing plates",
          "both lifting a pot of tea, laughing",
          "both leaning back in their chairs in the sun"
        ],
        "looks": [
          "floral dress and linen jacket each",
          "light shirt and sleeveless dress each",
          "pastel top and cotton trousers each"
        ]
      },
      "then vs. now": {
        "locs": [
          "a restaurant on a spring Sunday afternoon",
          "café sunday morning flowers on table",
          "a living room in the spring afternoon light with flowers"
        ],
        "poses": [
          "both sharing a dessert, laughing",
          "both raising glasses, eyes shining",
          "both paging through an old album, heads together"
        ],
        "looks": [
          "smart blouse and tailored trousers each",
          "simple dress and blazer each",
          "pastel shirt and cardigan each"
        ]
      },
      "the mother vs. the woman": {
        "locs": [
          "porch steps with spring flowers on a morning",
          "a park in spring, flowers blooming in the afternoon",
          "a garden bench among spring flowers"
        ],
        "poses": [
          "both walking arm in arm, blossoms in their hands",
          "both sitting close, laughing at a shared memory",
          "both bending over the petals, heads together"
        ],
        "looks": [
          "soft floral dress and cardigan each",
          "pale shirt and light trousers each",
          "spring dress and sun hat each"
        ]
      },
      "devotion vs. fun": {
        "locs": [
          "a bedroom with a breakfast tray and flowers in the morning",
          "a kitchen table with a bouquet on a Sunday morning",
          "a front door with flowers delivered in the morning"
        ],
        "poses": [
          "one carrying a tray, the other still in bed, beaming",
          "both at the table, one opening a card, tears of joy",
          "one arranging a vase, the other watching fondly"
        ],
        "looks": [
          "cosy dressing gown each",
          "soft pyjamas and cardigan each",
          "casual home clothes, hair loose each"
        ]
      },
      "held vs. twirled": {
        "locs": [
          "a garden table laid for a spring lunch",
          "a home garden at golden hour in spring",
          "a conservatory full of morning light and spring flowers"
        ],
        "poses": [
          "both at a laid table, passing plates",
          "both lifting a pot of tea, laughing",
          "both leaning back in their chairs in the sun"
        ],
        "looks": [
          "floral dress and linen jacket each",
          "light shirt and sleeveless dress each",
          "pastel top and cotton trousers each"
        ]
      }
    },
    "locs": [
      "a spring garden in bloom in the morning sunlight",
      "a garden path lined with spring flowers",
      "a garden gate on a spring morning",
      "porch steps with spring flowers on a morning",
      "a park in spring, flowers blooming in the afternoon",
      "a garden bench among spring flowers",
      "a garden table laid for a spring lunch",
      "a home garden at golden hour in spring",
      "a conservatory full of morning light and spring flowers",
      "a bedroom with a breakfast tray and flowers in the morning",
      "a kitchen table with a bouquet on a Sunday morning",
      "a front door with flowers delivered in the morning",
      "a kitchen with flowers in a vase in the morning light",
      "a bedroom in the morning light with flowers at the bedside",
      "sunday morning light through window flowers",
      "a dining table set for a Sunday spring lunch",
      "a restaurant on a spring Sunday afternoon",
      "café sunday morning flowers on table",
      "a living room in the spring afternoon light with flowers",
      "a florist's shop in the morning, buckets of spring flowers"
    ],
    "poses": [
      "both walking arm in arm, blossoms in their hands",
      "both sitting close, laughing at a shared memory",
      "both bending over the petals, heads together",
      "both at a laid table, passing plates",
      "both lifting a pot of tea, laughing",
      "both leaning back in their chairs in the sun",
      "one carrying a tray, the other still in bed, beaming",
      "both at the table, one opening a card, tears of joy",
      "one arranging a vase, the other watching fondly",
      "both sharing a dessert, laughing",
      "both raising glasses, eyes shining",
      "both paging through an old album, heads together"
    ],
    "looks": [
      "soft floral dress and cardigan each",
      "pale shirt and light trousers each",
      "spring dress and sun hat each",
      "floral dress and linen jacket each",
      "light shirt and sleeveless dress each",
      "pastel top and cotton trousers each",
      "cosy dressing gown each",
      "soft pyjamas and cardigan each",
      "casual home clothes, hair loose each",
      "smart blouse and tailored trousers each",
      "simple dress and blazer each",
      "pastel shirt and cardigan each"
    ],
    "promptSuffix": "Colour grade: soft spring light — pale gold, blush, the fresh green of new growth. Warm and tender."
  },
  {
    "id": "fourthofjuly",
    "name": "FOURTH OF JULY",
    "sub": "Fireworks, Flags & Americana",
    "color": "#1a3a8a",
    "tensions": [
      "freedom vs. belonging",
      "celebration vs. weight of history",
      "together vs. divided",
      "pride vs. complexity",
      "past vs. present",
      "spectacle vs. meaning",
      "red vs. blue",
      "loud vs. quiet",
      "patriot vs. citizen",
      "one nation vs. many"
    ],
    "affinities": {
      "freedom vs. belonging": {
        "locs": [
          "fireworks over city harbour night",
          "a rooftop with fireworks over the city at night",
          "a park crowd under fireworks at night"
        ],
        "poses": [
          "both gazing up, faces lit red white and blue",
          "both on a blanket, one's head on the other's shoulder, sparks above",
          "both cheering as the sky bursts"
        ],
        "looks": [
          "red white and blue casual outfit each",
          "denim jacket and white tee each",
          "summer dress and light jacket each"
        ]
      },
      "celebration vs. weight of history": {
        "locs": [
          "a small-town parade down Main Street",
          "a small-town Main Street hung with flags and bunting",
          "a small-town bandstand in the afternoon"
        ],
        "poses": [
          "both waving to the crowd, flags in hand",
          "both clapping along to the band, grinning",
          "both standing proud, hands over hearts"
        ],
        "looks": [
          "small-town Sunday best each",
          "striped shirt and sun hat each",
          "patriotic print dress and straw hat each"
        ]
      },
      "together vs. divided": {
        "locs": [
          "small-town church steps in the afternoon",
          "a park full of flags in the afternoon",
          "a small-town parade down Main Street"
        ],
        "poses": [
          "both clapping along to the band, grinning",
          "both standing proud, hands over hearts",
          "both waving to the crowd, flags in hand"
        ],
        "looks": [
          "striped shirt and sun hat each",
          "patriotic print dress and straw hat each",
          "small-town Sunday best each"
        ]
      },
      "pride vs. complexity": {
        "locs": [
          "a small-town Main Street hung with flags and bunting",
          "a small-town bandstand in the afternoon",
          "small-town church steps in the afternoon"
        ],
        "poses": [
          "both standing proud, hands over hearts",
          "both waving to the crowd, flags in hand",
          "both clapping along to the band, grinning"
        ],
        "looks": [
          "patriotic print dress and straw hat each",
          "small-town Sunday best each",
          "striped shirt and sun hat each"
        ]
      },
      "past vs. present": {
        "locs": [
          "beach bonfire fourth of july night",
          "fairground fourth of july afternoon",
          "a carnival midway on the Fourth in the afternoon"
        ],
        "poses": [
          "both holding sparklers, writing in the dark",
          "both sharing a funnel cake, laughing",
          "both silhouetted against the sunset, arms around each other"
        ],
        "looks": [
          "beach casual in red white and blue each",
          "vintage-style summer dress and polo each",
          "light linen shirt and shorts each"
        ]
      },
      "spectacle vs. meaning": {
        "locs": [
          "a lake with fireworks reflected at night",
          "a lake dock under fireworks at night",
          "a bridge with fireworks over the city"
        ],
        "poses": [
          "both on a blanket, one's head on the other's shoulder, sparks above",
          "both cheering as the sky bursts",
          "both gazing up, faces lit red white and blue"
        ],
        "looks": [
          "denim jacket and white tee each",
          "summer dress and light jacket each",
          "red white and blue casual outfit each"
        ]
      },
      "red vs. blue": {
        "locs": [
          "a beach at sunset with flags flying",
          "beach bonfire fourth of july night",
          "fairground fourth of july afternoon"
        ],
        "poses": [
          "both sharing a funnel cake, laughing",
          "both silhouetted against the sunset, arms around each other",
          "both holding sparklers, writing in the dark"
        ],
        "looks": [
          "vintage-style summer dress and polo each",
          "light linen shirt and shorts each",
          "beach casual in red white and blue each"
        ]
      },
      "loud vs. quiet": {
        "locs": [
          "a backyard barbecue hung with flag bunting",
          "a suburban porch with a flag in the evening",
          "a suburban backyard pool in the afternoon"
        ],
        "poses": [
          "both laughing over the grill, tongs and paper plates",
          "both lounging with cold drinks, feet up",
          "both mid-splash, laughing, hair dripping"
        ],
        "looks": [
          "denim shorts and white tee each",
          "swim shorts and sundress each",
          "tank top and cut-offs each"
        ]
      },
      "patriot vs. citizen": {
        "locs": [
          "a park full of flags in the afternoon",
          "a small-town parade down Main Street",
          "a small-town Main Street hung with flags and bunting"
        ],
        "poses": [
          "both waving to the crowd, flags in hand",
          "both clapping along to the band, grinning",
          "both standing proud, hands over hearts"
        ],
        "looks": [
          "small-town Sunday best each",
          "striped shirt and sun hat each",
          "patriotic print dress and straw hat each"
        ]
      },
      "one nation vs. many": {
        "locs": [
          "pier end fireworks over water night",
          "fireworks over city harbour night",
          "a rooftop with fireworks over the city at night"
        ],
        "poses": [
          "both cheering as the sky bursts",
          "both gazing up, faces lit red white and blue",
          "both on a blanket, one's head on the other's shoulder, sparks above"
        ],
        "looks": [
          "summer dress and light jacket each",
          "red white and blue casual outfit each",
          "denim jacket and white tee each"
        ]
      }
    },
    "locs": [
      "fireworks over city harbour night",
      "a rooftop with fireworks over the city at night",
      "a park crowd under fireworks at night",
      "a lake with fireworks reflected at night",
      "a lake dock under fireworks at night",
      "a bridge with fireworks over the city",
      "pier end fireworks over water night",
      "a small-town parade down Main Street",
      "a small-town Main Street hung with flags and bunting",
      "a small-town bandstand in the afternoon",
      "small-town church steps in the afternoon",
      "a park full of flags in the afternoon",
      "a backyard barbecue hung with flag bunting",
      "a suburban porch with a flag in the evening",
      "a suburban backyard pool in the afternoon",
      "a small-town baseball field in the afternoon",
      "beach bonfire fourth of july night",
      "fairground fourth of july afternoon",
      "a carnival midway on the Fourth in the afternoon",
      "a beach at sunset with flags flying"
    ],
    "poses": [
      "both gazing up, faces lit red white and blue",
      "both on a blanket, one's head on the other's shoulder, sparks above",
      "both cheering as the sky bursts",
      "both waving to the crowd, flags in hand",
      "both clapping along to the band, grinning",
      "both standing proud, hands over hearts",
      "both laughing over the grill, tongs and paper plates",
      "both lounging with cold drinks, feet up",
      "both mid-splash, laughing, hair dripping",
      "both holding sparklers, writing in the dark",
      "both sharing a funnel cake, laughing",
      "both silhouetted against the sunset, arms around each other"
    ],
    "looks": [
      "red white and blue casual outfit each",
      "denim jacket and white tee each",
      "summer dress and light jacket each",
      "small-town Sunday best each",
      "striped shirt and sun hat each",
      "patriotic print dress and straw hat each",
      "denim shorts and white tee each",
      "swim shorts and sundress each",
      "tank top and cut-offs each",
      "beach casual in red white and blue each",
      "vintage-style summer dress and polo each",
      "light linen shirt and shorts each"
    ],
    "promptSuffix": "Colour grade: red, white, blue — the saturated palette of American Independence Day. Fireworks gold and silver against night sky, or the warm afternoon of small-town celebration."
  },
  {
    "id": "septiembre16",
    "name": "SEPTIEMBRE 16",
    "sub": "El Grito & La Independencia",
    "color": "#006847",
    "tensions": [
      "pride vs. history",
      "past vs. present",
      "freedom vs. memory",
      "celebration vs. weight",
      "together vs. divided",
      "identity vs. belonging",
      "the grito vs. the silence after",
      "tradition vs. change",
      "roots vs. future",
      "national vs. personal"
    ],
    "affinities": {
      "pride vs. history": {
        "locs": [
          "the Zócalo in Mexico City on Independence night",
          "a town plaza under fireworks on Independence night",
          "a cathedral facade lit green, white and red"
        ],
        "poses": [
          "both with arms raised, faces lit by fireworks",
          "both shouting with the crowd, flags waving",
          "both gazing up, red green and white sparks above"
        ],
        "looks": [
          "green, white and red outfit each",
          "embroidered blouse and dark trousers each",
          "festive tricolour shawl and shirt each"
        ]
      },
      "past vs. present": {
        "locs": [
          "a colonial hacienda courtyard in the evening",
          "a small village plaza on Independence morning",
          "a colonial archway hung with green, white and red bunting"
        ],
        "poses": [
          "both walking the cobbled lane with flags in hand",
          "both resting under the arches, smiling",
          "both standing in the courtyard, bunting overhead"
        ],
        "looks": [
          "simple cotton clothes and sombrero each",
          "embroidered dress and hat each",
          "white shirt and green sash each"
        ]
      },
      "freedom vs. memory": {
        "locs": [
          "a colonial town square under fireworks",
          "a cathedral ringing its bells on Independence night",
          "a provincial plaza de armas in the evening"
        ],
        "poses": [
          "both with arms raised, faces lit by fireworks",
          "both shouting with the crowd, flags waving",
          "both gazing up, red green and white sparks above"
        ],
        "looks": [
          "green, white and red outfit each",
          "embroidered blouse and dark trousers each",
          "festive tricolour shawl and shirt each"
        ]
      },
      "celebration vs. weight": {
        "locs": [
          "a town square with a mariachi band in the evening",
          "a plaza with a folk dance performance",
          "a parade in traditional dress along the main street"
        ],
        "poses": [
          "both mid-twirl, skirts flaring",
          "both stamping their feet in rhythm",
          "both singing along to the band, arms around each other"
        ],
        "looks": [
          "wide ruffled skirt and embroidered blouse each",
          "charro jacket and bow tie each",
          "bright folk dress and ribbons each"
        ]
      },
      "together vs. divided": {
        "locs": [
          "the Zócalo in Mexico City on Independence night",
          "a town plaza under fireworks on Independence night",
          "a cathedral facade lit green, white and red"
        ],
        "poses": [
          "both with arms raised, faces lit by fireworks",
          "both shouting with the crowd, flags waving",
          "both gazing up, red green and white sparks above"
        ],
        "looks": [
          "green, white and red outfit each",
          "embroidered blouse and dark trousers each",
          "festive tricolour shawl and shirt each"
        ]
      },
      "identity vs. belonging": {
        "locs": [
          "a market of stalls on Independence Day",
          "traditional feast table day of independence",
          "market stalls full of Mexican crafts"
        ],
        "poses": [
          "both sharing a plate of food, laughing",
          "both haggling over crafts, delighted",
          "both stirring a huge pot together"
        ],
        "looks": [
          "embroidered blouse and apron each",
          "cotton shirt and straw hat each",
          "festive dress and rebozo each"
        ]
      },
      "the grito vs. the silence after": {
        "locs": [
          "a mountain village celebrating Independence in the afternoon",
          "a colonial hacienda courtyard in the evening",
          "a small village plaza on Independence morning"
        ],
        "poses": [
          "both walking the cobbled lane with flags in hand",
          "both resting under the arches, smiling",
          "both standing in the courtyard, bunting overhead"
        ],
        "looks": [
          "simple cotton clothes and sombrero each",
          "embroidered dress and hat each",
          "white shirt and green sash each"
        ]
      },
      "tradition vs. change": {
        "locs": [
          "a charro arena where escaramuza riders gallop",
          "a traditional charreada arena in the afternoon"
        ],
        "poses": [
          "both holding the reins of a prancing horse, chins high, grinning",
          "both at the ring's edge, hats tilted",
          "both mid-step in a bow to the crowd"
        ],
        "looks": [
          "silver-buttoned charro suit and wide sombrero each",
          "long embroidered dress with ribbons each",
          "embroidered jacket and tight trousers each"
        ]
      },
      "roots vs. future": {
        "locs": [
          "a traditional kitchen preparing the Independence feast",
          "a market of stalls on Independence Day",
          "traditional feast table day of independence"
        ],
        "poses": [
          "both sharing a plate of food, laughing",
          "both haggling over crafts, delighted",
          "both stirring a huge pot together"
        ],
        "looks": [
          "embroidered blouse and apron each",
          "cotton shirt and straw hat each",
          "festive dress and rebozo each"
        ]
      },
      "national vs. personal": {
        "locs": [
          "a plaza full of waving Mexican flags",
          "a town square with a mariachi band in the evening",
          "a plaza with a folk dance performance"
        ],
        "poses": [
          "both mid-twirl, skirts flaring",
          "both stamping their feet in rhythm",
          "both singing along to the band, arms around each other"
        ],
        "looks": [
          "wide ruffled skirt and embroidered blouse each",
          "charro jacket and bow tie each",
          "bright folk dress and ribbons each"
        ]
      }
    },
    "locs": [
      "the Zócalo in Mexico City on Independence night",
      "a town plaza under fireworks on Independence night",
      "a cathedral facade lit green, white and red",
      "a colonial town square under fireworks",
      "a cathedral ringing its bells on Independence night",
      "a provincial plaza de armas in the evening",
      "a charro arena where escaramuza riders gallop",
      "a traditional charreada arena in the afternoon",
      "a market of stalls on Independence Day",
      "traditional feast table day of independence",
      "market stalls full of Mexican crafts",
      "a traditional kitchen preparing the Independence feast",
      "a town square with a mariachi band in the evening",
      "a plaza with a folk dance performance",
      "a parade in traditional dress along the main street",
      "a plaza full of waving Mexican flags",
      "a colonial hacienda courtyard in the evening",
      "a small village plaza on Independence morning",
      "a colonial archway hung with green, white and red bunting",
      "a mountain village celebrating Independence in the afternoon"
    ],
    "poses": [
      "both with arms raised, faces lit by fireworks",
      "both shouting with the crowd, flags waving",
      "both gazing up, red green and white sparks above",
      "both holding the reins of a prancing horse, chins high, grinning",
      "both at the ring's edge, hats tilted",
      "both mid-step in a bow to the crowd",
      "both sharing a plate of food, laughing",
      "both haggling over crafts, delighted",
      "both stirring a huge pot together",
      "both mid-twirl, skirts flaring",
      "both stamping their feet in rhythm",
      "both singing along to the band, arms around each other",
      "both walking the cobbled lane with flags in hand",
      "both resting under the arches, smiling",
      "both standing in the courtyard, bunting overhead"
    ],
    "looks": [
      "green, white and red outfit each",
      "embroidered blouse and dark trousers each",
      "festive tricolour shawl and shirt each",
      "silver-buttoned charro suit and wide sombrero each",
      "long embroidered dress with ribbons each",
      "embroidered jacket and tight trousers each",
      "embroidered blouse and apron each",
      "cotton shirt and straw hat each",
      "festive dress and rebozo each",
      "wide ruffled skirt and embroidered blouse each",
      "charro jacket and bow tie each",
      "bright folk dress and ribbons each",
      "simple cotton clothes and sombrero each",
      "embroidered dress and hat each",
      "white shirt and green sash each"
    ],
    "promptSuffix": "Colour grade: green, white, red — the colours of the Mexican flag, the light of the plaza at night, fireworks over the cathedral. Warm, celebratory, deeply proud."
  },
  {
    "id": "thanksgiving",
    "name": "THANKSGIVING",
    "sub": "Harvest, Gratitude & the American Table",
    "color": "#c4620a",
    "tensions": [
      "gratitude vs. seconds",
      "abundance vs. appetite",
      "gathered vs. scattered",
      "tradition vs. change",
      "past vs. present",
      "the table vs. the game",
      "warmth vs. obligation",
      "feast vs. fun",
      "family vs. chosen family",
      "home vs. holiday"
    ],
    "affinities": {
      "gratitude vs. seconds": {
        "locs": [
          "a Thanksgiving table laden with harvest decorations",
          "a dining room with the Thanksgiving table set",
          "a dining table with the places set, waiting for guests"
        ],
        "poses": [
          "both at the head of the table, hands clasped before the meal",
          "both raising a glass over the laden feast",
          "both laughing, passing dishes around"
        ],
        "looks": [
          "autumn knitwear and smart trousers each",
          "burnt-orange sweater and dark jeans each",
          "family-gathering best casual each"
        ]
      },
      "abundance vs. appetite": {
        "locs": [
          "a dining room with candles on Thanksgiving evening",
          "living room after dinner thanksgiving evening",
          "a Thanksgiving table laden with harvest decorations"
        ],
        "poses": [
          "both raising a glass over the laden feast",
          "both laughing, passing dishes around",
          "both at the head of the table, hands clasped before the meal"
        ],
        "looks": [
          "burnt-orange sweater and dark jeans each",
          "family-gathering best casual each",
          "autumn knitwear and smart trousers each"
        ]
      },
      "gathered vs. scattered": {
        "locs": [
          "a city parade crowd on Thanksgiving morning",
          "a small-town Thanksgiving parade",
          "an airport arrivals hall, a Thanksgiving reunion"
        ],
        "poses": [
          "both hugging tightly, bags dropped at their feet",
          "both cheering the passing floats",
          "both sprawled on the sofa, laughing at the game"
        ],
        "looks": [
          "travelling coat and scarf each",
          "casual autumn layers each",
          "warm cardigan and jeans each"
        ]
      },
      "tradition vs. change": {
        "locs": [
          "a steamy kitchen on Thanksgiving morning",
          "a kitchen table with morning coffee, Thanksgiving preparations under way",
          "a supermarket on Thanksgiving eve, a last-minute shop"
        ],
        "poses": [
          "both cooking, flour on their noses",
          "both washing up side by side, laughing",
          "one tasting the stuffing, the other pretending to disapprove"
        ],
        "looks": [
          "apron over smart casual clothes each",
          "rolled-up sleeves and kitchen apron each",
          "warm jumper and apron each"
        ]
      },
      "past vs. present": {
        "locs": [
          "a front porch with golden autumn leaves",
          "a front door with an autumn wreath",
          "a backyard on Thanksgiving afternoon, a football game under way"
        ],
        "poses": [
          "both walking arm in arm through falling leaves",
          "both tossing a ball, laughing",
          "both sitting close on the steps, warm drinks in hand"
        ],
        "looks": [
          "chunky scarf and autumn jacket each",
          "plaid shirt and wool coat each",
          "earth-toned layers and boots each"
        ]
      },
      "the table vs. the game": {
        "locs": [
          "a dining room with the Thanksgiving table set",
          "a dining table with the places set, waiting for guests",
          "a dining room with candles on Thanksgiving evening"
        ],
        "poses": [
          "both laughing, passing dishes around",
          "both at the head of the table, hands clasped before the meal",
          "both raising a glass over the laden feast"
        ],
        "looks": [
          "family-gathering best casual each",
          "autumn knitwear and smart trousers each",
          "burnt-orange sweater and dark jeans each"
        ]
      },
      "warmth vs. obligation": {
        "locs": [
          "an autumn farm stand heaped with harvest",
          "kitchen sink washing up thanksgiving evening",
          "a steamy kitchen on Thanksgiving morning"
        ],
        "poses": [
          "both washing up side by side, laughing",
          "one tasting the stuffing, the other pretending to disapprove",
          "both cooking, flour on their noses"
        ],
        "looks": [
          "rolled-up sleeves and kitchen apron each",
          "warm jumper and apron each",
          "apron over smart casual clothes each"
        ]
      },
      "feast vs. fun": {
        "locs": [
          "living room after dinner thanksgiving evening",
          "a Thanksgiving table laden with harvest decorations",
          "a dining room with the Thanksgiving table set"
        ],
        "poses": [
          "both at the head of the table, hands clasped before the meal",
          "both raising a glass over the laden feast",
          "both laughing, passing dishes around"
        ],
        "looks": [
          "autumn knitwear and smart trousers each",
          "burnt-orange sweater and dark jeans each",
          "family-gathering best casual each"
        ]
      },
      "family vs. chosen family": {
        "locs": [
          "a family living room with the football on, Thanksgiving afternoon",
          "a city parade crowd on Thanksgiving morning",
          "a small-town Thanksgiving parade"
        ],
        "poses": [
          "both cheering the passing floats",
          "both sprawled on the sofa, laughing at the game",
          "both hugging tightly, bags dropped at their feet"
        ],
        "looks": [
          "casual autumn layers each",
          "warm cardigan and jeans each",
          "travelling coat and scarf each"
        ]
      },
      "home vs. holiday": {
        "locs": [
          "an autumn park path on Thanksgiving afternoon",
          "backyard bonfire after thanksgiving evening",
          "a quiet neighbourhood street on Thanksgiving morning"
        ],
        "poses": [
          "both tossing a ball, laughing",
          "both sitting close on the steps, warm drinks in hand",
          "both walking arm in arm through falling leaves"
        ],
        "looks": [
          "plaid shirt and wool coat each",
          "earth-toned layers and boots each",
          "chunky scarf and autumn jacket each"
        ]
      }
    },
    "locs": [
      "a steamy kitchen on Thanksgiving morning",
      "a kitchen table with morning coffee, Thanksgiving preparations under way",
      "a supermarket on Thanksgiving eve, a last-minute shop",
      "an autumn farm stand heaped with harvest",
      "kitchen sink washing up thanksgiving evening",
      "a Thanksgiving table laden with harvest decorations",
      "a dining room with the Thanksgiving table set",
      "a dining table with the places set, waiting for guests",
      "a dining room with candles on Thanksgiving evening",
      "living room after dinner thanksgiving evening",
      "a front porch with golden autumn leaves",
      "a front door with an autumn wreath",
      "a backyard on Thanksgiving afternoon, a football game under way",
      "an autumn park path on Thanksgiving afternoon",
      "backyard bonfire after thanksgiving evening",
      "a quiet neighbourhood street on Thanksgiving morning",
      "a city parade crowd on Thanksgiving morning",
      "a small-town Thanksgiving parade",
      "an airport arrivals hall, a Thanksgiving reunion",
      "a family living room with the football on, Thanksgiving afternoon"
    ],
    "poses": [
      "both cooking, flour on their noses",
      "both washing up side by side, laughing",
      "one tasting the stuffing, the other pretending to disapprove",
      "both at the head of the table, hands clasped before the meal",
      "both raising a glass over the laden feast",
      "both laughing, passing dishes around",
      "both walking arm in arm through falling leaves",
      "both tossing a ball, laughing",
      "both sitting close on the steps, warm drinks in hand",
      "both hugging tightly, bags dropped at their feet",
      "both cheering the passing floats",
      "both sprawled on the sofa, laughing at the game"
    ],
    "looks": [
      "apron over smart casual clothes each",
      "rolled-up sleeves and kitchen apron each",
      "warm jumper and apron each",
      "autumn knitwear and smart trousers each",
      "burnt-orange sweater and dark jeans each",
      "family-gathering best casual each",
      "chunky scarf and autumn jacket each",
      "plaid shirt and wool coat each",
      "earth-toned layers and boots each",
      "travelling coat and scarf each",
      "casual autumn layers each",
      "warm cardigan and jeans each"
    ],
    "promptSuffix": "Colour grade: amber, burnt orange, deep rust — the harvest palette. Warm indoor light, autumn afternoon gold outside."
  },
  {
    "id": "halloween",
    "name": "HALLOWEEN",
    "sub": "Darkness, Costume & the Veil Between",
    "color": "#e85a00",
    "tensions": [
      "costume vs. self",
      "spooky vs. silly",
      "real vs. imagined",
      "child vs. adult",
      "darkness vs. light",
      "trick vs. treat",
      "seen vs. hidden",
      "the mask vs. the face",
      "ghoul vs. glam",
      "sacred vs. spectacle"
    ],
    "affinities": {
      "costume vs. self": {
        "locs": [
          "a porch lined with glowing carved pumpkins at night",
          "a suburban street full of trick-or-treaters at night",
          "porch steps lined with carved pumpkins in the evening"
        ],
        "poses": [
          "both on the porch in matching costumes, candy bags held out",
          "both answering the door, mid-scare, laughing",
          "both posed beside the carved pumpkins, candle glow on their faces"
        ],
        "looks": [
          "witch and vampire couples costume each",
          "classic horror monster costumes each",
          "skeleton bodysuit and face paint each"
        ]
      },
      "spooky vs. silly": {
        "locs": [
          "a decorated haunted house at night",
          "a Halloween-decorated cemetery under the moon",
          "a graveyard wreathed in fog-machine mist"
        ],
        "poses": [
          "both creeping through the fog, one clutching the other's sleeve",
          "both lit from below by a flickering torch, faces eerie",
          "both striking a spooky pose, giggling"
        ],
        "looks": [
          "ghost sheet and tattered cloak each",
          "zombie makeup and torn formal wear each",
          "gothic black and lace each"
        ]
      },
      "real vs. imagined": {
        "locs": [
          "a hayride field at night, lanterns swinging",
          "a corn maze lit by torches at night",
          "a foggy street glowing orange on Halloween night"
        ],
        "poses": [
          "both lit from below by a flickering torch, faces eerie",
          "both striking a spooky pose, giggling",
          "both creeping through the fog, one clutching the other's sleeve"
        ],
        "looks": [
          "zombie makeup and torn formal wear each",
          "gothic black and lace each",
          "ghost sheet and tattered cloak each"
        ]
      },
      "child vs. adult": {
        "locs": [
          "a front door draped in cobwebs at night",
          "a street closed to cars for trick-or-treating",
          "a porch lit only by jack-o'-lanterns"
        ],
        "poses": [
          "both answering the door, mid-scare, laughing",
          "both posed beside the carved pumpkins, candle glow on their faces",
          "both on the porch in matching costumes, candy bags held out"
        ],
        "looks": [
          "classic horror monster costumes each",
          "skeleton bodysuit and face paint each",
          "witch and vampire couples costume each"
        ]
      },
      "darkness vs. light": {
        "locs": [
          "a field bonfire on Halloween night",
          "a decorated haunted house at night",
          "a Halloween-decorated cemetery under the moon"
        ],
        "poses": [
          "both striking a spooky pose, giggling",
          "both creeping through the fog, one clutching the other's sleeve",
          "both lit from below by a flickering torch, faces eerie"
        ],
        "looks": [
          "gothic black and lace each",
          "ghost sheet and tattered cloak each",
          "zombie makeup and torn formal wear each"
        ]
      },
      "trick vs. treat": {
        "locs": [
          "a porch lined with glowing carved pumpkins at night",
          "a suburban street full of trick-or-treaters at night",
          "porch steps lined with carved pumpkins in the evening"
        ],
        "poses": [
          "both posed beside the carved pumpkins, candle glow on their faces",
          "both on the porch in matching costumes, candy bags held out",
          "both answering the door, mid-scare, laughing"
        ],
        "looks": [
          "skeleton bodysuit and face paint each",
          "witch and vampire couples costume each",
          "classic horror monster costumes each"
        ]
      },
      "seen vs. hidden": {
        "locs": [
          "a crowded Halloween costume party",
          "a night parade of Halloween costumes",
          "an apple-bobbing tub at a Halloween party"
        ],
        "poses": [
          "both mid-dance, costumes swirling, the crowd behind them",
          "both bobbing for apples, faces dripping, laughing",
          "both striking a spooky pose, ready for the contest"
        ],
        "looks": [
          "matching couples costume each",
          "homemade creative costume each",
          "retro horror costume each"
        ]
      },
      "the mask vs. the face": {
        "locs": [
          "a Halloween disco full of costumes",
          "a daytime school Halloween parade",
          "an orange-lit Halloween market at night"
        ],
        "poses": [
          "both bobbing for apples, faces dripping, laughing",
          "both striking a spooky pose, ready for the contest",
          "both mid-dance, costumes swirling, the crowd behind them"
        ],
        "looks": [
          "homemade creative costume each",
          "retro horror costume each",
          "matching couples costume each"
        ]
      },
      "ghoul vs. glam": {
        "locs": [
          "a graveyard wreathed in fog-machine mist",
          "a hayride field at night, lanterns swinging",
          "a corn maze lit by torches at night"
        ],
        "poses": [
          "both creeping through the fog, one clutching the other's sleeve",
          "both lit from below by a flickering torch, faces eerie",
          "both striking a spooky pose, giggling"
        ],
        "looks": [
          "ghost sheet and tattered cloak each",
          "zombie makeup and torn formal wear each",
          "gothic black and lace each"
        ]
      },
      "sacred vs. spectacle": {
        "locs": [
          "a Halloween funfair glowing orange at night",
          "a crowded Halloween costume party",
          "a night parade of Halloween costumes"
        ],
        "poses": [
          "both striking a spooky pose, ready for the contest",
          "both mid-dance, costumes swirling, the crowd behind them",
          "both bobbing for apples, faces dripping, laughing"
        ],
        "looks": [
          "retro horror costume each",
          "matching couples costume each",
          "homemade creative costume each"
        ]
      }
    },
    "locs": [
      "a porch lined with glowing carved pumpkins at night",
      "a suburban street full of trick-or-treaters at night",
      "porch steps lined with carved pumpkins in the evening",
      "a front door draped in cobwebs at night",
      "a street closed to cars for trick-or-treating",
      "a porch lit only by jack-o'-lanterns",
      "a decorated haunted house at night",
      "a Halloween-decorated cemetery under the moon",
      "a graveyard wreathed in fog-machine mist",
      "a hayride field at night, lanterns swinging",
      "a corn maze lit by torches at night",
      "a foggy street glowing orange on Halloween night",
      "a field bonfire on Halloween night",
      "a crowded Halloween costume party",
      "a night parade of Halloween costumes",
      "an apple-bobbing tub at a Halloween party",
      "a Halloween disco full of costumes",
      "a daytime school Halloween parade",
      "an orange-lit Halloween market at night",
      "a Halloween funfair glowing orange at night"
    ],
    "poses": [
      "both on the porch in matching costumes, candy bags held out",
      "both answering the door, mid-scare, laughing",
      "both posed beside the carved pumpkins, candle glow on their faces",
      "both creeping through the fog, one clutching the other's sleeve",
      "both lit from below by a flickering torch, faces eerie",
      "both striking a spooky pose, giggling",
      "both mid-dance, costumes swirling, the crowd behind them",
      "both bobbing for apples, faces dripping, laughing",
      "both striking a spooky pose, ready for the contest"
    ],
    "looks": [
      "witch and vampire couples costume each",
      "classic horror monster costumes each",
      "skeleton bodysuit and face paint each",
      "ghost sheet and tattered cloak each",
      "zombie makeup and torn formal wear each",
      "gothic black and lace each",
      "matching couples costume each",
      "homemade creative costume each",
      "retro horror costume each"
    ],
    "promptSuffix": "Colour grade: deep orange, black, the flickering of candlelit jack o lanterns. Darkness punctuated by warm orange — atmospheric, slightly unsettling, delightful."
  },
  {
    "id": "diadelosmuertos",
    "name": "DÍA DE LOS MUERTOS",
    "sub": "Marigolds, Memory & the Return",
    "color": "#d4780a",
    "tensions": [
      "colour vs. candlelight",
      "memory vs. forgetting",
      "joy vs. remembrance",
      "present vs. remembered",
      "the living vs. the remembered",
      "past vs. present",
      "love vs. loss",
      "colour vs. darkness",
      "sacred vs. festive",
      "held vs. let go"
    ],
    "affinities": {
      "colour vs. candlelight": {
        "locs": [
          "a Day of the Dead street parade in costume at night",
          "an elaborate calavera parade float in the street at night",
          "a candlelit street procession in elaborate costumes"
        ],
        "poses": [
          "both dancing in the procession, skirts swirling",
          "both raised on a float, arms open to the crowd",
          "both marching with candles, faces painted"
        ],
        "looks": [
          "elaborate skeleton costume each",
          "catrina dress and top hat each",
          "skull makeup and flowing skirt each"
        ]
      },
      "memory vs. forgetting": {
        "locs": [
          "a Day of the Dead altar with marigolds, candles and photographs",
          "a home altar with photographs, candles and marigolds",
          "a community altar of photographs and flowers"
        ],
        "poses": [
          "both placing a photograph on the altar, hands touching",
          "both standing before the altar, eyes closed, remembering",
          "one lighting a candle, the other arranging flowers"
        ],
        "looks": [
          "calavera face paint and floral crown each",
          "white shirt and embroidered dress each",
          "skull makeup and black suit each"
        ]
      },
      "joy vs. remembrance": {
        "locs": [
          "a Day of the Dead performance in the plaza",
          "a traditional dance in the plaza",
          "a Day of the Dead street parade in costume at night"
        ],
        "poses": [
          "both raised on a float, arms open to the crowd",
          "both marching with candles, faces painted",
          "both dancing in the procession, skirts swirling"
        ],
        "looks": [
          "catrina dress and top hat each",
          "skull makeup and flowing skirt each",
          "elaborate skeleton costume each"
        ]
      },
      "present vs. remembered": {
        "locs": [
          "a home ofrenda set with photographs of loved ones",
          "a town plaza with a community altar",
          "a colonial church decorated with marigolds at night"
        ],
        "poses": [
          "both standing before the altar, eyes closed, remembering",
          "one lighting a candle, the other arranging flowers",
          "both placing a photograph on the altar, hands touching"
        ],
        "looks": [
          "white shirt and embroidered dress each",
          "skull makeup and black suit each",
          "calavera face paint and floral crown each"
        ]
      },
      "the living vs. the remembered": {
        "locs": [
          "a marigold path lit by candles in a night procession",
          "a decorated grave glowing with marigolds and candles",
          "a cemetery glowing with thousands of candles and marigolds"
        ],
        "poses": [
          "both lighting candles among the marigolds, faces glowing",
          "both walking the petal-strewn path, holding candles",
          "both sharing sweet bread beside the flowers, laughing"
        ],
        "looks": [
          "embroidered shawl and dark suit each",
          "marigold crown and black dress each",
          "skull face paint and warm coat each"
        ]
      },
      "past vs. present": {
        "locs": [
          "a market of stalls heaped with marigolds",
          "a market of Day of the Dead crafts",
          "a workshop table of sugar skulls being decorated"
        ],
        "poses": [
          "both painting a sugar skull, heads together",
          "both choosing flowers at the stall, delighted",
          "both folding paper petals, laughing"
        ],
        "looks": [
          "embroidered blouse and apron each",
          "simple skull makeup and casual clothes each",
          "folk-embroidered dress and rebozo each"
        ]
      },
      "love vs. loss": {
        "locs": [
          "a Day of the Dead altar with marigolds, candles and photographs",
          "a home altar with photographs, candles and marigolds",
          "a community altar of photographs and flowers"
        ],
        "poses": [
          "one lighting a candle, the other arranging flowers",
          "both placing a photograph on the altar, hands touching",
          "both standing before the altar, eyes closed, remembering"
        ],
        "looks": [
          "skull makeup and black suit each",
          "calavera face paint and floral crown each",
          "white shirt and embroidered dress each"
        ]
      },
      "colour vs. darkness": {
        "locs": [
          "an elaborate calavera parade float in the street at night",
          "a candlelit street procession in elaborate costumes",
          "a Day of the Dead performance in the plaza"
        ],
        "poses": [
          "both marching with candles, faces painted",
          "both dancing in the procession, skirts swirling",
          "both raised on a float, arms open to the crowd"
        ],
        "looks": [
          "skull makeup and flowing skirt each",
          "elaborate skeleton costume each",
          "catrina dress and top hat each"
        ]
      },
      "sacred vs. festive": {
        "locs": [
          "a workshop making paper marigolds",
          "a market of stalls heaped with marigolds",
          "a market of Day of the Dead crafts"
        ],
        "poses": [
          "both choosing flowers at the stall, delighted",
          "both folding paper petals, laughing",
          "both painting a sugar skull, heads together"
        ],
        "looks": [
          "simple skull makeup and casual clothes each",
          "folk-embroidered dress and rebozo each",
          "embroidered blouse and apron each"
        ]
      },
      "held vs. let go": {
        "locs": [
          "a family gathering by candlelight",
          "a path of marigold petals lined with candles",
          "a marigold path lit by candles in a night procession"
        ],
        "poses": [
          "both walking the petal-strewn path, holding candles",
          "both sharing sweet bread beside the flowers, laughing",
          "both lighting candles among the marigolds, faces glowing"
        ],
        "looks": [
          "marigold crown and black dress each",
          "skull face paint and warm coat each",
          "embroidered shawl and dark suit each"
        ]
      }
    },
    "locs": [
      "a Day of the Dead altar with marigolds, candles and photographs",
      "a home altar with photographs, candles and marigolds",
      "a community altar of photographs and flowers",
      "a home ofrenda set with photographs of loved ones",
      "a town plaza with a community altar",
      "a colonial church decorated with marigolds at night",
      "a marigold path lit by candles in a night procession",
      "a decorated grave glowing with marigolds and candles",
      "a cemetery glowing with thousands of candles and marigolds",
      "a family gathering by candlelight",
      "a path of marigold petals lined with candles",
      "a Day of the Dead street parade in costume at night",
      "an elaborate calavera parade float in the street at night",
      "a candlelit street procession in elaborate costumes",
      "a Day of the Dead performance in the plaza",
      "a traditional dance in the plaza",
      "a market of stalls heaped with marigolds",
      "a market of Day of the Dead crafts",
      "a workshop table of sugar skulls being decorated",
      "a workshop making paper marigolds"
    ],
    "poses": [
      "both placing a photograph on the altar, hands touching",
      "both standing before the altar, eyes closed, remembering",
      "one lighting a candle, the other arranging flowers",
      "both lighting candles among the marigolds, faces glowing",
      "both walking the petal-strewn path, holding candles",
      "both sharing sweet bread beside the flowers, laughing",
      "both dancing in the procession, skirts swirling",
      "both raised on a float, arms open to the crowd",
      "both marching with candles, faces painted",
      "both painting a sugar skull, heads together",
      "both choosing flowers at the stall, delighted",
      "both folding paper petals, laughing"
    ],
    "looks": [
      "calavera face paint and floral crown each",
      "white shirt and embroidered dress each",
      "skull makeup and black suit each",
      "embroidered shawl and dark suit each",
      "marigold crown and black dress each",
      "skull face paint and warm coat each",
      "elaborate skeleton costume each",
      "catrina dress and top hat each",
      "skull makeup and flowing skirt each",
      "embroidered blouse and apron each",
      "simple skull makeup and casual clothes each",
      "folk-embroidered dress and rebozo each"
    ],
    "promptSuffix": "Colour grade: marigold gold, deep purple, the warm flicker of hundreds of candles. Rich, saturated, deeply beautiful — this is death celebrated as colour."
  },
  {
    "id": "christmas",
    "name": "CHRISTMAS",
    "sub": "Candlelight, Snow & the Return Home",
    "color": "#8b0000",
    "tensions": [
      "joy vs. cosiness",
      "warmth vs. cold",
      "together vs. tangled in lights",
      "magic vs. commercial",
      "childhood vs. adulthood",
      "giving vs. receiving",
      "sacred vs. secular",
      "wish list vs. surprise",
      "home vs. elsewhere",
      "past vs. present"
    ],
    "affinities": {
      "joy vs. cosiness": {
        "locs": [
          "a snowy house outlined in Christmas lights",
          "a snowy town street strung with Christmas lights",
          "a shop window glowing with Christmas lights in the snow"
        ],
        "poses": [
          "both bundled up, catching snowflakes",
          "both walking arm in arm in the falling snow",
          "both pulling a small fir tree on a sledge"
        ],
        "looks": [
          "chunky coat, hat and scarf each",
          "wool coat and red gloves each",
          "padded jacket and bobble hat each"
        ]
      },
      "warmth vs. cold": {
        "locs": [
          "a quiet snowy landscape on Christmas Day",
          "a Christmas tree farm in the snow, choosing a tree",
          "a snowy house outlined in Christmas lights"
        ],
        "poses": [
          "both bundled up, catching snowflakes",
          "both walking arm in arm in the falling snow",
          "both pulling a small fir tree on a sledge"
        ],
        "looks": [
          "chunky coat, hat and scarf each",
          "wool coat and red gloves each",
          "padded jacket and bobble hat each"
        ]
      },
      "together vs. tangled in lights": {
        "locs": [
          "a train station at Christmas, a joyful reunion",
          "an airport arrivals hall at Christmas, a reunion"
        ],
        "poses": [
          "both hugging tightly, bags dropped at their feet",
          "one running into the other's arms",
          "both laughing and hugging at the door"
        ],
        "looks": [
          "travelling coat and scarf each",
          "winter coat and warm smile each",
          "long coat with a suitcase each"
        ]
      },
      "magic vs. commercial": {
        "locs": [
          "a Christmas market stall with mulled wine and twinkling lights",
          "a night of carol singing by lantern light",
          "an outdoor Christmas fair of lit stalls"
        ],
        "poses": [
          "both clutching steaming mugs, cheeks red",
          "both singing from a shared sheet, mouths open",
          "both holding candles, faces glowing, eyes wide with wonder"
        ],
        "looks": [
          "long winter coat and woollen scarf each",
          "wool hat and thick gloves each",
          "dark coat with a festive brooch each"
        ]
      },
      "childhood vs. adulthood": {
        "locs": [
          "a warm room lit by Christmas tree lights at night",
          "a fireplace hung with stockings on Christmas Eve",
          "a living room on Christmas morning, wrapping paper everywhere"
        ],
        "poses": [
          "both kneeling, tearing at wrapping paper",
          "both curled on the sofa, tangled in fairy lights",
          "both hanging a bauble on the same branch, laughing"
        ],
        "looks": [
          "matching knitted jumpers each",
          "cosy pyjamas and thick socks each",
          "festive cardigan and woolly socks each"
        ]
      },
      "giving vs. receiving": {
        "locs": [
          "a bedroom at first light on Christmas morning",
          "a warm room lit by Christmas tree lights at night",
          "a fireplace hung with stockings on Christmas Eve"
        ],
        "poses": [
          "both kneeling, tearing at wrapping paper",
          "both curled on the sofa, tangled in fairy lights",
          "both hanging a bauble on the same branch, laughing"
        ],
        "looks": [
          "matching knitted jumpers each",
          "cosy pyjamas and thick socks each",
          "festive cardigan and woolly socks each"
        ]
      },
      "sacred vs. secular": {
        "locs": [
          "a candlelit church on Christmas Eve",
          "a candlelit chapel on Christmas Eve",
          "a warm pub with a fire on Christmas Eve"
        ],
        "poses": [
          "both clutching steaming mugs, cheeks red",
          "both singing from a shared sheet, mouths open",
          "both holding candles, faces glowing, eyes wide with wonder"
        ],
        "looks": [
          "long winter coat and woollen scarf each",
          "wool hat and thick gloves each",
          "dark coat with a festive brooch each"
        ]
      },
      "wish list vs. surprise": {
        "locs": [
          "a steamy kitchen on Christmas morning",
          "a formal Christmas table set with candles",
          "a Christmas dinner table full of family"
        ],
        "poses": [
          "both stirring and tasting, flour on their noses",
          "both raising glasses over a laden table",
          "both pulling a cracker, shrieking as it bangs"
        ],
        "looks": [
          "festive apron over smart clothes each",
          "velvet dress and dark suit each",
          "paper crown and best clothes each"
        ]
      },
      "home vs. elsewhere": {
        "locs": [
          "an airport arrivals hall at Christmas, a reunion",
          "a train station at Christmas, a joyful reunion"
        ],
        "poses": [
          "both hugging tightly, bags dropped at their feet",
          "one running into the other's arms",
          "both laughing and hugging at the door"
        ],
        "looks": [
          "travelling coat and scarf each",
          "winter coat and warm smile each",
          "long coat with a suitcase each"
        ]
      },
      "past vs. present": {
        "locs": [
          "a living room on Christmas morning, wrapping paper everywhere",
          "a bedroom at first light on Christmas morning",
          "a warm room lit by Christmas tree lights at night"
        ],
        "poses": [
          "both kneeling, tearing at wrapping paper",
          "both curled on the sofa, tangled in fairy lights",
          "both hanging a bauble on the same branch, laughing"
        ],
        "looks": [
          "matching knitted jumpers each",
          "cosy pyjamas and thick socks each",
          "festive cardigan and woolly socks each"
        ]
      }
    },
    "locs": [
      "a warm room lit by Christmas tree lights at night",
      "a fireplace hung with stockings on Christmas Eve",
      "a living room on Christmas morning, wrapping paper everywhere",
      "a bedroom at first light on Christmas morning",
      "a snowy house outlined in Christmas lights",
      "a snowy town street strung with Christmas lights",
      "a shop window glowing with Christmas lights in the snow",
      "a quiet snowy landscape on Christmas Day",
      "a Christmas tree farm in the snow, choosing a tree",
      "a Christmas market stall with mulled wine and twinkling lights",
      "a night of carol singing by lantern light",
      "an outdoor Christmas fair of lit stalls",
      "a candlelit church on Christmas Eve",
      "a candlelit chapel on Christmas Eve",
      "a warm pub with a fire on Christmas Eve",
      "a steamy kitchen on Christmas morning",
      "a formal Christmas table set with candles",
      "a Christmas dinner table full of family",
      "a train station at Christmas, a joyful reunion",
      "an airport arrivals hall at Christmas, a reunion"
    ],
    "poses": [
      "both kneeling, tearing at wrapping paper",
      "both curled on the sofa, tangled in fairy lights",
      "both hanging a bauble on the same branch, laughing",
      "both bundled up, catching snowflakes",
      "both walking arm in arm in the falling snow",
      "both pulling a small fir tree on a sledge",
      "both clutching steaming mugs, cheeks red",
      "both singing from a shared sheet, mouths open",
      "both holding candles, faces glowing, eyes wide with wonder",
      "both stirring and tasting, flour on their noses",
      "both raising glasses over a laden table",
      "both pulling a cracker, shrieking as it bangs",
      "both hugging tightly, bags dropped at their feet",
      "one running into the other's arms",
      "both laughing and hugging at the door"
    ],
    "looks": [
      "matching knitted jumpers each",
      "cosy pyjamas and thick socks each",
      "festive cardigan and woolly socks each",
      "chunky coat, hat and scarf each",
      "wool coat and red gloves each",
      "padded jacket and bobble hat each",
      "long winter coat and woollen scarf each",
      "wool hat and thick gloves each",
      "dark coat with a festive brooch each",
      "festive apron over smart clothes each",
      "velvet dress and dark suit each",
      "paper crown and best clothes each",
      "travelling coat and scarf each",
      "winter coat and warm smile each",
      "long coat with a suitcase each"
    ],
    "promptSuffix": "Colour grade: deep red, gold, warm candlelight — the palette of Christmas done with warmth and restraint. Firelight, fairy lights, the cold blue of snow outside."
  },
  {
    "id": "newyearseve",
    "name": "NEW YEAR'S EVE",
    "sub": "Midnight, Fireworks & the Turn",
    "color": "#c8a800",
    "tensions": [
      "past vs. future",
      "celebration vs. cuddles",
      "midnight vs. morning",
      "what was vs. what will be",
      "together vs. the countdown",
      "hope vs. mischief",
      "the countdown vs. the silence after",
      "old vs. new",
      "held vs. released",
      "the last vs. the first"
    ],
    "affinities": {
      "past vs. future": {
        "locs": [
          "a rooftop with a city view as the midnight countdown begins",
          "a rooftop gathering under the city glow at midnight",
          "a penthouse with fireworks beyond the glass at the midnight toast"
        ],
        "poses": [
          "both counting down, arms around each other, sparks above",
          "both kissing as the sky explodes behind",
          "both toasting with glasses, faces lit"
        ],
        "looks": [
          "black coat and sparkling scarf each",
          "evening dress and tuxedo jacket each",
          "midnight blue formal wear each"
        ]
      },
      "celebration vs. cuddles": {
        "locs": [
          "a beach bonfire at midnight on New Year's Eve",
          "a quiet home at midnight with champagne",
          "a cold riverside with fireworks at midnight"
        ],
        "poses": [
          "both sitting close, one resting on the other's shoulder",
          "both wrapped in a blanket, watching the sky",
          "both sharing a quiet toast, no one else around"
        ],
        "looks": [
          "soft jumper and slippers each",
          "cosy cardigan and jeans each",
          "winter coat over party clothes each"
        ]
      },
      "midnight vs. morning": {
        "locs": [
          "a quiet New Year's morning at dawn, confetti still on the ground",
          "a beach bonfire at midnight on New Year's Eve",
          "a quiet home at midnight with champagne"
        ],
        "poses": [
          "both sitting close, one resting on the other's shoulder",
          "both wrapped in a blanket, watching the sky",
          "both sharing a quiet toast, no one else around"
        ],
        "looks": [
          "soft jumper and slippers each",
          "cosy cardigan and jeans each",
          "winter coat over party clothes each"
        ]
      },
      "what was vs. what will be": {
        "locs": [
          "a bridge with fireworks reflected in the river at midnight",
          "a harbour with fireworks reflected in the water at midnight",
          "a rooftop with a city view as the midnight countdown begins"
        ],
        "poses": [
          "both counting down, arms around each other, sparks above",
          "both kissing as the sky explodes behind",
          "both toasting with glasses, faces lit"
        ],
        "looks": [
          "black coat and sparkling scarf each",
          "evening dress and tuxedo jacket each",
          "midnight blue formal wear each"
        ]
      },
      "together vs. the countdown": {
        "locs": [
          "a cold riverside with fireworks at midnight",
          "a quiet New Year's morning at dawn, confetti still on the ground",
          "a beach bonfire at midnight on New Year's Eve"
        ],
        "poses": [
          "both sitting close, one resting on the other's shoulder",
          "both wrapped in a blanket, watching the sky",
          "both sharing a quiet toast, no one else around"
        ],
        "looks": [
          "soft jumper and slippers each",
          "cosy cardigan and jeans each",
          "winter coat over party clothes each"
        ]
      },
      "hope vs. mischief": {
        "locs": [
          "a packed city square counting down to midnight",
          "a city street crowded with fireworks at midnight",
          "a public square beneath a giant countdown clock"
        ],
        "poses": [
          "both lifted by the roar, arms high",
          "both pushed together by the crowd, laughing",
          "both gazing up at the clock, mouths open"
        ],
        "looks": [
          "warm coat, hat and glitter makeup each",
          "party hats and padded jackets each",
          "scarves and colourful festive clothes each"
        ]
      },
      "the countdown vs. the silence after": {
        "locs": [
          "a city park crowded for midnight fireworks",
          "a packed city square counting down to midnight",
          "a city street crowded with fireworks at midnight"
        ],
        "poses": [
          "both lifted by the roar, arms high",
          "both pushed together by the crowd, laughing",
          "both gazing up at the clock, mouths open"
        ],
        "looks": [
          "warm coat, hat and glitter makeup each",
          "party hats and padded jackets each",
          "scarves and colourful festive clothes each"
        ]
      },
      "old vs. new": {
        "locs": [
          "a ballroom counting down to midnight with champagne",
          "a house party counting down to midnight",
          "a pub crowd at the stroke of midnight"
        ],
        "poses": [
          "both dancing close, glasses in hand",
          "both clinking glasses, eyes locked",
          "both laughing amid streamers and confetti"
        ],
        "looks": [
          "sequin dress and dark suit each",
          "glittering gown and bow tie each",
          "gold lamé and black velvet each"
        ]
      },
      "held vs. released": {
        "locs": [
          "a public square beneath a giant countdown clock",
          "a city park crowded for midnight fireworks",
          "a packed city square counting down to midnight"
        ],
        "poses": [
          "both lifted by the roar, arms high",
          "both pushed together by the crowd, laughing",
          "both gazing up at the clock, mouths open"
        ],
        "looks": [
          "warm coat, hat and glitter makeup each",
          "party hats and padded jackets each",
          "scarves and colourful festive clothes each"
        ]
      },
      "the last vs. the first": {
        "locs": [
          "a formal hotel bar at midnight on New Year's Eve",
          "a theatre performance reaching midnight on New Year's Eve",
          "a glamorous casino counting down to midnight"
        ],
        "poses": [
          "both dancing close, glasses in hand",
          "both clinking glasses, eyes locked",
          "both laughing amid streamers and confetti"
        ],
        "looks": [
          "sequin dress and dark suit each",
          "glittering gown and bow tie each",
          "gold lamé and black velvet each"
        ]
      }
    },
    "locs": [
      "a rooftop with a city view as the midnight countdown begins",
      "a rooftop gathering under the city glow at midnight",
      "a penthouse with fireworks beyond the glass at the midnight toast",
      "a bridge with fireworks reflected in the river at midnight",
      "a harbour with fireworks reflected in the water at midnight",
      "a ballroom counting down to midnight with champagne",
      "a house party counting down to midnight",
      "a pub crowd at the stroke of midnight",
      "a formal hotel bar at midnight on New Year's Eve",
      "a theatre performance reaching midnight on New Year's Eve",
      "a glamorous casino counting down to midnight",
      "a restaurant toasting midnight with champagne",
      "a packed city square counting down to midnight",
      "a city street crowded with fireworks at midnight",
      "a public square beneath a giant countdown clock",
      "a city park crowded for midnight fireworks",
      "a beach bonfire at midnight on New Year's Eve",
      "a quiet home at midnight with champagne",
      "a cold riverside with fireworks at midnight",
      "a quiet New Year's morning at dawn, confetti still on the ground"
    ],
    "poses": [
      "both counting down, arms around each other, sparks above",
      "both kissing as the sky explodes behind",
      "both toasting with glasses, faces lit",
      "both dancing close, glasses in hand",
      "both clinking glasses, eyes locked",
      "both laughing amid streamers and confetti",
      "both lifted by the roar, arms high",
      "both pushed together by the crowd, laughing",
      "both gazing up at the clock, mouths open",
      "both sitting close, one resting on the other's shoulder",
      "both wrapped in a blanket, watching the sky",
      "both sharing a quiet toast, no one else around"
    ],
    "looks": [
      "black coat and sparkling scarf each",
      "evening dress and tuxedo jacket each",
      "midnight blue formal wear each",
      "sequin dress and dark suit each",
      "glittering gown and bow tie each",
      "gold lamé and black velvet each",
      "warm coat, hat and glitter makeup each",
      "party hats and padded jackets each",
      "scarves and colourful festive clothes each",
      "soft jumper and slippers each",
      "cosy cardigan and jeans each",
      "winter coat over party clothes each"
    ],
    "promptSuffix": "Colour grade: gold, silver, midnight blue — the palette of New Year’s Eve. Fireworks above, champagne in hand, the city lit up. Glamorous, slightly melancholy, full of possibility."
  },
  {
    "id": "diwali",
    "name": "DIWALI",
    "sub": "Light Over Darkness",
    "color": "#e8920a",
    "tensions": [
      "light vs. darkness",
      "good vs. evil",
      "gathered vs. glowing",
      "old vs. new",
      "sacred vs. festive",
      "gift vs. gratitude",
      "the diya vs. the dark",
      "past vs. future",
      "family vs. change",
      "tradition vs. modernity"
    ],
    "affinities": {
      "light vs. darkness": {
        "locs": [
          "a rooftop with Diwali fireworks over the city",
          "a park crowded for Diwali fireworks",
          "rooftop diyas city spread below diwali"
        ],
        "poses": [
          "both gazing up, fireworks reflected in their eyes",
          "both releasing a lantern into the dark",
          "both on the edge, the city glowing below them"
        ],
        "looks": [
          "silk saree and bandhgala suit each",
          "indo-western fusion outfit each",
          "deep jewel tones, gold embroidery each"
        ]
      },
      "good vs. evil": {
        "locs": [
          "a night sky filling with lanterns for Diwali",
          "a street procession under Diwali lights",
          "a temple glowing with Diwali lights"
        ],
        "poses": [
          "both releasing a lantern into the dark",
          "both on the edge, the city glowing below them",
          "both gazing up, fireworks reflected in their eyes"
        ],
        "looks": [
          "indo-western fusion outfit each",
          "deep jewel tones, gold embroidery each",
          "silk saree and bandhgala suit each"
        ]
      },
      "gathered vs. glowing": {
        "locs": [
          "a home glowing with Diwali lights and lanterns in the evening",
          "a home prayer room lit with candles",
          "a drawing room decorated for Diwali"
        ],
        "poses": [
          "both at the altar, hands pressed together in prayer",
          "both sharing sweets, laughing around a full table",
          "both exchanging gifts, eyes bright"
        ],
        "looks": [
          "embroidered kurta and silk saree each",
          "gold-trimmed sherwani and lehenga each",
          "jewel-toned silk each"
        ]
      },
      "old vs. new": {
        "locs": [
          "a doorstep of lit diyas and rangoli at night",
          "a doorstep with a freshly made rangoli in the morning",
          "a street rangoli competition in the morning"
        ],
        "poses": [
          "both crouched, carefully placing coloured powder",
          "both lighting a row of small lamps, faces glowing",
          "both standing back to admire their patterned floor"
        ],
        "looks": [
          "cotton kurta and bright salwar each",
          "simple festive saree and kurta each",
          "embroidered tunic and churidar each"
        ]
      },
      "sacred vs. festive": {
        "locs": [
          "a Diwali table of offerings",
          "a warm family home gathered for Diwali",
          "a community hall strung with Diwali lights"
        ],
        "poses": [
          "both sharing sweets, laughing around a full table",
          "both exchanging gifts, eyes bright",
          "both at the altar, hands pressed together in prayer"
        ],
        "looks": [
          "gold-trimmed sherwani and lehenga each",
          "jewel-toned silk each",
          "embroidered kurta and silk saree each"
        ]
      },
      "gift vs. gratitude": {
        "locs": [
          "market diwali sweets and lights shopping",
          "a sweet shop piled with Diwali treats",
          "a Diwali lights market in the evening"
        ],
        "poses": [
          "both choosing sweets, tasting and grinning",
          "both haggling cheerfully, arms full of lanterns",
          "both walking hand in hand through glowing stalls"
        ],
        "looks": [
          "casual kurta and jeans each",
          "festive cotton dress and shirt each",
          "bright salwar and waistcoat each"
        ]
      },
      "the diya vs. the dark": {
        "locs": [
          "balcony diyas lit city lights below diwali",
          "a doorstep of lit diyas and rangoli at night",
          "a doorstep with a freshly made rangoli in the morning"
        ],
        "poses": [
          "both lighting a row of small lamps, faces glowing",
          "both standing back to admire their patterned floor",
          "both crouched, carefully placing coloured powder"
        ],
        "looks": [
          "simple festive saree and kurta each",
          "embroidered tunic and churidar each",
          "cotton kurta and bright salwar each"
        ]
      },
      "past vs. future": {
        "locs": [
          "a rooftop with Diwali fireworks over the city",
          "a park crowded for Diwali fireworks",
          "rooftop diyas city spread below diwali"
        ],
        "poses": [
          "both on the edge, the city glowing below them",
          "both gazing up, fireworks reflected in their eyes",
          "both releasing a lantern into the dark"
        ],
        "looks": [
          "deep jewel tones, gold embroidery each",
          "silk saree and bandhgala suit each",
          "indo-western fusion outfit each"
        ]
      },
      "family vs. change": {
        "locs": [
          "a home glowing with Diwali lights and lanterns in the evening",
          "a home prayer room lit with candles",
          "a drawing room decorated for Diwali"
        ],
        "poses": [
          "both exchanging gifts, eyes bright",
          "both at the altar, hands pressed together in prayer",
          "both sharing sweets, laughing around a full table"
        ],
        "looks": [
          "jewel-toned silk each",
          "embroidered kurta and silk saree each",
          "gold-trimmed sherwani and lehenga each"
        ]
      },
      "tradition vs. modernity": {
        "locs": [
          "a Diwali fair glittering with lights in the evening",
          "market diwali sweets and lights shopping",
          "a sweet shop piled with Diwali treats"
        ],
        "poses": [
          "both haggling cheerfully, arms full of lanterns",
          "both walking hand in hand through glowing stalls",
          "both choosing sweets, tasting and grinning"
        ],
        "looks": [
          "festive cotton dress and shirt each",
          "bright salwar and waistcoat each",
          "casual kurta and jeans each"
        ]
      }
    },
    "locs": [
      "a home glowing with Diwali lights and lanterns in the evening",
      "a home prayer room lit with candles",
      "a drawing room decorated for Diwali",
      "a Diwali table of offerings",
      "a warm family home gathered for Diwali",
      "a community hall strung with Diwali lights",
      "a doorstep of lit diyas and rangoli at night",
      "a doorstep with a freshly made rangoli in the morning",
      "a street rangoli competition in the morning",
      "balcony diyas lit city lights below diwali",
      "market diwali sweets and lights shopping",
      "a sweet shop piled with Diwali treats",
      "a Diwali lights market in the evening",
      "a Diwali fair glittering with lights in the evening",
      "a rooftop with Diwali fireworks over the city",
      "a park crowded for Diwali fireworks",
      "rooftop diyas city spread below diwali",
      "a night sky filling with lanterns for Diwali",
      "a street procession under Diwali lights",
      "a temple glowing with Diwali lights"
    ],
    "poses": [
      "both at the altar, hands pressed together in prayer",
      "both sharing sweets, laughing around a full table",
      "both exchanging gifts, eyes bright",
      "both crouched, carefully placing coloured powder",
      "both lighting a row of small lamps, faces glowing",
      "both standing back to admire their patterned floor",
      "both choosing sweets, tasting and grinning",
      "both haggling cheerfully, arms full of lanterns",
      "both walking hand in hand through glowing stalls",
      "both gazing up, fireworks reflected in their eyes",
      "both releasing a lantern into the dark",
      "both on the edge, the city glowing below them"
    ],
    "looks": [
      "embroidered kurta and silk saree each",
      "gold-trimmed sherwani and lehenga each",
      "jewel-toned silk each",
      "cotton kurta and bright salwar each",
      "simple festive saree and kurta each",
      "embroidered tunic and churidar each",
      "casual kurta and jeans each",
      "festive cotton dress and shirt each",
      "bright salwar and waistcoat each",
      "silk saree and bandhgala suit each",
      "indo-western fusion outfit each",
      "deep jewel tones, gold embroidery each"
    ],
    "promptSuffix": "Colour grade: deep jewel tones — emerald, ruby, sapphire, gold — the light of a thousand diyas. Warm firelight against deep night sky. Rich, luminous, celebratory."
  },
  {
    "id": "chinesenewyear",
    "name": "CHINESE NEW YEAR",
    "sub": "Red Lanterns & the Lunar Turn",
    "color": "#c41400",
    "tensions": [
      "old vs. new",
      "luck vs. mischief",
      "together vs. scattered",
      "tradition vs. change",
      "past vs. future",
      "the family table vs. the world outside",
      "red vs. the ordinary",
      "celebration vs. longing",
      "the year ending vs. the year beginning",
      "home vs. diaspora"
    ],
    "affinities": {
      "old vs. new": {
        "locs": [
          "a lion dance in the street on New Year morning",
          "a Chinatown parade with dragon and lion dances",
          "a community hall decked out for New Year"
        ],
        "poses": [
          "both ducking as the lion sweeps past",
          "both cheering in the crowd, arms raised",
          "both mid-step among drummers, laughing"
        ],
        "looks": [
          "bright red coat and festive scarf each",
          "red knit and gold accents each",
          "embroidered jacket and trousers each"
        ]
      },
      "luck vs. mischief": {
        "locs": [
          "a street hung with red and gold lanterns at night",
          "a lantern festival street at night",
          "a night market under New Year lanterns"
        ],
        "poses": [
          "both holding up glowing lanterns, faces lit red",
          "both strolling beneath rows of lights, hand in hand",
          "both laughing under a shower of sparks"
        ],
        "looks": [
          "red silk jacket and gold embroidery each",
          "embroidered qipao and tailored changshan each",
          "red and gold festive outfit each"
        ]
      },
      "together vs. scattered": {
        "locs": [
          "a family reunion dinner table on New Year's Eve",
          "a family home decorated in red and gold",
          "a family table making dumplings on New Year's Eve"
        ],
        "poses": [
          "both seated at a crowded table, passing dishes",
          "both folding dumplings, flour on their hands",
          "one handing the other a small envelope, smiling"
        ],
        "looks": [
          "red sweater and smart trousers each",
          "silk blouse and neat shirt each",
          "new festive outfit, all in red each"
        ]
      },
      "tradition vs. change": {
        "locs": [
          "a temple courtyard curling with incense on New Year morning",
          "a temple fair on New Year morning",
          "a market stacked with red New Year decorations"
        ],
        "poses": [
          "both bowing, smoke curling around them",
          "both choosing blossoms from a stall, delighted",
          "both holding bundles of festive goods"
        ],
        "looks": [
          "warm coat and red scarf each",
          "padded jacket and wool hat each",
          "long coat and gloves each"
        ]
      },
      "past vs. future": {
        "locs": [
          "a Chinatown street under midnight fireworks",
          "a harbour lit by New Year fireworks at midnight"
        ],
        "poses": [
          "both gazing up at bursting colour, faces glowing",
          "both cheering with sparks reflected in their eyes",
          "both silhouetted against the light show"
        ],
        "looks": [
          "warm winter coat and red hat each",
          "dark coat with a red scarf each",
          "padded jacket and gold-trimmed scarf each"
        ]
      },
      "the family table vs. the world outside": {
        "locs": [
          "a restaurant laid out for a family New Year dinner",
          "a family home counting down to the New Year",
          "a family home where red envelopes are given"
        ],
        "poses": [
          "both seated at a crowded table, passing dishes",
          "both folding dumplings, flour on their hands",
          "one handing the other a small envelope, smiling"
        ],
        "looks": [
          "red sweater and smart trousers each",
          "silk blouse and neat shirt each",
          "new festive outfit, all in red each"
        ]
      },
      "red vs. the ordinary": {
        "locs": [
          "a New Year fair of lit stalls in the evening",
          "a Chinatown street under red lanterns at night",
          "a street hung with red and gold lanterns at night"
        ],
        "poses": [
          "both holding up glowing lanterns, faces lit red",
          "both strolling beneath rows of lights, hand in hand",
          "both laughing under a shower of sparks"
        ],
        "looks": [
          "red silk jacket and gold embroidery each",
          "embroidered qipao and tailored changshan each",
          "red and gold festive outfit each"
        ]
      },
      "celebration vs. longing": {
        "locs": [
          "a harbour lit by New Year fireworks at midnight",
          "a Chinatown street under midnight fireworks"
        ],
        "poses": [
          "both gazing up at bursting colour, faces glowing",
          "both cheering with sparks reflected in their eyes",
          "both silhouetted against the light show"
        ],
        "looks": [
          "warm winter coat and red hat each",
          "dark coat with a red scarf each",
          "padded jacket and gold-trimmed scarf each"
        ]
      },
      "the year ending vs. the year beginning": {
        "locs": [
          "a flower market buying blossoms for the New Year",
          "a temple courtyard curling with incense on New Year morning",
          "a temple fair on New Year morning"
        ],
        "poses": [
          "both bowing, smoke curling around them",
          "both choosing blossoms from a stall, delighted",
          "both holding bundles of festive goods"
        ],
        "looks": [
          "warm coat and red scarf each",
          "padded jacket and wool hat each",
          "long coat and gloves each"
        ]
      },
      "home vs. diaspora": {
        "locs": [
          "a family reunion dinner table on New Year's Eve",
          "a family home decorated in red and gold",
          "a family table making dumplings on New Year's Eve"
        ],
        "poses": [
          "both seated at a crowded table, passing dishes",
          "both folding dumplings, flour on their hands",
          "one handing the other a small envelope, smiling"
        ],
        "looks": [
          "red sweater and smart trousers each",
          "silk blouse and neat shirt each",
          "new festive outfit, all in red each"
        ]
      }
    },
    "locs": [
      "a street hung with red and gold lanterns at night",
      "a lantern festival street at night",
      "a night market under New Year lanterns",
      "a New Year fair of lit stalls in the evening",
      "a Chinatown street under red lanterns at night",
      "a lion dance in the street on New Year morning",
      "a Chinatown parade with dragon and lion dances",
      "a community hall decked out for New Year",
      "a family reunion dinner table on New Year's Eve",
      "a family home decorated in red and gold",
      "a family table making dumplings on New Year's Eve",
      "a restaurant laid out for a family New Year dinner",
      "a family home counting down to the New Year",
      "a family home where red envelopes are given",
      "a temple courtyard curling with incense on New Year morning",
      "a temple fair on New Year morning",
      "a market stacked with red New Year decorations",
      "a flower market buying blossoms for the New Year",
      "a Chinatown street under midnight fireworks",
      "a harbour lit by New Year fireworks at midnight"
    ],
    "poses": [
      "both holding up glowing lanterns, faces lit red",
      "both strolling beneath rows of lights, hand in hand",
      "both laughing under a shower of sparks",
      "both ducking as the lion sweeps past",
      "both cheering in the crowd, arms raised",
      "both mid-step among drummers, laughing",
      "both seated at a crowded table, passing dishes",
      "both folding dumplings, flour on their hands",
      "one handing the other a small envelope, smiling",
      "both bowing, smoke curling around them",
      "both choosing blossoms from a stall, delighted",
      "both holding bundles of festive goods",
      "both gazing up at bursting colour, faces glowing",
      "both cheering with sparks reflected in their eyes",
      "both silhouetted against the light show"
    ],
    "looks": [
      "red silk jacket and gold embroidery each",
      "embroidered qipao and tailored changshan each",
      "red and gold festive outfit each",
      "bright red coat and festive scarf each",
      "red knit and gold accents each",
      "embroidered jacket and trousers each",
      "red sweater and smart trousers each",
      "silk blouse and neat shirt each",
      "new festive outfit, all in red each",
      "warm coat and red scarf each",
      "padded jacket and wool hat each",
      "long coat and gloves each",
      "warm winter coat and red hat each",
      "dark coat with a red scarf each",
      "padded jacket and gold-trimmed scarf each"
    ],
    "promptSuffix": "Colour grade: deep red, gold, the warm orange of lantern light — the palette of Chinese New Year. Fireworks, silk, the warmth of family reunion. Rich and celebratory."
  },
  {
    "id": "festival",
    "name": "THE FESTIVAL",
    "sub": "Colour, Lanterns & Wild Celebration",
    "color": "#ff7a3d",
    "tensions": [
      "colour vs. cloud",
      "lantern vs. moon",
      "splash vs. spark",
      "drum vs. dance",
      "petal vs. powder",
      "crowd vs. pair",
      "wish vs. wonder",
      "wild vs. warm",
      "sunrise vs. spotlight",
      "bonfire vs. blossom",
      "rhythm vs. rain",
      "float vs. fly",
      "tradition vs. tonight",
      "parade vs. picnic",
      "glitter vs. mud",
      "fire vs. foam",
      "feast vs. festival",
      "joy vs. noise",
      "once a year vs. right now",
      "dusk vs. dawn"
    ],
    "locs": [
      "a Holi celebration in a cloud of pink and orange powder",
      "a colour run finish line under a rainbow arch",
      "a temple courtyard splashed with coloured powder",
      "a rooftop with water balloons and powder",
      "a village square of drums and dancers dusted in colour",
      "a meadow of rainbow smoke",
      "a paint-splattered festival gate at sunrise",
      "a river of floating lanterns at night",
      "a sky filled with released paper lanterns",
      "a Hoi An street strung with silk lanterns",
      "a temple festival glowing with thousands of candles",
      "a lantern-lit bridge over a still canal",
      "a night market under red lanterns",
      "a mountain lake scattered with floating lights",
      "a Songkran street water fight",
      "a tomato-splattered street festival",
      "a mud festival pit with grinning crowds",
      "a foam party in a stadium of bubbles",
      "a river tubing festival with colourful floats",
      "a lakeside jump at a summer festival",
      "a waterfall pool festival with banners",
      "a desert festival with giant art installations at sunset",
      "a field of tents and fairy lights",
      "a main stage with a roaring crowd and confetti cannons",
      "a silent disco under the stars",
      "a lakeside festival with fire dancers",
      "a campsite at sunrise with flags",
      "a glow-in-the-dark forest rave",
      "a cherry blossom picnic under pink petals",
      "a tulip field in full bloom",
      "a lavender field at golden hour",
      "a flower parade float covered in blooms",
      "a shrine lane under a blossom canopy",
      "a mountain meadow of wildflowers with a festival banner",
      "a sunflower field with a straw-hatted crowd",
      "a samba parade of feathers and drums",
      "a dragon dance weaving through a street",
      "a street parade with giant puppets",
      "a masked carnival on a Venetian canal",
      "a street party with sound systems and steel drums",
      "a beer festival tent with long tables and an oompah band",
      "a second line parade with umbrellas and brass"
    ],
    "poses": [
      "both with arms flung wide, a cloud of colour exploding around them",
      "both throwing powder at the sky, laughing",
      "both dusted head to toe, grinning through the pigment",
      "both dancing, hands high, colour swirling",
      "both releasing a glowing lantern, faces lit gold",
      "both sitting at the water's edge, lanterns drifting past",
      "both walking arm in arm beneath the lights, eyes wide",
      "both making a wish, hands cupped around the flame",
      "both drenched and shrieking with joy, water flying",
      "both flinging tomatoes, laughing",
      "both sliding through the mud, arms wide",
      "both lost in a cloud of foam, hair full of bubbles",
      "both on each other's shoulders, hands in the air",
      "both dancing in the crowd, confetti raining down",
      "both lying in the grass, watching the lights",
      "both leaping together, hair flying",
      "both lying among the blossoms, petals falling",
      "both twirling in the flowers, arms out",
      "both sharing a picnic beneath the canopy, laughing",
      "both walking through the rows, hand in hand",
      "both marching in the parade, grinning, feathers swaying",
      "both dancing the samba, hips swinging",
      "both peeking out from behind giant puppets",
      "both waving from a float, confetti flying"
    ],
    "looks": [
      "white clothes dusted with colour each",
      "white cotton kurta and white dress each",
      "white tees and shorts, splashed with colour each",
      "silk jackets and flowing dresses in warm tones each",
      "traditional ao dai and long tunic each",
      "cosy coats and bright scarves each",
      "swim shorts and bright shirts each",
      "old clothes and goggles each",
      "swimsuits and sunglasses each",
      "glitter, denim cut-offs and flower crowns each",
      "tie-dye and bucket hats each",
      "metallic outfits and face gems each",
      "linen dresses and straw hats each",
      "pastel kimono-style jackets and flowing skirts each",
      "floral shirts and sundresses each",
      "feathered headdresses and sequinned costumes each",
      "traditional festival costumes in bright colours each",
      "lederhosen and dirndl each"
    ],
    "promptSuffix": "Colour grade: saturated, joyful festival colour, the glow of the day or the night it happens in.",
    "affinities": {
      "colour vs. cloud": {
        "locs": [
          "a Holi celebration in a cloud of pink and orange powder",
          "a colour run finish line under a rainbow arch",
          "a temple courtyard splashed with coloured powder"
        ],
        "poses": [
          "both with arms flung wide, a cloud of colour exploding around them",
          "both throwing powder at the sky, laughing",
          "both dusted head to toe, grinning through the pigment"
        ],
        "looks": [
          "white clothes dusted with colour each",
          "white cotton kurta and white dress each",
          "white tees and shorts, splashed with colour each"
        ]
      },
      "lantern vs. moon": {
        "locs": [
          "a river of floating lanterns at night",
          "a sky filled with released paper lanterns",
          "a Hoi An street strung with silk lanterns"
        ],
        "poses": [
          "both releasing a glowing lantern, faces lit gold",
          "both sitting at the water's edge, lanterns drifting past",
          "both walking arm in arm beneath the lights, eyes wide"
        ],
        "looks": [
          "silk jackets and flowing dresses in warm tones each",
          "traditional ao dai and long tunic each",
          "cosy coats and bright scarves each"
        ]
      },
      "splash vs. spark": {
        "locs": [
          "a Songkran street water fight",
          "a tomato-splattered street festival",
          "a mud festival pit with grinning crowds"
        ],
        "poses": [
          "both drenched and shrieking with joy, water flying",
          "both flinging tomatoes, laughing",
          "both sliding through the mud, arms wide"
        ],
        "looks": [
          "swim shorts and bright shirts each",
          "old clothes and goggles each",
          "swimsuits and sunglasses each"
        ]
      },
      "drum vs. dance": {
        "locs": [
          "a samba parade of feathers and drums",
          "a dragon dance weaving through a street",
          "a street parade with giant puppets"
        ],
        "poses": [
          "both marching in the parade, grinning, feathers swaying",
          "both dancing the samba, hips swinging",
          "both peeking out from behind giant puppets"
        ],
        "looks": [
          "feathered headdresses and sequinned costumes each",
          "traditional festival costumes in bright colours each",
          "lederhosen and dirndl each"
        ]
      },
      "petal vs. powder": {
        "locs": [
          "a rooftop with water balloons and powder",
          "a village square of drums and dancers dusted in colour",
          "a meadow of rainbow smoke"
        ],
        "poses": [
          "both throwing powder at the sky, laughing",
          "both dusted head to toe, grinning through the pigment",
          "both dancing, hands high, colour swirling"
        ],
        "looks": [
          "white cotton kurta and white dress each",
          "white tees and shorts, splashed with colour each",
          "white clothes dusted with colour each"
        ]
      },
      "crowd vs. pair": {
        "locs": [
          "a desert festival with giant art installations at sunset",
          "a field of tents and fairy lights",
          "a main stage with a roaring crowd and confetti cannons"
        ],
        "poses": [
          "both on each other's shoulders, hands in the air",
          "both dancing in the crowd, confetti raining down",
          "both lying in the grass, watching the lights"
        ],
        "looks": [
          "glitter, denim cut-offs and flower crowns each",
          "tie-dye and bucket hats each",
          "metallic outfits and face gems each"
        ]
      },
      "wish vs. wonder": {
        "locs": [
          "a temple festival glowing with thousands of candles",
          "a lantern-lit bridge over a still canal",
          "a night market under red lanterns"
        ],
        "poses": [
          "both sitting at the water's edge, lanterns drifting past",
          "both walking arm in arm beneath the lights, eyes wide",
          "both making a wish, hands cupped around the flame"
        ],
        "looks": [
          "traditional ao dai and long tunic each",
          "cosy coats and bright scarves each",
          "silk jackets and flowing dresses in warm tones each"
        ]
      },
      "wild vs. warm": {
        "locs": [
          "a silent disco under the stars",
          "a lakeside festival with fire dancers",
          "a campsite at sunrise with flags"
        ],
        "poses": [
          "both dancing in the crowd, confetti raining down",
          "both lying in the grass, watching the lights",
          "both leaping together, hair flying"
        ],
        "looks": [
          "tie-dye and bucket hats each",
          "metallic outfits and face gems each",
          "glitter, denim cut-offs and flower crowns each"
        ]
      },
      "sunrise vs. spotlight": {
        "locs": [
          "a glow-in-the-dark forest rave",
          "a desert festival with giant art installations at sunset",
          "a field of tents and fairy lights"
        ],
        "poses": [
          "both lying in the grass, watching the lights",
          "both leaping together, hair flying",
          "both on each other's shoulders, hands in the air"
        ],
        "looks": [
          "metallic outfits and face gems each",
          "glitter, denim cut-offs and flower crowns each",
          "tie-dye and bucket hats each"
        ]
      },
      "bonfire vs. blossom": {
        "locs": [
          "a cherry blossom picnic under pink petals",
          "a tulip field in full bloom",
          "a lavender field at golden hour"
        ],
        "poses": [
          "both lying among the blossoms, petals falling",
          "both twirling in the flowers, arms out",
          "both sharing a picnic beneath the canopy, laughing"
        ],
        "looks": [
          "linen dresses and straw hats each",
          "pastel kimono-style jackets and flowing skirts each",
          "floral shirts and sundresses each"
        ]
      },
      "rhythm vs. rain": {
        "locs": [
          "a foam party in a stadium of bubbles",
          "a river tubing festival with colourful floats",
          "a lakeside jump at a summer festival"
        ],
        "poses": [
          "both flinging tomatoes, laughing",
          "both sliding through the mud, arms wide",
          "both lost in a cloud of foam, hair full of bubbles"
        ],
        "looks": [
          "old clothes and goggles each",
          "swimsuits and sunglasses each",
          "swim shorts and bright shirts each"
        ]
      },
      "float vs. fly": {
        "locs": [
          "a masked carnival on a Venetian canal",
          "a street party with sound systems and steel drums",
          "a beer festival tent with long tables and an oompah band"
        ],
        "poses": [
          "both dancing the samba, hips swinging",
          "both peeking out from behind giant puppets",
          "both waving from a float, confetti flying"
        ],
        "looks": [
          "traditional festival costumes in bright colours each",
          "lederhosen and dirndl each",
          "feathered headdresses and sequinned costumes each"
        ]
      },
      "tradition vs. tonight": {
        "locs": [
          "a mountain lake scattered with floating lights",
          "a river of floating lanterns at night",
          "a sky filled with released paper lanterns"
        ],
        "poses": [
          "both walking arm in arm beneath the lights, eyes wide",
          "both making a wish, hands cupped around the flame",
          "both releasing a glowing lantern, faces lit gold"
        ],
        "looks": [
          "cosy coats and bright scarves each",
          "silk jackets and flowing dresses in warm tones each",
          "traditional ao dai and long tunic each"
        ]
      },
      "parade vs. picnic": {
        "locs": [
          "a flower parade float covered in blooms",
          "a shrine lane under a blossom canopy",
          "a mountain meadow of wildflowers with a festival banner"
        ],
        "poses": [
          "both twirling in the flowers, arms out",
          "both sharing a picnic beneath the canopy, laughing",
          "both walking through the rows, hand in hand"
        ],
        "looks": [
          "pastel kimono-style jackets and flowing skirts each",
          "floral shirts and sundresses each",
          "linen dresses and straw hats each"
        ]
      },
      "glitter vs. mud": {
        "locs": [
          "a waterfall pool festival with banners",
          "a Songkran street water fight",
          "a tomato-splattered street festival"
        ],
        "poses": [
          "both sliding through the mud, arms wide",
          "both lost in a cloud of foam, hair full of bubbles",
          "both drenched and shrieking with joy, water flying"
        ],
        "looks": [
          "swimsuits and sunglasses each",
          "swim shorts and bright shirts each",
          "old clothes and goggles each"
        ]
      },
      "fire vs. foam": {
        "locs": [
          "a mud festival pit with grinning crowds",
          "a foam party in a stadium of bubbles",
          "a river tubing festival with colourful floats"
        ],
        "poses": [
          "both lost in a cloud of foam, hair full of bubbles",
          "both drenched and shrieking with joy, water flying",
          "both flinging tomatoes, laughing"
        ],
        "looks": [
          "swim shorts and bright shirts each",
          "old clothes and goggles each",
          "swimsuits and sunglasses each"
        ]
      },
      "feast vs. festival": {
        "locs": [
          "a second line parade with umbrellas and brass",
          "a samba parade of feathers and drums",
          "a dragon dance weaving through a street"
        ],
        "poses": [
          "both peeking out from behind giant puppets",
          "both waving from a float, confetti flying",
          "both marching in the parade, grinning, feathers swaying"
        ],
        "looks": [
          "lederhosen and dirndl each",
          "feathered headdresses and sequinned costumes each",
          "traditional festival costumes in bright colours each"
        ]
      },
      "joy vs. noise": {
        "locs": [
          "a main stage with a roaring crowd and confetti cannons",
          "a silent disco under the stars",
          "a lakeside festival with fire dancers"
        ],
        "poses": [
          "both leaping together, hair flying",
          "both on each other's shoulders, hands in the air",
          "both dancing in the crowd, confetti raining down"
        ],
        "looks": [
          "glitter, denim cut-offs and flower crowns each",
          "tie-dye and bucket hats each",
          "metallic outfits and face gems each"
        ]
      },
      "once a year vs. right now": {
        "locs": [
          "a paint-splattered festival gate at sunrise",
          "a Holi celebration in a cloud of pink and orange powder",
          "a colour run finish line under a rainbow arch"
        ],
        "poses": [
          "both dusted head to toe, grinning through the pigment",
          "both dancing, hands high, colour swirling",
          "both with arms flung wide, a cloud of colour exploding around them"
        ],
        "looks": [
          "white tees and shorts, splashed with colour each",
          "white clothes dusted with colour each",
          "white cotton kurta and white dress each"
        ]
      },
      "dusk vs. dawn": {
        "locs": [
          "a Hoi An street strung with silk lanterns",
          "a temple festival glowing with thousands of candles",
          "a lantern-lit bridge over a still canal"
        ],
        "poses": [
          "both making a wish, hands cupped around the flame",
          "both releasing a glowing lantern, faces lit gold",
          "both sitting at the water's edge, lanterns drifting past"
        ],
        "looks": [
          "silk jackets and flowing dresses in warm tones each",
          "traditional ao dai and long tunic each",
          "cosy coats and bright scarves each"
        ]
      }
    }
  }
];

const ERAS=[
  {label:'1940s',tone:'1940s',hint:'high-waist trousers, utility tops'},
  {label:'1960s',tone:'1960s',hint:'slim-cut separates, polo necks'},
  {label:'1970s',tone:'1970s',hint:'wide-leg silhouettes, earth tones'},
  {label:'1980s',tone:'1980s',hint:'oversized shoulders, acid-wash denim'},
  {label:'1990s',tone:'1990s',hint:'baggy jeans, cropped tees'},
  {label:'Early 2000s',tone:'early 2000s',hint:'low-rise cuts, jersey fabric'},
  {label:'2010s',tone:'2010s',hint:'normcore basics, minimal layers'},
  {label:'Now',tone:'contemporary',hint:'oversized technical wear'}
];

const CONNECTORS={romance:['in','amid','at'],mystery:['in','amid','at'],wedding:['in','amid','at'],mountain:['in','amid','at'],water:['in','amid','at'],wild:['in','amid','at'],jungle:['in','amid','at'],desert:['in','amid','at'],rain:['in','amid','at'],cold:['in','amid','at'],night:['in','amid','at'],history:['in','amid','at'],storm:['in','amid','at'],city:['in','amid','at'],road:['in','amid','at'],canada:['in','amid','at'],caribbean:['in','amid','at'],mexico:['in','amid','at'],usa:['in','amid','at'],rooftop:['in','amid','at'],mediterranean:['in','amid','at'],japan:['in','amid','at'],music:['in','amid','at'],court:['in','amid','at'],circus:['in','amid','at'],hero:['in','amid','at'],carnival:['in','amid','at'],heist:['at','amid','in'],dancefloor:['in','amid','at'],crew:['in','amid','at'],gold:['in','amid','at'],art:['in','set in','within','against'],runway:['in','amid','at'],studio:['in','amid','at'],archive:['in','amid','at'],retro:['in','amid','at'],space:['in','inside','amid'],surreal:['in','amid','at'],underground:['in','amid','at'],expedition:['in','amid','within'],bmovie:['in','amid','at'],legend:['in','amid','at'],storybook:['in','amid','at'],valentines:['in','amid','at'],mothersday:['in','amid','at'],fourthofjuly:['in','amid','at'],septiembre16:['in','amid','at'],thanksgiving:['in','amid','at'],halloween:['in','amid','at'],diadelosmuertos:['in','amid','at'],christmas:['in','amid','at'],newyearseve:['in','amid','at'],diwali:['in','amid','at'],chinesenewyear:['in','amid','at'],festival:['amid','at','in']};;

const TEMPLATES=[
  // Variant 1 — Cinematic Scale
  function(t){
    var ten=t.tension?translateTension(t.tension):null; if(ten===t.tension&&(t.pose||t.loc)) ten=null;
    var conn=t.connector||'amid';
    var sentence='';
    if(ten&&t.pose&&t.loc)
      sentence=ten+' \u2014 '+t.pose+' '+conn+' '+t.loc;
    else if(ten&&t.pose)
      sentence=ten+', '+t.pose;
    else if(ten&&t.loc)
      sentence=ten+' '+conn+' '+t.loc;
    else if(t.pose&&t.loc)
      sentence=t.pose+' '+conn+' '+t.loc;
    else sentence=ten||t.pose||t.loc||'';
    if(t.look) sentence+=', wearing '+t.look;
    if(t.lighting) sentence+=', bathed in '+t.lighting;
    if(t.era&&!t.hasPrefix) sentence+=', '+t.era+' aesthetic';
    return sentence+'.';
  },
  // Variant 2 — Human Scale: 50mm reportage, full body, body language reads
  function(t){
    var ten=t.tension?translateTension(t.tension):null; if(ten===t.tension&&(t.pose||t.loc)) ten=null;
    var conn=t.connector||'amid';
    var sentence='';
    if(t.pose&&t.loc) sentence=t.pose+', '+conn+' '+t.loc;
    else if(t.pose) sentence=t.pose;
    else if(t.loc) sentence=t.loc;
    if(ten) sentence=(sentence?sentence+' — ':'')+ten;
    if(t.look) sentence+=', wearing '+t.look;
    if(t.lighting&&!t.hasPrefix) sentence+=', '+t.lighting;
    if(t.era&&!t.hasPrefix) sentence+=', '+t.era+' aesthetic';
    return sentence+'.';
  },
  // Variant 3 — Intimacy
  function(t){
    var ten=t.tension?translateTension(t.tension):null; if(ten===t.tension&&(t.pose||t.loc)) ten=null;
    var conn=t.connector||'inside';
    var sentence='';
    if(t.pose&&t.loc)
      sentence=t.pose+', '+conn+' '+t.loc;
    else if(t.pose)
      sentence=t.pose;
    else if(t.loc)
      sentence=conn+' '+t.loc;
    if(ten) sentence+=' \u2014 '+ten;
    if(t.look) sentence+=', dressed in '+t.look;
    if(t.lighting) sentence+=', under '+t.lighting;
    if(t.era&&!t.hasPrefix) sentence+=', '+t.era+' palette';
    return sentence+'.';
  },
  // Variant 4 — Essential
  function(t){
    var ten=t.tension?translateTension(t.tension):null; if(ten===t.tension&&(t.pose||t.loc)) ten=null;
    var conn=t.connector||'against';
    var sentence='';
    if(t.pose&&t.loc)
      sentence=t.pose+' '+conn+' '+t.loc;
    else if(t.pose)
      sentence=t.pose;
    else if(t.loc)
      sentence=t.loc;
    if(ten) sentence=ten+'. '+sentence;
    if(t.lighting&&!t.hasPrefix) sentence+=', '+t.lighting;
    if(t.look) sentence+=', wearing '+t.look;
    return sentence+'.';
  },
  // Variant 5 — Location-Led
  function(t){
    var ten=t.tension?translateTension(t.tension):null; if(ten===t.tension&&(t.pose||t.loc)) ten=null;
    var sentence='';
    if(t.loc&&t.pose)
      sentence=t.loc+' — '+t.pose;
    else if(t.loc)
      sentence=t.loc;
    else if(t.pose)
      sentence=t.pose;
    if(ten) sentence+=', '+ten;
    if(t.look) sentence+=', wearing '+t.look;
    if(t.lighting&&!t.hasPrefix) sentence+=', '+t.lighting;
    if(t.era&&!t.hasPrefix) sentence+=', '+t.era+' era';
    return sentence+'.';
  },
  // Variant 6 — Wardrobe-Led
  function(t){
    var ten=t.tension?translateTension(t.tension):null; if(ten===t.tension&&(t.pose||t.loc)) ten=null;
    var conn=t.connector||'amid';
    var sentence='';
    if(t.look)
      sentence='Dressed in '+t.look;
    if(t.pose&&t.loc)
      sentence+=(t.look?', ':'')+t.pose+' '+conn+' '+t.loc;
    else if(t.pose)
      sentence+=(t.look?', ':'')+t.pose;
    else if(t.loc)
      sentence+=(t.look?', '+conn+' ':'')+t.loc;
    if(ten) sentence+='. '+ten;
    if(t.lighting&&!t.hasPrefix) sentence+=', '+t.lighting;
    if(t.era&&!t.hasPrefix) sentence+=', '+t.era+' aesthetic';
    return sentence+'.';
  }
];



function buildFixed(){
  const subj = SUBJECTS.find(s=>s.value===S.subject) || SUBJECTS[1];
  return 'Create a '+S.ratio+' '+subj.prefix+' \u2014';
}

const S = { world:null, tension:null, loc:null, pose:null, look:null, era:null, lighting:null, shot:null, ratio:'4:5', subject:'couple' };
const LOCKS = { world:false, tension:false, loc:false, pose:false, look:false };
const history = [];

function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function getWorld(){ return WORLDS.find(w=>w.id===S.world); }

function applyWorldColor(color){
  document.documentElement.style.setProperty('--wc', color || '#4a8fff');
}

// ── INIT ──────────────────────────────────────────────────────
function updateDynamicStats(){
  var worldCount=WORLDS.length;
  var tensionCount=WORLDS.reduce(function(sum,w){return sum+w.tensions.length;},0);
  var tensionLabel=tensionCount+'+';
  var sw=document.getElementById('stat-worlds');
  var st=document.getElementById('stat-tensions');
  if(sw) sw.textContent=worldCount;
  if(st) st.textContent=tensionLabel;
  var hw=document.getElementById('hero-sub-worlds');
  var ht=document.getElementById('hero-sub-tensions');
  if(hw) hw.textContent=worldCount;
  if(ht) ht.textContent=tensionLabel;
  document.title='CouplesAI Portrait Generator — '+worldCount+' Worlds · Cinematic AI Portrait Prompts';
  var md=document.getElementById('meta-desc');
  if(md) md.setAttribute('content','Generate cinematic AI portrait prompts for couples, solo subjects and groups. '+worldCount+' worlds, '+tensionLabel+' tensions, lighting, shot type and wardrobe — all in one click.');
}

function init(){
  const ws = document.getElementById('s-world');
  const WORLD_CATS=[
    ['❤️  Emotion & Relationship',['romance','mystery','wedding']],
    ['🌏  Nature & Landscape',['mountain','water','wild','jungle','desert','rain','cold']],
    ['🌆  Time & Atmosphere',['night','history','storm']],
    ['🌍  Place & Culture',['city','road','canada','caribbean','mexico','usa','rooftop','mediterranean','japan']],
    ['🎵  Performance & Life',['music','court','circus','hero','carnival','heist','dancefloor','crew']],
    ['✨  Style & Craft',['gold','art','runway','studio','archive','retro']],
    ['🚀  Beyond Reality',['space','surreal','underground','expedition','bmovie','legend','storybook']],
    ['🎉  Celebrations & Holidays',['valentines','mothersday','fourthofjuly','septiembre16','thanksgiving','halloween','diadelosmuertos','christmas','newyearseve','diwali','chinesenewyear','festival']]
  ];
  const wMap={};
  WORLDS.forEach(function(w){wMap[w.id]=w;});
  WORLD_CATS.forEach(function(cat){
    const grp=document.createElement('optgroup');
    grp.label=cat[0];
    cat[1].forEach(function(id){
      const w=wMap[id]; if(!w) return;
      const o=document.createElement('option');
      o.value=w.id; o.textContent=w.name+' — '+w.sub;
      grp.appendChild(o);
    });
    ws.appendChild(grp);
  });
  renderEras();
  initLightingShot();
  initRatioSubject();
  initWorldTicker();
  updateDynamicStats();
  updatePrompt();
}

// ── WORLD ─────────────────────────────────────────────────────
const MOOD_WORLDS_LIGHTING_AI=['dusk','spring','romance','gold','night','rain','cold'];
function onWorldChange(){
  if(LOCKS.world) return;
  const id=document.getElementById('s-world').value;
  S.world=id||null;
  document.getElementById('s-world').classList.toggle('has-val',!!id);
  applyWorldColor(id?WORLDS.find(w=>w.id===id)?.color:null);
  if(!LOCKS.tension){S.tension=null;}
  if(!LOCKS.loc){S.loc=null;}
  if(!LOCKS.pose){S.pose=null;}
  if(!LOCKS.look){S.look=null;}
  if(id&&MOOD_WORLDS_LIGHTING_AI.includes(id)&&!LOCKS.lighting){
    S.lighting='__ai__';
    const ls=document.getElementById('s-lighting');
    if(ls){ls.value='__ai__';ls.classList.remove('has-val');}
  } else if(!LOCKS.lighting){
    S.lighting=null;
    const ls=document.getElementById('s-lighting');
    if(ls){ls.value='';ls.classList.remove('has-val');}
  }
  populateTension();
  populateDials();
  updatePrompt();
  if(typeof updateWorldBar==='function') updateWorldBar();
}

function populateTension(){
  const sel = document.getElementById('s-tension');
  const w = getWorld();
  sel.innerHTML = '<option value="">\u2014 choose tension \u2014</option>';
  sel.disabled = !w;
  if(!w){ S.tension=null; return; }
  w.tensions.forEach(t=>{
    const o=document.createElement('option'); o.value=t; o.textContent=t; sel.appendChild(o);
  });
  if(S.tension && w.tensions.includes(S.tension)) sel.value = S.tension;
  sel.classList.toggle('has-val', !!S.tension);
}

function onTensionChange(){
  if(LOCKS.tension) return;
  S.tension = document.getElementById('s-tension').value || null;
  document.getElementById('s-tension').classList.toggle('has-val', !!S.tension);
  // repopulate dials with affinity suggestions
  populateDials();
  updatePrompt();
}

// ── DIALS ─────────────────────────────────────────────────────
function populateDials(){
  populateDial('loc'); populatePoseForSubject(); populateDial('look');
}

function locFitItems(w,loc,pool){
  if(!w||!loc||loc==='__ai__'||!w.affinities) return [];
  const out=[];
  Object.keys(w.affinities).forEach(t=>{ const a=w.affinities[t]; if(a&&a.locs&&a.locs.includes(loc)) (a[pool]||[]).forEach(v=>{ if(!out.includes(v)) out.push(v); }); });
  return out;
}
function populateDial(key){
  const sel = document.getElementById('s-'+key);
  const w = getWorld();
  const pool = key==='loc'?'locs':key==='pose'?'poses':'looks';
  sel.innerHTML = '<option value="">\u2014 choose '+key+' \u2014</option><option value="__ai__">✦ AI decides</option>';
  sel.disabled = !w;
  if(!w) return;
  const aff = S.tension && w.affinities && w.affinities[S.tension] ? (w.affinities[S.tension][pool]||[]) : [];
  const fit0 = key==='loc' ? [] : locFitItems(w,S.loc,pool);
  const fit = fit0.filter(v=>!aff.includes(v));
  const affLocs = (S.tension && w.affinities && w.affinities[S.tension] && w.affinities[S.tension].locs) || [];
  const mismatch = !!(S.loc && S.loc!=='__ai__' && affLocs.length && !affLocs.includes(S.loc));
  const groups = [];
  if(mismatch && fit.length) groups.push(['▸ Fits this location', fit]);
  if(aff.length) groups.push(['▸ Best for this tension', aff]);
  if(!mismatch && fit.length) groups.push(['▸ Fits this location', fit]);
  if(groups.length){
    const used = new Set(); groups.forEach(g=>g[1].forEach(v=>used.add(v)));
    groups.forEach(g=>{
      const og=document.createElement('optgroup'); og.label=g[0];
      g[1].forEach(v=>{ const o=document.createElement('option');o.value=v;o.textContent=v;og.appendChild(o); });
      sel.appendChild(og);
    });
    const ag=document.createElement('optgroup'); ag.label='▸ All options';
    w[pool].filter(v=>!used.has(v)).forEach(v=>{ const o=document.createElement('option');o.value=v;o.textContent=v;ag.appendChild(o); });
    sel.appendChild(ag);
  } else {
    w[pool].forEach(v=>{ const o=document.createElement('option');o.value=v;o.textContent=v;sel.appendChild(o); });
  }
  if(S[key]) { try{ sel.value=S[key]; }catch(e){} }
  sel.classList.toggle('has-val', !!(S[key] && S[key]!=='__ai__'));
}

function onDialChange(key){
  if(LOCKS[key]) return;
  const v = document.getElementById('s-'+key).value;
  S[key] = v || null;
  document.getElementById('s-'+key).classList.toggle('has-val', !!(v && v!=='__ai__'));
  if(key==='loc'&&typeof repopulateLighting==='function') repopulateLighting();
  updatePrompt();
}

// ── LOCK ──────────────────────────────────────────────────────
function toggleLock(key){
  LOCKS[key] = !LOCKS[key];
  const btn = document.getElementById('lk-'+key);
  btn.classList.toggle('locked', LOCKS[key]);
  btn.innerHTML = LOCKS[key] ? '&#x1F512;' : '&#x1F513;';
  const sel = document.getElementById('s-'+key);
  if(sel) sel.style.opacity = LOCKS[key] ? '.6' : '1';
}

// ── REROLL ────────────────────────────────────────────────────
function rerollDial(key){
  const w = getWorld(); if(!w) return;
  if(LOCKS[key]) return;
  if(key==='tension'){
    S.tension = pick(w.tensions);
    document.getElementById('s-tension').value = S.tension;
    document.getElementById('s-tension').classList.add('has-val');
    populateDials();
    updatePrompt(); return;
  }
  const pool = key==='loc'?'locs':key==='pose'?'poses':'looks';
  const aff = S.tension && w.affinities && w.affinities[S.tension] ? (w.affinities[S.tension][pool]||[]) : [];
  const src = aff.length && Math.random()<.7 ? aff : w[pool];
  S[key] = pick(src);
  const sel = document.getElementById('s-'+key);
  sel.value = S[key]; sel.classList.add('has-val');
  updatePrompt();
}

// ── ERA ───────────────────────────────────────────────────────
function renderEras(){
  const c = document.getElementById('era-pills');
  ERAS.forEach(e=>{
    const b=document.createElement('button'); b.className='pill'; b.textContent=e.label;
    b.onclick=()=>{
      S.era = S.era===e.label ? null : e.label;
      document.querySelectorAll('.pill').forEach(p=>p.classList.toggle('active', p.textContent===S.era));
      updatePrompt();
    };
    c.appendChild(b);
  });
}


const LIGHTING_OPTIONS = [
  "golden hour backlight",
  "harsh overhead midday sun",
  "flat overcast diffused light",
  "blue hour last light before dark",
  "sunrise side rim light",
  "moonlight cold and directional",
  "fog-diffused ambient no source",
  "desert bleached high noon",
  "storm light bruised pre-rain",
  "dappled forest canopy light",
  "open shade soft directional",
  "tungsten window light warm interior",
  "candlelight close intimate warm",
  "fire glow flickering warm orange",
  "neon spill city night colour",
  "sodium street light orange night",
  "fluorescent flat institutional",
  "deep shadow minimal available light",
  "backlight silhouette blown out behind",
  "rain-diffused ambient wet reflections"
];

const LIGHTING_OUTDOOR = ["golden hour backlight", "harsh overhead midday sun", "flat overcast diffused light", "blue hour last light before dark", "sunrise side rim light", "moonlight cold and directional", "fog-diffused ambient no source", "desert bleached high noon", "storm light bruised pre-rain", "dappled forest canopy light", "open shade soft directional", "rain-diffused ambient wet reflections", "backlight silhouette blown out behind", "deep shadow minimal available light"];
const LIGHTING_INDOOR = ["tungsten window light warm interior", "candlelight close intimate warm", "fire glow flickering warm orange", "neon spill city night colour", "sodium street light orange night", "fluorescent flat institutional", "deep shadow minimal available light", "backlight silhouette blown out behind", "single window soft side light", "bare bulb overhead warm", "practical lamp warm pool", "strip light cool overhead"];
const LOC_TYPES = {"rain-soaked street night neon reflections": "outdoor", "alleyway rain single lamp": "both", "Paris street rain autumn night": "outdoor", "phone box rain night neon": "both", "bridge night fog below": "outdoor", "fire escape night city below": "both", "rooftop pool city lights reflection midnight": "outdoor", "car park top level night city view": "outdoor", "rooftop water tower night city": "outdoor", "rooftop city edge at midnight": "outdoor", "champagne bar on a rooftop terrace": "indoor", "empty restaurant after closing one candle": "indoor", "library closed after hours one lamp": "both", "museum closed after hours one guard lamp": "indoor", "theatre wings backstage curtain": "indoor", "grand ballroom, chandelier still lit": "indoor", "empty cinema, last showing": "indoor", "swimming pool at night, lit from below": "both", "hotel corridor single light night": "indoor", "hotel room, morning light, rumpled sheets": "indoor", "hotel balcony at sunrise with croissants": "both", "lighthouse edge storm approaching": "both", "cliff edge storm sea below": "outdoor", "summer thunderstorm porch lit": "both", "midnight garden with moonlit statues": "outdoor", "night train compartment moving": "both", "jazz club late night last song": "indoor", "night market closing stalls": "outdoor", "train platform at golden hour": "both", "boardwalk fairy lights at night": "both", "Vespa ride on a cobbled square at dusk": "outdoor", "moonlit fountain in a Rome piazza": "both", "balcony over a Venetian canal": "both", "tango floor in a candlelit cellar club": "indoor", "a tiled corridor of an abandoned asylum": "indoor", "a derelict carnival midway": "both", "lighthouse keeper's cottage at night": "both", "the exterior of a ruined manor house": "outdoor", "a fog-covered graveyard path": "outdoor", "the edge of a reservoir above a drowned village": "outdoor", "a stone church crypt entrance": "indoor", "an overgrown sanatorium courtyard": "outdoor", "a creaking corridor in a haunted B&B": "indoor", "a corridor of peeling paint in an old institution": "indoor", "an abandoned school classroom": "indoor", "an empty hospital corridor at night": "indoor", "a fog-bound forest path that seems to have no end": "outdoor", "an empty motel parking lot at night": "both", "underground tunnel bricked-up end": "both", "the centre of an estate maze": "both", "a locked, overgrown walled garden": "outdoor", "a forest clearing with a numbers station": "outdoor", "the ordinary-looking exterior of a hidden compound": "outdoor", "a dark Victorian factory floor": "both", "a basement flooded ankle-deep": "indoor", "candlelit cellar steps": "indoor", "a secret passage behind a bookcase": "both", "a locked library at night, a window ajar": "indoor", "the inside of an old clock tower": "indoor", "a photography darkroom bathed in red light": "both", "an empty radio station at night": "both", "an old newspaper print room with a clattering rotary press": "both", "museum after hours case lit": "both", "an archive basement of endless boxes": "indoor", "attic trapdoor looking down": "indoor", "country house library fire out": "indoor", "speakeasy behind bookcase": "outdoor", "a dim police evidence room": "indoor", "a detective agency door with frosted glass": "both", "a private eye's office desk": "indoor", "a smoke-filled bar where information changes hands": "both", "a dockside warehouse meeting": "outdoor", "an industrial estate unit door": "both", "a locked room with a chalk diagram on the floor": "indoor", "crime scene before police arrive": "both", "a film noir street lamp in the rain": "outdoor", "a 1940s diner counter at night": "both", "the back-room door of a jazz club": "both", "a whodunit manor hall under a chandelier": "both", "an old hotel corridor at 3am": "indoor", "an empty village pub late at night": "outdoor", "a creaking balcony in an empty theatre": "indoor", "grand staircase under a portrait whose eyes seem to follow": "both", "ballroom of covered furniture and one lit chandelier": "indoor", "city hall steps on a simple elopement morning": "indoor", "courthouse simple just the two civil": "indoor", "a registry office queue on a practical morning": "indoor", "a Paris bridge in the rain, a spontaneous elopement": "outdoor", "a kitsch neon Las Vegas wedding chapel at night": "indoor", "an outdoor summer festival wedding": "outdoor", "cliffside elopement two and officiant sunset": "outdoor", "a barefoot beach ceremony at sunset": "outdoor", "a ceremony on a dramatic Scottish highland estate": "both", "an Italian villa wedding in the afternoon": "both", "a church aisle for a formal procession": "indoor", "chapel of ease rural small ceremony": "indoor", "a grand stately home, formal and traditional": "both", "a traditional wedding beneath a chuppah": "both", "an elaborate wedding ceremony beneath a mandap": "both", "a vibrant Mexican civil wedding": "both", "a marquee reception with evening dancing": "both", "a reception hall emptied after the guests have gone": "both", "hotel suite morning after soft light": "indoor", "a botanical greenhouse wedding ceremony": "indoor", "snowfield at dusk pink light": "outdoor", "glacier crevasse edge": "outdoor", "frozen waterfall ice wall": "outdoor", "narrow couloir ice": "outdoor", "snow cornice edge careful": "outdoor", "Alaska glacier terminus": "outdoor", "Mt Cook glacier New Zealand": "outdoor", "rock face midway pitch": "outdoor", "scree slope descent": "outdoor", "rocky summit cross": "outdoor", "talus slope scramble": "outdoor", "Dolomite rock tower base": "outdoor", "Patagonia spire mist": "outdoor", "Sierra Nevada granite dome": "outdoor", "Chamonix aiguille needle": "outdoor", "ridge at altitude blue sky above": "outdoor", "summit cairn wind-blown": "outdoor", "a ridgeline silhouette with valleys visible on either side": "outdoor", "Scottish highland ridge": "outdoor", "Philippine volcano caldera rim": "outdoor", "East African rift escarpment": "outdoor", "Urals ancient low ridge": "outdoor", "Appalachian bald summit": "outdoor", "Faroe plateau edge cliff": "outdoor", "alpine meadow wildflowers": "outdoor", "tree line edge looking up": "outdoor", "alpine lake reflection": "outdoor", "Swiss alpine meadow cowbell": "outdoor", "Rocky Mountain aspen grove autumn": "outdoor", "Norwegian fjord above": "outdoor", "Pyrenees pass stone refuge": "outdoor", "Japanese Alps cedar forest": "outdoor", "Taiwan high mountain fog": "outdoor", "Carpathian forest ridge": "outdoor", "Rockies moraine lake": "outdoor", "high camp tent door morning": "outdoor", "mountain hut exterior dawn": "outdoor", "cable car tower base": "outdoor", "lookout tower wooden stairs": "outdoor", "Himalayan base camp prayer flags": "outdoor", "Ben Nevis CIC hut below": "outdoor", "boulder field at sunrise": "outdoor", "New Zealand Southern Alps": "outdoor", "Andes condor sky above": "outdoor", "Atlas Mountains red earth": "outdoor", "Ethiopian Simien ridge": "outdoor", "Caucasus range ancient stone": "outdoor", "Iceland lava field above cloud": "outdoor", "ocean at horizon golden hour": "outdoor", "cliff above ocean": "outdoor", "surf break line": "both", "open sea swell no land": "outdoor", "ocean trench research vessel deck": "outdoor", "beach at low tide sandbars": "outdoor", "Irish sea cliffs base": "outdoor", "Faroe Islands sea stack": "outdoor", "Iceland black sand waves": "both", "coral reef shallows clear": "both", "mangrove channel slow water": "both", "limestone pool Halong Bay": "both", "lagoon atoll Pacific": "both", "submerged ruins shallow water": "outdoor", "Amazon tributary dawn": "both", "Lake Titicaca reed island": "outdoor", "Maldives lagoon clear": "both", "empty pool at dawn": "both", "harbor pier edge": "outdoor", "reservoir concrete dam edge": "both", "infinity pool edge ocean drop": "outdoor", "lido pool 1930s architecture": "both", "dam spillway roar": "both", "canal Venice dawn": "outdoor", "Venice canal gondola point": "outdoor", "Thames at low tide mud": "both", "Hudson River pier dusk": "outdoor", "lake at first light still water": "outdoor", "estuary at golden hour": "outdoor", "mountain lake snow-edged": "outdoor", "delta mouth wide sky": "both", "fjord still water reflection": "both", "alpine lake turquoise": "outdoor", "sea loch Scotland mist": "outdoor", "frozen lake crack line": "outdoor", "Lake Baikal winter ice": "outdoor", "Dead Sea float horizon": "outdoor", "sea cave entrance low tide": "both", "rocky tidal pool exposed": "both", "kelp forest shallows": "outdoor", "waterfall base mist rising": "outdoor", "hot spring sulfur mist": "both", "geyser field Iceland": "outdoor", "cenote entrance Mexico": "both", "rain-swollen river bank": "outdoor", "tide pool Oregon coast": "outdoor", "Sardinia grotto entrance": "both", "river bend at dusk": "outdoor", "Nile at dusk feluccas": "both", "Ganges ghat at dawn": "both", "dense forest clearing shafts of light": "outdoor", "ancient woodland root tangle": "outdoor", "old growth redwood base": "outdoor", "New Forest ancient oak hollow": "outdoor", "Norwegian birch forest autumn": "outdoor", "Swedish elk forest dawn": "outdoor", "Galician mountain forest green": "outdoor", "Bhutanese forest monastery visible above": "outdoor", "New Zealand beech forest": "outdoor", "Kiwi rainforest fern gully": "outdoor", "tidal flat at low tide exposed": "outdoor", "estuarine mudflat wide sky": "outdoor", "sand dune blowout hollow": "outdoor", "flint shingle beach storm": "outdoor", "reed bed at dawn mist": "outdoor", "Exmoor coastline cliff path": "outdoor", "Pembrokeshire sea stack distant": "outdoor", "Finnish lake island landing": "outdoor", "Baltic sea coast pine": "outdoor", "Breton coastal heathland": "outdoor", "Turkish mountain lake turquoise": "outdoor", "bog moorland at dusk": "outdoor", "heath in flower purple wide": "outdoor", "limestone pavement bare": "outdoor", "peat highland loch reflected": "outdoor", "Welsh upland reservoir edge": "outdoor", "Peak District gritstone edge": "outdoor", "Lake District fell top": "outdoor", "Dartmoor tor wind": "outdoor", "Cairngorm plateau tundra": "outdoor", "Estonian bog wooden walkway": "outdoor", "cliff face at golden hour lichen-covered": "outdoor", "river gorge base spray rising": "outdoor", "chalk downland escarpment edge": "outdoor", "Scottish glen river crossing": "outdoor", "Skye Cuillin black rock": "outdoor", "Corsican gorge river": "outdoor", "Croatian karst spring": "outdoor", "Slovenian Triglav plateau": "outdoor", "open grassland in wind": "outdoor", "Hebrides machair wildflowers": "outdoor", "Sardinian maquis scrub": "outdoor", "Georgian Caucasus meadow": "outdoor", "Mongolian steppe endless": "outdoor", "Kyrgyz alpine pasture yurt distant": "outdoor", "Tibetan plateau wind-scoured": "outdoor", "Indian hill station mist": "outdoor", "Sri Lanka highland tea": "outdoor", "Australian blue mountain heath": "outdoor", "Tasmanian alpine meadow": "outdoor", "Amazon river camp at dawn": "outdoor", "Sumatra jungle river crossing": "outdoor", "Ecuador Amazon tributary camp": "outdoor", "Pantanal waterway jungle edge Brazil": "outdoor", "Orinoco delta mangrove channel": "outdoor", "Mekong river bank jungle Cambodia": "outdoor", "Irrawaddy river jungle bank Myanmar": "outdoor", "Salween river jungle edge": "outdoor", "Sabah jungle river crossing": "outdoor", "Sarawak longhouse river arrival": "outdoor", "Trinidad Caroni swamp dawn": "outdoor", "Costa Rica cloud forest mist": "outdoor", "Papua New Guinea highland trail": "outdoor", "Peru cloud forest epiphyte trees": "outdoor", "Rwanda gorilla trekking forest": "outdoor", "Uganda Bwindi forest trail": "outdoor", "Kinabalu rainforest lower slope": "outdoor", "Mindanao highland forest trail": "outdoor", "Puerto Rico El Yunque cloud forest": "outdoor", "Jamaica Blue Mountain forest": "outdoor", "Trinidad Northern Range forest": "outdoor", "Cambodia temple overgrown vines": "outdoor", "Thailand hill tribe forest edge": "outdoor", "Vietnam karst limestone jungle": "outdoor", "Belize cenote jungle clearing": "outdoor", "Guatemala Tikal temple above canopy": "outdoor", "Mexico Yucatan jungle ruin": "outdoor", "Luzon rice terrace edge forest": "outdoor", "Borneo rainforest canopy walkway": "outdoor", "Daintree rainforest Queensland": "outdoor", "Congo basin clearing giant trees": "outdoor", "Sri Lanka jungle leopard territory": "outdoor", "India Corbett forest trail edge": "outdoor", "Kenya jungle border savannah": "outdoor", "Madagascar rainforest lemur clearing": "outdoor", "Comoros forest ancient tree": "outdoor", "Sulawesi jungle crater lake": "outdoor", "Flores jungle volcanic forest": "outdoor", "Hawaii fern gully waterfall": "outdoor", "Maui bamboo forest path": "outdoor", "Grenada Grand Etang crater forest": "outdoor", "Dominica rainforest river gorge": "outdoor", "Martinique Pelée lower forest": "outdoor", "Guadeloupe volcanic forest": "outdoor", "Reunion Cirque de Cilaos": "outdoor", "Philippines Palawan jungle cove": "outdoor", "Kauai Na Pali coast jungle": "outdoor", "St Lucia banana plantation edge": "outdoor", "Seychelles Vallée de Mai palm": "outdoor", "Mauritius Black River Gorges": "outdoor", "a Sahara dune sea at sunset, tiny figures on the horizon": "outdoor", "Moroccan desert Merzouga dune sea sunset gold": "outdoor", "Rub al Khali Empty Quarter dune sea endless": "outdoor", "Rub al Khali dune crest wind sand stream": "outdoor", "Sossusvlei Namibia dune red iron oxide dawn": "outdoor", "Namib vlei dead trees orange dune dawn iconic": "outdoor", "Wadi Rum red rock Jordan dawn long shadow": "outdoor", "Jordanian desert ancient Nabataean rock city Petra dusk": "outdoor", "Arizona Monument Valley sandstone butte long shadow": "outdoor", "Death Valley Zabriskie Point badlands dawn": "outdoor", "Painted Desert Arizona colour band formation": "outdoor", "Negev desert Ramon crater vast geological": "outdoor", "Judean desert cave dwelling ancient": "outdoor", "Death Valley salt flat noon bleached vast white": "outdoor", "White Sands New Mexico gypsum dune noon": "outdoor", "Atacama salt flat mirror sky reflection": "outdoor", "Lencois Maranhenses Brazil white dune lagoon": "outdoor", "Black Rock Desert Nevada vast flat nothing": "outdoor", "Danakil Depression Ethiopia hottest place earth": "both", "Atacama Chile night sky clearest stars world": "outdoor", "Sahara oasis palm trees mirage heat shimmer": "outdoor", "Wadi Rum desert camp fire night stars": "outdoor", "Arabian desert camel caravan horizon line dawn": "outdoor", "Gobi Mongolia vast flat sand storm approaching": "both", "Sonoran desert saguaro cactus sunset Arizona": "outdoor", "Great Sand Dunes Colorado snow mountain beyond": "outdoor", "Simpson Desert Australia red dune noon": "outdoor", "Taklamakan China Silk Road ancient route": "both", "Namib fog coastal desert ghost ship distant": "outdoor", "Chilean Atacama lava field volcanic moon": "outdoor", "a Mumbai street in the first monsoon rain, people dancing": "outdoor", "Kerala monsoon paddy field rain dramatic": "both", "a Bangkok monsoon street, motorbikes throwing up spray": "outdoor", "Hanoi monsoon street rain dramatic tropical": "outdoor", "Kolkata monsoon street rain reflection puddle": "outdoor", "after monsoon street reflection India dramatic": "outdoor", "Blade Runner noir rain alley neon wet reflection night": "both", "Los Angeles rain 1940s noir street": "outdoor", "Chandler rain San Francisco fog hill night": "both", "film noir wet pavement street lamp reflection": "outdoor", "Tokyo alley rain neon reflection night narrow": "both", "London grey drizzle Waterloo Bridge umbrella commute": "both", "Edinburgh drizzle grey castle behind mist": "both", "Dublin drizzle grey Georgian street umbrella": "outdoor", "Glasgow drizzle grey tenement street": "outdoor", "Portland Oregon grey drizzle everyday": "both", "tropical downpour beach shelter dramatic": "outdoor", "Scottish highland sudden downpour open moor": "outdoor", "New York summer downpour steam street": "outdoor", "Paris summer downpour cafe awning shelter": "both", "Rome sudden downpour fountain piazza": "both", "Icelandic rain dramatic rainbow cliff": "outdoor", "Vancouver rain forest dramatic mist": "outdoor", "Japanese rain bamboo forest atmospheric": "indoor", "Norwegian fjord rain mist dramatic": "outdoor", "New Zealand rain rainforest dramatic lush": "outdoor", "after rain Paris cobblestone reflection puddle golden": "both", "after rain Tokyo neon reflection puddle night": "outdoor", "after rain London Victorian street reflection lamp": "outdoor", "rainbow after storm field dramatic": "both", "frozen lake at first light crack pattern": "outdoor", "Russia Baikal clear ice walking": "outdoor", "Finland ice lake sauna shore": "outdoor", "Norway frozen fjord reflection": "outdoor", "Sweden frozen archipelago island": "outdoor", "Faroe Islands frozen waterfall": "outdoor", "Scotland winter glen frozen burn": "outdoor", "Maine coast harbor frozen": "outdoor", "Patagonia winter wind ice lake": "outdoor", "tundra flat under white sky": "outdoor", "Svalbard glacier calving edge": "outdoor", "Iceland black sand and snow": "outdoor", "Greenland ice sheet horizon": "outdoor", "Alaska Brooks Range winter": "outdoor", "Canada Yukon wilderness freeze": "outdoor", "Siberian taiga frozen river": "outdoor", "Antarctic research station exterior": "outdoor", "Sub-Antarctic island storm snow": "outdoor", "Lapland reindeer forest snow": "outdoor", "Vermont maple forest snow": "outdoor", "Japan Hokkaido snow forest": "outdoor", "Japan Aomori snow trees": "outdoor", "South Korea Jiri mountain snow": "outdoor", "Slovenia Triglav winter snow": "outdoor", "Czech Krkonose winter forest": "outdoor", "snowfield before storm dark sky": "outdoor", "ski resort predawn gondola loading": "outdoor", "Colorado high alpine winter meadow": "outdoor", "Utah Bryce Canyon snow hoodoos": "outdoor", "Spain Pyrenees winter pass": "outdoor", "Austria Dachstein glacier winter": "outdoor", "Switzerland Jungfrau winter": "outdoor", "Italy Dolomites winter ice": "outdoor", "Poland Tatra winter ridge": "outdoor", "Romania Fagaras winter ridge": "outdoor", "Montana big sky winter open": "outdoor", "Wyoming Yellowstone winter steam": "outdoor", "New Zealand South Island winter": "outdoor", "Kazakhstan steppe winter deep": "outdoor", "Kyrgyz winter yurt snow": "outdoor", "Tibet winter plateau wind": "outdoor", "Lesotho highland snow blanket": "outdoor", "Drakensberg winter frost dawn": "outdoor", "Morocco Atlas snow": "outdoor", "Bhutan winter mountain dzong": "outdoor", "Pakistan K2 base camp winter": "outdoor", "Nepal Thorong La winter crossing": "outdoor", "Bulgaria Rila winter monastery": "outdoor", "ice hall empty arena": "outdoor", "Canada Quebec winter ice hotel": "outdoor", "China Harbin ice sculpture": "outdoor", "street lamp cone of light empty": "outdoor", "predawn empty boulevard": "outdoor", "rain-soaked empty street lamp reflection": "outdoor", "a city bridge, the walkways empty on either side": "outdoor", "underground car park empty level": "outdoor", "phone box interior lit": "indoor", "underpass graffiti night colour": "outdoor", "park night fountain lit": "outdoor", "24h diner at 3am": "outdoor", "night club exterior queue gone": "outdoor", "casino exit early hours": "outdoor", "kebab shop 2am queue": "outdoor", "stadium exterior night event over": "outdoor", "theatre stage door night": "both", "concert venue exit after": "outdoor", "bar exterior last call street": "outdoor", "arcade empty closing time": "outdoor", "bowling alley last game": "outdoor", "hotel lobby late night": "indoor", "a late-night pharmacy glowing at 4am": "outdoor", "harbour lights reflection water night": "outdoor", "ferry terminal last boat gone": "outdoor", "train station concourse empty night": "outdoor", "airport arrivals 5am": "outdoor", "fuel station forecourt night": "outdoor", "empty beach night city beyond": "outdoor", "night bus last stop end line": "outdoor", "rooftop at midnight city below": "outdoor", "neon sign alley close": "outdoor", "botanical garden night event": "outdoor", "Tokyo Shinjuku Kabukicho neon": "outdoor", "Osaka Dotonbori night reflection": "outdoor", "Seoul Hongdae night street": "outdoor", "Hong Kong Mong Kok night dense": "outdoor", "Taipei night market open": "outdoor", "Bangkok Patpong night market": "outdoor", "Ho Chi Minh night street food": "outdoor", "Singapore Clarke Quay night": "outdoor", "Kuala Lumpur Petaling night": "outdoor", "New York Times Square 4am": "outdoor", "Las Vegas strip 3am": "outdoor", "Chicago Riverwalk night": "outdoor", "Miami South Beach night": "outdoor", "New Orleans Bourbon St late": "outdoor", "Nashville Broadway night": "outdoor", "London West End 2am": "outdoor", "Paris Pigalle night": "outdoor", "Berlin Kurfürstendamm night": "outdoor", "Brussels Grande Place night": "outdoor", "Prague Wenceslas night": "outdoor", "Amsterdam canal at night, bridges lit": "outdoor", "ancient amphitheater stepped seats Athens": "outdoor", "Roman forum at sunrise empty": "both", "Colosseum interior arch looking up": "indoor", "Parthenon pillars Athens dusk": "both", "Hadrian's Wall northern edge": "both", "Vindolanda excavation trench": "both", "Egyptian pyramid at dawn no tourists": "both", "Angkor Wat sunrise reflection pool": "both", "Machu Picchu sun gate first light": "both", "Mesa Verde cliff dwelling Colorado": "outdoor", "the ancient stone walls of Chaco Canyon in New Mexico": "outdoor", "Cahokia mounds Illinois": "both", "Serpent Mound Ohio aerial view possible": "both", "Cahokia Monks Mound base": "both", "Stonehenge solstice dawn mist": "both", "Avebury stone circle walking": "both", "Newgrange Ireland winter solstice": "both", "Viking longship museum interior": "indoor", "Jorvik Viking Centre York exterior": "outdoor", "Norman castle motte and bailey": "both", "Medieval cathedral chapter house": "both", "Tudor manor hall interior timber": "indoor", "a weathered Scottish castle courtyard": "outdoor", "a peaceful monastery cloister in Portugal": "both", "colonial port warehouse Jamaica": "indoor", "Bunker Hill monument Boston": "indoor", "Independence Hall Philadelphia": "both", "Colonial Williamsburg street": "outdoor", "Jamestown reconstruction Virginia": "both", "Plymouth Rock Massachusetts coast": "outdoor", "a colonial Salem street of historic houses": "both", "a stone monument glowing at dawn": "outdoor", "a historic marker on a misty hillside at dawn": "outdoor", "a monument on a French hillside at golden hour": "outdoor", "a Belgian hill monument above fields of wheat": "outdoor", "rolling Pennsylvania farmland at golden hour": "outdoor", "a misty Maryland field at dawn": "outdoor", "a sweeping Montana grassland under a big sky": "outdoor", "Tombstone Arizona OK Corral": "both", "Alamo San Antonio Texas exterior": "outdoor", "a mural-covered stretch of the Berlin Wall": "both", "Checkpoint Charlie museum exterior": "outdoor", "Dresden Frauenkirche rebuilt exterior": "outdoor", "pre-storm sky bruised purple green light eerie flat calm": "both", "tornado alley Great Plains storm wall approaching vast": "outdoor", "monsoon India storm wall approaching dust first": "both", "Great Plains supercell storm rotating vast sky": "outdoor", "Australian outback storm red dust approaching wall": "both", "dust storm haboob Arizona wall approaching": "both", "North Sea storm wave lighthouse spray dramatic": "both", "tropical storm eye wall approach Caribbean coast": "outdoor", "Norwegian coast storm fjord dramatic wave": "outdoor", "storm at sea container ship wave dramatic": "both", "Mediterranean storm dramatic cliff wave spray": "outdoor", "Great Lakes storm grey vast water horizon": "both", "hurricane eye approach coast dramatic satellite": "outdoor", "Cornish coast storm wave dramatic heritage": "outdoor", "typhoon approach Hong Kong dramatic sky": "outdoor", "Scottish moor storm approaching dramatic light shafts": "outdoor", "Patagonia storm mountain dramatic wind bent tree": "outdoor", "Alpine storm lightning peak dramatic": "both", "Yorkshire moor storm approaching Brontë register": "outdoor", "winter storm blizzard white out reduced visibility": "both", "lightning strike plain night dramatic single bolt": "outdoor", "storm electricity pylon lightning dramatic": "both", "storm shelter doorway waiting dramatic light": "both", "storm aftermath debris calm eerie light": "both", "storm drain rushing water urban aftermath": "both", "a car park glittering with storm water": "both", "storm rainbow aftermath dramatic light field": "both", "storm light dramatic shafts through cloud dramatic countryside": "both", "Turner painting storm sea ship dramatic": "both", "storm tide surge coastal town dramatic": "outdoor", "Los Angeles rain 1940s noir street lamp wet reflection": "outdoor", "Chicago noir El train overhead rain night shadow": "both", "San Francisco Chandler fog hill cable car night": "both", "New York fire escape rain night noir": "both", "Tokyo Shinjuku neon night alley narrow dense kanji": "both", "Hong Kong Mong Kok neon night dense vertical signs": "outdoor", "Seoul Gangnam neon night K-beauty signage": "both", "Osaka Dotonbori neon canal reflection night": "both", "Bangkok Chinatown neon night dense traffic": "both", "Las Vegas strip neon day garish": "both", "New York City steam vent night dramatic": "both", "London Soho alley night neon sign": "both", "New York Chinatown night dense narrow": "both", "East Berlin Plattenbau brutalist block 1970s grey": "both", "Moscow Khrushchyovka block estate winter": "both", "London Barbican brutalist concrete walkways": "both", "Marseille Unité d'Habitation Le Corbusier": "both", "Belgrade brutalist monument vast dramatic": "both", "Minsk Soviet boulevard vast ceremonial": "both", "Paris Haussmann boulevard golden stone dawn": "outdoor", "Edinburgh Old Town stone alley gaslight": "both", "Prague Old Town square golden cobblestone dawn": "both", "Budapest Parliament Danube reflection night": "both", "Vienna Ringstrasse imperial architecture dusk": "both", "Barcelona Gothic Quarter narrow golden": "both", "Paris catacombs skull lined narrow torch": "both", "Shanghai Pudong glass tower forest night": "outdoor", "Dubai glass tower desert edge dawn": "outdoor", "Singapore Marina Bay night reflection water": "both", "New York Hudson Yards contemporary glass": "both", "London Canary Wharf glass canyon night": "outdoor", "Singapore Jewel Changi waterfall interior": "outdoor", "desert highway at dusk heat shimmer": "outdoor", "state highway no buildings horizon": "outdoor", "desert road mirage ahead": "outdoor", "Mexico highway free road": "outdoor", "desert crossroads": "outdoor", "two-lane blacktop at sunset": "outdoor", "wet asphalt overpass night reflection": "outdoor", "motorway at night light trails": "outdoor", "freeway on-ramp shoulder": "outdoor", "road tunnel exit light end": "outdoor", "bridge expansion joint middle": "outdoor", "a toll booth at golden hour": "outdoor", "drive-in movie screen empty": "outdoor", "car wash tunnel entrance": "outdoor", "highway flyover construction": "outdoor", "motorway service park dark": "outdoor", "elevated highway bend": "outdoor", "industrial port road": "outdoor", "mountain switchback edge vertiginous": "outdoor", "coastal highway cliff edge": "outdoor", "mountain pass summit road": "outdoor", "valley road river beside": "outdoor", "forest road canopy over": "outdoor", "Norwegian fjord road tunnel": "outdoor", "Icelandic ring road empty": "outdoor", "New Zealand coastal highway": "outdoor", "South African coastal road": "outdoor", "Chilean carretera austral": "outdoor", "Colombian Pan-American mountain": "outdoor", "Peru Cusco mountain road": "outdoor", "Silk Road Kyrgyzstan pass": "outdoor", "mesa rim road": "outdoor", "interstate service road empty": "outdoor", "level crossing arms down alone": "outdoor", "weigh station closed": "outdoor", "roundabout centre at dawn": "outdoor", "main road empty market town": "outdoor", "a B-road through countryside, verges on either side": "outdoor", "dirt road becoming tarmac": "outdoor", "gravel road end tarmac starts": "outdoor", "Irish bog road endless narrow": "outdoor", "Scottish single-track passing place": "outdoor", "rural crossroads at dawn": "outdoor", "a road section shining under shallow flood water": "outdoor", "Australian outback highway road train track": "outdoor", "Patagonian ruta 40 gravel": "outdoor", "Bolivian salar crossing white": "outdoor", "Brazilian BR-116 jungle edge": "outdoor", "Trans-Siberian highway winter": "outdoor", "salt flat highway": "outdoor", "long straight flat road": "outdoor", "empty airstrip tarmac heat": "outdoor", "dragstrip start line": "outdoor", "race track pit lane": "outdoor", "a vintage race circuit, grass creeping through the tarmac": "outdoor", "race circuit backstraight": "outdoor", "tarmac airfield perimeter": "outdoor", "Route 66 desert diner exterior": "outdoor", "Route 66 motel sign rusted": "outdoor", "a retro Route 66 filling station": "outdoor", "truck stop empty 3am": "outdoor", "empty highway rest stop": "outdoor", "highway billboard empty": "outdoor", "North American highway billboard": "outdoor", "northern lights aurora borealis vast dark sky lake": "outdoor", "ice road frozen lake truck headlights vast night": "outdoor", "Churchill Manitoba polar bear tundra twilight": "indoor", "Yukon wilderness log cabin smoke rising winter": "both", "Iqaluit Arctic settlement winter dark noon": "both", "Quebec City Old Town winter snow lanterns cobblestone": "both", "Niagara Falls frozen winter mist": "both", "Toronto winter street snow CN Tower behind": "outdoor", "Montreal alley winter snow graffiti": "both", "Vancouver harbour night mountains snow behind": "outdoor", "Pacific coast British Columbia old growth forest fog": "outdoor", "Cape Breton coastal cliff Atlantic fog": "outdoor", "Newfoundland outport fishing village fog": "outdoor", "Prairie flat horizon grain elevator sky vast": "outdoor", "Arctic tundra vast flat horizon midnight sun": "outdoor", "Lake Louise turquoise impossible colour summer": "outdoor", "Algonquin Park autumn reflection lake": "outdoor", "Banff frozen lake mountain reflection winter": "outdoor", "Whistler ski run empty dawn fresh snow": "both", "Canadian Rockies glacier valley vast": "outdoor", "a faded-pastel colonial street in Havana with a 1950s Chevrolet at midday": "outdoor", "Cuba tobacco farm interior morning light": "indoor", "Havana rooftop sunset Malecón below": "outdoor", "Kingston dancehall night neon Jamaica": "indoor", "Jamaica Blue Mountains coffee farm morning mist": "outdoor", "Jamaica country road sugarcane afternoon": "outdoor", "Barbados rum shop interior afternoon": "indoor", "Trinidad carnival mas costume street night": "outdoor", "Trinidad Savannah carnival stage night": "both", "San Juan Old City colonial walls sunset Puerto Rico": "both", "Antigua English Harbour colonial dockyard": "outdoor", "Curaçao Willemstad colonial coloured buildings": "both", "Martinique rum distillery afternoon French colonial": "both", "Grenada nutmeg plantation afternoon": "indoor", "St Lucia Piton volcanic peak mist morning": "both", "Tobago rainforest waterfall morning": "outdoor", "Cayman Islands turtle farm": "both", "Barbados chattel house painted bright afternoon": "both", "Dominican Republic baseball field afternoon dust": "indoor", "Haiti Port-au-Prince street market colour": "outdoor", "Chichen Itza pyramid sunrise empty": "outdoor", "Oaxaca Monte Albán ruins": "outdoor", "Teotihuacan pyramids dawn": "outdoor", "Palenque jungle ruins Chiapas": "outdoor", "Uxmal Yucatan ruins": "outdoor", "Tulum ruins cliff sea below": "outdoor", "Coba pyramid climb top jungle": "outdoor", "Cholula pyramid church top": "outdoor", "Mexico City Zócalo plaza evening": "outdoor", "Merida colonial plaza Sunday": "outdoor", "San Cristóbal de las Casas highland": "outdoor", "Guanajuato callejón del Beso lane": "outdoor", "San Miguel de Allende jardin": "outdoor", "Izamal yellow town Yucatan": "outdoor", "Campeche colonial colour walls": "outdoor", "Xalapa anthro museum Veracruz": "outdoor", "Tlaxcala smallest state capital": "outdoor", "Morelia cathedral evening Michoacán": "outdoor", "Puebla Azulejo tile building": "outdoor", "Taxco silver town hilltop": "outdoor", "Oaxacan market stall morning colour": "outdoor", "Lucha libre arena ring between bouts": "outdoor", "Frida Kahlo blue house Coyoacán": "outdoor", "Xochimilco trajinera canal flower boat": "outdoor", "Guadalajara Tlaquepaque craft market": "outdoor", "Guanajuato Festival Cervantino stage": "outdoor", "Puerto Escondido surf beach Oaxaca": "outdoor", "Huatulco bay beach Oaxaca": "outdoor", "Sayulita beach Nayarit village": "outdoor", "Puerto Vallarta old town Jalisco": "outdoor", "Veracruz malecon evening": "outdoor", "Acapulco cliff diver platform": "outdoor", "Mazatlán old town Sinaloa": "outdoor", "Los Cabos arch sea rock": "outdoor", "Tulum cenote swim jungle": "outdoor", "Bacalar lake colours Quintana Roo": "outdoor", "Valladolid cenote swim Yucatan": "outdoor", "Pátzcuaro Day of Dead lake": "outdoor", "Janitzio island midnight ceremony": "outdoor", "Baja peninsula road trip": "outdoor", "Copper Canyon train Chihuahua": "outdoor", "Creel Tarahumara area Chihuahua": "outdoor", "New York Times Square 5am empty": "outdoor", "Brooklyn rooftop summer Manhattan behind": "outdoor", "San Francisco Lombard Street": "outdoor", "Chicago Bean Millennium Park reflection": "outdoor", "Seattle Pike Place Market dawn": "outdoor", "Portland Oregon Powell's Books exterior": "outdoor", "Hollywood Sign hillside view": "outdoor", "Super Bowl adjacent city street": "outdoor", "Nashville Broadway honky-tonk stage exterior": "outdoor", "New Orleans French Quarter Bourbon exterior": "outdoor", "Austin 6th Street music row": "outdoor", "New Orleans Garden District mansion": "outdoor", "Savannah mossy square Georgia": "outdoor", "Charleston Rainbow Row South Carolina": "outdoor", "Bourbon Street parade day": "outdoor", "Mardi Gras New Orleans crowd": "outdoor", "LA Venice Beach boardwalk morning": "outdoor", "Miami South Beach art deco morning": "outdoor", "Annapolis harbour Maryland": "outdoor", "Cape Cod beach Massachusetts summer": "outdoor", "Maine Portland lobster pier": "outdoor", "Hawaii Na Pali coast Kauai": "outdoor", "Pacific Coast Highway Big Sur": "outdoor", "Malibu beach LA adjacent": "outdoor", "Santa Monica pier evening": "outdoor", "Alaska Denali clear day base": "outdoor", "Grand Canyon south rim early": "outdoor", "Bryce Canyon hoodoos Utah dawn": "outdoor", "Zion Narrows Utah hiking": "outdoor", "Arches Utah Delicate Arch sunrise": "outdoor", "Monument Valley Arizona Navajo": "outdoor", "Death Valley salt pan California": "outdoor", "Yosemite Valley El Capitan view": "outdoor", "Sequoia forest drive-through tree": "outdoor", "Route 66 Cadillac Ranch Texas art": "outdoor", "Vermont fall foliage road General Store": "outdoor", "New Hampshire White Mountains": "outdoor", "NBA Finals watch party bar": "outdoor", "Black Friday mall opening queue": "outdoor", "American diner any state any time": "outdoor", "Fourth of July fireworks open": "outdoor", "the Thanksgiving parade in New York": "outdoor", "county fair midway at dusk": "outdoor", "high school football stadium Friday night": "outdoor", "small-town Main Street parade": "outdoor", "a Havana rooftop with washing lines and the colourful old city below": "outdoor", "Havana rooftop 1950s Chevrolet visible below dawn": "outdoor", "a Havana rooftop with the Malecón and the sea beyond": "outdoor", "Tokyo neon rooftop water tank city spread night dense": "outdoor", "Hong Kong cage home rooftop dense city beyond dramatic": "outdoor", "Seoul rooftop Han River beyond night neon": "outdoor", "Osaka rooftop dense city night neon sign": "outdoor", "New York water tower rooftop Manhattan skyline dawn": "outdoor", "Brooklyn rooftop Manhattan bridge view sunset": "outdoor", "New York rooftop 1970s vintage city behind": "outdoor", "New York rooftop party night skyline": "outdoor", "Chicago water tower rooftop industrial city": "outdoor", "Paris Haussmann rooftop chimney zinc dawn golden": "outdoor", "Paris rooftop Eiffel visible golden light": "outdoor", "Paris rooftop 6th arrondissement zinc slate dawn": "outdoor", "Lisbon Alfama rooftop tile fado city below": "outdoor", "Porto rooftop azulejo tile city below river": "outdoor", "Rome rooftop terracotta dome city eternal": "outdoor", "Naples rooftop Vesuvius beyond city below": "outdoor", "Athens rooftop Acropolis visible dramatic dusk": "outdoor", "an Istanbul rooftop among mosque minarets": "outdoor", "São Paulo rooftop favela meets glass tower": "outdoor", "a Beirut rooftop above the Mediterranean at sunset": "outdoor", "Cairo rooftop minaret city ancient sprawl": "outdoor", "a Mumbai rooftop with the city sprawling to the sea at dusk": "outdoor", "an industrial rooftop above the city at dawn": "outdoor", "rooftop garden city dawn first light plants": "outdoor", "rooftop pool city below luxury night reflection": "outdoor", "rooftop helipad empty city spread dramatic": "outdoor", "rooftop solar panels practical city beyond": "outdoor", "a limestone cliff above a deep blue cove, jump rocks far below": "outdoor", "a sea cave with a glowing turquoise mouth": "outdoor", "a catamaran speeding across white-capped water": "both", "a sea kayak line threading arched grottoes": "outdoor", "a clifftop path above crashing waves": "outdoor", "a rope swing off a rocky ledge into the sea": "outdoor", "a Vespa weaving through the narrow lanes of Rome at speed": "both", "a corniche road above the sea, taking a hairpin bend": "outdoor", "a vintage Fiat bouncing down a cobbled Amalfi lane": "both", "a harbour front where a speedboat race is starting": "outdoor", "a tunnel of lights on the coast road at dusk": "outdoor", "a ferry ramp as the engines roar": "both", "a street ablaze with fireworks and drums at a fire festival": "outdoor", "a feria night of swirling polka dots and swinging lanterns": "both", "a Venetian carnival canal of masks and gondolas": "both", "a village procession of lights and brass bands": "outdoor", "a packed square of flags and cheering crowds at a horse-race festival": "outdoor", "a Greek island festival night of plates, drums and fireworks": "outdoor", "a cliffside club at sunrise with the dance floor open to the sea": "indoor", "a beach bar with fire dancers and drums": "indoor", "a rooftop party above the old town with a DJ and lanterns": "outdoor", "a harbour boat party under strings of lights": "outdoor", "a cave bar carved into the rock, glowing neon": "indoor", "a midnight beach with glowing waves and torches": "outdoor", "a grand prix street with roaring cars and a packed harbour": "outdoor", "a casino terrace over the glittering sea": "outdoor", "a superyacht deck at a lively sunset party": "both", "a villa pool at midnight lit from below": "both", "a vintage seaplane skimming the bay": "outdoor", "an opera house on the waterfront with fireworks": "outdoor", "a heaving fish market with silver catch flying at dawn": "outdoor", "a vineyard harvest with grapes stomped in barrels": "indoor", "a long-table feast with raised glasses and flying napkins": "both", "a tomato-splattered square at a food-fight festival": "outdoor", "an olive mill with golden streams and laughter": "both", "a windy hilltop with kites and a flapping sail": "both", "the Shibuya crossing in a downpour of neon and umbrellas": "both", "a tiny-bar alley of glowing doors, crowds spilling out": "indoor", "an electronics street of flashing screens and giant robots": "outdoor", "a Shinjuku street of towering signs and steam from the grates": "outdoor", "a robot cabaret of lasers and shimmering costumes": "indoor", "a rooftop with the whole electric skyline blazing": "outdoor", "a bullet train rocketing past Mount Fuji": "both", "a midnight express platform lit like a movie set": "both", "a mountain pass road with a car cornering above the clouds": "outdoor", "a ferry crossing in a roaring spray at dawn": "both", "a capsule hotel corridor of glowing pods": "indoor", "a lakeside cycle path with a bridge and bikes": "outdoor", "a night parade of enormous glowing lantern floats": "outdoor", "a summer fireworks night with the sky exploding over a river": "outdoor", "a drum festival with enormous drums pounding in a village square": "outdoor", "a snow festival of towering ice sculptures glowing blue": "both", "a festival street of floats and lanterns": "outdoor", "a lantern-lit gate path during a night festival": "outdoor", "an immersive digital art room of falling light blossoms": "indoor", "a mirrored infinity room of floating lanterns": "indoor", "a giant robot statue towering over a port at dusk": "both", "a pachinko hall of rushing silver balls and neon": "indoor", "a themed café of cats and cartoon cakes": "both", "a rainy neon alley reflected in puddles": "outdoor", "a snowy hot-spring valley with steaming snow monkeys": "outdoor", "a volcanic crater rim at sunrise with Mount Fuji beyond": "both", "a rope bridge across a deep gorge in a blaze of autumn colour": "outdoor", "a coastal cliff with a lone lighthouse and crashing waves": "outdoor", "a thundering waterfall in a mossy ravine": "outdoor", "a blizzard-swept ski slope with a lone chairlift": "both", "a canal glittering with giant food signs": "both", "a fish market at dawn with tuna on ice and shouting vendors": "outdoor", "a ramen alley of steaming bowls and queues": "outdoor", "a rooftop skewer grill with smoke and lanterns": "outdoor", "a vending-machine street at midnight blazing in colour": "outdoor", "a dessert street of towering cream crepes": "outdoor", "garage band practice space": "indoor", "piano shop showroom evening": "both", "rooftop speaker setup": "outdoor", "busker pitch underground empty": "both", "acoustic session stairwell": "indoor", "music school practice room": "both", "recording studio control room": "indoor", "a mixing desk mid-session": "both", "Abbey Road Studios crosswalk London": "indoor", "Sun Studio Memphis empty": "indoor", "Electric Lady Studio New York": "indoor", "Muscle Shoals Alabama studio": "indoor", "Criteria Studios Miami": "indoor", "Capitol Studios Los Angeles": "indoor", "Olympic Studios Barnes London": "indoor", "Hansa Tonstudio Berlin": "indoor", "Polar Studios Stockholm": "indoor", "RAK Studios London": "indoor", "Rockfield Studios Wales": "indoor", "Rockfield Quadrangle Wales": "outdoor", "Konk Studios London": "indoor", "Maida Vale Studios BBC London": "indoor", "Air Studios Lyndhurst Hall London": "indoor", "British Grove London": "both", "Metropolis London": "indoor", "Master Rock London": "both", "empty concert hall seats": "outdoor", "Madison Square Garden empty": "outdoor", "O2 Arena London empty": "both", "Radio City Music Hall empty": "both", "Royal Albert Hall stage level": "both", "Wembley Arena empty": "both", "La Cigale Paris empty": "both", "Olympia Paris empty": "both", "Zenith Paris empty": "both", "Berghain Berlin empty": "both", "Fabric London empty": "both", "Printworks London empty": "both", "Tobacco Dock London empty": "outdoor", "The Warehouse Leeds empty": "indoor", "Sub Club Glasgow empty": "both", "SWG3 Glasgow warehouse": "indoor", "live venue empty soundcheck": "both", "tour bus bunk corridor": "indoor", "backstage catering area quiet": "both", "green room pre-gig": "both", "jazz club stage between sets": "both", "Barrowland Glasgow stage": "both", "King Tut's Glasgow stage": "both", "vinyl record store aisle": "both", "vinyl pressing plant, records stacked to the ceiling": "indoor", "wall of tour posters in a back alley": "outdoor", "Latitude Festival stage dawn": "both", "festival camping field at golden hour": "outdoor", "outdoor festival crowd at sunset": "outdoor", "1970s Roland Garros clay court red dust late afternoon": "outdoor", "Wimbledon grass court morning dew empty pre-match": "outdoor", "1960s Flushing Meadows hard court crowd behind": "outdoor", "indoor tennis court 1980s green carpet empty": "indoor", "Rolland Garros press box 1980s clay below": "both", "Harlem street basketball court chain-link night 1990s": "outdoor", "1990s school gymnasium basketball finals night": "indoor", "outdoor basketball court Los Angeles sunset 1990s": "outdoor", "1980s boxing gym ring ropes overhead single light": "indoor", "Brooklyn boxing gym 1950s leather bag dust": "indoor", "Soviet sports hall gymnasium late 1970s fluorescent": "indoor", "squash court white walls echo 1970s": "outdoor", "wrestling mat gymnasium 1970s fluorescent": "indoor", "snooker hall green baize single overhead lamp": "indoor", "fencing hall épée 1970s European championship": "indoor", "Olympic velodrome track banking 1980s": "outdoor", "ice hockey rink empty practice dawn": "both", "horse racing paddock morning dew 1960s": "outdoor", "street football pitch Brazil favela evening": "outdoor", "stadium corridor tunnel pre-match concrete": "indoor", "Soviet state circus ring red spotlight 1960s": "indoor", "Soviet circus animal trainer ring 1960s": "indoor", "Moscow State Circus dressing room backstage 1970s": "indoor", "Moscow circus school practice hall": "indoor", "Depression-era big top sawdust 1930s": "both", "Depression water for elephants register 1930s": "both", "Barnum Bailey travelling circus poster backdrop 1920s": "both", "circus train car siding dawn performers": "both", "circus parade street 1920s elephants": "outdoor", "circus wagon painted carved travelling": "both", "Cirque du Soleil contemporary rig dramatic": "both", "aerial silks rig warehouse rehearsal contemporary": "indoor", "wire act high above no net ring below": "indoor", "flying trapeze platform height big top": "both", "clown alley backstage dressing tables": "both", "circus ring empty between shows sawdust": "indoor", "circus ring single spotlight performer dust": "indoor", "big top exterior night lights": "outdoor", "1950s Italian circus Fellini register outdoor": "outdoor", "big top rippling in the wind at dusk": "both", "a dusty western main street at high noon": "outdoor", "a saloon with swinging doors and a piano gone quiet": "indoor", "a canyon of red rocks at dawn, an ambush": "both", "a misty field at dawn, long grass and drifting fog": "outdoor", "a bamboo forest in falling rain": "outdoor", "a feudal village churned to mud as a storm breaks": "outdoor", "a rain-slick alley under a flickering streetlamp": "outdoor", "a detective's office striped with blind shadows": "indoor", "a rooftop in the rain above a neon city": "outdoor", "a wooden training hall of dummies and paper screens": "indoor", "a neon-lit rooftop at night": "outdoor", "a crowded market street mid-brawl": "outdoor", "a chapel full of white doves and flying splinters": "indoor", "a warehouse of splintering crates and spent shells": "indoor", "a stairwell under flashing alarm lights, boots pounding": "indoor", "a storm-tossed ship deck of swinging ropes": "outdoor", "a harbour tavern mid-brawl": "indoor", "a sea cave of treasure and torchlight": "outdoor", "a city skyline at night cut by a searchlight beam": "outdoor", "a rooftop ledge above a rain of neon": "outdoor", "a crumbling bridge mid-collapse": "outdoor", "a dust-choked highway of wrecked cars": "outdoor", "a scrap-built fortress under a blood-orange sky": "outdoor", "a salt flat crossed by armoured vehicles": "outdoor", "a night city street of screeching tyres": "outdoor", "a graffiti-covered parking structure under flickering lights": "outdoor", "a fire escape above a steaming alley": "outdoor", "a misty mountain peak above a sea of cloud": "outdoor", "a bamboo canopy high above the forest floor": "outdoor", "a courtyard of falling cherry blossom": "outdoor", "the top of a Ferris wheel above a glowing city at night": "outdoor", "waltzers spinning in a neon blur at night": "outdoor", "big wheel base looking up night": "both", "carousel horses spinning under night lights": "outdoor", "a big wheel gondola hanging high in the night": "both", "bumper cars with sparks flying overhead at night": "both", "a neon dodgems arena": "both", "the base of a helter skelter at night": "both", "a waltzer operator's platform at night": "both", "a dodgem car parked and waiting": "both", "waltzer stationary between rides": "both", "a candyfloss stall glowing pink at dusk": "outdoor", "hook-a-duck stall fairground lights": "outdoor", "a coconut shy under string lights": "outdoor", "a carnival food van selling toffee apples at dusk": "both", "a toffee apple stall in amber light": "outdoor", "a test-your-strength tower": "both", "a neon shooting gallery full of prizes": "both", "a prize stall piled high with soft toys": "both", "a cotton candy machine spinning pink": "both", "hook-a-duck water reflection lights": "both", "a neon prize wheel mid-spin": "both", "a ghost train entrance at the carnival at night": "outdoor", "hall of mirrors funfair interior": "both", "a fortune teller's caravan at the carnival": "outdoor", "inside a ghost train car in the dark": "indoor", "hall of mirrors reflection infinite": "both", "a carnival performance area with a fire eater": "both", "inside a candy-striped carnival tent": "indoor", "a carnival stage": "both", "a carnival midway at night, lit along every side": "outdoor", "a neon carnival entrance arch at night": "both", "a carnival crowd on the midway at night": "both", "a carnival ticket booth with a queue at night": "both", "carnival arc lights blazing at full night": "both", "carnival fireworks above ferris wheel": "outdoor", "a Ferris wheel reflected in a rain puddle": "outdoor", "carnival back lot behind rides": "both", "the back area of a carnival with a generator truck": "both", "the carnival workers' trailer park": "outdoor", "an empty carnival back lot in the evening": "both", "a funfair field in the afternoon, rides being set up": "both", "funfair at closing time lights going out": "both", "carnival field dawn before opening": "outdoor", "carousel empty morning after": "outdoor", "a carnival field on the last night of the season": "outdoor", "funfair entrance gates in the daytime": "both", "carnival midway dawn packing up": "outdoor", "a carnival field at first light": "outdoor", "a fairground organ playing beside the carousel": "outdoor", "a bank vault with criss-crossing laser beams": "indoor", "a museum gallery with a velvet-roped diamond": "indoor", "a jewellery store at midnight, one display glowing": "indoor", "an air duct above a glittering casino floor": "both", "a control room of blinking security monitors": "indoor", "a private bank's marble lobby after hours": "indoor", "a safe-deposit corridor with a door ajar": "indoor", "a casino floor in full roar": "both", "a high-roller room with green baize and chandeliers": "indoor", "a roulette table ringed with onlookers": "both", "a champagne bar in a grand hotel lobby": "indoor", "a penthouse suite with a city view and a hidden safe": "indoor", "a yacht deck at a billionaire's party": "both", "an opera box with a view of the target": "both", "a vintage convertible speeding along a coast road": "outdoor", "a garage of gleaming sports cars": "both", "a helicopter pad on a skyscraper roof at dusk": "outdoor", "a neon-lit tunnel with tail lights streaking": "both", "a train carriage at night with a stolen case": "both", "a speedboat cutting across a harbour at night": "outdoor", "a dockside warehouse with a waiting van": "outdoor", "a smoky back room with blueprints pinned to the wall": "indoor", "a rooftop above the city with a model of the plan": "outdoor", "a jazz bar corner booth with a conspiratorial candle": "indoor", "a workshop of gadgets and gloves": "indoor", "a diner booth at 3am with coffee and a map": "indoor", "a boxing gym office with a chalkboard plan": "indoor", "a tailor's shop with a hidden door": "indoor", "a masquerade ballroom with swirling gowns": "indoor", "a backstage dressing room full of wigs and costumes": "indoor", "a fashion show catwalk used as cover": "both", "an embassy reception under chandeliers": "both", "a gala dinner beneath a dome of lights": "both", "a film premiere on the red carpet": "both", "a ski chalet with a roaring fire": "both", "a rooftop under the stars with a suitcase of loot": "outdoor", "a beach at dawn with a jeep and champagne": "outdoor", "a private jet cabin with feet up": "both", "a balcony in Monaco overlooking the sea": "outdoor", "a fountain at night with confetti falling": "both", "an alpine pass with a convertible": "both", "a Venice canal with a water taxi at sunrise": "both", "a courtyard with a live horn band and strings of bulbs": "outdoor", "a candlelit dance hall with polished wooden floors": "indoor", "a rooftop night under string lights with a salsa band": "outdoor", "a street corner with a speaker and a gathering crowd": "outdoor", "a colourful plaza with drummers": "outdoor", "a dance hall with red velvet curtains and a mirror ball": "indoor", "a 1940s hall with a big band on stage": "indoor", "a grand ballroom with a chandelier and a sprung floor": "indoor", "a rooftop jazz terrace with lanterns": "outdoor", "an art-deco club with a checkerboard floor": "indoor", "a town hall dance with bunting": "indoor", "a vintage cruise-ship ballroom with porthole windows": "indoor", "an airport terminal turned flash mob, luggage everywhere": "both", "a library aisle with books flying": "indoor", "a rain-soaked street where everyone is dancing under umbrellas": "outdoor", "a laundromat with spinning machines and soap bubbles": "both", "a supermarket aisle at midnight with a boombox": "outdoor", "an empty swimming pool with echoing music": "both", "a concrete plaza with a speaker and a circle of dancers": "outdoor", "a graffiti-covered underpass with a cardboard floor": "both", "a rooftop dance battle at sunset": "outdoor", "a warehouse studio with a mirror wall": "indoor", "a basketball court turned dance floor at dusk": "both", "a metro station with a busker and echo": "both", "a disco with a mirror ball and a glittering floor": "both", "a neon-lit club with a smoke machine and lasers": "indoor", "a beach party at sunset with a DJ on the sand": "outdoor", "a silent disco under the stars with glowing headphones": "both", "a roller rink with disco lights and polished boards": "both", "a festival tent swaying with confetti and bass": "indoor", "a ballet studio with a barre and tall windows": "indoor", "a sun-filled rehearsal room with a wooden floor": "indoor", "a theatre stage with a spotlight and a velvet curtain": "indoor", "a dance school corridor of mirrors and posters": "indoor", "an open-air amphitheatre at golden hour": "indoor", "a quiet empty stage lit by a single bulb": "indoor", "a neon karaoke room with a glowing screen and tambourines": "indoor", "a living room game night with board games and snacks everywhere": "indoor", "a bowling alley with glowing lanes and a messy scoreboard": "outdoor", "an arcade with air hockey and claw machines": "both", "a pub quiz table with a chalkboard and pints": "both", "a pizza-night kitchen with flour everywhere": "indoor", "a battered camper van at a lookout with the doors flung open": "both", "a convertible on an open road with the radio blaring": "outdoor", "a petrol station snack run at midnight": "both", "a desert roadside with a picnic table and a cooler": "outdoor", "a ferry deck with wind in the hair and bags of crisps": "both", "a mountain pass viewpoint with a thermos and a map": "outdoor", "a go-kart track with tyre walls and a chequered flag": "both", "a trampoline park mid-air with foam pits": "outdoor", "a water park slide launching into a splash": "outdoor", "a zipline platform above a green canyon": "both", "a roller coaster front row at the top of the drop": "outdoor", "a laser-tag arena of fog and neon": "both", "a house party with fairy lights and a crowded kitchen": "indoor", "a rooftop birthday with balloons and a cake": "outdoor", "a long dinner table with candles, wine and too many dishes": "both", "a dinner-party hallway with coats piled everywhere": "indoor", "a picnic in the park with a speaker and bunting": "outdoor", "a cosy pub corner with a fire and a basket of chips": "both", "a rooftop with a skyline view and takeaway boxes": "outdoor", "a street food market with steam and string lights": "outdoor", "a thrift store with racks of silly hats": "indoor", "a photo booth with a curtain and four frames": "indoor", "a fairground carousel at dusk": "both", "a graffiti alley with a boombox and chalk": "outdoor", "a festival crowd at sunset with confetti cannons and hands in the air": "both", "a concert barrier with lights and a roaring stage": "indoor", "a street party with a brass band and flying streamers": "outdoor", "a stadium stand with flags, face paint and chanting": "both", "a rooftop pool party with neon floats and a DJ": "outdoor", "a bonfire night on the beach with fire spinners": "outdoor", "private yacht sundeck at dawn, deflated balloons and empty flutes": "both", "yacht saloon after the party, canapés and confetti underfoot": "both", "yacht back deck with a jacuzzi and floating champagne bottles": "both", "a tender speeding to shore at sunrise, glitter still on their skin": "both", "yacht galley at 4am, raiding the lobster tails": "outdoor", "yacht bow at golden hour, towels and sunglasses strewn about": "both", "a swim platform with feet dangling in the sea and a bottle of champagne": "outdoor", "a huge hotel bed with a lobster dinner on a silver tray": "both", "a penthouse bed covered in room service and champagne": "indoor", "a suite's marble bathtub with a bottle on the edge": "indoor", "a hotel balcony laid for a breakfast of caviar on toast": "both", "a four-poster bed with rumpled silk sheets and a tray of oysters": "both", "a hotel corridor with a trolley of abandoned champagne bottles": "indoor", "a private jet bedroom with croissants and sunglasses": "indoor", "a penthouse living room after the party, a toppled ice bucket": "indoor", "a mansion staircase with a trail of shoes and a tuxedo jacket": "outdoor", "a sunken lounge of cushions and half-eaten desserts": "indoor", "a billiard room at dawn, the table covered in glasses": "indoor", "a library with a chandelier and a pizza box on the antique desk": "indoor", "a ballroom emptied of guests, serving trays still full": "indoor", "a kitchen island strewn with caviar tins and a box of cereal": "indoor", "an infinity pool with a floating champagne bar": "indoor", "a villa terrace with a half-eaten brunch spread": "both", "a hot tub strung with fairy lights and a bottle in a bucket": "both", "a cabana with sunhats, tennis whites and an upturned bottle": "both", "a Riviera lawn with croquet mallets and a toppled champagne tower": "both", "a tennis bench with champagne instead of water": "both", "a private jet cabin with a caviar spread": "both", "a convertible parked on a clifftop road, champagne in the cup holders": "outdoor", "a helicopter pad at sunrise": "both", "a first-class lounge with a silver trolley of snacks": "indoor", "the open boot of a vintage car laid out as a picnic": "both", "a speedboat's seats strewn with designer bags": "outdoor", "a casino lounge at 5am, chips scattered and a loosened bow tie": "indoor", "a rooftop bar at closing time, glasses abandoned": "indoor", "a boutique after hours, trying on everything with champagne": "both", "an opera box with feet on the rail and chocolates": "both", "a gallery after-party on the floor": "indoor", "a nightclub booth at dawn, sparklers burnt out": "indoor", "a dark candlelit interior with a deep brown ground": "both", "a grand biblical scene with figures emerging from darkness": "both", "a bare winter landscape under a cold grey Dutch sky": "both", "a stone-floored room lit by a single candle": "both", "a sunlit yard with deep diagonal shadows": "both", "a tavern table in dramatic low light": "both", "a grand Spanish court room receding into shadow": "both", "a working kitchen with one bright window": "both", "airy Spanish countryside under a pale sky": "both", "a night sky over a little village of tilted rooftops": "outdoor", "a garden of enormous bouquets and a glowing moon": "outdoor", "a violinist's rooftop above the clouds": "outdoor", "a tiled-floor Dutch room lit by a left-hand window": "both", "a quiet corner with a map on the wall and a table": "both", "a window over a canal with the room in soft shadow": "both", "a mythological landscape under a stormy golden sky": "both", "a hunt with galloping horses": "both", "an allegorical interior hung with rich drapery": "both", "a wheat field under a swirling sky at noon": "both", "a night café lit by yellow gaslight": "both", "a small bedroom of tilted flat colour walls": "both", "a gold ornamental background of swirling patterns": "both", "a flat golden tree of life with scrolling branches": "both", "a patterned Viennese interior of gold and mosaic": "both", "an ochre and grey interior of fractured planes": "both", "a sparse blue-toned room with a guitar and a window": "both", "a warm terracotta circus ring in soft light": "both", "an interior of clashing patterned fabrics and wallpaper": "both", "an open blue sky with dancing figures": "both", "abstract cut-paper shapes in bright flat colour": "both", "a warm ochre wall of a Paris studio": "both", "a plain warm ground behind a reclining figure": "both", "a bare room with one chair in warm earth tones": "both", "a lush tropical clearing in flat bold colour": "both", "a hut interior with a woven mat floor": "both", "a Brittany village green in flat colour": "both", "a cabaret stage with a red glow and a dancing crowd": "both", "a cluttered intimate backstage dressing room": "both", "a lamplit café table at night": "both", "a late-night diner with a glaring fluorescent glow": "both", "a sunlit bedroom with a bare window": "both", "a white clapboard house under harsh sunlight": "both", "a mirrored infinity room of glowing lights": "indoor", "a field of giant polka-dotted pumpkins": "outdoor", "a white room blooming with red and white dots": "indoor", "a grid of four repeated panels in clashing colours": "both", "a silver foil walled factory room": "both", "a flat newsprint background in stark black and white": "both", "a comic panel with a speech bubble and dotted background": "both", "a war comic explosion in red and yellow": "both", "a giant brushstroke painted as a comic": "both", "a peeling brick wall with a stencilled rat": "both", "a seaside wall with a red balloon": "both", "a museum wall hung with a stencilled scene": "both", "an ornate floral border with a gold halo": "both", "a circular four-seasons panel with ornamental border": "both", "a theatre poster frame with space for lettering": "both", "a broadsheet page with a bold inked border": "both", "a Paris street scene in lithograph shading": "both", "an over-the-top Georgian parlour": "both", "a water lily pond with a Japanese bridge": "both", "a sunlit poppy field in soft haze": "both", "a harbour at dawn in pastel mist": "both", "a garden of giant tropical leaves and flowers": "both", "a blue house courtyard with parrots": "both", "a bed surrounded by symbols and roots": "both", "an empty desert plain under a golden sky with melted clocks": "both", "a dream landscape of floating objects and crutches": "both", "a long-shadowed beach of impossible rocks": "both", "a blue sky of white clouds above a quiet street": "both", "an ordinary room where a green apple floats": "both", "a seaside with a bird-shaped sky": "both", "a towering wave about to crash with Mount Fuji beyond": "both", "a cherry blossom bridge in flat colour": "both", "a snowy village under a pale sky": "both", "a scrawled graffiti ground with handwritten words": "both", "a crowded canvas of crowns and symbols": "both", "an orange and blue background with crossed-out text": "both", "a bright flat colour background with radiating lines": "both", "a dance floor of dancing outlines": "both", "a subway-wall style chalk drawing": "both", "an Art Deco skyline of silver skyscrapers": "both", "a sleek open-top car in gleaming chrome": "both", "a night terrace of geometric shadows": "both", "a hazy blue mountain landscape behind a balcony": "both", "a rocky grotto in soft light": "both", "a plain dark ground with delicate shadows": "both", "a sunlit garden party under dappled leaves": "outdoor", "a Parisian cafe terrace in the golden hour": "indoor", "a riverside dance floor strung with lanterns": "outdoor", "a green hill under towering clouds and a breeze": "both", "a small seaside town with a train running on the water": "both", "a forest clearing of glowing spirits": "both", "a gold mosaic apse under a starry dome": "both", "a jewelled arch with peacocks and vines": "both", "a church wall of blue and gold tiles": "both", "a river of floating flowers in dense detail": "both", "a tapestried medieval chamber": "both", "a woodland glade of ivy and wildflowers": "both", "a warm 1950s kitchen with a family table": "both", "a small-town soda fountain counter": "both", "a front porch on a sunny afternoon": "both", "a clear-sky harbour with a steamship": "both", "a desert of flat yellow sand and a tiny plane": "both", "a busy cobbled European street in neat colour": "both", "Paris fashion week backstage Palais Royal": "both", "empty runway post-show dust settling": "outdoor", "Milan Brera showroom white space": "both", "studio white cyc wall full-length": "indoor", "New York garment district loft": "both", "Lagos Lagos Fashion Week backstage": "both", "Copenhagen show space industrial": "both", "Berlin show space former power plant": "both", "Shanghai former factory show space": "indoor", "Brooklyn Navy Yard show space": "outdoor", "BFI Southbank show London": "both", "Barbican Centre show London": "both", "Roundhouse show London": "both", "Birmingham Custard Factory show": "indoor", "Manchester Victoria Warehouse show": "indoor", "Glasgow SWG3 show": "both", "Lisbon LX Factory show": "indoor", "Barcelona Palo Alto show": "both", "London Somerset House courtyard show": "outdoor", "Palais de Tokyo Paris show": "both", "Grand Palais Paris interior nave": "indoor", "Louvre Cour Carrée show Paris": "both", "Guggenheim rotunda show New York": "both", "Whitney Biennial adjacent show": "both", "MoMA garden show New York": "outdoor", "Tate Modern Bankside show London": "both", "V&A Cromwell Road steps London": "outdoor", "Natural History Museum London show": "both", "Edinburgh Dovecot Studios show": "indoor", "Dublin National Museum show": "both", "Seoul DDP show exterior": "outdoor", "Tokyo Rainbow Bridge show exterior": "outdoor", "Champs-Elysées midnight show": "both", "Eiffel Tower platform show Paris": "both", "Versailles garden show Paris": "outdoor", "Uffizi Piazzale Michelangelo show Florence": "both", "Colosseum exterior show Rome": "outdoor", "Hudson Yards public show New York": "outdoor", "Met Stairs show New York": "both", "BAFTA 195 Piccadilly show London": "both", "Selfridges rooftop show London": "outdoor", "Fashion East venue London": "both", "Goldsmiths show London": "both", "Central Saint Martins BA show": "both", "RCA show London": "both", "LCF MA show London": "both", "seamless white paper backdrop studio infinity curve": "indoor", "seamless black paper backdrop studio infinity curve": "indoor", "seamless mid-grey paper backdrop studio": "indoor", "seamless cream paper backdrop studio": "indoor", "seamless pale blush paper backdrop studio": "indoor", "seamless forest green paper backdrop studio": "indoor", "seamless dusty blue paper backdrop studio": "indoor", "seamless burgundy paper backdrop studio": "indoor", "bare off-white plaster studio wall textured": "indoor", "raw concrete studio wall exposed aggregate": "indoor", "painted brick interior studio wall white": "indoor", "dark painted studio wall charcoal matte": "indoor", "hand-painted grey muslin backdrop studio": "indoor", "hand-painted white-to-dark graduated muslin studio": "indoor", "cream linen textured backdrop studio": "indoor", "dark velvet fabric backdrop studio deep black": "indoor", "raw canvas unpainted backdrop studio neutral": "indoor", "draped silk fabric backdrop studio ivory": "indoor", "torn edge paper backdrop studio textured white": "indoor", "layered fabric draped backdrop studio improvised dark": "indoor", "white painted studio floor with white backdrop seamless": "indoor", "black painted studio floor with black backdrop seamless": "indoor", "light wood studio floor with white backdrop": "indoor", "dark wood studio floor with dark backdrop": "indoor", "white studio floor posing platform raised": "indoor", "plain wooden stool studio white backdrop": "indoor", "director's chair canvas studio grey backdrop": "indoor", "mid-century posing chair studio neutral backdrop": "indoor", "chaise longue upholstered studio white backdrop": "indoor", "chaise longue upholstered studio dark backdrop": "indoor", "a white studio at floor level": "indoor", "minimal white cube set studio": "indoor", "minimal black plinth set studio": "indoor", "clear perspex block prop studio white backdrop": "indoor", "seamless silver reflective backdrop studio": "indoor", "seamless gold reflective backdrop studio warm": "indoor", "frosted perspex panel backlit studio white glow": "indoor", "coloured gel background studio deep blue": "indoor", "coloured gel background studio deep red": "indoor", "split gel backdrop in hot pink and electric blue": "indoor", "saturated yellow backdrop with a hard graphic shadow": "indoor", "rainbow gel wash across a white cyc": "indoor", "green and magenta gel crossfire on a dark set": "indoor", "a 1970s living room set with shag carpet and a lava lamp": "indoor", "a retro diner booth built on the studio floor": "indoor", "a striped circus-tent set with a single spotlight": "indoor", "a hall of draped red velvet curtains": "indoor", "a pastel inflatable set of giant soft shapes": "indoor", "a wall of stacked vintage televisions flickering": "indoor", "a faux-marble staircase set with a gold balustrade": "indoor", "a black set with a confetti cannon mid-burst": "indoor", "a white cyc with a wind machine and flowing fabric": "indoor", "a haze-filled black set cut by a single beam of light": "indoor", "a set drenched in a curtain of falling droplets": "indoor", "a coloured powder cloud against a clean backdrop": "indoor", "a bubble machine filling a pastel set": "indoor", "a hanging foil curtain shimmering": "indoor", "studio wall mirror full length floor to ceiling": "indoor", "a mirrored room reflecting them endlessly": "indoor", "a Hollywood glamour set with a velvet sofa and champagne": "indoor", "a boudoir set with lace curtains and a vanity mirror": "indoor", "a black-and-white checkerboard floor with a single chair": "indoor", "a wall of glowing neon tubes in solid colour": "indoor", "daguerreotype studio 1850s painted backdrop column": "indoor", "early photography studio plate camera 1850s": "indoor", "Victorian parlour formal sitting 1860s": "both", "Victorian conservatory glass light 1860s": "both", "cyanotype portrait early experimental": "both", "Victorian photographer studio painted garden backdrop": "indoor", "Victorian cabinet card studio velvet chair": "indoor", "Victorian studio painted landscape backdrop": "indoor", "Edwardian seaside portrait studio pier": "indoor", "Edwardian country house drawing room formal": "indoor", "Edwardian portrait studio electric light early": "indoor", "sepia toned portrait formal studio": "indoor", "1920s glamour portrait studio dramatic light": "indoor", "1930s Hollywood studio portrait backdrop": "indoor", "1920s art deco portrait studio": "indoor", "1930s press photograph studio flash": "indoor", "1930s documentary press photograph street": "outdoor", "1940s studio portrait wartime formal": "indoor", "1940s press photo studio flash powder": "indoor", "1940s railway platform homecoming platform station": "both", "1940s family portrait studio Sunday best": "indoor", "large format studio portrait 1940s sharp": "indoor", "black and white film portrait studio grain": "indoor", "1950s colour portrait studio Kodachrome": "indoor", "1950s suburban garden snapshot summer": "outdoor", "1950s school portrait individual backdrop": "indoor", "1950s department store portrait studio": "indoor", "1950s news agency portrait flash": "both", "medium format portrait studio sharp": "indoor", "1960s portrait studio soft focus colour": "indoor", "1960s snapshot garden party Kodak": "outdoor", "1960s photobooth strip four frames": "both", "1960s news photograph street candid": "outdoor", "1960s photojournalism candid street": "outdoor", "colour slide transparency 1960s portrait": "both", "1970s Polaroid instant kitchen casual": "indoor", "1970s family portrait velvet studio backdrop": "indoor", "1970s snapshot holiday beach Kodak": "outdoor", "1970s school photograph class outdoor": "indoor", "1970s documentary portrait natural light": "both", "instant Polaroid border white portrait": "both", "1980s portrait studio laser background": "indoor", "1980s snapshot disposable camera party": "both", "1980s passport photograph strip booth": "both", "1980s wedding portrait formal studio": "indoor", "35mm film grain portrait casual snapshot": "both", "1990s disposable camera snapshot casual": "both", "1990s portrait studio soft focus": "indoor", "1990s photobooth mall strip": "both", "1990s school portrait blue gradient backdrop": "indoor", "early 2000s digital camera party low resolution": "both", "2000s photo print kiosk portrait": "both", "2000s candid phone photograph first generation": "both", "2010s instagram square portrait early": "outdoor", "roller disco rink under a mirror ball": "both", "1970s disco floor lit from below": "both", "roller rink snack bar with checkerboard tiles": "indoor", "skate shop wall of neon wheels and posters": "indoor", "retro bowling alley with glowing scoreboards": "outdoor", "1970s conversation pit lounge with shag carpet": "indoor", "velvet rope entrance of a glittering nightclub": "indoor", "neon arcade lined with glowing cabinets": "both", "80s shopping mall fountain with potted palms": "indoor", "mall food court under skylights": "outdoor", "record and cassette shop with walls of tapes": "indoor", "video rental store aisle of VHS covers": "indoor", "photo booth at the mall entrance": "indoor", "mini-golf course with neon obstacles": "both", "drive-in movie lot with a giant screen": "both", "1950s diner booth with a jukebox": "indoor", "convertible parked under a neon motel sign": "outdoor", "sock hop gym with streamers": "indoor", "malt shop counter with striped awnings": "indoor", "tailfin car on an empty desert road": "outdoor", "vintage gas pump forecourt at sunset": "both", "90s sitcom-style living room with a plaid couch": "indoor", "teen bedroom plastered with posters": "indoor", "slumber party in a fairy-lit bedroom": "indoor", "stairwell covered in rave flyers": "both", "internet cafe with chunky monitors": "indoor", "Y2K mall escalator under glitter lights": "both", "skate park with 90s graffiti": "outdoor", "swinging-sixties London street with a phone box": "outdoor", "mod scooter rally on a seafront": "outdoor", "go-go club with a checkerboard floor": "indoor", "psychedelic poster-covered flat": "both", "record shop listening booth": "indoor", "Carnaby-style boutique with mini-skirts": "both", "hippie van parked in a flower field": "outdoor", "atomic-age living room with a starburst clock": "indoor", "retro-futurist diner with chrome and neon": "both", "world's fair pavilion with a silver rocket": "both", "showroom of glowing television sets": "indoor", "suburban lawn party with a transistor radio": "both", "vintage airport lounge with tulip chairs": "indoor", "a 1969 mission control room of glowing consoles and cigarette smoke": "indoor", "a flight control floor at the moment of success": "both", "a control room doorway lit by the big screen's glow": "indoor", "a grey cratered lunar plain under a black sky": "outdoor", "a lander's leg and long shadows on grey dust": "both", "a ridge of grey dust with a small planted flag": "outdoor", "a cramped space station module crowded with cables": "indoor", "a module wall of laptops and floating tools": "indoor", "a sleeping nook of bags clipped to the wall": "indoor", "a pre-launch suit-up room with white suits on racks": "indoor", "a gantry walkway to a towering rocket at dawn": "outdoor", "a crew van beside the launch pad in pale light": "outdoor", "a station cupola window with Earth glowing blue below": "both", "a dome of windows over the curve of the planet": "both", "a porthole at sunrise over a vast ocean": "outdoor", "a 1960s canteen of formica tables and trays": "indoor", "a suburban backyard barbecue near the space centre": "outdoor", "a motel pool near the launch site at dusk": "both", "a huge training pool holding a submerged station mock-up": "indoor", "a centrifuge room with a giant spinning arm": "indoor", "a simulator cabin of switches and dials": "indoor", "a windswept Soviet launch site on the steppe": "outdoor", "a cosmonaut dressing room of heavy orange suits": "indoor", "a steppe railway with a rocket rolling out at dawn": "outdoor", "an orange capsule bobbing in a calm ocean": "outdoor", "a navy recovery ship deck at sunrise": "outdoor", "a helicopter pad above a blue sea": "outdoor", "a sleek white capsule interior with a huge window": "indoor", "a launch viewing lounge of glass and screens": "indoor", "a desert spaceport hangar at dawn": "indoor", "room floating in open sky above clouds": "both", "staircase descending into ocean depth": "both", "bed floating in dark space": "both", "moon on ground everyone else ignores": "both", "a window in an underground ceiling with the sun shining through": "both", "a horizon so close you can walk up to it": "both", "sky below feet walking on clouds solid": "both", "a sky with two moons of different sizes": "both", "corridor of infinite identical doors": "both", "library with books falling upward slowly": "both", "kitchen with ocean instead of floor": "both", "office with desert instead of carpet": "both", "train arriving through bedroom wall": "both", "telephone booth inside out ringing": "both", "a spiral staircase that goes up and down at once": "both", "window looking at same room from inside": "both", "door knob too large to turn reasonable": "both", "forest growing on ceiling roots up": "both", "a field of house-sized flowers": "both", "door in middle of open field nowhere": "both", "a wedding beneath the water, everyone somehow dry": "both", "eye looking back from pond surface": "both", "a tree growing sideways, defying gravity": "both", "rain falling upward": "both", "snow falling in one spot only precision": "both", "an enormous clock face you can walk on": "both", "mirror room reflecting into infinity": "both", "a painting you can step into": "both", "shadows that fall in the wrong direction": "both", "melting clocks all showing different times": "both", "a crowd all moving in one direction": "both", "two of the same place at the same time": "both", "echo of selves visible slight delay": "both", "objects frozen mid-fall": "both", "a full-size chessboard landscape": "both", "city inverted above head walking": "both", "mouth of cave that is a face enormous": "both", "hands visible not the body they belong": "both", "animals behaving like people": "both", "architecture bending around you": "both", "punk DIY basement show crowd pressed against a tiny stage": "indoor", "punk gig mosh pit crowd surfers hands in the air": "indoor", "squat house gig graffiti walls mattress on the floor": "indoor", "free party warehouse rave strobe lasers packed dance floor": "indoor", "field rave at sunrise speaker stack dancers in silhouette": "outdoor", "railway arch rave smoke machine green lasers": "both", "huge mural wall mid-paint scaffolding and spray cans below": "outdoor", "alley wheatpaste posters peeling in layers at night": "outdoor", "graffiti hall of fame wall colourful legal wall": "outdoor", "grrrl punk gig tiny venue crowd singing along sweaty": "indoor", "zine fair folding tables tote bags colourful": "indoor", "photocopier shop at 2am copying flyers": "indoor", "record fair hall crates stacked wall to wall": "indoor", "basement record shop crates floor to ceiling gig posters": "indoor", "flea market vinyl stall morning crates in the sun": "outdoor", "street cipher circle crowd ring boombox night": "outdoor", "cardboard breakdance floor park jam crowd ring": "outdoor", "90s block party fire hydrant sprinkler summer": "outdoor", "lowrider car meet car park night chrome and candy paint": "outdoor", "boulevard cruising lowriders slow at sunset": "outdoor", "hydraulics hop contest crowd cheering": "outdoor", "goth club fog machine dance floor candelabras": "indoor", "a goth picnic among old stone ruins at dusk": "outdoor", "dark fashion shop corset rack velvet curtains": "indoor", "seafront promenade scooters lined up mod rally": "outdoor", "ska club checkerboard floor skanking crowd": "indoor", "scooter rally campsite Union Jack sunset": "outdoor", "tattoo convention hall booths buzzing machines": "indoor", "tattoo studio flash walls neon sign buzzing": "indoor", "tattoo chair mid-session artist leaning in": "indoor", "roller derby bout track jammers pack blur crowd": "indoor", "roller rink disco ball neon retro": "indoor", "roller derby locker room helmets pads and tape": "indoor", "concrete skate bowl DIY under a bridge covered in graffiti": "outdoor", "street skate spot handrail and stairs at dusk": "outdoor", "skate park pool coping floodlit night": "outdoor", "towering speaker stack sound system carnival street bass": "outdoor", "pirate radio rooftop aerial city night": "outdoor", "dub dance basement sound system dripping ceiling": "indoor", "rooftop leap gap between buildings city sunrise": "outdoor", "concrete steps urban parkour spot at night": "outdoor", "construction site scaffold climb at dusk": "outdoor", "backyard wrestling ring in a car park makeshift ropes crowd": "outdoor", "lucha libre arena masks ring crowd roaring": "indoor", "basement wrestling ring plastic chairs fairy lights": "indoor", "tiled underpass busker crowd echoing walls": "both", "busy pedestrian street busking crowd hat on the ground": "outdoor", "open air market street band improvised dance": "outdoor", "after-hours queer bar glitter disco ball packed floor": "indoor", "drag show stage glitter curtain audience roaring": "indoor", "bar back door smoking area rainbow neon sign": "outdoor", "northern soul all-nighter ballroom talc on the floor": "indoor", "1970s northern soul hall spin and drop dancers": "indoor", "soul club basement wooden dance floor sweat": "indoor", "rockabilly dance hall jive floor bunting": "indoor", "greaser car meet neon diner forecourt": "outdoor", "vintage car show pomade and flames paintwork": "outdoor", "ballroom competition runway judges panel glitter spotlight": "indoor", "queer ballroom house category walk packed audience": "indoor", "backstage ballroom dressing room mirrors sequins": "indoor", "a vast cave glowing electric blue": "both", "a luminous sea bay glowing at night": "outdoor", "a crystal cave of giant glittering geodes": "both", "a Victorian camp under strange towering trees": "outdoor", "a canvas tent lit by lantern beside a vast skeleton": "indoor", "a map table at the edge of the known world": "both", "a sunken city of coral-covered columns": "both", "a deep sea vent field of glowing creatures": "outdoor", "a flooded cave of impossible blue darkness": "both", "a jungle clearing with a giant footprint filling with water": "outdoor", "a canopy hung with an enormous woven nest": "outdoor", "a riverbank scattered with giant eggshell": "outdoor", "a jungle temple strangled by roots and vines": "outdoor", "a cloud-forest city of terraces in mist": "outdoor", "a library cave of ancient books and dripping water": "indoor", "a chain of floating rock islands above the clouds": "outdoor", "a sky island with waterfalls pouring into nothing": "outdoor", "a rope bridge between drifting rocks": "outdoor", "a waterfall pouring upward into the sky": "outdoor", "a huge door carved into a cliff of ancient stone": "outdoor", "a vertical forest hanging from a cliff": "outdoor", "a volcano crater glowing with rivers of lava": "outdoor", "a glacier cave of blue ice and cracking sounds": "outdoor", "a thermal pool of steaming turquoise water": "both", "a polar ice shelf under swirling green light": "outdoor", "a high mountain ridge above the clouds": "outdoor", "a white-out camp of tents half-buried in snow": "indoor", "an immense cavern with a tiny glowing city far below": "both", "a cave wall of animated ancient paintings": "both", "an underground ocean under a roof of stalactites": "outdoor", "a 1950s laboratory glowing neon green": "indoor", "a mad scientist's laboratory of bubbling tubes": "indoor", "an underground bunker lit by red emergency lights": "indoor", "a crumbling mansion at night": "outdoor", "a vintage observatory dome at night": "indoor", "a clock tower in a night storm": "both", "basement stairs lit by a single bulb": "indoor", "a 1950s suburban basement den at night": "indoor", "a flickering corridor of an abandoned space station": "indoor", "an alien landscape under a painted sky": "outdoor", "a retro B-movie spaceship control room": "both", "a retro rocket on its launch pad": "outdoor", "the blinking command deck of a retro alien mothership": "indoor", "a smoking crater around a crashed UFO": "both", "a restricted desert test site with warning signs": "outdoor", "research station arctic storm outside": "indoor", "a radio tower blinking red at night": "both", "suburban house at night exterior one light on": "outdoor", "a 1950s American street at night, something approaching": "both", "a deserted small-town main street at night": "both", "a trailer park at night with a single porch light": "outdoor", "an isolated rural gas station at night": "outdoor", "a 1960s diner glowing under fluorescent light": "indoor", "motel room at night single lamp": "both", "a roadside motel under a neon sign at night": "both", "bowling alley at night empty": "indoor", "bowling alley night creature in shadows 1950s": "both", "a high-school gym on prom night, a monster gate-crashing": "indoor", "school corridor at night lockers": "indoor", "drive-in movie screen at night": "outdoor", "drive-in car park night": "both", "a fog-covered graveyard lit by torches": "outdoor", "a dark forest lit by torches": "both", "swamp at night fog mist": "outdoor", "a foggy cave entrance at night": "outdoor", "corn field at night path through": "outdoor", "a forest clearing strung with a giant glittering spider web": "indoor", "a carnival haunted house entrance": "both", "a neon Ferris wheel at a night carnival": "outdoor", "a funfair ghost train entrance at night": "both", "a theatre balcony under a single spotlight": "indoor", "a factory at night lit by a green emergency exit sign": "both", "power plant cooling towers at night": "outdoor", "a floodlit quarry at night": "outdoor", "a warehouse district at night under one lamp": "indoor", "rooftop at night city glow below": "outdoor", "a laboratory corridor under flashing red alarms": "indoor", "a rural highway at night, headlights approaching": "outdoor", "beach at night bonfirelight": "outdoor", "pier at night fog horn": "outdoor", "a lighthouse beam cutting through night fog": "outdoor", "an old mill at night": "both", "church at night single candle interior": "indoor", "a cramped submarine interior in red light": "indoor", "a marble palace on Mount Olympus above the clouds": "both", "a golden banquet hall of the gods, laurel and wine": "indoor", "a sunlit amphitheatre carved into a hillside": "indoor", "a temple of white columns at the edge of the sea": "outdoor", "a laurel-lined chariot road in the sky": "outdoor", "an olive grove at dawn with a glowing oracle": "both", "a great hall of Valhalla with a roaring fire": "indoor", "the rainbow bridge Bifrost over the clouds": "outdoor", "a longship cutting through a golden sea": "outdoor", "a frozen fjord under a glowing aurora": "both", "a mead hall with carved pillars and feasting": "indoor", "a mountain peak crowned with a shining runestone": "outdoor", "Camelot's great hall with a round table": "indoor", "an enchanted forest clearing with a sword in a stone": "outdoor", "a castle tower at sunset, banners flying": "both", "a jousting field with colourful pavilions": "outdoor", "a misty lake with a hand holding a sword": "outdoor", "a fairy-lit orchard of Avalon": "outdoor", "a golden temple of the sun on the Nile at dawn": "both", "a desert palace of lanterns and silk": "outdoor", "a garden of fountains and jewel-coloured tiles": "outdoor", "a mountain monastery above a sea of clouds": "outdoor", "a pagoda palace of red lacquer and gold": "both", "a lotus lake before a glowing shrine": "outdoor", "a stepped sun temple of gold and jade at sunrise": "both", "a jungle citadel crowned with feathers": "both", "a Celtic hill fort under a rainbow": "both", "a stone circle alive with fireflies": "both", "a faerie mound glowing from within": "both", "a sea cave of mermaids and pearls": "outdoor", "the back of a great dragon above the clouds": "both", "a mountain of glittering treasure": "outdoor", "a floating island of waterfalls": "outdoor", "the gates of a city in the sky": "outdoor", "a moonlit crown of cloud with a phoenix nest": "both", "a rainbow-lit cave of crystals": "both", "a beanstalk spiralling into the clouds toward a castle": "both", "a giant's table with an enormous fork and a candle tall as a tower": "both", "a cloud village of rope bridges and floating lanterns": "outdoor", "a hot-air balloon basket drifting through a golden sunrise": "both", "a clifftop of enormous pumpkins and giant sunflowers": "outdoor", "a staircase made of giant stacked books": "both", "a goblin market of glowing jars and hanging lanterns": "outdoor", "a witch's kitchen with bubbling cauldrons and flying brooms": "indoor", "a crooked potion shop with shelves of sparkling bottles": "indoor", "a midnight library of floating books": "indoor", "a mirror maze that bends light into rainbows": "both", "a lantern-lit bazaar of enchanted trinkets": "both", "a dragon's cave of glittering treasure and curls of smoke": "both", "a castle courtyard with a banner storm and cheering crowds": "outdoor", "a drawbridge as a great shadow passes overhead": "outdoor", "a mountain pass with an ancient stone dragon statue": "outdoor", "a jousting field of thundering hooves and flags": "outdoor", "a tower top with the dragon circling in a fiery sunset": "both", "a pirate ship deck in a gale of spray and sails": "both", "a flying ship sailing above a sea of clouds": "outdoor", "a mermaid lagoon with glowing shells and coral towers": "both", "a lighthouse on a storm-lashed rock beaming across the waves": "both", "a treasure island beach with a map-marked X": "outdoor", "a cave of glowing crystals beneath the waves": "both", "an ice palace of glittering towers and snow-blown banners": "both", "a snowy forest with a runaway sleigh and a lantern": "outdoor", "a frozen lake rink of mirrored light": "outdoor", "a polar night of dancing aurora over a village": "outdoor", "a snow-laden bridge beside a waterfall frozen midair": "outdoor", "a snow cave of glowing ice": "both", "a candle-lit ballroom with a thousand floating lights": "indoor", "a turret room of books and a spiral stair": "indoor", "a banquet hall of golden goblets and living candelabra": "indoor", "a rose-covered balcony above a misty valley": "outdoor", "a clock-tower with giant spinning gears": "both", "a secret garden door in a high wall": "outdoor", "candlelit restaurant table for two red roses": "indoor", "restaurant window table rain outside candlelight": "indoor", "restaurant bar waiting evening dressed up": "indoor", "a small neighbourhood restaurant on an intimate evening": "indoor", "table for two empty setting waiting": "both", "a restaurant doorway in the evening, guests arriving dressed up": "indoor", "a rooftop restaurant with a city view in the evening": "indoor", "an intimate corner of a wine bar in the evening": "both", "a Paris bridge hung with love padlocks, the city glowing beyond": "outdoor", "a bridge with city lights reflected in the water below": "outdoor", "a harbour in the evening, lights reflected in the water": "outdoor", "an apartment balcony above the city lights": "both", "a cinema queue on a cold evening": "both", "a simple home dining table lit by candles": "indoor", "a home sofa in the evening with candles and wine": "indoor", "a home kitchen in the evening, dinner in progress": "indoor", "a dining room set for a special occasion with candles": "indoor", "a hotel room strewn with rose petals and champagne": "indoor", "a table with a valentine card and envelope in the morning light": "both", "a kitchen table with heart-shaped pancakes at breakfast": "indoor", "bedroom morning light flowers on bedside": "indoor", "a letterbox with a valentine card poking out, found in the morning": "both", "a writing desk under a lamp, a valentine card half written": "both", "a doorstep with a bouquet of red roses delivered in the evening": "outdoor", "a doorstep in the evening, flowers in hand": "outdoor", "a florist's shop in the morning, buckets of red roses": "both", "a flower market in the morning, heaps of red roses": "outdoor", "a park bench on a crisp winter afternoon": "outdoor", "park winter afternoon hand in hand": "outdoor", "a café window seat on a rainy afternoon": "indoor", "a spring garden in bloom in the morning sunlight": "outdoor", "a garden path lined with spring flowers": "outdoor", "a garden gate on a spring morning": "outdoor", "porch steps with spring flowers on a morning": "outdoor", "a park in spring, flowers blooming in the afternoon": "outdoor", "a garden bench among spring flowers": "outdoor", "a garden table laid for a spring lunch": "outdoor", "a home garden at golden hour in spring": "indoor", "a conservatory full of morning light and spring flowers": "both", "a bedroom with a breakfast tray and flowers in the morning": "indoor", "a kitchen table with a bouquet on a Sunday morning": "indoor", "a front door with flowers delivered in the morning": "outdoor", "a kitchen with flowers in a vase in the morning light": "indoor", "a bedroom in the morning light with flowers at the bedside": "indoor", "sunday morning light through window flowers": "both", "a dining table set for a Sunday spring lunch": "both", "a restaurant on a spring Sunday afternoon": "indoor", "café sunday morning flowers on table": "indoor", "a living room in the spring afternoon light with flowers": "indoor", "a florist's shop in the morning, buckets of spring flowers": "both", "fireworks over city harbour night": "outdoor", "a rooftop with fireworks over the city at night": "outdoor", "a park crowd under fireworks at night": "indoor", "a lake with fireworks reflected at night": "outdoor", "a lake dock under fireworks at night": "outdoor", "a bridge with fireworks over the city": "outdoor", "pier end fireworks over water night": "outdoor", "a small-town parade down Main Street": "outdoor", "a small-town Main Street hung with flags and bunting": "outdoor", "a small-town bandstand in the afternoon": "both", "small-town church steps in the afternoon": "indoor", "a park full of flags in the afternoon": "outdoor", "a backyard barbecue hung with flag bunting": "both", "a suburban porch with a flag in the evening": "outdoor", "a suburban backyard pool in the afternoon": "both", "a small-town baseball field in the afternoon": "outdoor", "beach bonfire fourth of july night": "outdoor", "fairground fourth of july afternoon": "both", "a carnival midway on the Fourth in the afternoon": "outdoor", "a beach at sunset with flags flying": "outdoor", "the Zócalo in Mexico City on Independence night": "both", "a town plaza under fireworks on Independence night": "outdoor", "a cathedral facade lit green, white and red": "both", "a colonial town square under fireworks": "outdoor", "a cathedral ringing its bells on Independence night": "both", "a provincial plaza de armas in the evening": "outdoor", "a charro arena where escaramuza riders gallop": "both", "a traditional charreada arena in the afternoon": "both", "a market of stalls on Independence Day": "both", "traditional feast table day of independence": "both", "market stalls full of Mexican crafts": "outdoor", "a traditional kitchen preparing the Independence feast": "indoor", "a town square with a mariachi band in the evening": "outdoor", "a plaza with a folk dance performance": "outdoor", "a parade in traditional dress along the main street": "outdoor", "a plaza full of waving Mexican flags": "outdoor", "a colonial hacienda courtyard in the evening": "both", "a small village plaza on Independence morning": "outdoor", "a colonial archway hung with green, white and red bunting": "both", "a mountain village celebrating Independence in the afternoon": "both", "a steamy kitchen on Thanksgiving morning": "indoor", "a kitchen table with morning coffee, Thanksgiving preparations under way": "indoor", "a supermarket on Thanksgiving eve, a last-minute shop": "both", "an autumn farm stand heaped with harvest": "outdoor", "kitchen sink washing up thanksgiving evening": "indoor", "a Thanksgiving table laden with harvest decorations": "both", "a dining room with the Thanksgiving table set": "indoor", "a dining table with the places set, waiting for guests": "both", "a dining room with candles on Thanksgiving evening": "indoor", "living room after dinner thanksgiving evening": "indoor", "a front porch with golden autumn leaves": "outdoor", "a front door with an autumn wreath": "outdoor", "a backyard on Thanksgiving afternoon, a football game under way": "both", "an autumn park path on Thanksgiving afternoon": "outdoor", "backyard bonfire after thanksgiving evening": "both", "a quiet neighbourhood street on Thanksgiving morning": "both", "a city parade crowd on Thanksgiving morning": "outdoor", "a small-town Thanksgiving parade": "outdoor", "an airport arrivals hall, a Thanksgiving reunion": "both", "a family living room with the football on, Thanksgiving afternoon": "indoor", "a porch lined with glowing carved pumpkins at night": "outdoor", "a suburban street full of trick-or-treaters at night": "outdoor", "porch steps lined with carved pumpkins in the evening": "outdoor", "a front door draped in cobwebs at night": "outdoor", "a street closed to cars for trick-or-treating": "outdoor", "a porch lit only by jack-o'-lanterns": "outdoor", "a decorated haunted house at night": "outdoor", "a Halloween-decorated cemetery under the moon": "outdoor", "a graveyard wreathed in fog-machine mist": "both", "a hayride field at night, lanterns swinging": "outdoor", "a corn maze lit by torches at night": "outdoor", "a foggy street glowing orange on Halloween night": "outdoor", "a field bonfire on Halloween night": "outdoor", "a crowded Halloween costume party": "indoor", "a night parade of Halloween costumes": "outdoor", "an apple-bobbing tub at a Halloween party": "indoor", "a Halloween disco full of costumes": "both", "a daytime school Halloween parade": "indoor", "an orange-lit Halloween market at night": "outdoor", "a Halloween funfair glowing orange at night": "outdoor", "a Day of the Dead altar with marigolds, candles and photographs": "both", "a home altar with photographs, candles and marigolds": "indoor", "a community altar of photographs and flowers": "both", "a home ofrenda set with photographs of loved ones": "indoor", "a town plaza with a community altar": "outdoor", "a colonial church decorated with marigolds at night": "indoor", "a marigold path lit by candles in a night procession": "outdoor", "a decorated grave glowing with marigolds and candles": "outdoor", "a cemetery glowing with thousands of candles and marigolds": "outdoor", "a family gathering by candlelight": "outdoor", "a path of marigold petals lined with candles": "outdoor", "a Day of the Dead street parade in costume at night": "outdoor", "an elaborate calavera parade float in the street at night": "indoor", "a candlelit street procession in elaborate costumes": "indoor", "a Day of the Dead performance in the plaza": "outdoor", "a traditional dance in the plaza": "outdoor", "a market of stalls heaped with marigolds": "outdoor", "a market of Day of the Dead crafts": "both", "a workshop table of sugar skulls being decorated": "indoor", "a workshop making paper marigolds": "indoor", "a warm room lit by Christmas tree lights at night": "indoor", "a fireplace hung with stockings on Christmas Eve": "indoor", "a living room on Christmas morning, wrapping paper everywhere": "indoor", "a bedroom at first light on Christmas morning": "indoor", "a snowy house outlined in Christmas lights": "outdoor", "a snowy town street strung with Christmas lights": "outdoor", "a shop window glowing with Christmas lights in the snow": "outdoor", "a quiet snowy landscape on Christmas Day": "outdoor", "a Christmas tree farm in the snow, choosing a tree": "outdoor", "a Christmas market stall with mulled wine and twinkling lights": "outdoor", "a night of carol singing by lantern light": "outdoor", "an outdoor Christmas fair of lit stalls": "outdoor", "a candlelit church on Christmas Eve": "indoor", "a candlelit chapel on Christmas Eve": "indoor", "a warm pub with a fire on Christmas Eve": "indoor", "a steamy kitchen on Christmas morning": "indoor", "a formal Christmas table set with candles": "both", "a Christmas dinner table full of family": "both", "a train station at Christmas, a joyful reunion": "outdoor", "an airport arrivals hall at Christmas, a reunion": "outdoor", "a rooftop with a city view as the midnight countdown begins": "outdoor", "a rooftop gathering under the city glow at midnight": "outdoor", "a penthouse with fireworks beyond the glass at the midnight toast": "outdoor", "a bridge with fireworks reflected in the river at midnight": "outdoor", "a harbour with fireworks reflected in the water at midnight": "outdoor", "a ballroom counting down to midnight with champagne": "indoor", "a house party counting down to midnight": "indoor", "a pub crowd at the stroke of midnight": "indoor", "a formal hotel bar at midnight on New Year's Eve": "indoor", "a theatre performance reaching midnight on New Year's Eve": "indoor", "a glamorous casino counting down to midnight": "indoor", "a restaurant toasting midnight with champagne": "indoor", "a packed city square counting down to midnight": "outdoor", "a city street crowded with fireworks at midnight": "outdoor", "a public square beneath a giant countdown clock": "indoor", "a city park crowded for midnight fireworks": "outdoor", "a beach bonfire at midnight on New Year's Eve": "outdoor", "a quiet home at midnight with champagne": "indoor", "a cold riverside with fireworks at midnight": "outdoor", "a quiet New Year's morning at dawn, confetti still on the ground": "both", "a home glowing with Diwali lights and lanterns in the evening": "indoor", "a home prayer room lit with candles": "indoor", "a drawing room decorated for Diwali": "indoor", "a Diwali table of offerings": "both", "a warm family home gathered for Diwali": "indoor", "a community hall strung with Diwali lights": "both", "a doorstep of lit diyas and rangoli at night": "outdoor", "a doorstep with a freshly made rangoli in the morning": "outdoor", "a street rangoli competition in the morning": "outdoor", "balcony diyas lit city lights below diwali": "both", "market diwali sweets and lights shopping": "both", "a sweet shop piled with Diwali treats": "both", "a Diwali lights market in the evening": "both", "a Diwali fair glittering with lights in the evening": "both", "a rooftop with Diwali fireworks over the city": "outdoor", "a park crowded for Diwali fireworks": "outdoor", "rooftop diyas city spread below diwali": "outdoor", "a night sky filling with lanterns for Diwali": "both", "a street procession under Diwali lights": "outdoor", "a temple glowing with Diwali lights": "both", "a street hung with red and gold lanterns at night": "outdoor", "a lantern festival street at night": "outdoor", "a night market under New Year lanterns": "outdoor", "a New Year fair of lit stalls in the evening": "both", "a Chinatown street under red lanterns at night": "outdoor", "a lion dance in the street on New Year morning": "outdoor", "a Chinatown parade with dragon and lion dances": "outdoor", "a community hall decked out for New Year": "indoor", "a family reunion dinner table on New Year's Eve": "both", "a family home decorated in red and gold": "indoor", "a family table making dumplings on New Year's Eve": "both", "a restaurant laid out for a family New Year dinner": "indoor", "a family home counting down to the New Year": "indoor", "a family home where red envelopes are given": "both", "a temple courtyard curling with incense on New Year morning": "both", "a temple fair on New Year morning": "outdoor", "a market stacked with red New Year decorations": "both", "a flower market buying blossoms for the New Year": "outdoor", "a Chinatown street under midnight fireworks": "outdoor", "a harbour lit by New Year fireworks at midnight": "outdoor", "a Holi celebration in a cloud of pink and orange powder": "both", "a colour run finish line under a rainbow arch": "both", "a temple courtyard splashed with coloured powder": "outdoor", "a rooftop with water balloons and powder": "outdoor", "a village square of drums and dancers dusted in colour": "outdoor", "a meadow of rainbow smoke": "outdoor", "a paint-splattered festival gate at sunrise": "both", "a river of floating lanterns at night": "outdoor", "a sky filled with released paper lanterns": "outdoor", "a Hoi An street strung with silk lanterns": "outdoor", "a temple festival glowing with thousands of candles": "both", "a lantern-lit bridge over a still canal": "outdoor", "a night market under red lanterns": "outdoor", "a mountain lake scattered with floating lights": "outdoor", "a Songkran street water fight": "outdoor", "a tomato-splattered street festival": "outdoor", "a mud festival pit with grinning crowds": "both", "a foam party in a stadium of bubbles": "both", "a river tubing festival with colourful floats": "outdoor", "a lakeside jump at a summer festival": "outdoor", "a waterfall pool festival with banners": "outdoor", "a desert festival with giant art installations at sunset": "outdoor", "a field of tents and fairy lights": "indoor", "a main stage with a roaring crowd and confetti cannons": "indoor", "a silent disco under the stars": "both", "a lakeside festival with fire dancers": "outdoor", "a campsite at sunrise with flags": "both", "a glow-in-the-dark forest rave": "outdoor", "a cherry blossom picnic under pink petals": "both", "a tulip field in full bloom": "outdoor", "a lavender field at golden hour": "outdoor", "a flower parade float covered in blooms": "outdoor", "a shrine lane under a blossom canopy": "both", "a mountain meadow of wildflowers with a festival banner": "outdoor", "a sunflower field with a straw-hatted crowd": "outdoor", "a samba parade of feathers and drums": "outdoor", "a dragon dance weaving through a street": "outdoor", "a street parade with giant puppets": "outdoor", "a masked carnival on a Venetian canal": "both", "a street party with sound systems and steel drums": "outdoor", "a beer festival tent with long tables and an oompah band": "indoor", "a second line parade with umbrellas and brass": "outdoor"};

const SHOT_OPTIONS = [
  "extreme close-up faces","tight two-shot","medium two-shot",
  "cowboy shot waist up","full body shot","wide environmental",
  "over-shoulder","low angle heroic","high angle overhead",
  "Dutch angle tilt","silhouette backlit","foreground frame",
  "symmetrical centered","rule of thirds offset","deep focus wide"
];

// ── TENSION TRANSLATIONS ──────────────────────────────────────
// Maps each tension string to a natural-language cinematic phrase

const RATIOS = [
  {label:'9:16 \u2014 Portrait', value:'9:16'},
  {label:'16:9 \u2014 Landscape', value:'16:9'},
  {label:'1:1 \u2014 Square', value:'1:1'},
  {label:'4:5 \u2014 Instagram', value:'4:5'},
  {label:'3:4 \u2014 Classic', value:'3:4'},
  {label:'2:3 \u2014 Print', value:'2:3'},
  {label:'21:9 \u2014 Cinematic', value:'21:9'},
];

const SUBJECTS = [
  {label:'Solo \u2014 1 person', value:'solo', prefix:'solo portrait of the person in the provided image keeping their facial features exactly the same'},
  {label:'Couple \u2014 2 people', value:'couple', prefix:'portrait of the couple in the provided image keeping their facial features exactly the same'},
  {label:'Group \u2014 3 or more', value:'group', prefix:'group portrait of the people in the provided image keeping their facial features exactly the same'},
];

const SOLO_POSES = ["standing tall arms at sides", "looking off into distance", "leaning against wall one shoulder", "seated looking directly at camera", "crouched low looking up", "walking toward camera slow", "back to camera looking over shoulder", "sitting on ground arms wrapped knees", "one hand raised shielding eyes squint", "mid-stride walking candid", "arms crossed confident stance", "hand in hair windswept candid", "looking down contemplative", "standing in profile sharp", "reaching toward camera one hand", "seated side-on looking away", "running toward camera", "head down hands in pockets", "looking up arms wide open", "silhouette standing at edge", "leaning on railing both arms", "crouched examining something ground", "one foot up on surface casual lean", "spinning mid-turn arms out", "hands cupping face close", "seated on steps elbows on knees", "walking away slow half-turn", "jumping mid-air arms out", "standing still crowd moving around", "one hand on wall leaning in"];
const GROUP_POSES = ["group huddled close all looking camera", "laughing together one joke", "walking abreast toward camera", "back to back to back three-wide", "one in front arms wide others behind", "group arms around each other", "all looking in different directions", "one elevated others below", "group running toward camera", "seated circle all facing in", "layered depth one close one far", "group jump mid-air", "one speaking others listening", "hands in middle team stack", "group silhouette against light", "scattered through space candid", "all pointing same direction", "group celebration arms raised", "intimate cluster all close", "one leading others following", "group seated steps descending", "back row standing front row seated", "all mid-laugh candid", "group embrace wrap around", "fanning out from center", "group toast raised together", "walking away as group", "scattered park bench cluster", "group kneeling one standing center", "all looking up together"];

const TENSION_TRANSLATIONS = {
  "found vs. lost": "found in the world and lost in it at the same time",
  "memory vs. forgetting": "memory and the river that takes it",
  "surface vs. depth": "the surface and the depth underneath",
  "tamed vs. feral": "tamed returning to feral at the jungle edge",
  "canopy vs. floor": "canopy light filtering down to the floor",
  "predator vs. prey": "predator and prey breathing the same air",
  "ancient vs. alive": "ancient beyond measure and completely alive",
  "light vs. undergrowth": "light failing at the edge of undergrowth",
  "track vs. trailless": "the track ending where the trailless begins",
  "wet vs. dry": "soaked through in a place that is never dry",
  "loud vs. silent jungle": "the jungle deafening then suddenly completely silent",
  "known vs. uncharted": "the known path giving way to uncharted ground",
  "ruin vs. root": "ruin reclaimed by root",
  "small vs. vast canopy": "human-small under the vast canopy",
  "breathe vs. sweat": "breathing through the sweat",
  "found vs. consumed": "found inside something vast enough to consume",
  "species vs. human": "the species watching the human",
  "river vs. ridge": "the river route against the ridge route",
  "dawn vs. midday heat": "dawn coolness burning away to midday heat",
  "temple vs. tree": "the temple and the tree in equal contest",
  "map vs. moss": "the map irrelevant against the moss",
  "creature vs. stillness": "the creature requiring absolute stillness",
  "enter vs. return": "entering and the long question of returning",
  "ancient vs. present": "ancient stone and the present moment standing inside it",
  "survival vs. surrender": "survival and the quiet temptation to surrender to the sand",
  "lost vs. found": "lost in the vast and then suddenly completely found",
  "before vs. after": "the before and the after with the storm between",
  "seen vs. unseen": "seen by the city and unseen by everyone in it",
  "power vs. fragility": "power that makes everything feel fragile",
  "above vs. below": "above pressing against below",
  "public vs. private": "public pressing against private",
  "staying vs. leaving": "the held moment before staying or leaving",
  "private vs. public height": "private at the top of a very public city",
  "winning vs. losing": "the prize and the walk home without it",
  "applause vs. silence": "applause cracking under the weight of silence",
  "spectacle vs. ordinary": "the waltzer and the man who runs it",
  "real vs. performance": "the person behind the face paint",
  "beautiful vs. ugly": "the thing that is both at once under carnival light",
  "bright vs. dark": "the gap between the lit ride and the field beyond",
  "magical vs. mechanical": "the ride and its engine",
  "season vs. end of season": "the carnival on its last night",
  "last night vs. first night": "the carnival opening and the carnival closing",
  "seen vs. overlooked in the crowd": "the face that nobody clocked",
  "gaudy vs. sublime": "the moment the neon becomes something else",
  "passing vs. permanent": "what passes through and what was here before and will remain",
  "innocent vs. knowing": "the child who believed and the adult who remembers",
  "Rembrandt": "painted in the style of Rembrandt: amber chiaroscuro, glowing faces emerging from deep shadow",
  "Caravaggio": "painted in the style of Caravaggio: tenebrism, one hard light slicing through absolute darkness",
  "Velázquez": "painted in the style of Velázquez: loose atmospheric brushwork, receding court space, warm shadow",
  "Chagall": "painted in the style of Marc Chagall: dreamlike floating lovers, village rooftops, flowers and violins in soft blue, red and green",
  "Vermeer": "painted in the style of Vermeer: soft pearly window light, calm domestic stillness",
  "Rubens": "painted in the style of Rubens: Baroque swirling movement, rich warm flesh tones, stormy golden skies",
  "Van Gogh": "painted in the style of Van Gogh: thick swirling impasto, vivid yellows and blues",
  "Klimt": "painted in the style of Klimt: gold leaf, ornamental patterns, flat decorative surfaces",
  "Picasso": "painted in the style of Picasso: fragmented Cubist planes, faces seen from several angles at once",
  "Matisse": "painted in the style of Matisse: flat bold colour, joyful simplified shapes, pattern on pattern",
  "Modigliani": "painted in the style of Modigliani: elongated necks, almond eyes, warm simplified faces",
  "Gauguin": "painted in the style of Gauguin: flat saturated colour, bold outlines, tropical simplicity",
  "Toulouse-Lautrec": "painted in the style of Toulouse-Lautrec: poster flats, bold sinuous line, Parisian nightlife",
  "Hopper": "painted in the style of Edward Hopper: hard light, quiet isolation, American stillness",
  "Kusama": "painted in the style of Yayoi Kusama: polka dots everywhere, infinity mirror rooms, bold pumpkin motifs, hypnotic repetition",
  "Warhol": "painted in the style of Andy Warhol: silkscreen flat colour, repetition, high-contrast pop",
  "Lichtenstein": "painted in the style of Roy Lichtenstein: Ben-Day dots, thick black outline, primary-colour comic panel",
  "Banksy": "painted in the style of Banksy: black-and-white stencil, street wall, satirical twist",
  "Mucha": "painted in the style of Alphonse Mucha: Art Nouveau poster, flowing hair, floral halo borders",
  "caricature": "drawn as satirical caricature: huge heads, exaggerated features, bold ink line",
  "Monet": "painted in the style of Monet: Impressionist broken colour, dappled light, shimmering water",
  "Frida Kahlo": "painted in the style of Frida Kahlo: Mexican folk surrealism, flowers, flat frontal gaze, symbolic detail",
  "Dalí": "painted in the style of Salvador Dalí: melting forms, hyper-real dreamscape, long shadows on barren plains",
  "Magritte": "painted in the style of Magritte: deadpan surrealism, floating objects, calm sky and bowler hats",
  "Hokusai": "made as a Japanese ukiyo-e woodblock print in the style of Hokusai: flat colour, bold outline, Prussian blue",
  "Basquiat": "painted in the style of Basquiat: raw neo-expressionist scrawl, crowns, skull-like faces, frantic colour",
  "Keith Haring": "painted in the style of Keith Haring: bold black outline figures, radiant lines, dancing pop energy",
  "Tamara de Lempicka": "painted in the style of Tamara de Lempicka: Art Deco glamour, polished metallic curves, cool luxury",
  "Leonardo": "painted in the style of Leonardo da Vinci: soft sfumato, mysterious smiles, hazy blue landscape",
  "Renoir": "painted in the style of Renoir: soft Impressionist glow, dappled light, joyful dances and garden parties",
  "Studio Ghibli": "painted in the style of a Studio Ghibli film: soft watercolour backgrounds, warm wonder, gentle anime faces",
  "Byzantine mosaic": "rendered as a Byzantine gold mosaic: glittering tesserae, flat haloed figures, rich jewel colour",
  "Pre-Raphaelites": "painted in the style of the Pre-Raphaelites: jewel colour, rich detail, dreamy medieval romance",
  "Norman Rockwell": "painted in the style of Norman Rockwell: warm American storytelling illustration, affectionate humour, crisp detail",
  "Hergé": "drawn in the ligne claire style of Hergé: clean even line, flat colour, adventure comic",
  "camera vs. mirror": "performing for the camera or only for the mirror",
  "season vs. off-season": "in season and already moving toward what comes next",
  "front row vs. backstage": "the front row watching what backstage already knows",
  "motion vs. pose": "motion caught and held as pose",
  "haute couture vs. ready-to-wear": "the couture ideal against ready-to-wear reality",
  "collection vs. single look": "the collection distilled into one single look",
  "body vs. silhouette": "the body against the silhouette it makes",
  "moment vs. campaign": "the unrepeatable moment against the manufactured campaign",
  "composed vs. candid": "the gap between who you prepare to be and who you actually are",
  "power vs. vulnerability": "the strength it takes to let someone see you clearly",
  "formal vs. intimate": "the ceremony of being seen giving way to something unguarded",
  "performance vs. presence": "when the act drops and there is only the person",
  "controlled vs. unravelling": "the precise moment composure becomes something more honest",
  "strength vs. tenderness": "force held softly, held back for someone",
  "stillness vs. tension": "the body at rest but the mind at full stretch",
  "classical vs. raw": "the old language of beauty meeting something that refuses to be beautiful on command",
  "eye contact vs. avoidance": "the most intimate thing two people can do, and its refusal",
  "dressed vs. undressed": "what clothes perform and what they protect",
  "public self vs. private self": "the version you put on and the one that slips through",
  "connection vs. isolation": "reaching and not reaching, in the same breath",
  "beauty vs. truth": "the flattering lie versus the accurate fact",
  "formal vs. candid": "the gap between the face prepared for the camera and the one caught without warning",
  "posed vs. caught": "the difference between what was arranged and what happened",
  "public face vs. private moment": "the version given to the lens and the version that slipped through",
  "stiff vs. tender": "the posture held for the exposure and the feeling underneath it",
  "the sitter vs. the subject": "who came to be photographed and who the photograph found",
  "the person vs. the image": "what the camera recorded and what it missed entirely",
  "together vs. separate in time": "two people in the same frame from different moments",
  "dignity vs. vulnerability": "the composure maintained and the composure that almost broke",
  "dressed up vs. undone": "the Sunday best and the person inside it",
  "looking vs. looked at": "the eye behind the lens and the eye in front of it",
  "known vs. unrecognised": "the face in the photograph that no one can name",
  "held vs. released": "what the archive keeps and what it lets go",
  "the face given vs. the face kept": "what was offered to the photographer and what was withheld",
  "real vs. impossible": "the real and the impossible occupying the same frame",
  "waking vs. dreaming": "waking logic pressed against dream logic in the same moment",
  "gravity vs. float": "gravity abandoned and the body discovering what comes after",
  "inside vs. outside": "inside and outside folded into the same space",
  "scaled vs. vast": "human scale made absurd by the scale of everything else",
  "whole vs. fragmented": "the whole self and the self in pieces at the same time",
  "visible vs. transparent": "visible to some eyes and completely transparent to others",
  "time vs. still": "time moving and time stopped in the same image",
  "organic vs. geometric": "the organic form inside a world of impossible geometry",
  "self vs. mirror": "the self and the mirror refusing to agree",
  "light vs. sourceless": "light with no source and shadow with no object",
  "near vs. infinite": "near enough to touch and infinite in every direction",
  "familiar vs. wrong": "familiar in every detail and completely wrong",
  "solid vs. dissolving": "solid in one moment and dissolving into the next",
  "one vs. many selves": "one self and the many selves it contains",
  "memory vs. place": "a memory that has become a physical place",
  "above vs. below reversed": "above and below exchanging places quietly",
  "door vs. nowhere": "a door that opens onto nothing and everything",
  "human vs. element": "the human form becoming elemental",
  "silence vs. impossible sound": "the silence of an image that should be deafening",
  "seen vs. invisible": "seen by the right people and invisible to everyone else",
  "belong vs. outside": "belonging and the memory of being outside it",
  "mainstream vs. counter": "the mainstream and everything running counter to it",
  "loud vs. quiet rebellion": "loud rebellion and the quiet kind that lasts longer",
  "known vs. discovered": "known to some and discovered by others right now",
  "authentic vs. performed": "authentic and the performance of authenticity",
  "local vs. scene": "the local and the scene it feeds",
  "night vs. day identity": "the night version and the day version of the same person",
  "old school vs. new wave": "old school and the new wave that owes it everything",
  "pure vs. sold out": "pure and the argument about what that means",
  "insider vs. outsider": "inside and the outside pressing against the glass",
  "signal vs. noise": "the signal and the noise you learn to ignore",
  "underground vs. above ground": "underground and the world above that doesn't know it exists",
  "passion vs. cool": "passion and the cool that tries to hide it",
  "raw vs. polished": "raw and the polish that sometimes gets in the way",
  "secret vs. shared": "a secret place and the sharing of it with one person",
  "found vs. lost in it": "found in it and lost in it at the same time",
  "now vs. then scene": "now and then as the same scene at different moments",
  "known vs. unknown": "the known world at the edge of the completely unknown",
  "wonder vs. danger": "wonder and the danger that makes it real",
  "human vs. other": "the moment recognition fails",
  "ordinary vs. monstrous": "the monster wearing a familiar face",
  "science vs. nature": "the experiment that went further than intended",
  "given vs. received": "the act of giving and the weight of receiving",
  "romantic vs. real": "the valentine and the person who gave it",
  "expectation vs. presence": "the occasion imagined and the evening that actually happened",
  "first vs. last": "the first valentine and the one you didn’t know was the last",
  "public vs. private love": "love performed and love kept",
  "gesture vs. feeling": "the roses and what they stood in for",
  "passion vs. comfort": "the fire and what comes after the fire",
  "new vs. familiar love": "the first time and the thousandth time",
  "the card vs. the truth": "what was written and what was meant",
  "child vs. adult": "who you were when she held you and who you are now",
  "remembered vs. present": "the mother in the memory and the person in the room",
  "love vs. time": "what the years do to love and what love does to years",
  "the mother vs. the woman": "the role and the person beneath the role",
  "freedom vs. belonging": "the country you love and the country that doesn’t always love back",
  "celebration vs. weight of history": "the fireworks and what they light up beneath them",
  "together vs. divided": "the flag everyone salutes and what everyone means differently",
  "pride vs. complexity": "loving something that is also complicated",
  "spectacle vs. meaning": "the show and what the show is for",
  "red vs. blue": "the divide that fireworks briefly close",
  "loud vs. quiet": "the crowd and the moment alone inside it",
  "patriot vs. citizen": "the flag and the responsibility it carries",
  "one nation vs. many": "the motto and the reality",
  "the grito vs. the silence after": "the cry of independence and what followed it",
  "tradition vs. change": "the tradition and the change that threatens or renews it",
  "roots vs. future": "where you came from and where you’re going",
  "national vs. personal": "the history of a country and the history of a family",
  "warmth vs. obligation": "showing up because you want to and showing up because you must",
  "family vs. chosen family": "the table you were born to and the one you chose",
  "costume vs. self": "who you are under the halloween mask",
  "trick vs. treat": "the threat and the sweetness",
  "the mask vs. the face": "what you put on and what it reveals",
  "sacred vs. spectacle": "the old meaning and the costume party it became",
  "colour vs. darkness": "the brightness of dia de los muertos against what it mourns",
  "held vs. let go": "held back from the sea and almost letting go",
  "magic vs. commercial": "the wonder and the receipt",
  "giving vs. receiving": "the gift and who it was really for",
  "sacred vs. secular": "the meaning kept and the meaning lost",
  "home vs. elsewhere": "the place you left and the place you can’t find",
  "what was vs. what will be": "the year closing and the year that hasn’t started yet",
  "the countdown vs. the silence after": "midnight and the twelve seconds that follow",
  "the last vs. the first": "the last moment of the year and the first",
  "gift vs. gratitude": "the sweet given and the feeling it carries",
  "the diya vs. the dark": "the single flame and the darkness it addresses",
  "family vs. change": "the table that stays the same and the people who don’t",
  "tradition vs. modernity": "the old way and the new year",
  "the family table vs. the world outside": "reunion and the world that made reunion necessary",
  "red vs. the ordinary": "the colour of luck against everything that isn’t",
  "celebration vs. longing": "the new year and the people not at the table",
  "the year ending vs. the year beginning": "the hinge between what was and what might be",
  "home vs. diaspora": "chinese new year in the country you left and the country you’re in"
};

// ── Subject adaptation: poses, wardrobe and wording for solo / couple / group ─────────────────
// World data is written for a couple ("both ...", "one ..., the other ...", "... each"). These rules
// reshape it at prompt time. Poses that need a partner are filtered out for Solo; romantic ones for Group.
var REL_SOLO_HARD=/each other|\bother\b|one another|kiss|embrac|\bhug(?:s|ged|ging)?\b|tangled|\bshar(?:e|es|ed|ing)\b|between (?:them|the two)|clink|two (?:straws|spoons|cups)|duet|in sync|synchron|in unison|mirrored (?:poses?|stance)|mirror image|symmetr|identical|\bpair\b|couple|partner|each looking|facing each|trading|taking turns|passing (?:dishes|food|plates|each)|handing|feeding|swapping|\bone on each\b|\bboth\b|opposite|back to back|face to face|forehead|, one\b|\band one\b|\bwith each\b/i;
var REL_GROUP=/kiss|forehead|tango|exchanging rings|\brings?\b|veil|signing the register|\bvows?\b|tangled|feeding|serenad|swoon|propos|honeymoon|\btwo\b|for two|cheek to cheek|nose to nose|spoons|straws|slow danc|face to face|romantic|lovers|bride|groom|\belop|lipsync|\bdip(?:ping|s)?\b/i;
var SINGULARS=[[/\bfaces\b/g,'face'],[/\bheads\b/g,'head'],[/\bcoats\b/g,'coat'],[/\bhats\b/g,'hat'],[/\bscarves\b/g,'scarf'],[/\bcapes\b/g,'cape'],[/\bskirts\b/g,'skirt'],[/\brobes\b/g,'robe'],[/\bmasks\b/g,'mask'],[/\bhelmets\b/g,'helmet'],[/\blaps\b/g,'lap'],[/\bbags\b/g,'bag'],[/\bveils\b/g,'veil'],[/\bfigures\b/g,'figure']];
var LOOK_SINGULARS=[[/\bjackets\b/g,'jacket'],[/\bcoats\b/g,'coat'],[/\bhats\b/g,'hat'],[/\bsuits\b/g,'suit'],[/\bwindbreakers\b/g,'windbreaker'],[/\bgowns\b/g,'gown'],[/\bdresses\b/g,'dress'],[/\bscarves\b/g,'scarf'],[/\bcapes\b/g,'cape'],[/\brobes\b/g,'robe'],[/\bskirts\b/g,'skirt'],[/\bshirts\b/g,'shirt'],[/\bsweaters\b/g,'sweater'],[/\bjumpers\b/g,'jumper'],[/\bvests\b/g,'vest'],[/\btunics\b/g,'tunic'],[/\bcloaks\b/g,'cloak'],[/\buniforms\b/g,'uniform'],[/\boutfits\b/g,'outfit'],[/\bcostumes\b/g,'costume'],[/\bblouses\b/g,'blouse'],[/\bcardigans\b/g,'cardigan'],[/\bparkas\b/g,'parka'],[/\bponchos\b/g,'poncho'],[/\bhelmets\b/g,'helmet'],[/\bhoodies\b/g,'hoodie'],[/\bkimonos\b/g,'kimono'],[/\btees\b/g,'tee'],[/\btops\b/g,'top'],[/\bheaddresses\b/g,'headdress'],[/\bbodysuits\b/g,'bodysuit'],[/\bjumpsuits\b/g,'jumpsuit'],[/\bleotards\b/g,'leotard'],[/\bgowns\b/g,'gown'],[/\bwigs\b/g,'wig'],[/\bblazers\b/g,'blazer'],[/\bwaistcoats\b/g,'waistcoat'],[/\bsashes\b/g,'sash'],[/\btracksuits\b/g,'tracksuit'],[/\bchokers\b/g,'choker'],[/\braincoats\b/g,'raincoat'],[/\bovercoats\b/g,'overcoat'],[/\bmasks\b/g,'mask'],[/\bdisguises\b/g,'disguise']];
var GENDER_SPLIT=/(?:suit|tuxedo|tailcoat|doublet|sherwani|dinner jacket|morning coat)\b.*\band\b.*(?:gown|dress|skirt|bodice|corset|lehenga|saree)|(?:gown|dress|skirt|bodice|corset|lehenga|saree)\b.*\band\b.*(?:suit|tuxedo|tailcoat|doublet|sherwani|dinner jacket|morning coat)/i;
var PARTNER_CLAUSE=/,\s*(?:hand in hand|arm in arm|side by side|shoulder to shoulder|\b(?:heads?|shoulders?) (?:together|touching)|holding hands|hands (?:joined|clasped|linked)|arms around each other|close together|together)(?=\s*(?:,|$))/gi;
var PARTNER_WORD=/\b(?:hand in hand|arm in arm|side by side|shoulder to shoulder|together)\b/gi;

function subjectKind(){var s=String(S.subject||'couple').toLowerCase();if(s==='solo'||s==='single'||s==='individual') return 'solo';if(s==='group'||s==='friends') return 'group';return 'couple';}
function subjectKind(){var s=String(S.subject||'couple').toLowerCase();if(s==='solo'||s==='single'||s==='individual') return 'solo';if(s==='group'||s==='friends') return 'group';return 'couple';}
function subjectKind(){var s=String(S.subject||'couple').toLowerCase();if(s==='solo'||s==='single'||s==='individual') return 'solo';if(s==='group'||s==='friends') return 'group';return 'couple';}
function subjectKind(){var s=String(S.subject||'couple').toLowerCase();if(s==='solo'||s==='single'||s==='individual') return 'solo';if(s==='group'||s==='friends') return 'group';return 'couple';}
function subjectKind(){var s=String(S.subject||'couple').toLowerCase();if(s==='solo'||s==='single'||s==='individual') return 'solo';if(s==='group'||s==='friends') return 'group';return 'couple';}
function _isGeneric(text){return (typeof SOLO_POSES!=='undefined'&&SOLO_POSES.indexOf(text)>-1)||(typeof GROUP_POSES!=='undefined'&&GROUP_POSES.indexOf(text)>-1);}
function _stripPartner(t){
  t=t.replace(PARTNER_CLAUSE,'').replace(PARTNER_WORD,'');
  return t.replace(/\s+,/g,',').replace(/,\s*,/g,',').replace(/\s{2,}/g,' ').replace(/[,\s]+$/,'').replace(/^[,\s]+/,'').trim();
}
function _soloPose(text){
  var t=String(text).trim().replace(/the other (side|end|shore|bank|way|direction|room)\b/gi,'the far $1').replace(/\bmatching\s+/gi,''), m;
  if(/^one\b/i.test(t)&&(m=t.match(/^one\s+(.+?),\s+(?:and\s+)?(?:the\s+)?other\b/i))) t=m[1];
  else if(/^both\b/i.test(t)) t=t.replace(/^both\s+/i,'');
  else if(/^one\b/i.test(t)&&(m=t.match(/^one\s+(.+?)\s+other\s+\w/i))&&!/\bthe other\b/i.test(m[1])) t=m[1];
  else if(/^one\b/i.test(t)) t=t.replace(/^one\s+/i,'');
  t=t.replace(/\bsharing\s+(?=(?:(?:a|an|one|the)\s+)?(?:slice|thermos|joke|drink|bottle|stick|flask|sweets?|bread|picnic|funnel|horn|mango|taco|dessert|beer|bag|bowl|grapes|plate|meal|trail|milkshake|toast|cake|pie|mead|candy))/gi,'enjoying ');
  t=t.replace(/\bwith clinking (?:(?:small|their|tall)\s+)?(glasses|mugs|cups|flutes|goblets)\b/gi,function(x,n){return 'with a '+n.replace(/s$/,'');});
  t=t.replace(/\bclinking (?:(?:small|their|tall)\s+)?(glasses|mugs|cups|flutes|goblets)\b/gi,function(x,n){return 'raising a '+n.replace(/s$/,'');});
  t=t.replace(/\b(a|one) shared\b/gi,'$1');
  t=_stripPartner(t);
  if(!t||t.split(/\s+/).length<2||REL_SOLO_HARD.test(t)) return null;
  for(var i=0;i<SINGULARS.length;i++) t=t.replace(SINGULARS[i][0],SINGULARS[i][1]);
  return t;
}
function _groupPose(text){
  var t=String(text).trim().replace(/the other (side|end|shore|bank|way|direction|room)\b/gi,'the far $1');
  if(REL_GROUP.test(t)) return null;
  t=t.replace(/^both\b/i,'everyone').replace(/\bboth\b/gi,'everyone');
  t=t.replace(/,\s+the other(?=\s)/g,', the others');
  t=t.replace(/\bthe other's\b/g,"a friend's").replace(/\bthe other\b(?!s)/g,'a friend');
  return t;
}
// the pose reworded for the subject, or null when it does not fit (needs a partner / is romantic)
function adaptPose(text,kind){
  if(!text||text==='__ai__'||!kind||kind==='couple') return text;
  if(_isGeneric(text)) return text;
  return kind==='solo'?_soloPose(text):_groupPose(text);
}
function poseFits(text,kind){return !kind||kind==='couple'||adaptPose(text,kind)!==null;}
function fallbackPose(kind,seed){
  var L=kind==='solo'?SOLO_POSES:GROUP_POSES, h=0, s=String(seed||'x');
  for(var i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0;
  return L[h%L.length];
}
function adaptPoseSafe(text,kind){var r=adaptPose(text,kind);return r===null?fallbackPose(kind,text):r;}
function adaptLook(text,kind){
  if(!text||text==='__ai__'||!kind||kind==='couple') return text;
  var t=String(text).replace(/\bmatching\s+/gi,'').replace(/\bcouples?[\s-]+(?=\w)/gi,'');
  if(kind==='solo'){
    if(GENDER_SPLIT.test(t)) t=t.replace(/\s+and\s+/,' or ');
    t=t.replace(/\s+each\b/,'');
    for(var i=0;i<LOOK_SINGULARS.length;i++) t=t.replace(LOOK_SINGULARS[i][0],LOOK_SINGULARS[i][1]);
  }
  return t;
}
function adaptLoc(text,kind){
  if(!text||text==='__ai__'||!kind||kind==='couple') return text;
  var t=String(text);
  if(kind==='solo') return t.replace(/table for two/gi,'table for one').replace(/\bone couple\b/gi,'one person').replace(/\bcouples\b/gi,'people').replace(/\bduet\b/gi,'solo');
  return t.replace(/table for two/gi,'long table for friends').replace(/\bone couple\b/gi,'one group').replace(/\bcouples\b/gi,'groups').replace(/\bduet\b/gi,'singalong');
}
// directives, prefixes and suffixes: "the figures" -> "the figure", "double portrait" -> "portrait", etc.
function adaptWords(text,kind){
  if(!text||!kind||kind==='couple') return text;
  var t=String(text);
  if(kind==='group') return t.replace(/double portrait/gi,'group portrait');
  return t.replace(/double portrait/gi,'portrait')
    .replace(/subjects are the witnesses/gi,'subject is the witness').replace(/subjects are the heroes/gi,'subject is the hero')
    
    .replace(/\bsubjects are\b/gi,'subject is').replace(/\bsubjects do not\b/gi,'subject does not').replace(/\bsubjects exist\b/gi,'subject exists').replace(/\bsubjects\b/gi,'subject')
    .replace(/\bthe figures\b/gi,'the figure').replace(/\bthe sitters\b/gi,'the sitter')
    .replace(/\bfaces fill\b/gi,'face fills').replace(/\bfaces\b/gi,'face').replace(/\bfull bodies\b/gi,'full body').replace(/\bbodies as canvas\b/gi,'body as canvas');
}
function adaptWorldText(w,kind){
  if(!w||!kind||kind==='couple') return w;
  var c=Object.assign({},w);
  if(w.promptPrefix) c.promptPrefix=adaptWords(w.promptPrefix,kind);
  if(w.promptSuffix) c.promptSuffix=adaptWords(w.promptSuffix,kind);
  if(w.variantDirectives) c.variantDirectives=w.variantDirectives.map(function(d){return adaptWords(d,kind);});
  return c;
}
// a pose from `src` (original strings) that fits the current subject: matched set, then the world, then the generic lists
function pickPose(src,world){
  var kind=subjectKind();
  if(kind==='couple') return pick(src);
  var ok=src.filter(function(p){return poseFits(p,kind);});
  if(ok.length) return pick(ok);
  if(world){var wp=world.poses.filter(function(p){return poseFits(p,kind);}); if(wp.length) return pick(wp);}
  return pick(kind==='solo'?SOLO_POSES:GROUP_POSES);
}
// run a prompt builder with pose, wardrobe, location and world wording adapted to the subject (nested calls pass straight through)
var _inSubj=false;
function withSubject(fn,args,self){
  var kind=subjectKind();
  if(kind==='couple'||_inSubj) return fn.apply(self,args);
  var sp=S.pose,sl=S.look,sc=S.loc,w=(typeof getWorld==='function')?getWorld():null,wi=w?WORLDS.indexOf(w):-1,vd=null,tk=null,tv=null;
  _inSubj=true; S.pose=adaptPoseSafe(S.pose,kind); S.look=adaptLook(S.look,kind); S.loc=adaptLoc(S.loc,kind);
  if(wi>-1) WORLDS[wi]=adaptWorldText(w,kind);
  if(typeof VARIANT_DIRECTIVES!=='undefined'){vd=VARIANT_DIRECTIVES.slice(); for(var i=0;i<VARIANT_DIRECTIVES.length;i++) VARIANT_DIRECTIVES[i]=adaptWords(vd[i],kind);}
  if(typeof TENSION_TRANSLATIONS!=='undefined'&&S.tension&&TENSION_TRANSLATIONS[S.tension]&&/two people|couple|you and|she held you/i.test(TENSION_TRANSLATIONS[S.tension])){tk=S.tension;tv=TENSION_TRANSLATIONS[tk];delete TENSION_TRANSLATIONS[tk];}
  try{return fn.apply(self,args);}
  finally{_inSubj=false; S.pose=sp; S.look=sl; S.loc=sc; if(wi>-1) WORLDS[wi]=w; if(vd) for(var j=0;j<vd.length;j++) VARIANT_DIRECTIVES[j]=vd[j]; if(tk) TENSION_TRANSLATIONS[tk]=tv;}
}

// a populateDial that is subject-aware: poses are listed by populatePoseForSubject; wardrobe and location labels are reworded
function subjectDial(_pd){
  return function(key){
    var kind=subjectKind();
    if(key==='pose'&&kind!=='couple'&&typeof populatePoseForSubject==='function'){populatePoseForSubject();return;}
    var r=_pd.apply(this,arguments);
    if(key!=='pose'&&kind!=='couple'){
      var sel=document.getElementById('s-'+key);
      if(sel&&sel.options){for(var i=0;i<sel.options.length;i++){var o=sel.options[i];if(o.value&&o.value!=='__ai__') o.textContent=(key==='look')?adaptLook(o.value,kind):adaptLoc(o.value,kind);}}
    }
    return r;
  };
}
var WORLD_GROUPS=[{"name": "❤️  Emotion & Relationship", "worlds": ["romance", "mystery", "wedding"]}, {"name": "🌏  Nature & Landscape", "worlds": ["mountain", "water", "wild", "jungle", "desert", "rain", "cold"]}, {"name": "🌆  Time & Atmosphere", "worlds": ["night", "history", "storm"]}, {"name": "🌍  Place & Culture", "worlds": ["city", "road", "canada", "caribbean", "mexico", "usa", "rooftop", "mediterranean", "japan"]}, {"name": "🎵  Performance & Life", "worlds": ["music", "court", "circus", "hero", "carnival", "heist", "dancefloor", "crew"]}, {"name": "✨  Style & Craft", "worlds": ["gold", "art", "runway", "studio", "archive", "retro"]}, {"name": "🚀  Beyond Reality", "worlds": ["space", "surreal", "underground", "expedition", "bmovie", "legend", "storybook"]}, {"name": "🎉  Celebrations & Holidays", "worlds": ["valentines", "mothersday", "fourthofjuly", "septiembre16", "thanksgiving", "halloween", "diadelosmuertos", "christmas", "newyearseve", "diwali", "chinesenewyear", "festival"]}];
