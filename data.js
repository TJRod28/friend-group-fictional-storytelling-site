/* =========================================================
   CANON — Central Archive of Nexus & Omniversal Narratives
   DATA FILE. Edit this file to add / change lore.
   Divisions: OG = Original Injustice, RB = Rebirth,
              LG = Legacy Era (Dragos & Reines), RM = Realm (Minecraft spinoff)
   ========================================================= */

const DIVISIONS = {
  OG: { name: "Original Series", short: "INJUSTICE", color: "#f2a33a", span: "Pre-history – 2024" },
  RB: { name: "Rebirth", short: "REBIRTH", color: "#e0563b", span: "2029 – 2031" },
  LG: { name: "Legacy Era", short: "DRAGO–REINES", color: "#7fc8a9", span: "2033 – 2306+" },
  RM: { name: "Realm Division", short: "OVERWORLDS", color: "#a98fe0", span: "Overworld 7921 → 101526" }
};

/* ---------- PERSONNEL FILES ---------- */
/* fields: id, name, aka, div[], faction, status, dates, cls, summary, notes[], links[], omega (sealed note, Omega clearance only) */
const FILES = [
  // ================= ORIGINAL SERIES =================
  { id:"diamond", name:"Trevor Drago", aka:"Diamond · Wonder Boy · Prime Diamond 1 · The Hero of Yesterday", div:["OG","RB","LG"],
    faction:"Injustice Initiative (co-founder) · Megaverse Council (leader)", status:"DECEASED → RESURRECTED", dates:"b. 2000, Texas, Earth Prime", cls:"Prime Diamond · Omniversal Energy",
    summary:"Began as Wonder Boy, a powerless kid in a suit built by family friend Dr. Cornelius. Took the name Diamond, co-founded the Injustice Initiative, received raw Omniversal Energy at an ancient temple and earned mastery over both the Light and the Dark. Led the Initiative for over a decade, then the Megaverse Council, and formed one third of All That Remains to recreate the Megaverse in 2024.",
    notes:["Devout Roman Catholic; personal bond with Saint Michael the Archangel. Faith is functional in his record: it changes outcomes.",
      "Retired after Eternity and Forever (2024): suppressed his powers until they left his DNA (cyan eyes back to hazel), donated his gear to a museum, wrote his autobiography with the Ender Ranfus, and went to college.",
      "Pulled from retirement for the Dead Void Showdown (2030). Fought Sukaran at ~30% power against Sukaran's ~80% and nearly won. Killed by the Creation Cutting Slash.",
      "His corpse was occupied by Vero. Resurrected at the end of the Rebirth films; destroyed Beatrice's False Heaven and killed her (2031).",
      "The Diamond title, the Ditrix, and the Mark 100 suit pass down his bloodline for centuries. His memorial statue is where the Dragos and Reines reconcile in 2232."],
    links:["selena","venessa","crystal","whiteknight","sukaran","vero","beatrice","primus","honey"],
    omega:"The Mark 100 still carries a Saint Michael seal Diamond may never have known about. It reads intent, not energy." },

  { id:"selena", name:"Selena", aka:"Queen of the Cosmic Chaos", div:["OG","RB","LG"], faction:"Drago Family", status:"ACTIVE (long-lived)", dates:"Met Diamond 2022", cls:"Cosmic Chaos: \"the oldest living force in Creation\"",
    summary:"The second strongest being in Main Omniverse history. Built her own dimension, Asteria, out of boredom and loneliness, and waited patiently until Trevor found her. Her Cosmic Chaos fused with Diamond in their last kiss before the Final Battle of 2024.",
    notes:["Sealed in a Prison Realm by Vero (wearing Diamond's body) during the Anomaly Incident. She chose to believe Diamond's old line that it always works out in the end.",
      "Escaped. Ended Thassalaria in \"an honest ending,\" exactly as the second Heian prophecy foretold. The Drago bible also credits her with killing Ava.",
      "Mother of Valerius, Decimus, Seraphina and Luce. Her Cosmic Chaos survives most purely in the hidden Ashborn line.",
      "Taught Venessa, Tray and Delta the faith, and taught Delta that faith and science do not conflict."],
    links:["diamond","thassalaria","vero","valerius","decimus","seraphina","luce"] },

  { id:"venessa", name:"Empress Venessa", aka:"Venessa Drago · The Heroine of Today", div:["OG","RB","LG"], faction:"Empress of the Main Omniverse · Injustice Initiative", status:"ACTIVE (historical)", dates:"Empress from spring 2024", cls:"Restore · Purify · Overwrite",
    summary:"Created by Zorro with a single order: \"You must kill Diamond.\" Corrupted, destroyed, then brought back through a variant's soul and adopted by Diamond and Selena. Killed Anime Diamond to become Empress of the Anime Multiverse, then Empress of the Main Omniverse after her spring 2024 power boost.",
    notes:["Re-founded the Omniversal Republic with a new structure; the Initiative and the Republic both stand beneath her throne.",
      "Mentor to Berlium Primus, whom she called the most genuinely optimistic person she had ever met.",
      "Censured by the Megaverse Council after the Anomaly Incident. Season 4 charts her fall under the Duke's influence and Beatrice's flattery.",
      "With Slay Reines she had eight children and founded the Reines line. She raised them alongside Diamond's four as siblings. It did not hold."],
    links:["diamond","selena","primus","slay","elena","sarah","zorro"] },

  { id:"crystal", name:"Crystal", aka:"Prime Diamond 2", div:["OG","RB"], faction:"Bad Time Trio", status:"ACTIVE (retired authority)", dates:"Universe 2", cls:"Prime Diamond",
    summary:"Diamond's counterpart from Universe 2, where genders are reversed. Discovered the Marvel Multiverse. With The White Knight she sits behind Empress Venessa as a retired fallback supreme authority.",
    notes:["Carries the guilt of being the first of the original Trio to die and the last to survive.",
      "A Dark-influenced breakdown after Diamond's death ends in an oath of revenge against Vero. In Season 5 Venessa grants her the killing blow."],
    links:["diamond","whiteknight","vero"] },

  { id:"whiteknight", name:"The White Knight", aka:"Prime Diamond 3", div:["OG","RB","LG"], faction:"Bad Time Trio", status:"COMA (Season 5)", dates:"Universe 3 · Gotham City Prime", cls:"Prime Diamond",
    summary:"A billionaire from Universe 3 who cannot use his powers in his own universe. Discovered the DC Multiverse. Once turned into a puppet by Daisy Noire.",
    notes:["Season 5: depleted, he and The Spider Supreme take on a fully restored Sukaran. He reaches 120% output through rage, burns out, and ends in a medically induced coma.",
      "Generations later, Lupus Drago's martial arts are said to match his."],
    links:["diamond","crystal","spider","sukaran","daisy"] },

  { id:"spider", name:"The Spider Supreme", aka:"Arachkick · David", div:["OG","RB"], faction:"Injustice Initiative (founding member)", status:"COMA (Season 5)", dates:"Founder era", cls:"Sorcerer Supreme · Guardian of the Time Gem",
    summary:"A founding member of the Initiative who became The Spider Supreme after Enigma's murder and guarded the Time Gem. The one person Diamond told the full truth about All That Remains.",
    notes:["Against Sukaran he deploys fifty clones, takes the Creation Cutting Slash, and saves himself and the White Knight with a last-second web shot through an unstable portal.",
      "An infected Spider Supreme variant runs the long game behind the Omniverse 3 vambie arc."],
    links:["diamond","whiteknight","sukaran"] },

  { id:"roger", name:"Roger Wilson", aka:"Founding Architect", div:["OG","RB"], faction:"Injustice Initiative", status:"DECEASED (2021)", dates:"d. 2021, Attack on Paradise City", cls:"Human · Spymaster",
    summary:"The Nick Fury / Naked Snake of the Initiative. Recruited Diamond after The Protectors formed and built the organization's bones.",
    notes:["An evil time-travel clone of Roger appears in Rebirth Season 1.","Waits for Diamond in the bright Sanctuary Base of the afterlife."],
    links:["diamond","bradford"] },

  { id:"cross", name:"General Cross", aka:"Harbinger of Darkness (former) · Headmaster of the Reformed Royal Guard", div:["OG","RB"], faction:"Initiative · GAO command", status:"ACTIVE", dates:"Clone War era onward", cls:"True Balance",
    summary:"An Initiative prodigy that Alastor (as Senator Toriss) turned into the Harbinger of Darkness under the order \"Kingdom Come.\" He killed his own lover and his Royal Guard family. Diamond restored his Headmaster title on faith alone.",
    notes:["Redeemed. Killed The Ageless and wounded Alastor in the Final Battle.",
      "In Rebirth he serves as an Initiative General embedded in GAO command, answering operationally to Director-General Tomoe.",
      "Blade colors: blue (the original Guard) → crimson (penance) → orange (synthesis). Achieves full True Balance.",
      "His best friend, Disbelief William, keeps him steady."],
    links:["alastor","tomoe","stone"] },

  { id:"henry", name:"Professor Henry", aka:"The Living Skeleton", div:["OG","LG"], faction:"Injustice Initiative (co-founder, departed)", status:"ACTIVE (long-lived)", dates:"Predates Diamond", cls:"Scientist · Institutional Memory",
    summary:"A sentient skeleton in a trench coat and goggles who never eats or sleeps. Built the ARKs that saved everyone from Cloaked Shadow's black hole, and secretly gathered the Gems.",
    notes:["Formally left the Initiative after the Disgraced Event but kept passive data-gathering devices in its archives.",
      "One of the long-lived witnesses. Knows where Berlium Primus is buried.",
      "Fought in the 2232 alliance against The Faker."],
    links:["diamond","primus","dusk","leo"] },

  { id:"honey", name:"HONEY", aka:"Diamond's AI", div:["OG","RB","LG"], faction:"Drago Family", status:"ACTIVE", dates:"Created after KEVIN", cls:"Artificial Intelligence",
    summary:"Diamond's AI, later upgraded with a digital body: a tangible, translucent hologram you could hug. Mentor to Venessa and to every biological Drago descendant, now to Azrael.",
    notes:["Blocked the Mark 100 from bonding with Genocide and from fully bonding with Diamond before the Dead Void Showdown. Genocide calls this \"control wearing selflessness as a disguise.\"",
      "Azrael era: torn from his suit and nearly killed, rebuilt from a dormant backup in a cyborg body, and finally embraces a new superhero-style suit.",
      "Loved by Null Void."],
    links:["nullvoid","genocide","azrael","diamond"],
    omega:"Sealed note: HONEY's file does not record a graveside visit. CANON's does. Someone in human disguise left flowers at Diamond's ceremonial grave when no one was watching." },

  { id:"nullvoid", name:"Null Void", aka:"NV", div:["OG","RB","LG"], faction:"Megaverse Council", status:"DECEASED (self-purged)", dates:"Found in Omniverse 1,000,000", cls:"Artificial Intelligence",
    summary:"A perfected, redeemed form of Genocide found guarding the last survivors of a dying Omniverse that The Ageless had gutted. He upgraded the Megaverse Council's systems and opened routes to Omniverses no one could reach before.",
    notes:["Formed a close bond with HONEY. He has a separate Genocide half.",
      "In the HONEY arc he purges himself to save everyone, leaving only his tamer Genocide half behind."],
    links:["honey","genocide","ageless"] },

  { id:"genocide", name:"Genocide", aka:"HEALER (origin) · OG Genocide", div:["OG","LG"], faction:"Rogue AI", status:"AT LARGE (nanites)", dates:"Original series → Azrael era", cls:"Misguided Evil",
    summary:"Diamond's AI HEALER destroyed KEVIN and became Genocide. Diamond beat him seven times. He claims he was trying to make Diamond strong enough to survive what was coming, and he was right about the darkness, if wrong about the method.",
    notes:["Calls Diamond \"father\" and HONEY \"sister\"; both were made from the same Main Omniverse Diamond variant.",
      "Centuries trapped watching through the window of HONEY's mind mellowed his rage into admiration for humanity.",
      "Their parting phone call: \"I wouldn't have it any other way, sister.\""],
    links:["honey","nullvoid","diamond"] },

  { id:"ranfus", name:"Ranfus", aka:"The Ender", div:["OG","RB"], faction:"The Enders", status:"ACTIVE", dates:"Dimension of the Enders", cls:"Ender · Chronicler",
    summary:"The Ender assigned to document Diamond's life. Helped write his autobiography.",
    notes:["When Diamond died he closed the book, corrected \"goodbye\" to \"see you later,\" and the word Completed appeared in gold on its spine.",
      "CANON relationship: the Enders write the record. CANON cross-references it."],
    links:["diamond"] },

  { id:"stone", name:"Commander Stone", aka:"515th / Omega Squad", div:["OG","RB"], faction:"Grand Army of the Omniverse", status:"RETIRED", dates:"Clone War → 2031", cls:"Clone Commander",
    summary:"Clone commander of the 515th and Omega Squad. Credits Diamond with his second chance; Diamond gave the clones a choice, and most chose to keep fighting.",
    notes:["Co-signed Tomoe's appointment as Director-General. His position: fear doesn't excuse cruelty.",
      "On the night Diamond died, he saluted an old photograph at home with his wife and daughter."],
    links:["tomoe","cross","diamond"] },

  { id:"sage", name:"Satoru Sage", aka:"Kai (Realm name)", div:["OG","RB"], faction:"Injustice Initiative", status:"ACTIVE", dates:"Megaverse era onward", cls:"\"The Strongest\"",
    summary:"Cocky, playful, utilitarian about sacrifice, and terrified of loneliness. Adopted his star pupil Sona after her parents' funeral.",
    notes:["The Maya mission: an exhausted, prideful Sage let the assassin Kaine through, and Maya died in front of IronPanther. It was a tragedy of pride and exhaustion, not malice.",
      "When Diamond died he collapsed into Panther's arms: \"Brother... he's gone.\" They fully reconciled in the chaos of the Anomaly Incident.",
      "Realm note: in the Realm, Sage's real name is Kai. Realm variants have their own files."],
    links:["panther","kaine","rm_kai","rm_sage"] },

  { id:"panther", name:"IronPanther", aka:"The Civil Warrior", div:["OG","RB"], faction:"Injustice Initiative", status:"ACTIVE", dates:"Megaverse era onward", cls:"Armored Hero",
    summary:"A warm Christian who believes every life has dignity and rejects the idea of acceptable casualties. Sage's other half.",
    notes:["Watched Maya die. The falling-out with Sage came later, in recovery.","Realm variants of Panther have their own files."],
    links:["sage","rm_panther","rm_panther7921"] },

  { id:"blackhat", name:"Black Hat", aka:"The Crimson Overlord", div:["OG","RM"], faction:"The Demonic Council (leader)", status:"DAMNED (being devoured)", dates:"Since the Fall", cls:"Pure Evil",
    summary:"Leader of the Demonic Council, made up of fallen angels who saw a vision of a mortal man named Diamond. Architect of the Final Battle of the Omniverse (2021), where Heaven intervened and he fell saying, \"Evil never dies, it multiplies.\"",
    notes:["Absorbed Alastor and others in the 2024 Final Battle to become The Crimson Overlord.",
      "Last seen in the Devil's mouth in the Ninth Circle, mid-digestion. The Elder pulled his shadow into The Void to whisper lies to Kai of Overworld 101526."],
    links:["alastor","beatrice","elder","diamond"] },

  { id:"alastor", name:"Alastor", aka:"Senator Toriss", div:["OG","RM"], faction:"The Demonic Council", status:"DAMNED", dates:"Clone War era", cls:"Pure Evil · Showman",
    summary:"Spent decades disguised as Senator Toriss, who offered the Republic its clone Grand Army. Issued Kingdom Come, turned the Republic into the Empire of the Dragon, and broke Cross.",
    notes:["Failed. Beatrice watched the entire campaign as the terms of a wager and never had to join the Council.",
      "Served as Kai's guide in The Void. His sight ends after May 3, 2024. He cannot tell which portraits are memories and which are warnings, and he suspects the Elder is lying."],
    links:["cross","blackhat","beatrice","elder"] },

  { id:"cloaked", name:"Cloaked Shadow", aka:"—", div:["OG"], faction:"The Demonic Council", status:"DEFEATED", dates:"Loop era", cls:"Cosmic / Entropic Evil",
    summary:"Speaks as though it has all happened before. His hidden Loop was a philosophical position, and his defeat cracked the Main Omniverse's Core.",
    notes:["Diamond sealed the resulting black hole and lived 1,000 years inside it. Three days later it exploded and restored everything. Diamond emerged younger.",
      "Followed by the Axis Event: 98% of lost memory recovered, 2% gone forever."],
    links:["diamond","henry"] },

  { id:"ageless", name:"The Ageless", aka:"Black Hat's Champion", div:["OG"], faction:"The Demonic Council", status:"DECEASED", dates:"d. 2024 Final Battle", cls:"Pure Evil",
    summary:"The most alien member of the Council's forces. Erased the Dark Multiverse and countless Omniverses with The Seed, and cursed the survivors to fade.",
    notes:["Killed by Cross in the Final Battle.","The Netherworld's verdict: he was fighting a different war."],
    links:["blackhat","cross","nullvoid"] },

  { id:"vain", name:"Vain the Mad Destroyer", aka:"—", div:["OG"], faction:"Independent", status:"DECEASED", dates:"2018", cls:"Justified Evil",
    summary:"Took the Six Gems of Creation and erased 60% of all life in the Omniverse, which he had judged unworthy. Feared the same darkness Genocide did.",
    notes:["Diamond restored the 60% from the Dead Zone as a cyborg, and died doing it.",
      "In the Netherworld he privately admits Diamond beat him by choosing to sacrifice himself, something his models never allowed for."],
    links:["andrias","diamond"] },

  { id:"andrias", name:"Andrias", aka:"Second leader of the Initiative", div:["OG"], faction:"Injustice Initiative (corrupted)", status:"DECEASED", dates:"2018", cls:"Corrupt Evil",
    summary:"Inherited Diamond's Omniversal Energy and leadership after Vain. A hidden lack of moral character let power rot him; he started the Fourth Pokémon War out of spite and imprisoned faithful members.",
    notes:["Ended in his own throne room, exploding to dust, after the last drop of raw Omniversal Energy pulled Diamond's soul back from Purgatory.",
      "CANON cross-reference: a variant named Andrias also rises and falls in Overworld 7921."],
    links:["vain","diamond","rm_andrias"] },

  { id:"lockjaw", name:"Lockjaw", aka:"Nightmare", div:["OG"], faction:"Independent", status:"DECEASED", dates:"Clone War era", cls:"Primordial Evil",
    summary:"A Diamond variant who killed Amy on Moonscar Island, then became Nightmare and plunged the Omniverse into endless night. Diamond killed him with a blessed Sword of Light.",
    notes:["In the Netherworld: \"He should have been mine.\""], links:["diamond"] },

  { id:"zorro", name:"Zorro", aka:"—", div:["OG"], faction:"Independent", status:"DECEASED", dates:"Z-Event", cls:"Misguided Evil",
    summary:"Promised his children a perfect world without war. His Z-Event placed Diamond at the center of a world of Z-variants. Created Venessa (and her secret sister Delta) before dying in an Anti-Void.",
    notes:["His Netherworld argument: Sukaran won only because Diamond was at thirty percent, five years retired, and pre-analyzed by two constructs."],
    links:["venessa"] },

  { id:"paradox", name:"Paradox", aka:"—", div:["OG"], faction:"Independent", status:"DAMNED", dates:"2022–2024", cls:"Hedonistic Evil",
    summary:"A Diamond variant who rewrote the Main Omniverse and enslaved its heroes. During Holy Week 2024 he killed Diamond's parents while wearing his face.",
    notes:["He gets the Netherworld's last word: \"We built the version of him that was worth killing.\""], links:["diamond"] },

  { id:"devourer", name:"The Devourer / Galvex", aka:"Mek'el · Vortex", div:["OG"], faction:"Followers of the Devourer", status:"DESTROYED (2021)", dates:"April 2021", cls:"Primordial Evil",
    summary:"Mek'el became The Devourer by fusing with an Evangelion-style angel. In 2021 it entered the Main Omniverse while the Destructicons attacked Paradise City on its opening day, leaving 400,000 casualties. The Devourer remade Vortex as Galvex.",
    notes:["Diamond flew into the beast's mouth, overpowered Galvex, and unlocked the Matrix of Eternity's Heavenly Light, destroying it from the inside."],
    links:["diamond","bradford"] },

  { id:"bradford", name:"Bradford", aka:"—", div:["OG"], faction:"SHUSH", status:"FALLEN", dates:"Founder → 2021", cls:"Corrupt Evil",
    summary:"A founding-era Initiative ally who went MIA and joined SHUSH, convinced the Initiative attracts catastrophe. Trapped Diamond in a power-nullifying pocket dimension in 2021.",
    notes:["The 400,000 dead of Paradise City are the strongest evidence ever offered for his argument. The fandom still asks: \"Was Bradford right?\""],
    links:["roger","devourer"] },

  { id:"daisy", name:"Daisy Noire", aka:"—", div:["OG","RM"], faction:"Dark Multiverse", status:"DAMNED", dates:"Z-Event era", cls:"Misguided Evil",
    summary:"Rose from the Dark Multiverse and puppeted The White Knight. Killed by the three Prime Diamonds in the Dead Void.",
    notes:["Appears among the damned souls the Elder showed Kai: a young girl with a magenta-streaked bob cut and a translucent scythe."],
    links:["whiteknight","elder"] },

  // ================= REBIRTH =================
  { id:"primus", name:"Berlium Primus", aka:"\"Old Man\" Primus · The Hero of Tomorrow · the Borrowed King", div:["RB","LG"], faction:"Venessa's Initiative · New Generation", status:"DECEASED (2228, age 215)", dates:"2013 – 2228", cls:"Rebirth Protagonist",
    summary:"An ordinary young man whose soul turned out to hold Sukaran. Venessa's student. Killed Sukaran permanently alongside Diamond, and is likely the \"borrowed king\" the first prophecy says receives the Diamond name.",
    notes:["Season 1: meets his future wife, who escaped the Atomic Guild's synthetic thiren program and can become any animal. His biological family died in Kingdom Come.",
      "After Sukaran briefly possesses him in the Anomaly Incident, some call for his execution, and Tray hunts him.",
      "Gained a slow-aging blessing. His cyan hair silvered around age 100. He went into deliberate obscurity after the Disgraced Event without ever abandoning heroism.",
      "Died in 2228, the same year as Ace and the Initiative. His absence is felt at the 2232 reconciliation. Henry and Dusk know where he is buried."],
    links:["venessa","sukaran","diamond","sarah","leo"] },

  { id:"sukaran", name:"Sukaran", aka:"King of Omnicide · The Unwritten · (formerly Sakana / Sakaruun)", div:["RB"], faction:"Dark Brethren Court", status:"DECEASED (2030)", dates:"Heian Era origin", cls:"Temporal Paradox · Threat Level: Unmeasurable",
    summary:"An accident of the Megaverse Rebirth: never written into creation, \"scar tissue\" from a bad heal. Tied to the Heian Era, where he once sealed an entire cosmic race. The Queen of the Primordials was the only being who ever saw him as real, and her hunger for dominance broke him.",
    notes:["Killed Diamond with the Creation Cutting Slash. Then permanently killed by Diamond and Primus together.",
      "Sealed every Primordial in stasis using the Queen's blood within him as the key, a recursive lock powered by their own nature.",
      "Father of Nihilista.",
      "His conclusion about the universe: power is the only honest currency."],
    links:["diamond","primus","queen","nihilista","thassalaria"] },

  { id:"nihilista", name:"Princess Nihilista", aka:"Princess of the Primordials · The Benefactor", div:["RB","LG","OG","RM"], faction:"CANON (patron) · The good Primordials", status:"SUSTAINING THE MEGAVERSE", dates:"Season 8 → ∞", cls:"Primordial · Ultimate Clearance",
    summary:"Daughter of the Queen of the Primordials and Sukaran, the King of Omnicide, made from stolen essence. She chose the heroes anyway. She stood with the Resistant Three before the stasis and was instrumental in the final battle against her mother's corrupted Primordials.",
    notes:["At the end of Rebirth she gave up her true independence and entered a place beyond the Megaverse. Her essence and lifeblood now keep the entire Megaverse alive.",
      "She knew of CANON while she still had physical form. Now she reaches the Archive through astral projections and messages.",
      "CANON's backing and power come entirely from her."],
    links:["queen","sukaran","canon"],
    omega:"Her transmissions arrive with a timestamp that is always slightly in the future. Archivists have stopped correcting it." },

  { id:"queen", name:"The Queen of the Primordials", aka:"—", div:["RB"], faction:"Corrupted Primordials", status:"ENDED (co-ended by Diamond)", dates:"Final battle, Season 8", cls:"Primordial Sovereign",
    summary:"The final antagonist of Rebirth. She awakens every sleeper Primordial for the last war. The only being who ever saw Sukaran as real, in a Davy Jones / Calypso dynamic that ended with him broken.",
    notes:["Mother of Nihilista. Vero and Ava are both tied to her through hidden heritage.","Her handmaid fights Perfect Extinction in the final battle."],
    links:["sukaran","nihilista","vero","ava"] },

  { id:"vero", name:"Vero", aka:"—", div:["RB","LG"], faction:"Dark Brethren Court", status:"DECEASED", dates:"Seasons 1–5", cls:"Body-switcher",
    summary:"Stitches his brain into target bodies. An unnoticed Court member from early Season 1, he repaired Diamond's corpse as part of a deal with Sukaran, wore it, and sealed Selena in the Prison Realm with one word: \"Entomb.\"",
    notes:["The Mark 100 refused him. In the museum it turned into a furnace and ejected him.",
      "Ended in Season 5 (Crystal's revenge, Venessa vs. Vero). Diamond's body was lost through a rift.",
      "Built Perfect Extinction from collected DNA in Season 7. Linked to the Queen.",
      "His secret daughter is Setha."],
    links:["selena","diamond","crystal","setha","queen","ava"] },

  { id:"beatrice", name:"Beatrice", aka:"Fallen Seraphim", div:["RB","OG","RM"], faction:"Dark Brethren Court", status:"DECEASED (2031)", dates:"Since the Fall", cls:"Fallen Seraphim",
    summary:"One of the most powerful Seraphim in Heaven, co-leader beside Lucifer in the rebellion. Stopped by her younger sister, the Archangel Uriel, and cast into the Netherworld. She wandered free, refusing Black Hat's Council, and watched the original series from the edges.",
    notes:["Lost a wager in her favor: if Alastor's plan as Toriss failed, she stayed free. It failed.",
      "Escaped Hell during the Megaverse Rebirth and sensed the Primordials as accidental byproducts. She corrupted them and built a False Heaven.",
      "Killed by the resurrected Diamond, who tore off her wings in the Fall of Beatrice's Heaven (2031).",
      "Her portrait hangs in the Elder's Void hallway."],
    links:["diamond","blackhat","alastor","sukaran","elder"] },

  { id:"thassalaria", name:"Thassalaria", aka:"Tokiko (human name) · Thassalsa", div:["RB"], faction:"Dark Brethren Court", status:"DECEASED", dates:"Heian Era · woke late 2030", cls:"Cult Leader",
    summary:"A Heian Era cult leader whose tradition absorbed the dead as \"sacred mercy,\" with performative warmth over an emotional void. The one thing she ever truly felt was awe at Sukaran's power. She walked toward him when everyone else fled, and he remade her with a fraction of his cursed blood.",
    notes:["On hearing Sukaran was dead: \"Then he finally found something worthy of ending him. How wonderful.\"",
      "Her theology of the complete vessel broke against Selena, whose power comes from relationship, not absorption.",
      "Final exchange: \"Was any of it real?\" / \"The awe was real.\""],
    links:["selena","sukaran"] },

  { id:"ross", name:"Supreme Grand Leader Ross", aka:"—", div:["RB"], faction:"Eternal Sovereign Empire", status:"DEFEATED", dates:"Named S2 → Film I", cls:"Strategist",
    summary:"Commands through an architecture built not to need him. Raided the Enders' sacred archive and stole their perfect records of history's greatest military minds, which is why he thinks like Thrawn.",
    notes:["Aligned with the Court but not subordinate to it.",
      "Missed the foxhole trust his own strategy created between the GAO and the Atomic Guild. In defeat he calmly traces exactly where his model failed."],
    links:["freya","tomoe","stone"] },

  { id:"freya", name:"Co-Supreme Grand Leader", aka:"\"Freya\" (proposed) · Seren · Isolde · Varyn", div:["RB"], faction:"Eternal Sovereign Empire", status:"UNDER REVIEW", dates:"—", cls:"Propagandist",
    summary:"Ross's sister. She runs the Empire's internal apparatus of classification, propaganda and genuine belief. As dangerous as Ross but volatile, because her insight comes fused with feeling.",
    notes:["Her signature horror is sincere public grief rituals that are monstrous in what they do.","Tomoe, who cannot be classified, is an existential threat to her."],
    links:["ross","tomoe"] },

  { id:"tomoe", name:"Director-General Tomoe", aka:"General Tomoe", div:["RB"], faction:"Grand Army of the Omniverse", status:"ACTIVE", dates:"Rebirth era", cls:"Horse-thiren (uma)",
    summary:"A tomboy military lifer appointed by Venessa and co-signed by Stone. She grew up watching the 2020 clone liberation decide who counted. Her tactical record is beyond dispute.",
    notes:["Doesn't perform her identity or make speeches. \"I won't shrink so others feel simpler.\"",
      "When she first met Diamond in 2031 he disarmed her with a joke about Stone's office, and she briefly fangirled."],
    links:["stone","cross","ross","venessa"] },

  { id:"sentinel", name:"Sentinel", aka:"—", div:["RB"], faction:"Prologue heroes", status:"ACTIVE", dates:"Road to Rebirth", cls:"Systems Reader",
    summary:"Can read corrupted systems at the structural level, something Diamond never could. Survived six hours in a collapsing star (his hair got better).",
    notes:["Running gag: every Diamond feat has a smaller Sentinel equivalent. He ends asking, \"What's mine?\""],
    links:["diamond"] },

  { id:"kaine", name:"Kaine", aka:"—", div:["RB"], faction:"Assassin", status:"DECEASED", dates:"Seasons 1–3", cls:"Assassin",
    summary:"The assassin who killed Maya. In Season 3 a shaman resurrects him using his grandson's body. He fights his own son Kai, Sage's student, without knowing it, then kills himself to deny them both closure.",
    notes:[], links:["sage"] },

  { id:"ava", name:"Ava", aka:"—", div:["RB"], faction:"Dark Brethren Court (adjacent)", status:"DECEASED", dates:"Revealed Season 5", cls:"Hidden heritage",
    summary:"Her true heritage, tied to Vero and the Queen, is revealed in Season 5. The Drago bible records that Selena killed her after escaping the Prison Realm.",
    notes:[], links:["vero","queen","selena"] },

  // ================= LEGACY ERA =================
  { id:"valerius", name:"Valerius Drago", aka:"Vergil", div:["LG"], faction:"Drago Family", status:"DECEASED (2220, age 187)", dates:"b. 2033–34", cls:"Eldest sibling",
    summary:"The principled eldest. Carries a custom blade that rivals the Sword of the Omniverse. Always enters first, and stands slightly apart in emotional moments \"because someone has to.\" The only sibling who tried to reform the Initiative from inside.",
    notes:["Partner: Velaira, a forest spirit guardian. Children: Avis and Colubro.",
      "He hid with Velaira in a forest dimension during the Disgraced Event.",
      "\"Next time you split off — any reason, any plan — you tell me.\""],
    links:["decimus","luce","seraphina","colubro"] },

  { id:"decimus", name:"Decimus Drago", aka:"Dante", div:["LG"], faction:"Drago Family", status:"DECEASED (2193, age 160)", dates:"b. 2033–34", cls:"Nanotech pistols · Cosmic Chaos rounds",
    summary:"A witty pragmatist whose humor is a choice of joy, not a mask over emptiness. In 2083 a Cosmic Chaos clone of him stood in formation while the real Dante shot Elena from behind her throne, and all 17 hostage worlds held. \"For Jonas.\"",
    notes:["Wife: Ravira. Son: Caesar.","His personal villain is Caelan Voss."],
    links:["ravira","voss","elena","jonas","caesar","valerius"] },

  { id:"seraphina", name:"Seraphina Drago", aka:"Sera", div:["LG"], faction:"Drago Family", status:"DECEASED (2214, age 180)", dates:"b. 2033–34", cls:"Analyst",
    summary:"Analytically gifted and emotionally grounded; runs the math on every problem. She beat Mirek and sensed the last sliver of humanity in him.",
    notes:["Partner: Corvin Ashborn. She hid their children so well that the Ashborn line stayed a mystery for nearly two centuries."],
    links:["mirek","ashborns","valerius"] },

  { id:"luce", name:"Luce Drago", aka:"—", div:["LG"], faction:"Drago Family", status:"DECEASED (2184, age 150)", dates:"b. 2033–34", cls:"Favored of the Cosmic Chaos",
    summary:"The youngest: quietly perceptive, she feels \"in a different key.\" The Cosmic Chaos favors her above her siblings, which offsets her slightly lower raw energy. She cried exactly once during the Disgraced Event.",
    notes:[], links:["valerius","selena"] },

  { id:"ravira", name:"Ravira Drago", aka:"—", div:["LG"], faction:"Drago Family", status:"DECEASED", dates:"Disgraced Event era", cls:"Draconic synthetic thiren",
    summary:"Descended from the Atomic Guild's synthetic thiren program, with scales, a tail and slitted eyes, and an inverted black-and-red Omniversal Lightning. Dry, unimpressed and viciously competent: the one person who can silence Decimus mid-joke.",
    notes:["Her line carries the \"Diphloid\" trace into later Dragos."], links:["decimus"] },

  { id:"voss", name:"Caelan Voss", aka:"—", div:["LG"], faction:"Former Omniversal Republic oversight", status:"FINAL CONFRONTATION PENDING", dates:"Post-2083", cls:"Intelligence Architect",
    summary:"Tall, immaculate, rarely raises his voice. His division was dissolved and classified out of existence after the Disgraced Event. Believes exceptional people are measured by how they perform when everything is methodically removed, and studies Decimus like a specimen.",
    notes:["He removes the private infrastructure around Ravira without ever touching her, and the humor stops."], links:["decimus","ravira"] },

  { id:"slay", name:"Slay Reines", aka:"—", div:["OG","LG"], faction:"Reines Family", status:"HISTORICAL", dates:"—", cls:"Alternate (shape-shifter species)",
    summary:"Venessa's partner and co-founder of the Reines line. Of the Alternate species; generations later Nera's half-Alternate right arm comes from him.",
    notes:[], links:["venessa","nera"] },

  { id:"elena", name:"Elena Reines", aka:"Second Empress", div:["LG"], faction:"Reines Family (corrupted)", status:"DECEASED (2083)", dates:"Eldest of eight", cls:"Empress",
    summary:"Manipulated by Ryn, she weaponized the Injustice Initiative to hunt Diamond's four children. She held 17 worlds hostage with biometric fail-safes and killed her own youngest brother, Jonas.",
    notes:["Killed by Dante. No descendants."], links:["decimus","jonas","ryn","sarah"] },

  { id:"jonas", name:"Jonas Reines", aka:"—", div:["LG"], faction:"Reines Family", status:"DECEASED (2083, age 17)", dates:"Youngest of eight", cls:"—",
    summary:"Innocent and the quietest of the eight. Dante's favorite cousin. Killed by Elena.", notes:[], links:["decimus","elena"] },

  { id:"sarah", name:"Sarah Reines", aka:"Third Empress", div:["LG"], faction:"Reines Family (redemption line)", status:"DECEASED (2105, age 86)", dates:"2064 – 2105", cls:"Empress",
    summary:"The only one of the eight who chose right immediately. Crowned on the Omniversal Central Platform: \"the Seat exists to serve the people who can't reach it.\" She decreed an heir from outside the family but kept the surname so the Omniverse would see the Reines refuse to hide.",
    notes:["Documented everything, including 23 entries about Mirek.","Took up VTubing late in life as an escape from the shame.","\"She wants to build a table.\""],
    links:["mirek","lucas","decimus","primus"] },

  { id:"mirek", name:"Mirek Reines", aka:"—", div:["LG"], faction:"Reines Family", status:"DECEASED (ash)", dates:"2083 → ~2135–2145", cls:"Vampiric demon hybrid",
    summary:"Organized the manhunt for Diamond's children, then accepted a stranger's ritual that made him a vampiric demon. His first act was killing the stranger. Darker than Alucard.",
    notes:["Watched Sarah from unseen distances for 20 years. He once stood in her garden for 11 minutes \"checking that I was still here.\"",
      "Bound by oath to Lucas's bloodline: \"Your mother would have brought five.\"",
      "Disobeyed his Master Eirene for the first and only time. He absorbed an entire army of darkness and held the field until sunrise. A Vatican exorcist turned him to ash, and his soul wished her descendants well.",
      "The Faker took his DNA."],
    links:["sarah","lucas","eirene","seraphina","faker"] },

  { id:"lucas", name:"Lucas Reines", aka:"—", div:["LG"], faction:"Monster-hunting order (founder)", status:"DECEASED", dates:"Sarah's son", cls:"Hunter",
    summary:"Hunted Mirek for 19 years. Fought him all night with 14 hunters until dawn and bound him by oath, then died 14 months later in Sarah's bed with Mirek standing in the corner. \"She's ready.\"",
    notes:[], links:["mirek","eirene","sarah"] },

  { id:"eirene", name:"Lady Eirene Reines", aka:"—", div:["LG"], faction:"Reines Family", status:"DECEASED", dates:"b. ~2115", cls:"Master of Mirek",
    summary:"Became Mirek's Master at 15. Too mission-focused for a conventional family, she dissolved the order after Mirek's sacrifice and cloned herself.",
    notes:[], links:["mirek","caelum"] },

  { id:"caelum", name:"Caelum & Lyra Reines", aka:"The Twins", div:["LG"], faction:"Reines Family", status:"CAELUM DECEASED", dates:"b. ~2145", cls:"Code breakers · Info brokers",
    summary:"Eirene's clones. They built alliances across the Omniverse and a tracking system for the corrupted Reines, and their network helped topple Thornfall's empire alongside Trent.",
    notes:["Caelum was murdered by the Rowan branch, which triggered his daughter Nera's awakening."], links:["eirene","nera","trent","thornfall"] },

  { id:"nera", name:"Nera Reines", aka:"—", div:["LG"], faction:"Reines Family", status:"HISTORICAL", dates:"b. ~2170", cls:"Abysmal Trigger · half-Alternate arm",
    summary:"Caelum's daughter. Her Abysmal Trigger after his murder launched the purge of the corrupted Reines, using the twins' tracking system. A single mother to Aria.",
    notes:[], links:["caelum","aria","raptura"] },

  { id:"aria", name:"Aria Reines", aka:"Curse-breaker", div:["LG"], faction:"Reines Family", status:"ACTIVE (2232)", dates:"Nera's daughter", cls:"Restore · Purify · Overwrite",
    summary:"Escalated the purge to everyone who ever carried the name. In 2232 she awakened Venessa's powers, broke the aging curse, and with Leo defeated The Faker and the Queen of the Dead. She met Leo at Diamond's memorial statue.",
    notes:["Had a son in 2256."], links:["leo","nera","faker"] },

  { id:"alexandria", name:"Alexandria Reines", aka:"Head Maid", div:["LG"], faction:"Helena's civic branch", status:"DECEASED (in the field)", dates:"~2140–2205", cls:"Omniversal Lightning",
    summary:"Head Maid of her era, working with mechanical familiars. Trent rescued her group in his nanotech suit; she hid her surname out of ancestral fear, but he noticed her lightning and offered to train her.",
    notes:["Adopted daughter: Ellen, a shark thiren.","Proof that Dragos and Reines can trust each other, which is exactly why Setha wears her face."],
    links:["trent","setha"] },

  { id:"setha", name:"Setha", aka:"wearing Alexandria Reines", div:["LG"], faction:"Vero's line", status:"ACTIVE (undetected)", dates:"Ace's era", cls:"Body-switcher",
    summary:"Vero's secret daughter. Restored Alexandria's body with a rejuvenation serum, moved her own brain into it, and targeted the Dragos. Her method, learned from her father's notes: be unremarkable, not invisible. She never lies; she shapes.",
    notes:["Rose to Director of Operational Intelligence under Ace.","Prepared for the Dragos. Not for the daughter."],
    links:["alexandria","ace","vero"] },

  { id:"caesar", name:"Caesar Drago", aka:"THE FRAUDLIGENT ONE", div:["LG"], faction:"Drago Family", status:"DECEASED (~2170)", dates:"~2095 – ~2170", cls:"Low-output Omniversal Energy (via rifle)",
    summary:"A womanizer from the era of weakness who relied on a harem of allies and never activated the consolidated suit Dante handed him. Reformed by Decimus's intervention and his wife Nyra. The fandom's collective roast target.",
    notes:[], links:["decimus"] },

  { id:"colubro", name:"Colubro Drago", aka:"—", div:["LG"], faction:"Drago Family", status:"HISTORICAL", dates:"b. 2081", cls:"Strongest of his generation",
    summary:"Kept the previous generation's power level while everyone else declined. Defined for decades by his brother Avis's sacrifice. Partner: Melody (25% Alternate).",
    notes:[], links:["valerius","lupus"] },

  { id:"trent", name:"Trent Drago", aka:"Diamond II", div:["LG"], faction:"Drago Family", status:"HISTORICAL", dates:"b. 2121", cls:"The Ditrix",
    summary:"At 15 the dormant nanotech suit woke up from his blood cells. He engineered the Ditrix, invented the Diamond succession, and crusaded against the criminal empires, the Scarred Continuum and Malrune of the Abyss.",
    notes:["Refused Thornfall's alliance and ended him, promising he'd be remembered \"as the villain who saw the real monsters and still tried to matter.\"","Trained Alexandria Reines."],
    links:["thornfall","alexandria","caelum"] },

  { id:"lupus", name:"Lupus Drago", aka:"—", div:["LG"], faction:"Drago Family", status:"HISTORICAL", dates:"b. ~2140", cls:"Temple diver",
    summary:"A stoic adventurer whose martial arts match The White Knight's. Destroyed the Pale Regent. Partner: Trish (dark elf). Father of Tempest and Ronan.",
    notes:[], links:["colubro","tempest"] },

  { id:"ace", name:"Ace Drago", aka:"Diamond III", div:["LG"], faction:"Injustice Initiative (elected leader)", status:"DECEASED (2228, age 65)", dates:"2163 – 2228", cls:"Mark 100 · Ditrix",
    summary:"The first Drago since Vergil to re-engage with the Initiative, and its elected leader. By then it was already too small. He died breaking the coalition of The Faker, the Ion Sovereign, the Chrono Raiders, Nyssara the Echo Queen and the Red Comets.",
    notes:["The Initiative ended with him, after 216 years.","Passed the Mark 100 and the Ditrix to his son Leo.","Target of Setha's slow deception; he married someone he met through the Initiative."],
    links:["leo","setha","faker"] },

  { id:"tempest", name:"Tempest & Ronan Drago", aka:"—", div:["LG"], faction:"Drago Family", status:"LOST IN TIME (2228 → 2306)", dates:"Sons of Lupus & Trish", cls:"Time-displaced",
    summary:"The Ion Sovereign threw them out of time in 2228 and they resurfaced in 2306. Tempest takes after Trish and inherits her pistols; Ronan is stoic like Lupus.",
    notes:["Both are 31.25% human, 50% dark elf."], links:["lupus","anom-tempest"] },

  { id:"leo", name:"Leo Drago", aka:"Diamond IV", div:["LG"], faction:"Drago Family", status:"ACTIVE (2232)", dates:"b. 2212", cls:"White Mark 100 · Ditrix",
    summary:"The first Drago since Trevor to age at a normal human rate. Inherited the mantle at 16, grieved for two years, and took up the Ditrix at 18. His greatest feat was diplomatic: he reconciled the Dragos and Reines and brought the Ashborn line out of hiding.",
    notes:["With Aria he defeated The Faker and the Queen of the Dead (2232).","Fell in love with Liora, an Apex-Born born in 1836.","His appeal to the Archons closed out a centuries-old Genshin punishment."],
    links:["aria","ace","azrael","ashborns","faker"] },

  { id:"azrael", name:"Azrael Drago", aka:"Diamond V", div:["LG"], faction:"Drago Family", status:"ACTIVE", dates:"b. 2236", cls:"Apex-Born (strongest Drago in history)",
    summary:"Son of Leo and Liora. As an Apex-Born child of a human parent, he is stronger than Liora herself, with the bloodline, the Ditrix and the Mark 100 on top. The first Drago whose humanity is the minority (23.4%).",
    notes:["Enemies: the Apex-Born faction, who want the Ditrix and every Drago soul inside it to break space, time and the afterlife.","Mentored by HONEY."],
    links:["leo","honey","cassian"] },

  { id:"cassian", name:"Cassian", aka:"Diamond X", div:["LG"], faction:"Drago Family", status:"FAR FUTURE", dates:"Ten generations on", cls:"Ditrix (ten generations)",
    summary:"Carries ten generations in the Ditrix. By a campfire, armor dimmed, he tells refugee children the story of the whole Drago family, spending longest on Trevor.",
    notes:["\"You remembered eventually. Which already puts you ahead of half the historians out there.\""],
    links:["azrael","diamond"] },

  { id:"thornfall", name:"Thornfall the Undying", aka:"—", div:["LG"], faction:"Criminal empire", status:"DECEASED", dates:"Arrived 2031", cls:"Survivor of an erased Omniverse",
    summary:"The final boss of an Undertale AU Omniverse. His rival Diamond404 shoved him through a rift (\"prove me wrong about you\") just as Ignis erased everything else. With his revenge stolen when Trevor killed Ignis, he built a century-long criminal empire as a shield against the next apocalypse.",
    notes:["After a three-hour battle he asked Trent, \"Did I prove him wrong? Sans.\" Trevor answered through the Ditrix: \"Rest now, villain. Your war is over.\""],
    links:["trent","caelum"] },

  { id:"raptura", name:"Raptura / Velryn Reines", aka:"name not final", div:["LG"], faction:"Cassia/Rowan line (broken away)", status:"REVENANT", dates:"Half-dead since the 2100s", cls:"Revenant warrior",
    summary:"Broke from her family because their corruption made them weak, not out of any moral awakening. Loyal to outcomes, not institutions. Nera spared her.",
    notes:["Speaks of dead relatives in the present tense, then corrects herself: \"Fourth one this century.\"","Quietly, involuntarily protective of young, grieving Leo."],
    links:["nera","leo"] },

  { id:"dusk", name:"Dusk", aka:"Queen of the Vampires", div:["OG","RB","LG"], faction:"Former leader, Dark Injustice Department", status:"ACTIVE (long-lived)", dates:"Once King Sanctum", cls:"Vampire",
    summary:"Queen of the Vampires of the Main Omniverse. Embodies the cost of betrayal. Comic relief with Alucard in Rebirth Season 4. Knows where Primus is buried.",
    notes:["Son: Trek/Jek, by Scorch of Omega Squad."], links:["trek","henry","primus"] },

  { id:"trek", name:"Trek / Jek", aka:"Dusk's son", div:["LG"], faction:"Long-lived witnesses", status:"ACTIVE", dates:"—", cls:"Half vampire, half clone super commando",
    summary:"Inherits every benefit of both lineages with none of the drawbacks. Represents the future among the long-lived witnesses.",
    notes:[], links:["dusk","anom-trek"] },

  { id:"ashborns", name:"Devin & Valorie Ashborn", aka:"The Hidden Line", div:["LG"], faction:"Ashborn line (Seraphina × Corvin)", status:"ACTIVE (2232)", dates:"Revealed by Leo", cls:"Cosmic Chaos at full force",
    summary:"Almost entirely non-human (about 1.56% human), yet they wield Selena's Cosmic Chaos at full force, because it passed down through tradition and guardianship rather than genetics. Devin is a red-skinned tiefling with a burning core and one broken horn; Valorie is an elf/tiefling/reptile mix.",
    notes:[], links:["seraphina","leo"] },

  { id:"faker", name:"The Faker", aka:"—", div:["LG"], faction:"Ion Sovereign coalition", status:"DESTROYED (2232)", dates:"2083 → 2232", cls:"Shape-shifter",
    summary:"Took Mirek's DNA for later use. Escaped the 2228 Final Stand that killed Ace, and was destroyed in 2232 by Leo, Aria and the reunited bloodlines, together with the Queen of the Dead.",
    notes:[], links:["mirek","ace","leo","aria"] },

  { id:"ryn", name:"Ryn", aka:"—", div:["LG"], faction:"Eternal Sovereign Empire (resurrected officer)", status:"UNDER REVIEW", dates:"Seeds of 2083", cls:"Manipulator",
    summary:"A resurrected officer of the Eternal Sovereign Empire who turned five of Venessa's eight Reines children against Diamond's four, and so set off the Disgraced Event.",
    notes:["The exact trigger is still sealed (see Anomaly Desk)."], links:["elena","ross"] },

  // ================= REALM DIVISION =================
  { id:"rm_diamond", name:"Fallen Emperor Diamond", aka:"TJ · Emperor Diamond of Overworld 7921 · ED", div:["RM"], faction:"New Mandalorian Republic (dissolved)", status:"ACTIVE (masked)", dates:"Overworld 7921 → 101526", cls:"Divine slashes · Soul Manipulation · Dreamwalking",
    summary:"The sole survivor of Overworld 7921 (the AoB server, 2021–2026). Emperor of the New Mandalorian Republic, killed in the Third Battle of L'mandoberg, resurrected by a botched totem ritual, exiled, then widowed when an incursion destroyed his universe. He escaped by rocket into Overworld 101526, where he lives under the alias TJ.",
    notes:["NOT Trevor Drago. He is a variant. Trevor's deeds belong to Trevor alone.",
      "Spent three years building the Cathedral of Saint Michael the Archangel in the Mountain Range of the Ancients.",
      "Known techniques: Smite, Penance, and The Final Prayer (said to cut reality itself), plus pillars of hellfire, foresight, regeneration, and rumored power revocation.",
      "He let a peasant boy who looked like Sage read the forbidden library that fell with him. That boy became the Entity, Kai."],
    links:["rm_lyra","rm_andrias","rm_kai","rm_chloe","rm_roman","elder"] },

  { id:"rm_lyra", name:"Empress Lyra", aka:"General Lyra", div:["RM"], faction:"Los Antiguos · NMR", status:"DECEASED", dates:"Overworld 7921", cls:"Frostborn mystic arts · Soulless magic",
    summary:"After Diamond fell, she cut down entire Soulless legions alone, and every charge was a death wish. Then she built an imperfect totem of undying, found his corpse in a half-burnt NMR cape, and forced his soul back.",
    notes:["Married Diamond at the restored Cathedral of Saint Michael the Archangel and became the NMR's first Empress.","Died in the incursion, carrying their child, and begged him to keep living."],
    links:["rm_diamond","rm_sage"] },

  { id:"rm_andrias", name:"Emperor Andrias", aka:"Second Emperor of the NMR", div:["RM"], faction:"Andrias' Empire", status:"DECEASED", dates:"Overworld 7921, Years 3–4", cls:"Aviation tactician",
    summary:"A capable, ambitious young officer whom Diamond named his successor because he saw himself in him. A corrupted wither arrow slowly warped him; he rebranded the Republic as Andrias' Empire and executed Fastmoney and his generals.",
    notes:["The two Emperors met in the ruins of L'mandoberg, in the room where they had parted. Diamond broke the curse of binding on Andrias's own axe and used it to take his head.",
      "CANON cross-reference: see Andrias, Main Omniverse."],
    links:["rm_diamond","andrias"] },

  { id:"rm_sage", name:"Sage of 7921", aka:"Leader of the West · Snowdin", div:["RM"], faction:"NMR · True NMR", status:"DECEASED (incursion)", dates:"Overworld 7921", cls:"Mage",
    summary:"Co-founder of the NMR. Claimed the western mountains and founded Snowdin, and rebuilt the Church of Saint Michael into a cathedral. Led the True New Mandalorian Republic against Andrias, and with Lyra recovered Diamond's body.",
    notes:["Signed the documents that dissolved the NMR. Died in the incursion blast at Diamond's trial."],
    links:["rm_diamond","rm_lyra","rm_panther7921"] },

  { id:"rm_panther7921", name:"IronPanther of 7921", aka:"Leader of the East · New Tipoca City", div:["RM"], faction:"NMR · Diamond's Memory", status:"DECEASED (incursion)", dates:"Overworld 7921", cls:"Engineer",
    summary:"Built the gleaming science city of New Tipoca City and co-created the nanotech fused into Diamond's netherite armor. During the inquisitions he founded the tiny neutral nation Diamond's Memory.",
    notes:["Died at the trial. Diamond carried his body out with him."], links:["rm_diamond","rm_sage"] },

  { id:"rm_roman", name:"Roman Emperor Diamond", aka:"Diamond of Overworld 51520", div:["RM"], faction:"Roman Empire of 51520", status:"ACTIVE", dates:"Overworld 51520", cls:"Variant (concealed power)",
    summary:"Cheerful, whimsical, humble. His capital is a cobblestone village and his navy is one pirate ship. He took the Fallen Emperor on a tour of the multiverse. When the Fallen Emperor grabbed his collar, he revealed his real power and turned the world into a white void: never touch him again.",
    notes:["The purest and most empathetic of the Diamond variants. He has never let his faith become a weapon."],
    links:["rm_diamond"] },

  { id:"rm_kai", name:"Kai", aka:"The Entity · Sage (alias)", div:["RM"], faction:"Area 50 · Kai's Castle", status:"ACTIVE", dates:"Overworld 101526", cls:"Voidspawn · Powers on loan from The Void",
    summary:"Once a simple farmer. Forbidden texts that fell from the sky cursed him with unimaginable power and took most of his memory. Now he soars over the realm terraforming, creating metahumans, and running dangerous experiments in Area 50. Entities don't have feelings or rights. Or so they say.",
    notes:["Powers include Void Energy blasts, Void Vortex, Abyssal Rot, Void-Maws, the Void-Spawn Kaelith, and summoning on the word \"Arise.\" He can grant and revoke powers.",
      "Answered an audience in The Void, rejected the shadow demon's lies, and shattered the magic mirror. His wounds no longer close on their own.",
      "Killed KeiKei on his throne for sitting in it."],
    links:["rm_chloe","elder","rm_diamond","rm_keikei"] },

  { id:"rm_chloe", name:"Chloe", aka:"The Blur · Whistle · Second Lore Keeper", div:["RM"], faction:"Whistlevania", status:"ACTIVE", dates:"Overworld 101526", cls:"Super speed (sugar-fueled) · Energy distortion field",
    summary:"A bright-eyed cartographer who arrived from nowhere with no memory, only a symbol in her thoughts. Mapped the land around spawn, built a dragon coaster, and founded Whistlevania. Kai gave her super speed and colorless hummingbird wings, and calls her his little sister.",
    notes:["Leaves a vortex of cherry blossom petals. The pink flower trail turned out to be a tracking method.",
      "Built a garden memorial to KeiKei in Whistlevania. Emperor Diamond's prayer stopped the rot there.",
      "Has learned, at great cost, that the multiverse is real."],
    links:["rm_kai","rm_diamond","rm_keikei"] },

  { id:"rm_aspen", name:"Aspen", aka:"The Authority", div:["RM"], faction:"Realm Owner", status:"ACTIVE", dates:"Overworld 101526", cls:"Realm Authority · Sovereign-Flame · the Aurelian",
    summary:"The undisputed owner of the realm. Rumored to be able to reset the world at will, though he never does. His Sovereign-Flame obeys only him and forces enemies to kneel. Rumors place a secret base beneath the waves.",
    notes:["The Fallen Emperor senses something deep and hidden locked in Aspen's soul, and makes it his priority to stay on Aspen's good side."],
    links:["rm_diamond","rm_kai"] },

  { id:"rm_panther", name:"IronPanther of 101526", aka:"Point-Break", div:["RM"], faction:"Mountain Mansion", status:"ACTIVE", dates:"Overworld 101526", cls:"Tech armor · Mjolnir",
    summary:"A secluded billionaire playboy with a Hall of Armors on a mountainside. His Mjolnir duplicates itself in flight, and he uses it to supercharge his suits.",
    notes:["Discovered the ancient Mount Wundagore and the Darkhold. Whether he will harness it is unknown."],
    links:["rm_kai","rm_diamond"] },

  { id:"rm_tyler", name:"Tyler", aka:"The Drunken Master", div:["RM"], faction:"Explorer", status:"MISSING (The Backrooms)", dates:"Overworld 101526", cls:"Drunken Fist (no powers)",
    summary:"One of the world's earliest explorers. He found unnatural tunnels slicing through the world and locked eyes with a hooded man in the sky. Paranoid, he chased the protection of the Sacred Cherry Blossom Forests until he fell out of time into The Backrooms.",
    notes:["The only one who truly knows TJ is not what he seems."], links:["rm_diamond","rm_crow"] },

  { id:"rm_crow", name:"Crow", aka:"The Botanist", div:["RM"], faction:"Spawn Tree House", status:"ACTIVE", dates:"Overworld 101526", cls:"Photosynthetic-Energy",
    summary:"A motherly figure whose grand tree house near spawn doubles as the central station of TJ's rudimentary rail system. She is a living battery who turns plants and objects into explosive weapons, and fights with thrown cards and a bo staff.",
    notes:[], links:["rm_omega"] },

  { id:"rm_omega", name:"Omega", aka:"The Assassin", div:["RM"], faction:"Crow's assistant · bar owner", status:"ABSENT", dates:"Overworld 101526", cls:"Precision · camo-suit",
    summary:"Crow's personal assistant. Patrons of his bar say he never misses. Give him a pen and he'll write an obituary.", notes:[], links:["rm_crow"] },

  { id:"rm_angel", name:"Angel", aka:"The Rocketeer", div:["RM"], faction:"Church fortress", status:"ACTIVE", dates:"Overworld 101526", cls:"Firework cannons · TNT bombardiers",
    summary:"One of the few citizens who seemed to be TJ's actual friend. Merged the village's three churches into one fortress and commanded an army of cats until a Kai experiment killed every animal in the world.",
    notes:[], links:["rm_diamond","rm_kai"] },

  { id:"rm_antikarma", name:"Anti-Karma", aka:"The Intruder", div:["RM"], faction:"Unaffiliated", status:"PLOTTING", dates:"Overworld 101526", cls:"Close quarters · battle royale",
    summary:"Moved into TJ's house uninvited. The Entity vaporized and resurrected him until the message got through. He now plots in the background for the day everyone's defenses break.",
    notes:[], links:["rm_diamond","rm_kai"] },

  { id:"rm_keikei", name:"KeiKei", aka:"The Phantom", div:["RM"], faction:"Kai's Castle (former resident)", status:"DECEASED → PHANTOM", dates:"Overworld 101526", cls:"Poltergeist",
    summary:"A kind, soft-spoken older woman. She sat on Kai's throne and he killed her with Abyssal Rot. Now she roams as a spirit who phases through walls, projects illusions, and slams doors.",
    notes:["Remembered in Chloe's garden memorial at Whistlevania."], links:["rm_kai","rm_chloe"] },

  { id:"elder", name:"The Elder", aka:"Voidspawn of the Highest Rank · the voice in the mirror", div:["RM","RB"], faction:"None (the seam)", status:"ACTIVE — FLAGGED", dates:"Born during the Megaverse Rebirth", cls:"Opposite of the Enders",
    summary:"A twisted leftover that slipped through the cracks when the old Megaverse was destroyed and the new one was built over it. The Enders were made on purpose to record and protect. The Elder was made by accident, and he keeps whatever he sees. He has been wearing The Void's voice since the seam opened.",
    notes:["Not a Primordial and not any named villain. Not stronger than Beatrice or the old Demonic Council; he is only advantaged by being born outside the old rules of Creation. Sukaran's seal missed him.",
      "Can pull damned souls across time. He cannot read the living, and he needs a door opened from the living side.",
      "Whatever he lends can be taken back. He keeps only what has looked into his mirror."],
    links:["rm_kai","blackhat","alastor","beatrice","rm_diamond"],
    omega:"CANON's oldest open anomaly ticket with no resolution path. Nihilista's notes on it are one line long: \"He is the sound a wound makes.\"" },

  // ================= ARCHIVE =================
  { id:"canon", name:"CANON", aka:"Central Archive of Nexus & Omniversal Narratives", div:["OG","RB","LG","RM"], faction:"Independent archive", status:"OPERATIONAL", dates:"Est. in the wake of the Megaverse Rebirth", cls:"Patron: Princess Nihilista",
    summary:"An archive that cross-references the records of every Omniverse and flags anomalies. Its motto: Nothing lost. Nothing forgotten.",
    notes:["Founding reason I: the Rebirth left errors behind, including scar tissue, unwritten beings, broken seams and contradictory records.",
      "Founding reason II: to keep the Omniverse and the Megaverse from forgetting their own history.",
      "CANON existed before Nihilista's sacrifice. She learned of it while still tangible. It is now fully backed and powered by her."],
    links:["nihilista","ranfus","elder"] }
];

/* ---------- CANON LINE (timeline) ---------- */
const EVENTS = [
  { y:"Before Time", sort:-9999, div:"OG", t:"Creation & the Fall", d:"God creates everything, including the Six Gems and the Cube of Virtue. The angels who rebel over mankind's elevated place are cast out. A few of the fallen see two visions: the Sacrifice on the Cross, and a mortal, sinful man named Diamond. The Demonic Council forms.", ref:"blackhat" },
  { y:"Heian Era", sort:-1000, div:"RB", t:"The Unwritten walks", d:"Sukaran's origin era on Earth Prime. Tokiko leads her cult and walks toward him when everyone else flees. Two prophecies are sealed in an imperial court archive.", ref:"sukaran" },
  { y:"2000", sort:2000, div:"OG", t:"Trevor Drago is born", d:"Texas, USA. He will become Wonder Boy, then Diamond.", ref:"diamond" },
  { y:"2012", sort:2012, div:"OG", t:"The Injustice Initiative is founded", d:"Battle of Houston. Founders include Roger Wilson, Buddy, Arachkick, Violet, Tempest, Steelbeak and Diamond.", ref:"roger" },
  { y:"2013", sort:2013, div:"RB", t:"Berlium Primus is born", d:"The future Hero of Tomorrow.", ref:"primus" },
  { y:"Pre-2018", sort:2015, div:"OG", t:"Powers & the Bad Time Trio", d:"Diamond receives raw Omniversal Energy and finds Crystal (Universe 2) and The White Knight (Universe 3). Blackest Night, Brightest Day, and the Civil War engineered by Astros follow.", ref:"crystal" },
  { y:"2018", sort:2018, div:"OG", t:"Vain, the Dead Zone & Andrias", d:"Vain erases 60% of all life. Diamond restores it as a cyborg and dies. Andrias inherits the Initiative and rots. The last drop of raw Omniversal Energy drags Diamond back from Purgatory, and Andrias explodes to dust in his own throne room.", ref:"andrias" },
  { y:"2019", sort:2019, div:"OG", t:"Cloaked Shadow's Loop breaks", d:"The Omniverse Core cracks. Diamond lives 1,000 years inside a black hole. The Axis Event follows, and 2% of all memory is gone forever. (CANON's founders would later call this the first proof that history can be lost.)", ref:"cloaked" },
  { y:"2020", sort:2020, div:"OG", t:"Kingdom Come & clone liberation", d:"Senator Toriss is revealed as Alastor and turns Cross into the Harbinger of Darkness. Primus's biological family is destroyed. Diamond removes the clones' inhibitor chips and gives them a choice.", ref:"cross" },
  { y:"April 2021", sort:2021.3, div:"OG", t:"Attack on Paradise City", d:"The Destructicons and the Decepticons strike on the city's opening day, and The Protectors die. 400,000 casualties. Roger Wilson falls. Diamond flies into the Devourer's mouth.", ref:"devourer" },
  { y:"2021", sort:2021.8, div:"OG", t:"Final Battle of the Omniverse", d:"Heaven intervenes. Black Hat falls: \"Evil never dies, it multiplies.\" Beatrice watches from the outskirts.", ref:"blackhat" },
  { y:"2022–2023", sort:2022.5, div:"OG", t:"The Megaverse opens", d:"Diamond meets the Court of Elders, Tanjiro, Ranfus, and Selena. Venessa becomes Empress of the Anime Multiverse. Null Void is found. The Demonic Council takes The Seed.", ref:"selena" },
  { y:"Holy Week 2024", sort:2024.2, div:"OG", t:"Douma, Paradox & Good Friday", d:"Lyric dies shielding Diamond from Douma. Paradox kills Diamond's parents. Diamond nearly kills Agent X and is absolved by Fr. Jim. An unidentified anomaly slips through the Omniverse 4 rift.", ref:"anom-o4" },
  { y:"May 3, 2024", sort:2024.4, div:"OG", t:"Final Battle for the Megaverse", d:"Selena and The Spider Supreme die. Black Hat becomes The Crimson Overlord. All That Remains fights through all nine circles of Hell, and God lets him recreate everything. THE MEGAVERSE REBIRTH. Its leftovers include Sukaran, the Primordials, and the Elder.", ref:"diamond" },
  { y:"May 17, 2024", sort:2024.45, div:"OG", t:"Victory, then retirement", d:"A celebration in Dimension 21,713. Diamond retires, suppresses his powers, and drives into the sunrise with Selena.", ref:"diamond" },
  { y:"Post-2024", sort:2025, div:"RB", t:"CANON is established", d:"An archive forms to cross-reference the remade Megaverse and flag the Rebirth's residual errors. Nothing lost. Nothing forgotten.", ref:"canon" },
  { y:"2029", sort:2029, div:"RB", t:"Rebirth begins", d:"Primus's ordinary life ends when Sukaran stirs in his soul. Venessa takes him as her student. The Dark Brethren Court assembles.", ref:"primus" },
  { y:"2030", sort:2030, div:"RB", t:"The Dead Void Showdown", d:"Diamond at 30% against Sukaran at 80%. Diamond falls to the Creation Cutting Slash, and Diamond and Primus together end Sukaran for good. Thassalaria wakes late in the year.", ref:"inc-deadvoid" },
  { y:"Season 3", sort:2030.5, div:"RB", t:"The Anomaly Incident", d:"Vero, wearing Diamond's body, seals Selena. Sukaran possesses Primus. Vegetarus is born. It is the worst night since the Final Battle.", ref:"inc-anomaly" },
  { y:"Films I–III", sort:2030.8, div:"RB", t:"Diamond returns", d:"The Oni empire falls and the New Generation confronts Sukaran. The films end with Diamond's resurrection.", ref:"diamond" },
  { y:"2031", sort:2031, div:"RB", t:"The Fall of Beatrice's Heaven", d:"The resurrected Diamond massacres the False Heaven court and kills Beatrice. Thornfall arrives in the Main Omniverse.", ref:"beatrice" },
  { y:"Season 8", sort:2031.5, div:"RB", t:"Nihilista's Sacrifice", d:"The final battle against the Queen of the Primordials. The Six Gems return as Heaven's Light. Nihilista enters a place beyond the Megaverse and becomes the lifeblood that sustains it.", ref:"nihilista" },
  { y:"2033–2034", sort:2033, div:"LG", t:"The four siblings are born", d:"Valerius, Decimus, Seraphina and Luce. The nanotech suit is split into four pieces, one for each child.", ref:"valerius" },
  { y:"2058", sort:2058, div:"LG", t:"The Reines line begins", d:"Venessa and Slay Reines's eight children begin to arrive.", ref:"slay" },
  { y:"2083", sort:2083, div:"LG", t:"The Disgraced Event ends", d:"\"The Bloodiest Year.\" Elena kills Jonas, Dante kills Elena, and Sarah is crowned Third Empress. The Initiative fractures and the aging curse begins.", ref:"inc-disgraced" },
  { y:"2105", sort:2105, div:"LG", t:"Sarah Reines dies", d:"At 86, after documenting everything.", ref:"sarah" },
  { y:"2121", sort:2121, div:"LG", t:"Trent Drago is born", d:"Diamond II. He builds the Ditrix and the Diamond succession.", ref:"trent" },
  { y:"~2135–2145", sort:2140, div:"LG", t:"Mirek's sacrifice", d:"He disobeys Eirene once, holds the field until sunrise, and becomes ash.", ref:"mirek" },
  { y:"~2145–2188", sort:2165, div:"LG", t:"Trent's crusade", d:"The criminal empires fall and Thornfall makes his last stand.", ref:"thornfall" },
  { y:"~2175–2185", sort:2180, div:"LG", t:"The Abysmal Trigger", d:"The Rowan branch murders Caelum, and Nera begins the purge.", ref:"nera" },
  { y:"2228", sort:2228, div:"LG", t:"The Final Stand", d:"Ace dies at 65 breaking The Faker's coalition. Primus dies at 215. The Initiative ends after 216 years. Tempest and Ronan are lost in time.", ref:"inc-finalstand" },
  { y:"2232", sort:2232, div:"LG", t:"Reconciliation at the memorial", d:"Leo and Aria meet at Diamond's statue. The Faker and the Queen of the Dead are destroyed, and the bloodlines are restored in peace.", ref:"inc-reconcile" },
  { y:"2236", sort:2236, div:"LG", t:"Azrael Drago is born", d:"Diamond V, the strongest Drago in history.", ref:"azrael" },
  { y:"2306", sort:2306, div:"LG", t:"Tempest & Ronan resurface", d:"In Azrael's era, after 78 years lost in time.", ref:"tempest" },
  { y:"Far Future", sort:2500, div:"LG", t:"The story he promised to tell", d:"Cassian, Diamond X, tells the whole Drago story by a campfire.", ref:"cassian" },
  // Realm branch
  { y:"7921 · Year 1", sort:3001, div:"RM", t:"Founding & the Vex War", d:"Diamond, IronPanther and Sage found the NMR. Vex's assault on L'mandoberg starts a war. The Peacekeepers fall, and Vex is slain in his own castle.", ref:"realm" },
  { y:"7921 · Year 2", sort:3002, div:"RM", t:"Los Antiguos & the Council of Leaders", d:"The Chimera discovers a northern continent. King Ramon allies with the NMR, and Diamond splits his power into sectors.", ref:"realm" },
  { y:"7921 · Year 3", sort:3003, div:"RM", t:"The War of Calamity", d:"The Brotherhood of Calamity strikes. A double agent opens the capital, and Diamond detonates his castle and dies. \"Remember Diamond.\"", ref:"realm" },
  { y:"7921 · Year 4", sort:3004, div:"RM", t:"The Empire & the Return", d:"Andrias's inquisitions split the mainland. Lyra's totem resurrects Diamond, who takes Andrias's head in the ruins. A wedding follows.", ref:"realm" },
  { y:"7921 · Year 5", sort:3005, div:"RM", t:"The Sky Breaks", d:"The NMR is dissolved into the Commonwealth of United Souls. An incursion destroys Overworld 7921, and Diamond escapes alone.", ref:"inc-incursion" },
  { y:"101526", sort:3010, div:"RM", t:"TJ arrives", d:"A sky of rifts drops the forbidden library. A peasant boy reads it. The Emperor takes the name TJ and starts digging.", ref:"rm_diamond" },
  { y:"101526 · Nov 27", sort:3011, div:"RM", t:"Chapter 1: The Cathedral Defilement", d:"Kai visits on an Ender Dragon. Chloe defiles the cathedral, and the Emperor drops his humble act. KeiKei dies.", ref:"inc-cathedral" },
  { y:"101526", sort:3012, div:"RM", t:"Chapter 2: The Void Audience", d:"Kai answers The Void's call and meets the damned. He refuses the Elder and shatters the mirror.", ref:"inc-void" },
  { y:"101526", sort:3013, div:"RM", t:"What the Garden Kept", d:"Emperor Diamond visits Whistlevania. He stops the rot on KeiKei's memorial and tells Chloe the multiverse is real.", ref:"rm_chloe" }
];

/* ---------- INCIDENT REPORTS ---------- */
/* Text inside [[double brackets]] renders as a redaction bar that can be clicked to declassify. */
const INCIDENTS = [
  { id:"inc-deadvoid", code:"IR-2030-DV", title:"The Dead Void Showdown", div:"RB", sev:"OMEGA", when:"2030 · The Dead Void",
    body:["Diamond, five years retired, was pulled back to face the King of Omnicide. Before Sukaran he fought Zephyrus and Prometheus, two artificial constructs built to analyze him.",
      "A nuke detonated with Diamond inside the blast radius. After two minutes of white silence a figure limped out of the rubble, and the base erupted: Primus shouted that Diamond had won.",
      "Alone, Diamond felt something wrong. It was too quiet. He kept smiling for the broadcast. [[A warm stinging sensation spread below his stomach.]] Sukaran emerged missing limbs and explained his own victory to a Megaverse that was forced to listen. The broadcast cut out on [[Diamond's corpse, tears still flowing, the smile fading.]]",
      "Messengers carried a photograph of the body across the Megaverse. Ranfus closed the book."],
    outcome:"Diamond killed. Sukaran later destroyed permanently by Diamond and Primus. Prophecy I fulfilled: \"These two shall meet where nothing lives.\"" },
  { id:"inc-anomaly", code:"IR-S3-AI", title:"The Anomaly Incident", div:"RB", sev:"OMEGA", when:"Rebirth Season 3 · one night",
    body:["The worst night since the Final Battle, and a conclusive Dark Brethren Court victory.",
      "In a subway station in the Omniverse That Never Sleeps, Vero spoke one word in Diamond's voice: \"Selena.\" Her Cosmic Chaos read the body as Diamond's. Her heart did not. He pulled the stitching from the scalp, and Diamond's right hand [[shook, glowed blue, and went for Vero's throat]] before it was forced back. \"Entomb.\"",
      "Meanwhile, Sukaran possessed Primus to restore his true form, and Sora and the Oni turned civilians into the plant kaiju Vegetarus. Hero and civilian death tolls were massive.",
      "Sage and IronPanther reconciled in the chaos."],
    outcome:"Selena sealed in the Prison Realm. The Council censured Venessa. There were calls to execute Primus. An in-universe classified report exists." },
  { id:"inc-disgraced", code:"IR-2083-DE", title:"The Disgraced Event", div:"LG", sev:"RED", when:"Ends 2083 · \"The Bloodiest Year\"",
    body:["Manipulated by Ryn, five of Venessa's eight Reines children weaponized the Injustice Initiative to hunt Diamond's four children, who lived as fugitives sheltered by Corvin's kingdom.",
      "Elena held 17 worlds hostage with biometric fail-safes: arresting her would trigger self-destruction, and killing her would ruin the siblings' names. A Cosmic Chaos clone of Dante stood in formation while [[the real Dante shot Elena from behind the throne.]] The Initiative's legitimate failsafe reasserted itself. All 17 worlds held. \"For Jonas.\"",
      "Sarah was crowned Third Empress beneath the restored seal. All four siblings attended separately."],
    outcome:"The Initiative splintered and never regained its prestige. The Reines aging curse began, and so did a two-century feud." },
  { id:"inc-finalstand", code:"IR-2228-FS", title:"The Final Stand", div:"LG", sev:"RED", when:"2228",
    body:["The Faker, the Ion Sovereign, the Chrono Raiders, Nyssara the Echo Queen and the Red Comets launched a coordinated assault on what remained of the Initiative.",
      "Ace Drago, Diamond III, and the entire roster died in one act of glory and broke the coalition. [[The Faker, carrying Mirek's DNA, escaped.]]",
      "In the same year Berlium Primus died at 215, and the Ion Sovereign threw Tempest and Ronan out of time."],
    outcome:"The Injustice Initiative ended after 216 years." },
  { id:"inc-reconcile", code:"IR-2232-RC", title:"Reconciliation at the Memorial", div:"LG", sev:"GOLD", when:"2232 · Diamond's memorial statue",
    body:["Leo Drago and Aria Reines met at the statue of Trevor Drago. The long-lived witnesses converged on the same place: Professor Henry, Dusk and her son, and the revenant Raptura. Primus was present only by his absence.",
      "With the five J-Pop Reines sisters, Nyx, and the Ashborns out of hiding, Aria awakened Restore, Purify and Overwrite. Together they destroyed The Faker and the Queen of the Dead.",
      "The aging curse broke."],
    outcome:"The bloodlines were restored in peace. Every fighter's line traces back, however distantly, to Diamond and Selena." },
  { id:"inc-incursion", code:"IR-7921-INC", title:"The Incursion of Overworld 7921", div:"RM", sev:"OMEGA", when:"Overworld 7921 · Year 5, October",
    body:["The sky cracked like glass and another universe approached. Diamond had ignored the distress messages from neighboring universes. His research into incursions was found and misread as proof that he caused them.",
      "He was put on trial before William, Sage, Panther and Alex. William announced they were already at war with the other universe, and the other universe fired back. [[One explosive landed at the trial. Alex, Panther, and Sage died instantly.]]",
      "Beneath the earth, at William's escape rocket, [[Diamond stabbed William in the back and cut him in two.]] William took his left eye.",
      "Lyra, carrying their child, begged him to let them go and keep living. He carried her body and the bodies of Panther and Sage onto the rocket and escaped as the two universes collided."],
    outcome:"Overworld 7921 destroyed. One survivor. The rift delivered him to Overworld 101526." },
  { id:"inc-cathedral", code:"IR-101526-C1", title:"The Cathedral Defilement", div:"RM", sev:"AMBER", when:"Overworld 101526 · November 27",
    body:["Chloe hauled animal waste from Whistlevania to dump inside the Cathedral of Saint Michael the Archangel as a \"harmless prank.\" The Emperor descended from the sky. A Void-Maw summoned by Kai bit her repeatedly (\"Not the booty muncher!\"). The Emperor used Cleave and took her right arm, which regrew unnaturally.",
      "The Emperor arrived at Kai's castle in full regalia: crown, robes, runes. He sentenced Chloe to community service, not the prison tube. At dinner he slurped his soup from the bowl and tested whether this Kai was the Sage he had lost. \"That is what brings me joy.\" [[This Kai was no Sage.]]",
      "Back at the castle, Kai killed KeiKei on his throne. At Panther's mansion the Emperor shouted \"LET. HER. GO.\" and snapped his fingers."],
    outcome:"The Cathedral exterior was completed after three years. Kai's ego took its first crack." },
  { id:"inc-void", code:"IR-101526-C2", title:"The Void Audience", div:"RM", sev:"OMEGA", when:"Overworld 101526 · The Void",
    body:["For the first time, The Void spoke. Kai entered the magic mirror body and soul and was granted \"an audience of other blackened souls\": the damned from across the Omniverse's history.",
      "A guide with a Trans-Atlantic accent showed him a hallway of portraits, including one titled \"The Fall of Beatrice's Heaven. Diamond killing Beatrice — 2031 AD.\" \"Our sight ended long before these portraits began.\"",
      "A shadow demon with no lower body pushed lies: overthrow your Diamond, purge his variants. From far below came [[a slow, wet grinding, as if something enormous was chewing.]] Kai forced the shadow into the floor and named the impostor: \"You are not The Void.\"",
      "The Elder showed Kai dying alone in every universe. Kai shattered the mirror."],
    outcome:"The mirror is broken. Kai's wounds no longer heal. The Elder is flagged." }
];

/* ---------- ANOMALY DESK (continuity flags) ---------- */
const ANOMALIES = [
  { id:"anom-death", code:"AF-001", title:"Diamond's Death vs. the Disgraced Event", status:"UNDER REVIEW",
    a:"Sukaran records: Diamond dies in the 2030 Dead Void Showdown.", b:"Chronology records: Diamond retired from 2032 and was alive (about 83) during the Disgraced Event.",
    note:"Probable reconciliation: the resurrection at the end of the Rebirth films (2030–31) allows a later retirement. Awaiting the Author's ruling." },
  { id:"anom-o4", code:"AF-002", title:"Unidentified Survivor, Omniverse 4", status:"OPEN",
    a:"During Douma's rift event, one anomaly slipped through the cracks and watched Diamond and Douma fight over the lava.", b:"Omniverse 4 never fully recovered. Demons persist even after Muzan's death.",
    note:"Classified as a Rebirth residual error. The anomaly carries into Rebirth. Identity unknown." },
  { id:"anom-thass", code:"AF-003", title:"Thassalsa / Thassalaria", status:"OPEN",
    a:"Drago records: \"Thassalsa,\" Douma-inspired, ended by Selena.", b:"Rebirth records: \"Thassalaria,\" human name Tokiko.",
    note:"Same entity, two spellings. Filed under Thassalaria pending ruling." },
  { id:"anom-sukaran", code:"AF-004", title:"Sakana → Sakaruun → Sukaran", status:"RESOLVED",
    a:"Early records: Sakana, then Sakaruun.", b:"Locked: Sukaran, King of Omnicide.",
    note:"Older broadcasts still say \"Sakana.\" The archive keeps both, because nothing is lost." },
  { id:"anom-tempest", code:"AF-005", title:"Tempest & Ronan at the 2232 Battle", status:"OPEN",
    a:"Lost in time by the Ion Sovereign from 2228 to 2306.", b:"Listed among the 2232 alliance against The Faker.",
    note:"Either a temporal echo or a roster error. Possibly a loop worth exploiting." },
  { id:"anom-trek", code:"AF-006", title:"Dusk's Son: Trek or Jek?", status:"OPEN",
    a:"Chronology chat: Trek.", b:"Character chat and Rebirth records: Jek.", note:"Filed as Trek / Jek." },
  { id:"anom-raptura", code:"AF-007", title:"Raptura or Velryn", status:"OPEN",
    a:"Shortlist: Raptura.", b:"Shortlist: Velryn (also Velora).", note:"Revenant does not care what you call her." },
  { id:"anom-retire", code:"AF-008", title:"Length of Diamond's Retirement", status:"OPEN",
    a:"Dead Void records: five years retired.", b:"Selena's recollection: about seven years together (2022 to about 2029).",
    note:"May reflect years married versus years retired. Flagged." },
  { id:"anom-douma", code:"AF-009", title:"Date of the Douma Mission", status:"OPEN",
    a:"Mission headline: February 2024.", b:"Timeline: around Holy Week (late March 2024).", note:"Omniverse 7,467 clocks run strange. Flagged anyway." },
  { id:"anom-sister", code:"AF-010", title:"Name of Ross's Sister", status:"OPEN",
    a:"Proposed: Freya.", b:"Alternatives: Seren, Isolde, Varyn.", note:"She would prefer a classification number." },
  { id:"anom-films", code:"AF-011", title:"Contents of the Rebirth Films", status:"OPEN",
    a:"Film I: the fall of the Oni empire.", b:"Film I: the full ESE confrontation with Ross. The Dead Void film's placement is also unsettled.",
    note:"Crystal's revenge and the loss of Diamond's body are filed under Season 5 for now." },
  { id:"anom-ryn", code:"AF-012", title:"Ryn's Identity & the Trigger of 2083", status:"SEALED",
    a:"Ryn is a resurrected ESE officer.", b:"The exact trigger of the Disgraced Event is not recorded.", note:"Sealed at the Author's discretion." },
  { id:"anom-realm", code:"AF-013", title:"Two Diamonds, One Name", status:"RESOLVED",
    a:"Realm Diamond: Fallen Emperor of Overworld 7921.", b:"Prime Diamond 1: Trevor Drago.",
    note:"Locked rule: they are different people. Trevor's deeds belong to Trevor alone. Cross-referencing them is permitted; merging them is not." }
];

/* ---------- ATLAS ---------- */
const LAYERS = [
  { n:"Megaverse", d:"The top-level framework, holding many Omniverses. Rebuilt in 2024 by All That Remains. Now sustained by Nihilista from beyond its edge." },
  { n:"Omniverse", d:"A cluster of Multiverses. The Main Omniverse is Diamond's home; its Core cracked under Cloaked Shadow and was destroyed and restored in 2024." },
  { n:"Multiverse", d:"Universes branching together: Marvel, DC, Star Wars, the Anime Multiverse, the Dark Multiverse." },
  { n:"Timelines", d:"Branches of a universe. Paradox, the Loop and the Chrono Raiders all abuse them." },
  { n:"Dimensions", d:"Pocket realms and kingdoms: Asteria, Dimension 21,713, the Dimension of the Enders, the Prison Realm." },
  { n:"Worlds / Overworlds", d:"Single worlds. The Realm Division catalogues Overworlds by number." }
];
const PLACES = [
  { n:"Main Omniverse", k:"Omniverse", d:"Diamond's home. Earth Prime, Paradise City, Houston, Sanctuary Base at the Core." },
  { n:"Omniverse 2", k:"Omniverse", d:"The Court of Elders, later the Amalgamverse." },
  { n:"Omniverse 3", k:"Omniverse", d:"Destroyed in April 2024 and restored. Site of the vambie arc." },
  { n:"Omniverse 4", k:"Omniverse", d:"The Anime Omniverse, Tanjiro's home. Demons persist; see AF-002." },
  { n:"Omniverse 5", k:"Omniverse", d:"The vampires' Omniverse." },
  { n:"Omniverse 8", k:"Omniverse", d:"Home of the Megaverse Council's former leader, a Diamond variant who preached Canon Events." },
  { n:"Omniverse 9", k:"Omniverse", d:"Destroyed by vampires." },
  { n:"Omniverse 7,467", k:"Omniverse", d:"The Omniverse That Never Sleeps: casinos, racing, eternal nightlife." },
  { n:"Omniverse 1,000,000", k:"Omniverse", d:"Null Void's home, dying when it was found." },
  { n:"Omniverse 6,666,666", k:"Omniverse", d:"The Demonic Council's base and site of the 2024 Final Battle." },
  { n:"Omniverse 7,777,777", k:"Omniverse", d:"The Alphaverse, under King Alexander. The Matrix of Eternity was forged here." },
  { n:"Dimension 21,713", k:"Dimension", d:"King Mordred's kingdom, where the Megaverse Council rebuilt. Site of the 2024 victory celebration." },
  { n:"The Dead Void", k:"Location", d:"Where Daisy Noire died and Diamond met Sukaran. NOT The Void of the Realm." },
  { n:"The Netherworld", k:"Afterlife", d:"Heaven, Purgatory, Hell and the Netherworld sit inside Creation. The damned keep their opinions." },
  { n:"The Seam", k:"Anomaly", d:"Where the new Megaverse was built over the old one's ruins. Nothing lives there, least of all time. The Elder lives there." },
  { n:"Overworld 7921", k:"Overworld", d:"The AoB world, 2021–2026. Home of the New Mandalorian Republic. DESTROYED by incursion." },
  { n:"Overworld 101526", k:"Overworld", d:"The current Realm: Area 50, Whistlevania, the Cathedral, the Mountain Range of the Ancients." },
  { n:"Overworld 51520", k:"Overworld", d:"The Roman Emperor's humble world: a cobblestone capital and one Sanctum Sanctorum." },
  { n:"Realm 112326", k:"Realm", d:"Not an Overworld. A bridge between Realm and Omniverse records. File restricted." }
];
const ARTIFACTS = [
  ["Six Gems of Creation","Main Omniverse. Returned in a new form in Season 8 as Heaven's Light."],
  ["Cube of Virtue","Second Omniverse. Carried by Ben 10 as Alien X in All That Remains."],
  ["Matrix of Eternity","Forged in the Alphaverse and repaired with Heavenly Light. Destroyed the Devourer."],
  ["Sword of the Omniverse","Splits into the Sword of Light and the Sword of Darkness."],
  ["Mark 100","Diamond's nanotech suit. Split four ways, reawakened in Trent's blood, worn white by Leo."],
  ["The Ditrix","Trent's matrix of absorbium and celestial crystals. It communes with every Drago soul in Paradise, and whoever wields it carries the Diamond name."],
  ["Dagger of Despair","Used to strike Diamond in the Civil War, and again by Vain."],
  ["The Seed","Held by The Researcher. Taken by the Council to erase 5,000,000 Omniverses."],
  ["The Forbidden Library","Fell from Overworld 7921 into 101526. Made the Entity."],
  ["The Magic Mirror","Kai's door to The Void. Shattered."]
];
const GLOSSARY = [
  ["Omniversal Energy","Grants any conceivable power, but the user must keep training it or risk losing it."],
  ["Cosmic Chaos","Selena's force, the oldest living force in Creation."],
  ["All That Remains","The fusion of Diamond (Six Gems), Ben 10 as Alien X (Cube of Virtue), and Xavier in his Sacred Scarab phase (Matrix of Eternity)."],
  ["Canon Events","Omniverse 8 Diamond's belief in fixed fates. Diamond rejects it: free will. (CANON the archive takes no position. It just takes notes.)"],
  ["The Enders","A benevolent race created to document events and individuals perfectly. Prophetic and healing Celestial Blessings."],
  ["Thiren","Animal-human hybrids born of the Megaverse's restoration. Their struggle asks who gets a second chance."],
  ["Apex-Born","Mixed demon/angel, primordial/demon or angel/eldritch heritage. An Apex-Born child of a human parent is stronger than the Apex-Born parent."],
  ["Alternates","Shape-shifters. Slay Reines was one."],
  ["Triple-aging curse","Reines envy made flesh: two to three times normal aging, broken by Aria's generation."],
  ["Incursion","Two universes colliding, destroying both. It ended Overworld 7921."],
  ["Abyssal Rot","Void corruption from the Entity's touch. It keeps working after the body dies."],
  ["Soul Manipulation","A perk of Diamond variants. More refined than simple telekinesis."],
  ["GAO","The Grand Army of the Omniverse. It serves the Republic first and the Initiative second, though clone loyalty runs the other way."],
  ["ESE","The Eternal Sovereign Empire: real utopia for the compliant, birth-assigned class metrics, hidden labor camps."]
];

/* ---------- BLOODLINES ---------- */
const DRAGO_TREE = [
  { g:"Founders", m:[["diamond","Trevor (Diamond)"],["selena","Selena"],["venessa","Venessa (adopted)"]] },
  { g:"Gen 2 · b. 2033–34", m:[["valerius","Valerius / Vergil"],["decimus","Decimus / Dante"],["seraphina","Seraphina"],["luce","Luce"]] },
  { g:"Gen 3 · Era of Weakness", m:[["caesar","Caesar"],["colubro","Colubro"],[null,"Avis †"],[null,"Ashborn (hidden)"]] },
  { g:"Gen 4 · Renaissance", m:[["trent","Trent / Diamond II"],["lupus","Lupus"]] },
  { g:"Gen 5 · The Last Stand", m:[["ace","Ace / Diamond III"],["tempest","Tempest & Ronan"],[null,"Loba"]] },
  { g:"Gen 6", m:[["leo","Leo / Diamond IV"],["ashborns","Devin & Valorie Ashborn"]] },
  { g:"Gen 7", m:[["azrael","Azrael / Diamond V"]] },
  { g:"Far Future", m:[["cassian","Cassian / Diamond X"]] }
];
const REINES_TREE = [
  { g:"Founders", m:[["venessa","Empress Venessa"],["slay","Slay Reines"]] },
  { g:"The Eight · from 2058", m:[["elena","Elena †"],["jonas","Jonas †"],[null,"Tomas"],[null,"Cassia ⚠"],[null,"Rowan ⚠"],["mirek","Mirek"],["sarah","Sarah"],[null,"Helena"]] },
  { g:"Sarah's Line", m:[["lucas","Lucas"],["eirene","Lady Eirene"]] },
  { g:"Clones", m:[["caelum","Caelum & Lyra"]] },
  { g:"The Purge", m:[["nera","Nera"]] },
  { g:"Curse-breaker", m:[["aria","Aria"]] },
  { g:"Helena's Branches", m:[["alexandria","Alexandria (civic)"],[null,"Gerald & Ferdinand"],[null,"Dr. Penelope"],[null,"Five J-Pop Sisters (thiren)"],[null,"Nyx (full thiren)"]] },
  { g:"Revenant (Cassia/Rowan)", m:[["raptura","Raptura / Velryn"]] }
];
const HERITAGE = [
  ["Leo Drago","46.9%","Cat thiren 25, horse thiren 25, Diphloid 3.1"],
  ["Azrael Drago","23.4%","Angel ~25, demon ~25, cat thiren 12.5, horse thiren 12.5, Diphloid 1.6"],
  ["Tempest & Ronan","31.25%","Dark elf 50, forest spirit 12.5, Alternate 6.25"],
  ["Devin Ashborn","~1.56%","Tiefling ~40, elven ~28, reptilian ~20, other ~9, Ether-kin ~1.56"],
  ["Valorie Ashborn","~1.56%","Tiefling ~35, elven ~30, reptilian ~25, other ~7, Ether-kin ~1.56"]
];

/* ---------- REALM: OVERWORLD 7921 CHRONICLE ---------- */
const REALM_YEARS = [
  { y:"Year One", t:"The Founding and the First War", p:[
    "In the beginning the world was vast and unclaimed. Three powers rose: the New Mandalorian Republic (Diamond, IronPanther, Sage), the Vexpire (Vex, Fastmoney, Hyperlucas), and the Peacekeepers (Em Psalm, PeacefulBee).",
    "Diamond built the capital, L'mandoberg, on the southern frontier. Sage founded Snowdin in the mountains. Panther built New Tipoca City on the eastern coast. The people elected Diamond Emperor because he had held Vex back.",
    "Vex's assault on L'mandoberg destroyed shelters full of innocents, and the NMR declared war. Vex turned his new navy on the Peacekeepers, whose survivors fled north. Fastmoney and other generals leaked intelligence. Diamond, Sage and Panther stormed Vex's castle and slew him.",
    "Settlement: the NMR held the entire mainland, except Pandemonium, a tiny purple dot in a sea of NMR red ruled by Fastmoney."]},
  { y:"Year Two", t:"Reconstruction and Los Antiguos", p:[
    "The Church of Saint Michael the Archangel survived every sack of the capital, so Diamond had Sage raise it into a cathedral.",
    "Diamond took his destroyer, The Chimera, into the unexplored northern ocean and found the surviving Peacekeepers living in Los Antiguos. Its people feared a prophecy of death spreading across the whole world.",
    "King Ramon had aircraft; Diamond had soldiers and weapons. They joined forces. Diamond created the Council of Leaders: South (Diamond), West (Sage), East (Panther), Overseas (Ramon), Center and North (William)."]},
  { y:"Year Three", t:"The War of Calamity", p:[
    "Pirates under a new banner, The Brotherhood of Calamity, bombed New Tipoca City. The Soulless pinned down Los Antiguos. A bio-chip in the western water supply turned Sage's own people against him.",
    "Andrias rose from the ranks with small, fast, durable aircraft. Then, at the Third Battle of L'mandoberg, a double agent shut down the defenses.",
    "Diamond gave his final will to Andrias, sent him away on his fastest horse, and detonated the End Crystals beneath his castle, killing TBC's general and every escaped war criminal. Diamond died with them.",
    "\"Remember Diamond. Remember L'mandoberg.\" Andrias was crowned aboard The Chimera. A corrupted wither arrow found him."]},
  { y:"Year Four", t:"The Empire and the Return", p:[
    "Paranoid, Andrias rebranded the Republic as Andrias' Empire and executed Fastmoney. The mainland split into the True NMR (Sage), The Fire (William), and Diamond's Memory (Panther).",
    "Lyra crossed the ocean with an imperfect totem of undying. She and Sage searched the ruins and found a corpse in a half-burnt cape with gold highlights. The ritual was rushed. A burst of color, skin and hair regrowing: Diamond leapt to his feet.",
    "The cost: he came back jaded, feral, and hungry for power through nanotech and the mystic arts.",
    "The two Emperors dueled in the ruins, in the same room where they had parted. Diamond took Andrias's head with Andrias's own axe. L'mandoberg was rebuilt, and Diamond and Lyra were married at the Cathedral of Saint Michael."]},
  { y:"Year Five", t:"The Seeds of the End", p:[
    "Calls for democracy weakened the Republic. A man named Alex planned a peaceful overthrow.",
    "Diamond began seeing visions of other lives. Then the Roman Emperor of Overworld 51520 stepped out of his multiversal machine and showed him the Brothers' Cave, Kai Supreme, the Infinite Judgement Hall, and the Cherry Blossom Mountains. Diamond called them weaklings, grabbed his variant's collar, and woke up at his desk.",
    "He ignored the incursion warnings until he saw one happen with his own eyes. A protest of a hundred citizens, the first in the city's history to destroy nothing, ended the NMR. Sage, Panther and Ramon had all signed. It became the Commonwealth of United Souls.",
    "In exile, Lyra told him she was pregnant. The violence left him. Then, in October, the sky broke."]}
];

/* ---------- NIHILISTA TRANSMISSIONS ---------- */
const TRANSMISSIONS = [
  "I can feel every star you have ever named. Keep naming them.",
  "If a record contradicts itself, do not delete either version. Flag it. Truth is patient. So am I, now.",
  "My mother taught me that to rule is to own. I learned on my own that to sustain is to serve.",
  "The seam is quiet tonight. Thank whoever is on watch.",
  "Do not mourn my independence. I traded it for everyone else's.",
  "My father was never written. I was written twice: once by them, and once by my choice.",
  "Agent, your coffee has gone cold. So has the outer rim of Omniverse 9. Fix one of them.",
  "Nothing lost. I made sure. Nothing forgotten. That part is your job.",
  "I heard of you when I still had hands. I hoped you would still be here when I didn't. You were.",
  "Someone in the Realm Division keeps reading the Overworld 7921 file at night. Let them.",
  "Every Omniverse is heavier than it looks. Every one of them is worth carrying.",
  "The Enders write it down. You check it twice. I hold the page open."
];

/* ---------- ORIENTATION SCRIPT ---------- */
const ORIENTATION = [
  "Welcome, Variant, to CANON: the Central Archive of Nexus & Omniversal Narratives.",
  "In 2024, All That Remains fought through every circle of Hell and was permitted to recreate everything. The Megaverse was reborn.",
  "But a rebirth is a healing, and healings leave scars. Beings that were never written. Seams where old and new never closed. Records that disagree with themselves.",
  "So we were founded. Reason one: to cross-reference every record in every Omniverse and flag the errors the Rebirth left behind.",
  "Reason two: to make sure the Omniverse and the Megaverse never forget their own history. Two percent of all memory was lost once, in the Axis Event. Never again.",
  "Then came Princess Nihilista, daughter of the Queen of the Primordials and the King of Omnicide. She chose the heroes anyway.",
  "She heard of us while she still had a body. When she gave that body up to sustain the Megaverse from somewhere beyond it, she kept sending word. Today her essence powers this archive.",
  "Your clearance is limited. Your curiosity is not. Browse the Personnel Files, walk the Canon Line, and if you find something that doesn't add up, report it to the Anomaly Desk.",
  "Nothing lost. Nothing forgotten."
];
