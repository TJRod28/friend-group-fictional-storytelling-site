/* CANON DATA · The Chronicles · Volume IV: THE REALM (Minecraft spinoff)
   The first five chapters are built automatically from realm.js (the Overworld 7921 years).
   Everything after that is written below. Keep future plot OUT of this file — friends read it! */
window.CHRONICLES = window.CHRONICLES || [];
CHRONICLES.push({
  id: "realm",
  vol: "VOLUME IV",
  title: "THE REALM",
  sub: "A spinoff jurisdiction. The Emperor of a world that no longer exists, and the strange new Overworld he landed in.",
  div: "RM",
  chapters: REALM_YEARS.map(function (y) {
    return { t: y.t, era: "Overworld 7921 · " + y.y, body: y.p, refs: ["rm_diamond"] };
  }).concat([
    { t: "The Last Day of Overworld 7921", era: "Overworld 7921 · Year Five, October",
      body: [
        "In the joy of his coming child, Diamond had forgotten the incursions. When the sky cracked, he rushed Lyra to the old capital and was arrested at the gates. His old research had been found and read as proof that he caused the collisions. He stood trial before William, Sage, Panther and Alex while another universe filled the sky.",
        "William, calm and confident, told him they were already at war with it and had sent every weapon of mass destruction into its orbit. The other universe fired back. One explosive landed on the trial, and Alex, Panther and Sage died instantly.",
        "William ran for the chambers beneath the earth, where he'd built an escape rocket for a select few. Diamond followed him. Before the last door opened, Diamond stabbed him in the back. William cut out his left eye trying to kill him, and Diamond cut him in two.",
        "On the surface, under falling fragments of planets and moons, a hand came out of the rubble and closed around his ankle. It was Lyra, holding on with the last of her magic. His cursed techniques only made her pain worse. She begged him to let her and their child go, and to keep living for them and for the people they had once cared so much about.",
        "He carried her onto the rocket and brought Panther and Sage's bodies with his magic, along with everything of importance he could save. The two universes collided and tore a rift between space and time, and the rift pulled him through."
      ], refs: ["inc-incursion","rm_lyra","rm_diamond"] },

    { t: "TJ", era: "Overworld 101526 · Arrival",
      body: [
        "He landed in a fresh, untouched Overworld under a sky full of tiny rifts that dropped junk and wreckage at random. One of them dropped the forbidden library that Lyra and Sage had once studied. Among the books was a poor peasant boy who looked like Sage.",
        "Diamond watched from the shadows as the boy read. He could have stopped him. But he sensed the boy's potential, and he was terribly alone, and he wanted to see what would happen. The boy learned magic and cursed techniques quickly, losing pieces of himself and his sanity as he did. What an interesting anomaly, Diamond thought. My own little Entity.",
        "Diamond destroyed his rocket and took up a simple life, like the Roman Emperor he had mocked. He called himself TJ, a name borrowed from a variant he had glimpsed. He took a villager's house, stored his dead world in secret rooms underground, and at night practiced techniques that let him dreamwalk into the lives of his other variants.",
        "One thing worried him: this world's Aspen. Something deep and hidden in Aspen's soul could put the Entity in its place quickly. TJ made it his priority to stay on Aspen's good side. As for this world's Kai and Panther, they looked nothing like the friends he had lost."
      ], refs: ["rm_diamond","rm_kai","rm_aspen"] },

    { t: "The Cathedral Defilement", era: "Overworld 101526 · Chapter 1 · November 27",
      body: [
        "For nearly three years TJ had been building the Cathedral of Saint Michael the Archangel in the Mountain Range of the Ancients, so isolated that he had almost forgotten everyone's faces, and they had almost forgotten him. Then Kai landed outside on an Ender Dragon and took him on a tour of how much the world had changed: his castle, the old village, Aspen's lab, an abandoned pizzeria, a statue to a King of the Monsters, and Tyler's empty house. TJ studied every display of Kai's power, right up until the webbing incident. He demanded to go home immediately.",
        "An hour later, Kai's adopted sister Chloe decided the cathedral's \"hermit\" needed a harmless prank and hauled a load of animal waste from Whistlevania onto sacred ground. TJ descended from the sky. A Void-Maw summoned by Kai bit her repeatedly. (\"Not the booty muncher!\") TJ used Cleave and took off her right arm, which grew back in a way that wasn't natural.",
        "That night he arrived at Kai's castle as an Emperor, with crown, robes and runes, and his cape moving like a separate living thing. His face had changed since that afternoon. In the prison she and Kai had built together, Chloe noticed that lava bent beneath his feet. He sentenced her to community service instead of the tube.",
        "At dinner he slurped soup straight from the bowl and asked Kai what brought him joy. Kai set Chloe and KeiKei on fire with lightning and smiled: \"That is what brings me joy.\" That was all TJ needed. This Kai was no Sage.",
        "Back in the castle, Kai killed KeiKei for sitting on his throne while Chloe begged on her knees. At Panther's mansion, Kai threw Chloe against the ceiling again and again until TJ shouted, \"LET. HER. GO.\" and quietly snapped his fingers. Kai met his eyes. Someone had defied him with everything they had."
      ], refs: ["inc-cathedral","rm_diamond","rm_kai","rm_chloe","rm_keikei"] },

    { t: "The Void Audience", era: "Overworld 101526 · Chapter 2",
      body: [
        "The Void had always pulled at Kai, but it had never spoken. Now it did. He went through his magic mirror body and soul, deeper into the labyrinth than ever, and a voice called him its most devoted child and granted him an audience with blackened souls from across the Omniverse's history.",
        "Hellfire. Laughing faces. A girl with a magenta-streaked bob and fangs. A demon with rainbow eyes. Something with six arms and a broken, bleeding halo. A fallen angel who licked her lips and liked his scent. And a guide with a Trans-Atlantic accent who walked him down a hallway of portraits, every one showing a villain facing the same man. The last showed that man, older, tearing the wings off the fallen angel: \"The Fall of Beatrice's Heaven. Diamond killing Beatrice — 2031 AD.\"",
        "\"Our sight ended long before these portraits began,\" the guide admitted. \"I cannot tell you which are memories and which are warnings, and I suspect our host is not being honest with either of us.\" The mirror showed Kai his own world in ruins behind a smiling Diamond, and his dragon Kaeloth dead. It told him the rift under his castle was torn open by spells his Diamond had handed to a young Voidspawn disguised as a peasant boy. Kai filed it away as one more lie.",
        "A shadow demon in a top hat, with nothing below the waist, urged him to overthrow his Diamond and purge every variant. From far below came a slow, wet grinding, as if something enormous was chewing. Kai forced the shadow into the floor and turned on the mirror: \"You are not The Void.\" He would answer to no one.",
        "The Elder showed him dying alone in every universe, one way after another. Kai punched the mirror until his blood vessels burst and tore himself back into his room. The mirror lay shattered behind him. For the first time, his wounds didn't close."
      ], refs: ["inc-void","rm_kai","elder","beatrice","blackhat","alastor"] },

    { t: "What the Garden Kept", era: "Overworld 101526",
      body: [
        "Days after the dinner, the Emperor left the cathedral for the first time in weeks and flew to Whistlevania. He told himself it was an inspection. Behind the castle's north wall he found a walled garden with white stone paths, a vine-covered arch, and a low stone bier. Chloe was kneeling beside it with a trowel. Abyssal Rot had turned KeiKei into something unrecognizable, and Chloe had wrapped her because she kept coming apart and carried her somewhere with flowers. The flowers died every night, and she replanted them every morning.",
        "He knelt, set his palm on the stone, and prayed in a language she didn't know. Gold light spread through the garden. The black petals stayed black, but the dying stopped. \"Rot like this does not stop at the body.\" At dinner, he reminded her, he'd said her basement would be a good place to hide bodies. \"You built a garden instead. That is the difference between you and your brother.\"",
        "She asked what had happened to his friends. \"There was an idea... at first it was a village. And later, the world around it. Then that world ended, and I was the only one left.\" He told her about a Sage who always made time for people. More Kais, more Chloes, more of him. Some versions of him had fought in a war between Heaven and Hell. The books had fallen from the sky with him, and he had let Kai have them. \"That is the part I would like to be wrong about.\"",
        "Then she asked if he was going to kill her brother, and he didn't answer. She attacked at blur speed. He caught her with Soul Manipulation (\"much more proficient and refined than your brother's simple telekinesis\"), flung her against the ceiling, and stood over her. \"Do not confuse my mercy for weakness.\" She wiped the blood from her nose. They would come after him. \"Then I'll be seeing you two soon.\"",
        "He had told her more than he meant to and less than she wanted, and both on purpose. Flying home, the plan he had made at dinner didn't feel like a plan anymore. It felt like a debt."
      ], refs: ["rm_chloe","rm_diamond","rm_keikei","rm_kai"] },

    { t: "Sealed", era: "Future records",
      body: [
        "The rest of this volume hasn't happened yet.",
        "CANON doesn't publish what hasn't been written. The Realm's Lore Keepers will unseal new chapters as the story is played.",
        "Nothing lost. Nothing forgotten. Nothing spoiled."
      ], refs: ["elder"] }
  ])
});
