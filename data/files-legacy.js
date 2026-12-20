/* CANON DATA · Personnel Files · Legacy Era
   Personnel files. Fields: id (unique, no spaces), name, aka, div (OG/RB/LG/RM list), faction, status, dates, cls, summary, notes [list], links [ids], omega (optional secret note).
   Tip: copy an existing entry, paste it, change the text. Keep the commas between entries. */
window.FILES = window.FILES || [];
FILES.push(...[
  {
    "id": "valerius",
    "name": "Valerius Drago",
    "aka": "Vergil",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "DECEASED (2220, age 187)",
    "dates": "b. 2033–34",
    "cls": "Eldest sibling",
    "summary": "The principled eldest. Carries a custom blade that rivals the Sword of the Omniverse. Always enters first, and stands slightly apart in emotional moments \"because someone has to.\" The only sibling who tried to reform the Initiative from inside.",
    "notes": [
      "Partner: Velaira, a forest spirit guardian. Children: Avis and Colubro.",
      "He hid with Velaira in a forest dimension during the Disgraced Event.",
      "\"Next time you split off — any reason, any plan — you tell me.\""
    ],
    "links": [
      "decimus",
      "luce",
      "seraphina",
      "colubro"
    ]
  },
  {
    "id": "decimus",
    "name": "Decimus Drago",
    "aka": "Dante",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "DECEASED (2193, age 160)",
    "dates": "b. 2033–34",
    "cls": "Nanotech pistols · Cosmic Chaos rounds",
    "summary": "A witty pragmatist whose humor is a choice of joy, not a mask over emptiness. In 2083 a Cosmic Chaos clone of him stood in formation while the real Dante shot Elena from behind her throne, and all 17 hostage worlds held. \"For Jonas.\"",
    "notes": [
      "Wife: Ravira. Son: Caesar.",
      "His personal villain is Caelan Voss."
    ],
    "links": [
      "ravira",
      "voss",
      "elena",
      "jonas",
      "caesar",
      "valerius"
    ]
  },
  {
    "id": "seraphina",
    "name": "Seraphina Drago",
    "aka": "Sera",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "DECEASED (2214, age 180)",
    "dates": "b. 2033–34",
    "cls": "Analyst",
    "summary": "Analytically gifted and emotionally grounded; runs the math on every problem. She beat Mirek and sensed the last sliver of humanity in him.",
    "notes": [
      "Partner: Corvin Ashborn. She hid their children so well that the Ashborn line stayed a mystery for nearly two centuries."
    ],
    "links": [
      "mirek",
      "ashborns",
      "valerius"
    ]
  },
  {
    "id": "luce",
    "name": "Luce Drago",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "DECEASED (2184, age 150)",
    "dates": "b. 2033–34",
    "cls": "Favored of the Cosmic Chaos",
    "summary": "The youngest: quietly perceptive, she feels \"in a different key.\" The Cosmic Chaos favors her above her siblings, which offsets her slightly lower raw energy. She cried exactly once during the Disgraced Event.",
    "notes": [],
    "links": [
      "valerius",
      "selena"
    ]
  },
  {
    "id": "ravira",
    "name": "Ravira Drago",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "DECEASED",
    "dates": "Disgraced Event era",
    "cls": "Draconic synthetic thiren",
    "summary": "Descended from the Atomic Guild's synthetic thiren program, with scales, a tail and slitted eyes, and an inverted black-and-red Omniversal Lightning. Dry, unimpressed and viciously competent: the one person who can silence Decimus mid-joke.",
    "notes": [
      "Her line carries the \"Diphloid\" trace into later Dragos."
    ],
    "links": [
      "decimus"
    ]
  },
  {
    "id": "voss",
    "name": "Caelan Voss",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Former Omniversal Republic oversight",
    "status": "FINAL CONFRONTATION PENDING",
    "dates": "Post-2083",
    "cls": "Intelligence Architect",
    "summary": "Tall, immaculate, rarely raises his voice. His division was dissolved and classified out of existence after the Disgraced Event. Believes exceptional people are measured by how they perform when everything is methodically removed, and studies Decimus like a specimen.",
    "notes": [
      "He removes the private infrastructure around Ravira without ever touching her, and the humor stops."
    ],
    "links": [
      "decimus",
      "ravira"
    ]
  },
  {
    "id": "elena",
    "name": "Elena Reines",
    "aka": "Second Empress",
    "div": [
      "LG"
    ],
    "faction": "Reines Family (corrupted)",
    "status": "DECEASED (2083)",
    "dates": "Eldest of eight",
    "cls": "Empress",
    "summary": "Manipulated by Ryn, she weaponized the Injustice Initiative to hunt Diamond's four children. She held 17 worlds hostage with biometric fail-safes and killed her own youngest brother, Jonas.",
    "notes": [
      "Killed by Dante. No descendants."
    ],
    "links": [
      "decimus",
      "jonas",
      "ryn",
      "sarah"
    ]
  },
  {
    "id": "jonas",
    "name": "Jonas Reines",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Reines Family",
    "status": "DECEASED (2083, age 17)",
    "dates": "Youngest of eight",
    "cls": "—",
    "summary": "Innocent and the quietest of the eight. Dante's favorite cousin. Killed by Elena.",
    "notes": [],
    "links": [
      "decimus",
      "elena"
    ]
  },
  {
    "id": "sarah",
    "name": "Sarah Reines",
    "aka": "Third Empress",
    "div": [
      "LG"
    ],
    "faction": "Reines Family (redemption line)",
    "status": "DECEASED (2105, age 86)",
    "dates": "2064 – 2105",
    "cls": "Empress",
    "summary": "The only one of the eight who chose right immediately. Crowned on the Omniversal Central Platform: \"the Seat exists to serve the people who can't reach it.\" She decreed an heir from outside the family but kept the surname so the Omniverse would see the Reines refuse to hide.",
    "notes": [
      "Documented everything, including 23 entries about Mirek.",
      "Took up VTubing late in life as an escape from the shame.",
      "\"She wants to build a table.\""
    ],
    "links": [
      "mirek",
      "lucas",
      "decimus",
      "primus"
    ]
  },
  {
    "id": "mirek",
    "name": "Mirek Reines",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Reines Family",
    "status": "DECEASED (ash)",
    "dates": "2083 → ~2135–2145",
    "cls": "Vampiric demon hybrid",
    "summary": "Organized the manhunt for Diamond's children, then accepted a stranger's ritual that made him a vampiric demon. His first act was killing the stranger. Darker than Alucard.",
    "notes": [
      "Watched Sarah from unseen distances for 20 years. He once stood in her garden for 11 minutes \"checking that I was still here.\"",
      "Bound by oath to Lucas's bloodline: \"Your mother would have brought five.\"",
      "Disobeyed his Master Eirene for the first and only time. He absorbed an entire army of darkness and held the field until sunrise. A Vatican exorcist turned him to ash, and his soul wished her descendants well.",
      "The Faker took his DNA."
    ],
    "links": [
      "sarah",
      "lucas",
      "eirene",
      "seraphina",
      "faker"
    ]
  },
  {
    "id": "lucas",
    "name": "Lucas Reines",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Monster-hunting order (founder)",
    "status": "DECEASED",
    "dates": "Sarah's son",
    "cls": "Hunter",
    "summary": "Hunted Mirek for 19 years. Fought him all night with 14 hunters until dawn and bound him by oath, then died 14 months later in Sarah's bed with Mirek standing in the corner. \"She's ready.\"",
    "notes": [],
    "links": [
      "mirek",
      "eirene",
      "sarah"
    ]
  },
  {
    "id": "eirene",
    "name": "Lady Eirene Reines",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Reines Family",
    "status": "DECEASED",
    "dates": "b. ~2115",
    "cls": "Master of Mirek",
    "summary": "Became Mirek's Master at 15. Too mission-focused for a conventional family, she dissolved the order after Mirek's sacrifice and cloned herself.",
    "notes": [],
    "links": [
      "mirek",
      "caelum"
    ]
  },
  {
    "id": "caelum",
    "name": "Caelum & Lyra Reines",
    "aka": "The Twins",
    "div": [
      "LG"
    ],
    "faction": "Reines Family",
    "status": "CAELUM DECEASED",
    "dates": "b. ~2145",
    "cls": "Code breakers · Info brokers",
    "summary": "Eirene's clones. They built alliances across the Omniverse and a tracking system for the corrupted Reines, and their network helped topple Thornfall's empire alongside Trent.",
    "notes": [
      "Caelum was murdered by the Rowan branch, which triggered his daughter Nera's awakening."
    ],
    "links": [
      "eirene",
      "nera",
      "trent",
      "thornfall"
    ]
  },
  {
    "id": "nera",
    "name": "Nera Reines",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Reines Family",
    "status": "HISTORICAL",
    "dates": "b. ~2170",
    "cls": "Abysmal Trigger · half-Alternate arm",
    "summary": "Caelum's daughter. Her Abysmal Trigger after his murder launched the purge of the corrupted Reines, using the twins' tracking system. A single mother to Aria.",
    "notes": [],
    "links": [
      "caelum",
      "aria",
      "raptura"
    ]
  },
  {
    "id": "aria",
    "name": "Aria Reines",
    "aka": "Curse-breaker",
    "div": [
      "LG"
    ],
    "faction": "Reines Family",
    "status": "ACTIVE (2232)",
    "dates": "Nera's daughter",
    "cls": "Restore · Purify · Overwrite",
    "summary": "Escalated the purge to everyone who ever carried the name. In 2232 she awakened Venessa's powers, broke the aging curse, and with Leo defeated The Faker and the Queen of the Dead. She met Leo at Diamond's memorial statue.",
    "notes": [
      "Had a son in 2256."
    ],
    "links": [
      "leo",
      "nera",
      "faker"
    ]
  },
  {
    "id": "alexandria",
    "name": "Alexandria Reines",
    "aka": "Head Maid",
    "div": [
      "LG"
    ],
    "faction": "Helena's civic branch",
    "status": "DECEASED (in the field)",
    "dates": "~2140–2205",
    "cls": "Omniversal Lightning",
    "summary": "Head Maid of her era, working with mechanical familiars. Trent rescued her group in his nanotech suit; she hid her surname out of ancestral fear, but he noticed her lightning and offered to train her.",
    "notes": [
      "Adopted daughter: Ellen, a shark thiren.",
      "Proof that Dragos and Reines can trust each other, which is exactly why Setha wears her face."
    ],
    "links": [
      "trent",
      "setha"
    ]
  },
  {
    "id": "setha",
    "name": "Setha",
    "aka": "wearing Alexandria Reines",
    "div": [
      "LG"
    ],
    "faction": "Vero's line",
    "status": "ACTIVE (undetected)",
    "dates": "Ace's era",
    "cls": "Body-switcher",
    "summary": "Vero's secret daughter. Restored Alexandria's body with a rejuvenation serum, moved her own brain into it, and targeted the Dragos. Her method, learned from her father's notes: be unremarkable, not invisible. She never lies; she shapes.",
    "notes": [
      "Rose to Director of Operational Intelligence under Ace.",
      "Prepared for the Dragos. Not for the daughter."
    ],
    "links": [
      "alexandria",
      "ace",
      "vero"
    ]
  },
  {
    "id": "caesar",
    "name": "Caesar Drago",
    "aka": "THE FRAUDLIGENT ONE",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "DECEASED (~2170)",
    "dates": "~2095 – ~2170",
    "cls": "Low-output Omniversal Energy (via rifle)",
    "summary": "A womanizer from the era of weakness who relied on a harem of allies and never activated the consolidated suit Dante handed him. Reformed by Decimus's intervention and his wife Nyra. The fandom's collective roast target.",
    "notes": [],
    "links": [
      "decimus"
    ]
  },
  {
    "id": "colubro",
    "name": "Colubro Drago",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "HISTORICAL",
    "dates": "b. 2081",
    "cls": "Strongest of his generation",
    "summary": "Kept the previous generation's power level while everyone else declined. Defined for decades by his brother Avis's sacrifice. Partner: Melody (25% Alternate).",
    "notes": [],
    "links": [
      "valerius",
      "lupus"
    ]
  },
  {
    "id": "trent",
    "name": "Trent Drago",
    "aka": "Diamond II",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "HISTORICAL",
    "dates": "b. 2121",
    "cls": "The Ditrix",
    "summary": "At 15 the dormant nanotech suit woke up from his blood cells. He engineered the Ditrix, invented the Diamond succession, and crusaded against the criminal empires, the Scarred Continuum and Malrune of the Abyss.",
    "notes": [
      "Refused Thornfall's alliance and ended him, promising he'd be remembered \"as the villain who saw the real monsters and still tried to matter.\"",
      "Trained Alexandria Reines."
    ],
    "links": [
      "thornfall",
      "alexandria",
      "caelum"
    ]
  },
  {
    "id": "lupus",
    "name": "Lupus Drago",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "HISTORICAL",
    "dates": "b. ~2140",
    "cls": "Temple diver",
    "summary": "A stoic adventurer whose martial arts match The White Knight's. Destroyed the Pale Regent. Partner: Trish (dark elf). Father of Tempest and Ronan.",
    "notes": [],
    "links": [
      "colubro",
      "tempest"
    ]
  },
  {
    "id": "ace",
    "name": "Ace Drago",
    "aka": "Diamond III",
    "div": [
      "LG"
    ],
    "faction": "Injustice Initiative (elected leader)",
    "status": "DECEASED (2228, age 65)",
    "dates": "2163 – 2228",
    "cls": "Mark 100 · Ditrix",
    "summary": "The first Drago since Vergil to re-engage with the Initiative, and its elected leader. By then it was already too small. He died breaking the coalition of The Faker, the Ion Sovereign, the Chrono Raiders, Nyssara the Echo Queen and the Red Comets.",
    "notes": [
      "The Initiative ended with him, after 216 years.",
      "Passed the Mark 100 and the Ditrix to his son Leo.",
      "Target of Setha's slow deception; he married someone he met through the Initiative."
    ],
    "links": [
      "leo",
      "setha",
      "faker"
    ]
  },
  {
    "id": "tempest",
    "name": "Tempest & Ronan Drago",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "LOST IN TIME (2228 → 2306)",
    "dates": "Sons of Lupus & Trish",
    "cls": "Time-displaced",
    "summary": "The Ion Sovereign threw them out of time in 2228 and they resurfaced in 2306. Tempest takes after Trish and inherits her pistols; Ronan is stoic like Lupus.",
    "notes": [
      "Both are 31.25% human, 50% dark elf."
    ],
    "links": [
      "lupus",
      "anom-tempest"
    ]
  },
  {
    "id": "leo",
    "name": "Leo Drago",
    "aka": "Diamond IV",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "ACTIVE (2232)",
    "dates": "b. 2212",
    "cls": "White Mark 100 · Ditrix",
    "summary": "The first Drago since Trevor to age at a normal human rate. Inherited the mantle at 16, grieved for two years, and took up the Ditrix at 18. His greatest feat was diplomatic: he reconciled the Dragos and Reines and brought the Ashborn line out of hiding.",
    "notes": [
      "With Aria he defeated The Faker and the Queen of the Dead (2232).",
      "Fell in love with Liora, an Apex-Born born in 1836.",
      "His appeal to the Archons closed out a centuries-old Genshin punishment."
    ],
    "links": [
      "aria",
      "ace",
      "azrael",
      "ashborns",
      "faker"
    ]
  },
  {
    "id": "azrael",
    "name": "Azrael Drago",
    "aka": "Diamond V",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "ACTIVE",
    "dates": "b. 2236",
    "cls": "Apex-Born (strongest Drago in history)",
    "summary": "Son of Leo and Liora. As an Apex-Born child of a human parent, he is stronger than Liora herself, with the bloodline, the Ditrix and the Mark 100 on top. The first Drago whose humanity is the minority (23.4%).",
    "notes": [
      "Enemies: the Apex-Born faction, who want the Ditrix and every Drago soul inside it to break space, time and the afterlife.",
      "Mentored by HONEY."
    ],
    "links": [
      "leo",
      "honey",
      "cassian"
    ]
  },
  {
    "id": "cassian",
    "name": "Cassian",
    "aka": "Diamond X",
    "div": [
      "LG"
    ],
    "faction": "Drago Family",
    "status": "FAR FUTURE",
    "dates": "Ten generations on",
    "cls": "Ditrix (ten generations)",
    "summary": "Carries ten generations in the Ditrix. By a campfire, armor dimmed, he tells refugee children the story of the whole Drago family, spending longest on Trevor.",
    "notes": [
      "\"You remembered eventually. Which already puts you ahead of half the historians out there.\""
    ],
    "links": [
      "azrael",
      "diamond"
    ]
  },
  {
    "id": "thornfall",
    "name": "Thornfall the Undying",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Criminal empire",
    "status": "DECEASED",
    "dates": "Arrived 2031",
    "cls": "Survivor of an erased Omniverse",
    "summary": "The final boss of an Undertale AU Omniverse. His rival Diamond404 shoved him through a rift (\"prove me wrong about you\") just as Ignis erased everything else. With his revenge stolen when Trevor killed Ignis, he built a century-long criminal empire as a shield against the next apocalypse.",
    "notes": [
      "After a three-hour battle he asked Trent, \"Did I prove him wrong? Sans.\" Trevor answered through the Ditrix: \"Rest now, villain. Your war is over.\""
    ],
    "links": [
      "trent",
      "caelum"
    ]
  },
  {
    "id": "raptura",
    "name": "Raptura / Velryn Reines",
    "aka": "name not final",
    "div": [
      "LG"
    ],
    "faction": "Cassia/Rowan line (broken away)",
    "status": "REVENANT",
    "dates": "Half-dead since the 2100s",
    "cls": "Revenant warrior",
    "summary": "Broke from her family because their corruption made them weak, not out of any moral awakening. Loyal to outcomes, not institutions. Nera spared her.",
    "notes": [
      "Speaks of dead relatives in the present tense, then corrects herself: \"Fourth one this century.\"",
      "Quietly, involuntarily protective of young, grieving Leo."
    ],
    "links": [
      "nera",
      "leo"
    ]
  },
  {
    "id": "trek",
    "name": "Trek / Jek",
    "aka": "Dusk's son",
    "div": [
      "LG"
    ],
    "faction": "Long-lived witnesses",
    "status": "ACTIVE",
    "dates": "—",
    "cls": "Half vampire, half clone super commando",
    "summary": "Inherits every benefit of both lineages with none of the drawbacks. Represents the future among the long-lived witnesses.",
    "notes": [],
    "links": [
      "dusk",
      "anom-trek"
    ]
  },
  {
    "id": "ashborns",
    "name": "Devin & Valorie Ashborn",
    "aka": "The Hidden Line",
    "div": [
      "LG"
    ],
    "faction": "Ashborn line (Seraphina × Corvin)",
    "status": "ACTIVE (2232)",
    "dates": "Revealed by Leo",
    "cls": "Cosmic Chaos at full force",
    "summary": "Almost entirely non-human (about 1.56% human), yet they wield Selena's Cosmic Chaos at full force, because it passed down through tradition and guardianship rather than genetics. Devin is a red-skinned tiefling with a burning core and one broken horn; Valorie is an elf/tiefling/reptile mix.",
    "notes": [],
    "links": [
      "seraphina",
      "leo"
    ]
  },
  {
    "id": "faker",
    "name": "The Faker",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Ion Sovereign coalition",
    "status": "DESTROYED (2232)",
    "dates": "2083 → 2232",
    "cls": "Shape-shifter",
    "summary": "Took Mirek's DNA for later use. Escaped the 2228 Final Stand that killed Ace, and was destroyed in 2232 by Leo, Aria and the reunited bloodlines, together with the Queen of the Dead.",
    "notes": [],
    "links": [
      "mirek",
      "ace",
      "leo",
      "aria"
    ]
  },
  {
    "id": "ryn",
    "name": "Ryn",
    "aka": "—",
    "div": [
      "LG"
    ],
    "faction": "Eternal Sovereign Empire (resurrected officer)",
    "status": "UNDER REVIEW",
    "dates": "Seeds of 2083",
    "cls": "Manipulator",
    "summary": "A resurrected officer of the Eternal Sovereign Empire who turned five of Venessa's eight Reines children against Diamond's four, and so set off the Disgraced Event.",
    "notes": [
      "The exact trigger is still sealed (see Anomaly Desk)."
    ],
    "links": [
      "elena",
      "ross"
    ]
  }
]);
