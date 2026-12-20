/* CANON DATA · Canon Line events
   y = label shown, sort = number used for ordering, div = OG/RB/LG/RM, t = title, d = text, ref = file/incident id to link.
   Tip: copy an existing entry, paste it, change the text. Keep the commas between entries. */
var EVENTS = [
  {
    "y": "Before Time",
    "sort": -9999,
    "div": "OG",
    "t": "Creation & the Fall",
    "d": "God creates everything, including the Six Gems and the Cube of Virtue. The angels who rebel over mankind's elevated place are cast out. A few of the fallen see two visions: the Sacrifice on the Cross, and a mortal, sinful man named Diamond. The Demonic Council forms.",
    "ref": "blackhat"
  },
  {
    "y": "Heian Era",
    "sort": -1000,
    "div": "RB",
    "t": "The Unwritten walks",
    "d": "Sukaran's origin era on Earth Prime. Tokiko leads her cult and walks toward him when everyone else flees. Two prophecies are sealed in an imperial court archive.",
    "ref": "sukaran"
  },
  {
    "y": "2000",
    "sort": 2000,
    "div": "OG",
    "t": "Trevor Drago is born",
    "d": "Texas, USA. He will become Wonder Boy, then Diamond.",
    "ref": "diamond"
  },
  {
    "y": "2012",
    "sort": 2012,
    "div": "OG",
    "t": "The Injustice Initiative is founded",
    "d": "Battle of Houston. Founders include Roger Wilson, Buddy, Arachkick, Violet, Tempest, Steelbeak and Diamond.",
    "ref": "roger"
  },
  {
    "y": "2013",
    "sort": 2013,
    "div": "RB",
    "t": "Berlium Primus is born",
    "d": "The future Hero of Tomorrow.",
    "ref": "primus"
  },
  {
    "y": "Pre-2018",
    "sort": 2015,
    "div": "OG",
    "t": "Powers & the Bad Time Trio",
    "d": "Diamond receives raw Omniversal Energy and finds Crystal (Universe 2) and The White Knight (Universe 3). Blackest Night, Brightest Day, and the Civil War engineered by Astros follow.",
    "ref": "crystal"
  },
  {
    "y": "2018",
    "sort": 2018,
    "div": "OG",
    "t": "Vain, the Dead Zone & Andrias",
    "d": "Vain erases 60% of all life. Diamond restores it as a cyborg and dies. Andrias inherits the Initiative and rots. The last drop of raw Omniversal Energy drags Diamond back from Purgatory, and Andrias explodes to dust in his own throne room.",
    "ref": "andrias"
  },
  {
    "y": "2019",
    "sort": 2019,
    "div": "OG",
    "t": "Cloaked Shadow's Loop breaks",
    "d": "The Omniverse Core cracks. Diamond lives 1,000 years inside a black hole. The Axis Event follows, and 2% of all memory is gone forever. (CANON's founders would later call this the first proof that history can be lost.)",
    "ref": "cloaked"
  },
  {
    "y": "2020",
    "sort": 2020,
    "div": "OG",
    "t": "Kingdom Come & clone liberation",
    "d": "Senator Toriss is revealed as Alastor and turns Cross into the Harbinger of Darkness. Primus's biological family is destroyed. Diamond removes the clones' inhibitor chips and gives them a choice.",
    "ref": "cross"
  },
  {
    "y": "April 2021",
    "sort": 2021.3,
    "div": "OG",
    "t": "Attack on Paradise City",
    "d": "The Destructicons and the Decepticons strike on the city's opening day, and The Protectors die. 400,000 casualties. Roger Wilson falls. Diamond flies into the Devourer's mouth.",
    "ref": "devourer"
  },
  {
    "y": "2021",
    "sort": 2021.8,
    "div": "OG",
    "t": "Final Battle of the Omniverse",
    "d": "Heaven intervenes. Black Hat falls: \"Evil never dies, it multiplies.\" Beatrice watches from the outskirts.",
    "ref": "blackhat"
  },
  {
    "y": "2022–2023",
    "sort": 2022.5,
    "div": "OG",
    "t": "The Megaverse opens",
    "d": "Diamond meets the Court of Elders, Tanjiro, Ranfus, and Selena. Venessa becomes Empress of the Anime Multiverse. Null Void is found. The Demonic Council takes The Seed.",
    "ref": "selena"
  },
  {
    "y": "Holy Week 2024",
    "sort": 2024.2,
    "div": "OG",
    "t": "Douma, Paradox & Good Friday",
    "d": "Lyric dies shielding Diamond from Douma. Paradox kills Diamond's parents. Diamond nearly kills Agent X and is absolved by Fr. Jim. An unidentified anomaly slips through the Omniverse 4 rift.",
    "ref": "anom-o4"
  },
  {
    "y": "May 3, 2024",
    "sort": 2024.4,
    "div": "OG",
    "t": "Final Battle for the Megaverse",
    "d": "Selena and The Spider Supreme die. Black Hat becomes The Crimson Overlord. All That Remains fights through all nine circles of Hell, and God lets him recreate everything. THE MEGAVERSE REBIRTH. Its leftovers include Sukaran, the Primordials, and the Elder.",
    "ref": "diamond"
  },
  {
    "y": "May 17, 2024",
    "sort": 2024.45,
    "div": "OG",
    "t": "Victory, then retirement",
    "d": "A celebration in Dimension 21,713. Diamond retires, suppresses his powers, and drives into the sunrise with Selena.",
    "ref": "diamond"
  },
  {
    "y": "Post-2024",
    "sort": 2025,
    "div": "RB",
    "t": "CANON is established",
    "d": "An archive forms to cross-reference the remade Megaverse and flag the Rebirth's residual errors. Nothing lost. Nothing forgotten.",
    "ref": "canon"
  },
  {
    "y": "2029",
    "sort": 2029,
    "div": "RB",
    "t": "Rebirth begins",
    "d": "Primus's ordinary life ends when Sukaran stirs in his soul. Venessa takes him as her student. The Dark Brethren Court assembles.",
    "ref": "primus"
  },
  {
    "y": "2030",
    "sort": 2030,
    "div": "RB",
    "t": "The Dead Void Showdown",
    "d": "Diamond at 30% against Sukaran at 80%. Diamond falls to the Creation Cutting Slash, and Diamond and Primus together end Sukaran for good. Thassalaria wakes late in the year.",
    "ref": "inc-deadvoid"
  },
  {
    "y": "Season 3",
    "sort": 2030.5,
    "div": "RB",
    "t": "The Anomaly Incident",
    "d": "Vero, wearing Diamond's body, seals Selena. Sukaran possesses Primus. Vegetarus is born. It is the worst night since the Final Battle.",
    "ref": "inc-anomaly"
  },
  {
    "y": "Films I–III",
    "sort": 2030.8,
    "div": "RB",
    "t": "Diamond returns",
    "d": "The Oni empire falls and the New Generation confronts Sukaran. The films end with Diamond's resurrection.",
    "ref": "diamond"
  },
  {
    "y": "2031",
    "sort": 2031,
    "div": "RB",
    "t": "The Fall of Beatrice's Heaven",
    "d": "The resurrected Diamond massacres the False Heaven court and kills Beatrice. Thornfall arrives in the Main Omniverse.",
    "ref": "beatrice"
  },
  {
    "y": "Season 8",
    "sort": 2031.5,
    "div": "RB",
    "t": "Nihilista's Sacrifice",
    "d": "The final battle against the Queen of the Primordials. The Six Gems return as Heaven's Light. Nihilista enters a place beyond the Megaverse and becomes the lifeblood that sustains it.",
    "ref": "nihilista"
  },
  {
    "y": "2033–2034",
    "sort": 2033,
    "div": "LG",
    "t": "The four siblings are born",
    "d": "Valerius, Decimus, Seraphina and Luce. The nanotech suit is split into four pieces, one for each child.",
    "ref": "valerius"
  },
  {
    "y": "2058",
    "sort": 2058,
    "div": "LG",
    "t": "The Reines line begins",
    "d": "Venessa and Slay Reines's eight children begin to arrive.",
    "ref": "slay"
  },
  {
    "y": "2083",
    "sort": 2083,
    "div": "LG",
    "t": "The Disgraced Event ends",
    "d": "\"The Bloodiest Year.\" Elena kills Jonas, Dante kills Elena, and Sarah is crowned Third Empress. The Initiative fractures and the aging curse begins.",
    "ref": "inc-disgraced"
  },
  {
    "y": "2105",
    "sort": 2105,
    "div": "LG",
    "t": "Sarah Reines dies",
    "d": "At 86, after documenting everything.",
    "ref": "sarah"
  },
  {
    "y": "2121",
    "sort": 2121,
    "div": "LG",
    "t": "Trent Drago is born",
    "d": "Diamond II. He builds the Ditrix and the Diamond succession.",
    "ref": "trent"
  },
  {
    "y": "~2135–2145",
    "sort": 2140,
    "div": "LG",
    "t": "Mirek's sacrifice",
    "d": "He disobeys Eirene once, holds the field until sunrise, and becomes ash.",
    "ref": "mirek"
  },
  {
    "y": "~2145–2188",
    "sort": 2165,
    "div": "LG",
    "t": "Trent's crusade",
    "d": "The criminal empires fall and Thornfall makes his last stand.",
    "ref": "thornfall"
  },
  {
    "y": "~2175–2185",
    "sort": 2180,
    "div": "LG",
    "t": "The Abysmal Trigger",
    "d": "The Rowan branch murders Caelum, and Nera begins the purge.",
    "ref": "nera"
  },
  {
    "y": "2228",
    "sort": 2228,
    "div": "LG",
    "t": "The Final Stand",
    "d": "Ace dies at 65 breaking The Faker's coalition. Primus dies at 215. The Initiative ends after 216 years. Tempest and Ronan are lost in time.",
    "ref": "inc-finalstand"
  },
  {
    "y": "2232",
    "sort": 2232,
    "div": "LG",
    "t": "Reconciliation at the memorial",
    "d": "Leo and Aria meet at Diamond's statue. The Faker and the Queen of the Dead are destroyed, and the bloodlines are restored in peace.",
    "ref": "inc-reconcile"
  },
  {
    "y": "2236",
    "sort": 2236,
    "div": "LG",
    "t": "Azrael Drago is born",
    "d": "Diamond V, the strongest Drago in history.",
    "ref": "azrael"
  },
  {
    "y": "2306",
    "sort": 2306,
    "div": "LG",
    "t": "Tempest & Ronan resurface",
    "d": "In Azrael's era, after 78 years lost in time.",
    "ref": "tempest"
  },
  {
    "y": "Far Future",
    "sort": 2500,
    "div": "LG",
    "t": "The story he promised to tell",
    "d": "Cassian, Diamond X, tells the whole Drago story by a campfire.",
    "ref": "cassian"
  },
  {
    "y": "7921 · Year 1",
    "sort": 3001,
    "div": "RM",
    "t": "Founding & the Vex War",
    "d": "Diamond, IronPanther and Sage found the NMR. Vex's assault on L'mandoberg starts a war. The Peacekeepers fall, and Vex is slain in his own castle.",
    "ref": "realm"
  },
  {
    "y": "7921 · Year 2",
    "sort": 3002,
    "div": "RM",
    "t": "Los Antiguos & the Council of Leaders",
    "d": "The Chimera discovers a northern continent. King Ramon allies with the NMR, and Diamond splits his power into sectors.",
    "ref": "realm"
  },
  {
    "y": "7921 · Year 3",
    "sort": 3003,
    "div": "RM",
    "t": "The War of Calamity",
    "d": "The Brotherhood of Calamity strikes. A double agent opens the capital, and Diamond detonates his castle and dies. \"Remember Diamond.\"",
    "ref": "realm"
  },
  {
    "y": "7921 · Year 4",
    "sort": 3004,
    "div": "RM",
    "t": "The Empire & the Return",
    "d": "Andrias's inquisitions split the mainland. Lyra's totem resurrects Diamond, who takes Andrias's head in the ruins. A wedding follows.",
    "ref": "realm"
  },
  {
    "y": "7921 · Year 5",
    "sort": 3005,
    "div": "RM",
    "t": "The Sky Breaks",
    "d": "The NMR is dissolved into the Commonwealth of United Souls. An incursion destroys Overworld 7921, and Diamond escapes alone.",
    "ref": "inc-incursion"
  },
  {
    "y": "101526",
    "sort": 3010,
    "div": "RM",
    "t": "TJ arrives",
    "d": "A sky of rifts drops the forbidden library. A peasant boy reads it. The Emperor takes the name TJ and starts digging.",
    "ref": "rm_diamond"
  },
  {
    "y": "101526 · Nov 27",
    "sort": 3011,
    "div": "RM",
    "t": "Chapter 1: The Cathedral Defilement",
    "d": "Kai visits on an Ender Dragon. Chloe defiles the cathedral, and the Emperor drops his humble act. KeiKei dies.",
    "ref": "inc-cathedral"
  },
  {
    "y": "101526",
    "sort": 3012,
    "div": "RM",
    "t": "Chapter 2: The Void Audience",
    "d": "Kai answers The Void's call and meets the damned. He refuses the Elder and shatters the mirror.",
    "ref": "inc-void"
  },
  {
    "y": "101526",
    "sort": 3013,
    "div": "RM",
    "t": "What the Garden Kept",
    "d": "Emperor Diamond visits Whistlevania. He stops the rot on KeiKei's memorial and tells Chloe the multiverse is real.",
    "ref": "rm_chloe"
  }
];
