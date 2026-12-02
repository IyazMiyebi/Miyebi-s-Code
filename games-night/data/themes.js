/*
 * Themed games: Christmas, Afrobeats, and the 90s & 2000s. They join the game library
 * (pick them on "Pick the games", or tap a themed night). Same shapes as the games in
 * default-pack.js, plus `theme`, which groups them on the setup screen.
 */
(function () {
  const TF = ["True", "False"];
  const themed = [
    /* ---------- Christmas ---------- */
    {
      id: "xmas-music",
      kind: "music",
      number: null,
      theme: "Christmas",
      name: "Christmas Hits",
      blurb: "Name the festive song from the first few seconds.",
      tint: "#ff5a5a",
      howTo: [
        "The host plays the first few seconds of a Christmas song.",
        "Each team writes down the title AND the artist."
      ],
      points: "10 points for both · 5 for one",
      items: [
        { title: "All I Want for Christmas Is You", artist: "Mariah Carey" },
        { title: "Last Christmas", artist: "Wham!" },
        { title: "Jingle Bell Rock", artist: "Bobby Helms" },
        { title: "Rockin' Around the Christmas Tree", artist: "Brenda Lee" },
        { title: "It's Beginning to Look a Lot Like Christmas", artist: "Michael Bublé" },
        { title: "Santa Tell Me", artist: "Ariana Grande" },
        { title: "Feliz Navidad", artist: "José Feliciano" },
        { title: "Fairytale of New York", artist: "The Pogues ft. Kirsty MacColl" },
        { title: "Do They Know It's Christmas?", artist: "Band Aid" },
        { title: "Underneath the Tree", artist: "Kelly Clarkson" },
        { title: "Merry Christmas Everyone", artist: "Shakin' Stevens" },
        { title: "Mistletoe", artist: "Justin Bieber" }
      ]
    },
    {
      id: "xmas-truefalse",
      kind: "quiz",
      number: null,
      theme: "Christmas",
      name: "Christmas True or False",
      blurb: "Festive facts, or festive fibs?",
      rulesKey: "trueFalse",
      noun: "Statement",
      choices: true,
      options: TF,
      tint: "#ff5a5a",
      howTo: [
        "A Christmas statement appears on screen.",
        "Each team writes down True or False before time runs out."
      ],
      points: "5 points per statement",
      items: [
        { q: "Rudolph appears in the poem “The Night Before Christmas”.", correct: 2, a: "He doesn't. Rudolph was invented in 1939, more than 100 years later." },
        { q: "Queen Victoria and Prince Albert made Christmas trees popular in Britain.", correct: 1, a: "A drawing of their tree in 1848 started the trend." },
        { q: "Mince pies used to be made with real meat.", correct: 1, a: "Minced meat, mixed with fruit and spices." },
        { q: "In “Home Alone”, Kevin's family flies to Paris.", correct: 1, a: "And leaves Kevin behind in Chicago." },
        { q: "“Jingle Bells” was the first song played in space.", correct: 1, a: "Astronauts played it on a harmonica in 1965." },
        { q: "One of Santa's reindeer is called Comet.", correct: 1, a: "With Dasher, Dancer, Prancer, Vixen, Cupid, Donner and Blitzen." },
        { q: "Christmas Island is in the Atlantic Ocean.", correct: 2, a: "It's in the Indian Ocean." },
        { q: "“Silent Night” was first written in English.", correct: 2, a: "In German: “Stille Nacht”." },
        { q: "The famous carol has ten days of Christmas.", correct: 2, a: "Twelve days." },
        { q: "Boxing Day is the 27th of December.", correct: 2, a: "It's the 26th." },
        { q: "Frosty the Snowman comes to life when he puts on a magic hat.", correct: 1, a: "An old silk hat." },
        { q: "The Grinch is green.", correct: 1, a: "Green and grumpy." }
      ]
    },
    {
      id: "xmas-emoji",
      kind: "quiz",
      number: null,
      theme: "Christmas",
      name: "Christmas Emoji",
      blurb: "Christmas films and songs, told in emojis.",
      rulesKey: "emoji",
      noun: "Emoji",
      style: "emoji",
      tint: "#ff5a5a",
      howTo: [
        "A Christmas film or song is spelled out in emojis.",
        "Teams write down what it is."
      ],
      points: "10 points per emoji",
      items: [
        { hint: "Film", q: "🏠 👦 😱", a: "Home Alone" },
        { hint: "Film", q: "💚 😠 🎄", a: "The Grinch" },
        { hint: "Song", q: "⛄ 👨 🎩", a: "Frosty the Snowman" },
        { hint: "Song", q: "🔔 🔔 🪨", a: "Jingle Bell Rock" },
        { hint: "Song", q: "🦌 🔴 👃", a: "Rudolph the Red-Nosed Reindeer" },
        { hint: "Carol", q: "🤫 🌃", a: "Silent Night" },
        { hint: "Song", q: "⏮️ 🎄", a: "Last Christmas" },
        { hint: "Film", q: "🧝 🗽", a: "Elf" },
        { hint: "Song", q: "🎅 🛷 🏙️", a: "Santa Claus Is Coming to Town" },
        { hint: "Song", q: "⚪ 🎄", a: "White Christmas" },
        { hint: "Story", q: "👻 👻 👻 💰 👴", a: "A Christmas Carol" },
        { hint: "Carol", q: "1️⃣2️⃣ 📅 🎄", a: "The Twelve Days of Christmas" }
      ]
    },

    /* ---------- Afrobeats ---------- */
    {
      id: "afro-music",
      kind: "music",
      number: null,
      theme: "Afrobeats",
      name: "Afrobeats Hits",
      blurb: "Name the Afrobeats and Amapiano hit.",
      tint: "#ffb020",
      howTo: [
        "The host plays the first few seconds of a song.",
        "Each team writes down the title AND the artist."
      ],
      points: "10 points for both · 5 for one",
      items: [
        { title: "Essence", artist: "Wizkid ft. Tems" },
        { title: "Lonely at the Top", artist: "Asake" },
        { title: "On the Low", artist: "Burna Boy" },
        { title: "Fall", artist: "Davido" },
        { title: "Joro", artist: "Wizkid" },
        { title: "Jerusalema", artist: "Master KG ft. Nomcebo Zikode" },
        { title: "Rush", artist: "Ayra Starr" },
        { title: "Peru", artist: "Fireboy DML" },
        { title: "Ku Lo Sa", artist: "Oxlade" },
        { title: "Johnny", artist: "Yemi Alade" },
        { title: "Dumebi", artist: "Rema" },
        { title: "People", artist: "Libianca" }
      ]
    },
    {
      id: "afro-quiz",
      kind: "quiz",
      number: null,
      theme: "Afrobeats",
      name: "Afro Quiz",
      blurb: "Music, food and places from across Africa.",
      rulesKey: "whoSaid",
      noun: "Question",
      choices: true,
      tint: "#ffb020",
      howTo: [
        "A question appears with three answers.",
        "Teams write down the right one."
      ],
      points: "10 points per question",
      items: [
        { q: "Which country is Burna Boy from?", options: ["Ghana", "Nigeria", "South Africa"], correct: 2 },
        { q: "What is the capital of Ghana?", options: ["Kumasi", "Accra", "Tamale"], correct: 2 },
        { q: "Which singer is known as “Starboy”?", options: ["Wizkid", "Davido", "Rema"], correct: 1 },
        { q: "Which South African song started a worldwide dance challenge in 2020?", options: ["Jerusalema", "Water", "Calm Down"], correct: 1, a: "By Master KG ft. Nomcebo Zikode." },
        { q: "Who sang “Water” in 2023?", options: ["Tems", "Tyla", "Ayra Starr"], correct: 2 },
        { q: "Jollof rice is a famous dish from which part of Africa?", options: ["West Africa", "East Africa", "North Africa"], correct: 1, a: "And yes, everyone thinks theirs is best." },
        { q: "Which is the longest river in Africa?", options: ["Congo", "Niger", "Nile"], correct: 3 },
        { q: "Amapiano music started in which country?", options: ["Kenya", "South Africa", "Nigeria"], correct: 2 },
        { q: "Who created Afrobeat music in the 1970s?", options: ["Fela Kuti", "King Sunny Adé", "Femi Kuti"], correct: 1, a: "Femi is his son." },
        { q: "What is the capital of Kenya?", options: ["Mombasa", "Nairobi", "Kisumu"], correct: 2 },
        { q: "Whose album “Twice as Tall” won a Grammy in 2021?", options: ["Burna Boy", "Wizkid", "Angélique Kidjo"], correct: 1, a: "Best Global Music Album." },
        { q: "Who joined Rema on the remix of “Calm Down”?", options: ["Selena Gomez", "Rihanna", "Dua Lipa"], correct: 1 }
      ]
    },

    /* ---------- 90s & 2000s ---------- */
    {
      id: "throwback-music",
      kind: "music",
      number: null,
      theme: "90s & 2000s",
      name: "Throwback Hits",
      blurb: "Name the 90s and 2000s classic.",
      tint: "#c08bff",
      howTo: [
        "The host plays the first few seconds of a throwback song.",
        "Each team writes down the title AND the artist."
      ],
      points: "10 points for both · 5 for one",
      items: [
        { title: "Wannabe", artist: "Spice Girls" },
        { title: "...Baby One More Time", artist: "Britney Spears" },
        { title: "I Want It That Way", artist: "Backstreet Boys" },
        { title: "No Scrubs", artist: "TLC" },
        { title: "Hey Ya!", artist: "OutKast" },
        { title: "Bye Bye Bye", artist: "*NSYNC" },
        { title: "Survivor", artist: "Destiny's Child" },
        { title: "Mr. Brightside", artist: "The Killers" },
        { title: "Gangsta's Paradise", artist: "Coolio ft. L.V." },
        { title: "Wonderwall", artist: "Oasis" },
        { title: "Since U Been Gone", artist: "Kelly Clarkson" },
        { title: "Macarena", artist: "Los del Río" }
      ]
    },
    {
      id: "throwback-quiz",
      kind: "quiz",
      number: null,
      theme: "90s & 2000s",
      name: "Throwback Quiz",
      blurb: "Phones, films and pop from the 90s and 2000s.",
      rulesKey: "whoSaid",
      noun: "Question",
      choices: true,
      tint: "#c08bff",
      howTo: [
        "A question appears with three answers.",
        "Teams write down the right one."
      ],
      points: "10 points per question",
      items: [
        { q: "Which of these came out first?", options: ["YouTube", "The first iPhone", "Instagram"], correct: 1, a: "YouTube 2005, iPhone 2007, Instagram 2010." },
        { q: "What did people use to play CDs on the go?", options: ["Walkman", "Discman", "iPod"], correct: 2, a: "The Walkman played tapes." },
        { q: "In which year did euro notes and coins arrive?", options: ["1999", "2002", "2005"], correct: 2 },
        { q: "Which film came out in 1997?", options: ["Titanic", "Avatar", "Shrek"], correct: 1 },
        { q: "What was the name of the sheep cloned in 1996?", options: ["Dolly", "Molly", "Polly"], correct: 1 },
        { q: "Which group had a hit with “Wannabe” in 1996?", options: ["All Saints", "Spice Girls", "Destiny's Child"], correct: 2 },
        { q: "Which games console did Sony launch in 2000?", options: ["PlayStation 2", "Xbox", "GameCube"], correct: 1 },
        { q: "Which website did Mark Zuckerberg start in 2004?", options: ["Myspace", "Facebook", "Bebo"], correct: 2 },
        { q: "Whose first book came out in 1997?", options: ["Harry Potter", "Percy Jackson", "Artemis Fowl"], correct: 1, a: "Harry Potter and the Philosopher's Stone." },
        { q: "Which phone was famous for being almost unbreakable, and for Snake?", options: ["Nokia 3310", "BlackBerry Bold", "Motorola Razr"], correct: 1 },
        { q: "Who starred in “The Fresh Prince of Bel-Air”?", options: ["Will Smith", "Eddie Murphy", "Chris Rock"], correct: 1 },
        { q: "Who sang “Oops!... I Did It Again” in 2000?", options: ["Christina Aguilera", "Britney Spears", "Jessica Simpson"], correct: 2 }
      ]
    },
    {
      id: "throwback-lyrics",
      kind: "quiz",
      number: null,
      theme: "90s & 2000s",
      name: "Throwback Lyrics",
      blurb: "Finish the 90s and 2000s lyric.",
      rulesKey: "lyrics",
      noun: "Lyric",
      tint: "#c08bff",
      howTo: [
        "The start of a throwback lyric appears on screen.",
        "Teams write down (or sing) how it ends."
      ],
      points: "10 points per lyric",
      items: [
        { hint: "Spice Girls · Wannabe", q: "“I'll tell you what I want, what I really, really…”", a: "…want" },
        { hint: "Britney Spears · …Baby One More Time", q: "“Oh baby, baby, how was I supposed to…”", a: "…know" },
        { hint: "Backstreet Boys · I Want It That Way", q: "“Tell me why… I never wanna hear you say…”", a: "…I want it that way" },
        { hint: "Destiny's Child · Survivor", q: "“I'm a survivor, I'm not gon' give up, I'm not gon' stop, I'm gon'…”", a: "…work harder" },
        { hint: "Whitney Houston · I Will Always Love You", q: "“And I-I-I will always…”", a: "…love you" },
        { hint: "*NSYNC · Bye Bye Bye", q: "“It might sound crazy, but it ain't no lie, baby…”", a: "…bye, bye, bye" },
        { hint: "TLC · No Scrubs", q: "“No, I don't want no scrub. A scrub is a guy that can't get no…”", a: "…love from me" },
        { hint: "OutKast · Hey Ya!", q: "“Shake it, shake it, shake it like a Polaroid…”", a: "…picture" },
        { hint: "The Killers · Mr. Brightside", q: "“Coming out of my cage and I've been doing just…”", a: "…fine" },
        { hint: "Oasis · Wonderwall", q: "“Because maybe, you're gonna be the one that saves me, and after all, you're my…”", a: "…wonderwall" }
      ]
    }
  ];

  // Into the library, before the tie-breaker (which always stays last).
  const rounds = GN.defaultPack.rounds;
  const tb = rounds.findIndex((r) => r.kind === "tiebreak");
  rounds.splice(tb < 0 ? rounds.length : tb, 0, ...themed);
})();
