/* CANON DATA · Personnel Files · Realm Division
   Personnel files. Fields: id (unique, no spaces), name, aka, div (OG/RB/LG/RM list), faction, status, dates, cls, summary, notes [list], links [ids], omega (optional secret note).
   Tip: copy an existing entry, paste it, change the text. Keep the commas between entries. */
window.FILES = window.FILES || [];
FILES.push(...[
  {
    "id": "rm_diamond",
    "name": "Fallen Emperor Diamond",
    "aka": "TJ · Emperor Diamond of Overworld 7921 · ED",
    "div": [
      "RM"
    ],
    "faction": "New Mandalorian Republic (dissolved)",
    "status": "ACTIVE (masked)",
    "dates": "Overworld 7921 → 101526",
    "cls": "Divine slashes · Soul Manipulation · Dreamwalking",
    "summary": "The sole survivor of Overworld 7921 (the AoB server, 2021–2026). Emperor of the New Mandalorian Republic, killed in the Third Battle of L'mandoberg, resurrected by a botched totem ritual, exiled, then widowed when an incursion destroyed his universe. He escaped by rocket into Overworld 101526, where he lives under the alias TJ.",
    "notes": [
      "NOT Trevor Drago. He is a variant. Trevor's deeds belong to Trevor alone.",
      "Spent three years building the Cathedral of Saint Michael the Archangel in the Mountain Range of the Ancients.",
      "Known techniques: Smite, Penance, and The Final Prayer (said to cut reality itself), plus pillars of hellfire, foresight, regeneration, and rumored power revocation.",
      "He let a peasant boy who looked like Sage read the forbidden library that fell with him. That boy became the Entity, Kai."
    ],
    "links": [
      "rm_lyra",
      "rm_andrias",
      "rm_kai",
      "rm_chloe",
      "rm_roman",
      "elder"
    ]
  },
  {
    "id": "rm_lyra",
    "name": "Empress Lyra",
    "aka": "General Lyra",
    "div": [
      "RM"
    ],
    "faction": "Los Antiguos · NMR",
    "status": "DECEASED",
    "dates": "Overworld 7921",
    "cls": "Frostborn mystic arts · Soulless magic",
    "summary": "After Diamond fell, she cut down entire Soulless legions alone, and every charge was a death wish. Then she built an imperfect totem of undying, found his corpse in a half-burnt NMR cape, and forced his soul back.",
    "notes": [
      "Married Diamond at the restored Cathedral of Saint Michael the Archangel and became the NMR's first Empress.",
      "Died in the incursion, carrying their child, and begged him to keep living."
    ],
    "links": [
      "rm_diamond",
      "rm_sage"
    ]
  },
  {
    "id": "rm_andrias",
    "name": "Emperor Andrias",
    "aka": "Second Emperor of the NMR",
    "div": [
      "RM"
    ],
    "faction": "Andrias' Empire",
    "status": "DECEASED",
    "dates": "Overworld 7921, Years 3–4",
    "cls": "Aviation tactician",
    "summary": "A capable, ambitious young officer whom Diamond named his successor because he saw himself in him. A corrupted wither arrow slowly warped him; he rebranded the Republic as Andrias' Empire and executed Fastmoney and his generals.",
    "notes": [
      "The two Emperors met in the ruins of L'mandoberg, in the room where they had parted. Diamond broke the curse of binding on Andrias's own axe and used it to take his head.",
      "CANON cross-reference: see Andrias, Main Omniverse."
    ],
    "links": [
      "rm_diamond",
      "andrias"
    ]
  },
  {
    "id": "rm_sage",
    "name": "Sage of 7921",
    "aka": "Leader of the West · Snowdin",
    "div": [
      "RM"
    ],
    "faction": "NMR · True NMR",
    "status": "DECEASED (incursion)",
    "dates": "Overworld 7921",
    "cls": "Mage",
    "summary": "Co-founder of the NMR. Claimed the western mountains and founded Snowdin, and rebuilt the Church of Saint Michael into a cathedral. Led the True New Mandalorian Republic against Andrias, and with Lyra recovered Diamond's body.",
    "notes": [
      "Signed the documents that dissolved the NMR. Died in the incursion blast at Diamond's trial."
    ],
    "links": [
      "rm_diamond",
      "rm_lyra",
      "rm_panther7921"
    ]
  },
  {
    "id": "rm_panther7921",
    "name": "IronPanther of 7921",
    "aka": "Leader of the East · New Tipoca City",
    "div": [
      "RM"
    ],
    "faction": "NMR · Diamond's Memory",
    "status": "DECEASED (incursion)",
    "dates": "Overworld 7921",
    "cls": "Engineer",
    "summary": "Built the gleaming science city of New Tipoca City and co-created the nanotech fused into Diamond's netherite armor. During the inquisitions he founded the tiny neutral nation Diamond's Memory.",
    "notes": [
      "Died at the trial. Diamond carried his body out with him."
    ],
    "links": [
      "rm_diamond",
      "rm_sage"
    ]
  },
  {
    "id": "rm_roman",
    "name": "Roman Emperor Diamond",
    "aka": "Diamond of Overworld 51520",
    "div": [
      "RM"
    ],
    "faction": "Roman Empire of 51520",
    "status": "ACTIVE",
    "dates": "Overworld 51520",
    "cls": "Variant (concealed power)",
    "summary": "Cheerful, whimsical, humble. His capital is a cobblestone village and his navy is one pirate ship. He took the Fallen Emperor on a tour of the multiverse. When the Fallen Emperor grabbed his collar, he revealed his real power and turned the world into a white void: never touch him again.",
    "notes": [
      "The purest and most empathetic of the Diamond variants. He has never let his faith become a weapon."
    ],
    "links": [
      "rm_diamond"
    ]
  },
  {
    "id": "rm_kai",
    "name": "Kai",
    "aka": "The Entity · Sage (alias)",
    "div": [
      "RM"
    ],
    "faction": "Area 50 · Kai's Castle",
    "status": "ACTIVE",
    "dates": "Overworld 101526",
    "cls": "Voidspawn · Powers on loan from The Void",
    "summary": "Once a simple farmer. Forbidden texts that fell from the sky cursed him with unimaginable power and took most of his memory. Now he soars over the realm terraforming, creating metahumans, and running dangerous experiments in Area 50. Entities don't have feelings or rights. Or so they say.",
    "notes": [
      "Powers include Void Energy blasts, Void Vortex, Abyssal Rot, Void-Maws, the Void-Spawn Kaelith, and summoning on the word \"Arise.\" He can grant and revoke powers.",
      "Answered an audience in The Void, rejected the shadow demon's lies, and shattered the magic mirror. His wounds no longer close on their own.",
      "Killed KeiKei on his throne for sitting in it."
    ],
    "links": [
      "rm_chloe",
      "elder",
      "rm_diamond",
      "rm_keikei"
    ]
  },
  {
    "id": "rm_chloe",
    "name": "Chloe",
    "aka": "The Blur · Whistle · Second Lore Keeper",
    "div": [
      "RM"
    ],
    "faction": "Whistlevania",
    "status": "ACTIVE",
    "dates": "Overworld 101526",
    "cls": "Super speed (sugar-fueled) · Energy distortion field",
    "summary": "A bright-eyed cartographer who arrived from nowhere with no memory, only a symbol in her thoughts. Mapped the land around spawn, built a dragon coaster, and founded Whistlevania. Kai gave her super speed and colorless hummingbird wings, and calls her his little sister.",
    "notes": [
      "Leaves a vortex of cherry blossom petals. The pink flower trail turned out to be a tracking method.",
      "Built a garden memorial to KeiKei in Whistlevania. Emperor Diamond's prayer stopped the rot there.",
      "Has learned, at great cost, that the multiverse is real."
    ],
    "links": [
      "rm_kai",
      "rm_diamond",
      "rm_keikei"
    ]
  },
  {
    "id": "rm_aspen",
    "name": "Aspen",
    "aka": "The Authority",
    "div": [
      "RM"
    ],
    "faction": "Realm Owner",
    "status": "ACTIVE",
    "dates": "Overworld 101526",
    "cls": "Realm Authority · Sovereign-Flame · the Aurelian",
    "summary": "The undisputed owner of the realm. Rumored to be able to reset the world at will, though he never does. His Sovereign-Flame obeys only him and forces enemies to kneel. Rumors place a secret base beneath the waves.",
    "notes": [
      "The Fallen Emperor senses something deep and hidden locked in Aspen's soul, and makes it his priority to stay on Aspen's good side."
    ],
    "links": [
      "rm_diamond",
      "rm_kai"
    ]
  },
  {
    "id": "rm_panther",
    "name": "IronPanther of 101526",
    "aka": "Point-Break",
    "div": [
      "RM"
    ],
    "faction": "Mountain Mansion",
    "status": "ACTIVE",
    "dates": "Overworld 101526",
    "cls": "Tech armor · Mjolnir",
    "summary": "A secluded billionaire playboy with a Hall of Armors on a mountainside. His Mjolnir duplicates itself in flight, and he uses it to supercharge his suits.",
    "notes": [
      "Discovered the ancient Mount Wundagore and the Darkhold. Whether he will harness it is unknown."
    ],
    "links": [
      "rm_kai",
      "rm_diamond"
    ]
  },
  {
    "id": "rm_tyler",
    "name": "Tyler",
    "aka": "The Drunken Master",
    "div": [
      "RM"
    ],
    "faction": "Explorer",
    "status": "MISSING (The Backrooms)",
    "dates": "Overworld 101526",
    "cls": "Drunken Fist (no powers)",
    "summary": "One of the world's earliest explorers. He found unnatural tunnels slicing through the world and locked eyes with a hooded man in the sky. Paranoid, he chased the protection of the Sacred Cherry Blossom Forests until he fell out of time into The Backrooms.",
    "notes": [
      "The only one who truly knows TJ is not what he seems."
    ],
    "links": [
      "rm_diamond",
      "rm_crow"
    ]
  },
  {
    "id": "rm_crow",
    "name": "Crow",
    "aka": "The Botanist",
    "div": [
      "RM"
    ],
    "faction": "Spawn Tree House",
    "status": "ACTIVE",
    "dates": "Overworld 101526",
    "cls": "Photosynthetic-Energy",
    "summary": "A motherly figure whose grand tree house near spawn doubles as the central station of TJ's rudimentary rail system. She is a living battery who turns plants and objects into explosive weapons, and fights with thrown cards and a bo staff.",
    "notes": [],
    "links": [
      "rm_omega"
    ]
  },
  {
    "id": "rm_omega",
    "name": "Omega",
    "aka": "The Assassin",
    "div": [
      "RM"
    ],
    "faction": "Crow's assistant · bar owner",
    "status": "ABSENT",
    "dates": "Overworld 101526",
    "cls": "Precision · camo-suit",
    "summary": "Crow's personal assistant. Patrons of his bar say he never misses. Give him a pen and he'll write an obituary.",
    "notes": [],
    "links": [
      "rm_crow"
    ]
  },
  {
    "id": "rm_angel",
    "name": "Angel",
    "aka": "The Rocketeer",
    "div": [
      "RM"
    ],
    "faction": "Church fortress",
    "status": "ACTIVE",
    "dates": "Overworld 101526",
    "cls": "Firework cannons · TNT bombardiers",
    "summary": "One of the few citizens who seemed to be TJ's actual friend. Merged the village's three churches into one fortress and commanded an army of cats until a Kai experiment killed every animal in the world.",
    "notes": [],
    "links": [
      "rm_diamond",
      "rm_kai"
    ]
  },
  {
    "id": "rm_antikarma",
    "name": "Anti-Karma",
    "aka": "The Intruder",
    "div": [
      "RM"
    ],
    "faction": "Unaffiliated",
    "status": "PLOTTING",
    "dates": "Overworld 101526",
    "cls": "Close quarters · battle royale",
    "summary": "Moved into TJ's house uninvited. The Entity vaporized and resurrected him until the message got through. He now plots in the background for the day everyone's defenses break.",
    "notes": [],
    "links": [
      "rm_diamond",
      "rm_kai"
    ]
  },
  {
    "id": "rm_keikei",
    "name": "KeiKei",
    "aka": "The Phantom",
    "div": [
      "RM"
    ],
    "faction": "Kai's Castle (former resident)",
    "status": "DECEASED → PHANTOM",
    "dates": "Overworld 101526",
    "cls": "Poltergeist",
    "summary": "A kind, soft-spoken older woman. She sat on Kai's throne and he killed her with Abyssal Rot. Now she roams as a spirit who phases through walls, projects illusions, and slams doors.",
    "notes": [
      "Remembered in Chloe's garden memorial at Whistlevania."
    ],
    "links": [
      "rm_kai",
      "rm_chloe"
    ]
  },
  {
    "id": "elder",
    "name": "The Elder",
    "aka": "Voidspawn of the Highest Rank · the voice in the mirror",
    "div": [
      "RM",
      "RB"
    ],
    "faction": "None (the seam)",
    "status": "ACTIVE — FLAGGED",
    "dates": "Born during the Megaverse Rebirth",
    "cls": "Opposite of the Enders",
    "summary": "A twisted leftover that slipped through the cracks when the old Megaverse was destroyed and the new one was built over it. The Enders were made on purpose to record and protect. The Elder was made by accident, and he keeps whatever he sees. He has been wearing The Void's voice since the seam opened.",
    "notes": [
      "Not a Primordial and not any named villain. Not stronger than Beatrice or the old Demonic Council; he is only advantaged by being born outside the old rules of Creation. Sukaran's seal missed him.",
      "Can pull damned souls across time. He cannot read the living, and he needs a door opened from the living side.",
      "Whatever he lends can be taken back. He keeps only what has looked into his mirror."
    ],
    "links": [
      "rm_kai",
      "blackhat",
      "alastor",
      "beatrice",
      "rm_diamond"
    ],
    "omega": "CANON's oldest open anomaly ticket with no resolution path. Nihilista's notes on it are one line long: \"He is the sound a wound makes.\""
  }
]);
