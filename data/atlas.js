/* CANON DATA · Omniversal Atlas
   Layers of reality, locations, artifacts, glossary.
   Tip: copy an existing entry, paste it, change the text. Keep the commas between entries. */
var LAYERS = [
  {
    "n": "Megaverse",
    "d": "The top-level framework, holding many Omniverses. Rebuilt in 2024 by All That Remains. Now sustained by Nihilista from beyond its edge."
  },
  {
    "n": "Omniverse",
    "d": "A cluster of Multiverses. The Main Omniverse is Diamond's home; its Core cracked under Cloaked Shadow and was destroyed and restored in 2024."
  },
  {
    "n": "Multiverse",
    "d": "Universes branching together: Marvel, DC, Star Wars, the Anime Multiverse, the Dark Multiverse."
  },
  {
    "n": "Timelines",
    "d": "Branches of a universe. Paradox, the Loop and the Chrono Raiders all abuse them."
  },
  {
    "n": "Dimensions",
    "d": "Pocket realms and kingdoms: Asteria, Dimension 21,713, the Dimension of the Enders, the Prison Realm."
  },
  {
    "n": "Worlds / Overworlds",
    "d": "Single worlds. The Realm Division catalogues Overworlds by number."
  }
];

var PLACES = [
  {
    "n": "Main Omniverse",
    "k": "Omniverse",
    "d": "Diamond's home. Earth Prime, Paradise City, Houston, Sanctuary Base at the Core."
  },
  {
    "n": "Omniverse 2",
    "k": "Omniverse",
    "d": "The Court of Elders, later the Amalgamverse."
  },
  {
    "n": "Omniverse 3",
    "k": "Omniverse",
    "d": "Destroyed in April 2024 and restored. Site of the vambie arc."
  },
  {
    "n": "Omniverse 4",
    "k": "Omniverse",
    "d": "The Anime Omniverse, Tanjiro's home. Demons persist; see AF-002."
  },
  {
    "n": "Omniverse 5",
    "k": "Omniverse",
    "d": "The vampires' Omniverse."
  },
  {
    "n": "Omniverse 8",
    "k": "Omniverse",
    "d": "Home of the Megaverse Council's former leader, a Diamond variant who preached Canon Events."
  },
  {
    "n": "Omniverse 9",
    "k": "Omniverse",
    "d": "Destroyed by vampires."
  },
  {
    "n": "Omniverse 7,467",
    "k": "Omniverse",
    "d": "The Omniverse That Never Sleeps: casinos, racing, eternal nightlife."
  },
  {
    "n": "Omniverse 1,000,000",
    "k": "Omniverse",
    "d": "Null Void's home, dying when it was found."
  },
  {
    "n": "Omniverse 6,666,666",
    "k": "Omniverse",
    "d": "The Demonic Council's base and site of the 2024 Final Battle."
  },
  {
    "n": "Omniverse 7,777,777",
    "k": "Omniverse",
    "d": "The Alphaverse, under King Alexander. The Matrix of Eternity was forged here."
  },
  {
    "n": "Dimension 21,713",
    "k": "Dimension",
    "d": "King Mordred's kingdom, where the Megaverse Council rebuilt. Site of the 2024 victory celebration."
  },
  {
    "n": "The Dead Void",
    "k": "Location",
    "d": "Where Daisy Noire died and Diamond met Sukaran. NOT The Void of the Realm."
  },
  {
    "n": "The Netherworld",
    "k": "Afterlife",
    "d": "Heaven, Purgatory, Hell and the Netherworld sit inside Creation. The damned keep their opinions."
  },
  {
    "n": "The Seam",
    "k": "Anomaly",
    "d": "Where the new Megaverse was built over the old one's ruins. Nothing lives there, least of all time. The Elder lives there."
  },
  {
    "n": "Overworld 7921",
    "k": "Overworld",
    "d": "The AoB world, 2021–2026. Home of the New Mandalorian Republic. DESTROYED by incursion."
  },
  {
    "n": "Overworld 101526",
    "k": "Overworld",
    "d": "The current Realm: Area 50, Whistlevania, the Cathedral, the Mountain Range of the Ancients."
  },
  {
    "n": "Overworld 51520",
    "k": "Overworld",
    "d": "The Roman Emperor's humble world: a cobblestone capital and one Sanctum Sanctorum."
  },
  {
    "n": "Realm 112326",
    "k": "Realm",
    "d": "Not an Overworld. A bridge between Realm and Omniverse records. File restricted."
  }
];

var ARTIFACTS = [
  [
    "Six Gems of Creation",
    "Main Omniverse. Returned in a new form in Season 8 as Heaven's Light."
  ],
  [
    "Cube of Virtue",
    "Second Omniverse. Carried by Ben 10 as Alien X in All That Remains."
  ],
  [
    "Matrix of Eternity",
    "Forged in the Alphaverse and repaired with Heavenly Light. Destroyed the Devourer."
  ],
  [
    "Sword of the Omniverse",
    "Splits into the Sword of Light and the Sword of Darkness."
  ],
  [
    "Mark 100",
    "Diamond's nanotech suit. Split four ways, reawakened in Trent's blood, worn white by Leo."
  ],
  [
    "The Ditrix",
    "Trent's matrix of absorbium and celestial crystals. It communes with every Drago soul in Paradise, and whoever wields it carries the Diamond name."
  ],
  [
    "Dagger of Despair",
    "Used to strike Diamond in the Civil War, and again by Vain."
  ],
  [
    "The Seed",
    "Held by The Researcher. Taken by the Council to erase 5,000,000 Omniverses."
  ],
  [
    "The Forbidden Library",
    "Fell from Overworld 7921 into 101526. Made the Entity."
  ],
  [
    "The Magic Mirror",
    "Kai's door to The Void. Shattered."
  ]
];

var GLOSSARY = [
  [
    "Omniversal Energy",
    "Grants any conceivable power, but the user must keep training it or risk losing it."
  ],
  [
    "Cosmic Chaos",
    "Selena's force, the oldest living force in Creation."
  ],
  [
    "All That Remains",
    "The fusion of Diamond (Six Gems), Ben 10 as Alien X (Cube of Virtue), and Xavier in his Sacred Scarab phase (Matrix of Eternity)."
  ],
  [
    "Canon Events",
    "Omniverse 8 Diamond's belief in fixed fates. Diamond rejects it: free will. (CANON the archive takes no position. It just takes notes.)"
  ],
  [
    "The Enders",
    "A benevolent race created to document events and individuals perfectly. Prophetic and healing Celestial Blessings."
  ],
  [
    "Thiren",
    "Animal-human hybrids born of the Megaverse's restoration. Their struggle asks who gets a second chance."
  ],
  [
    "Apex-Born",
    "Mixed demon/angel, primordial/demon or angel/eldritch heritage. An Apex-Born child of a human parent is stronger than the Apex-Born parent."
  ],
  [
    "Alternates",
    "Shape-shifters. Slay Reines was one."
  ],
  [
    "Triple-aging curse",
    "Reines envy made flesh: two to three times normal aging, broken by Aria's generation."
  ],
  [
    "Incursion",
    "Two universes colliding, destroying both. It ended Overworld 7921."
  ],
  [
    "Abyssal Rot",
    "Void corruption from the Entity's touch. It keeps working after the body dies."
  ],
  [
    "Soul Manipulation",
    "A perk of Diamond variants. More refined than simple telekinesis."
  ],
  [
    "GAO",
    "The Grand Army of the Omniverse. It serves the Republic first and the Initiative second, though clone loyalty runs the other way."
  ],
  [
    "ESE",
    "The Eternal Sovereign Empire: real utopia for the compliant, birth-assigned class metrics, hidden labor camps."
  ]
];
