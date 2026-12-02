/*
 * Themed games: Christmas, Afrobeats, the 90s & 2000s, Football, Movies and Kids. They join
 * the game library (pick them on "Pick the games", or tap a themed night). Same shapes as the games in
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
    },
    /* ---------- Football ---------- */
    {
      id: "football-quiz",
      kind: "quiz",
      number: null,
      theme: "Football",
      name: "Football Quiz",
      blurb: "Clubs, countries and legends of the beautiful game.",
      rulesKey: "whoSaid",
      noun: "Question",
      choices: true,
      tint: "#3ddc84",
      howTo: [
        "A football question appears with three answers.",
        "Teams write down the right one."
      ],
      points: "10 points per question",
      items: [
        { q: "Which country has won the most men's World Cups?", options: ["Germany", "Brazil", "Italy"], correct: 2, a: "Brazil, with five titles." },
        { q: "Which club is nicknamed “The Red Devils”?", options: ["Liverpool", "Arsenal", "Manchester United"], correct: 3 },
        { q: "How many players does each team have on the pitch?", options: ["10", "11", "12"], correct: 2, a: "Ten outfield players and a goalkeeper." },
        { q: "Who won the 2022 World Cup in Qatar?", options: ["France", "Argentina", "Croatia"], correct: 2, a: "Argentina beat France on penalties." },
        { q: "Which national team is nicknamed the Super Eagles?", options: ["Ghana", "Nigeria", "Cameroon"], correct: 2 },
        { q: "Which club plays at Anfield?", options: ["Everton", "Liverpool", "Manchester City"], correct: 2 },
        { q: "Who has scored the most goals in Premier League history?", options: ["Wayne Rooney", "Alan Shearer", "Thierry Henry"], correct: 2, a: "Alan Shearer, with 260." },
        { q: "Which country hosted the 2010 World Cup?", options: ["Brazil", "South Africa", "Germany"], correct: 2, a: "The first World Cup in Africa." },
        { q: "How long is a normal match, without extra time?", options: ["80 minutes", "90 minutes", "100 minutes"], correct: 2, a: "Two halves of 45 minutes." },
        { q: "Which player is known as “CR7”?", options: ["Cristiano Ronaldo", "Ronaldinho", "Ronaldo Nazário"], correct: 1 },
        { q: "What colour card sends a player off?", options: ["Yellow", "Red", "Green"], correct: 2 },
        { q: "Who won Euro 2024?", options: ["England", "Spain", "Italy"], correct: 2, a: "Spain beat England 2–1 in the final." }
      ]
    },
    {
      id: "football-truefalse",
      kind: "quiz",
      number: null,
      theme: "Football",
      name: "Football True or False",
      blurb: "Football facts, or football fibs?",
      rulesKey: "trueFalse",
      noun: "Statement",
      choices: true,
      options: TF,
      tint: "#3ddc84",
      howTo: [
        "A football statement appears on screen.",
        "Each team writes down True or False before time runs out."
      ],
      points: "5 points per statement",
      items: [
        { q: "England won the World Cup in 1966.", correct: 1, a: "They beat West Germany 4–2 at Wembley." },
        { q: "The first World Cup was held in Brazil.", correct: 2, a: "It was in Uruguay, in 1930." },
        { q: "Arsenal once went a whole Premier League season unbeaten.", correct: 1, a: "The “Invincibles” of 2003–04." },
        { q: "A hat-trick means scoring two goals in one game.", correct: 2, a: "It's three." },
        { q: "Didier Drogba played for Chelsea.", correct: 1, a: "He scored in four FA Cup finals for them." },
        { q: "The World Cup is held every two years.", correct: 2, a: "Every four years." },
        { q: "Leicester City won the Premier League in 2016.", correct: 1, a: "At odds of 5,000 to 1." },
        { q: "Pelé played for Argentina.", correct: 2, a: "He played for Brazil." },
        { q: "Goalkeepers can pick up a back-pass kicked to them by a teammate.", correct: 2, a: "Not since 1992." },
        { q: "Mohamed Salah plays for Egypt.", correct: 1 },
        { q: "Lionel Messi has won the Ballon d'Or eight times.", correct: 1, a: "More than any other player." },
        { q: "Every football pitch must be exactly 100 metres long.", correct: 2, a: "Anything from 90 to 120 metres is allowed." }
      ]
    },
    {
      id: "football-higherlower",
      kind: "quiz",
      number: null,
      theme: "Football",
      name: "Football Higher or Lower",
      blurb: "Is the real football number higher or lower?",
      rulesKey: "higherLower",
      noun: "Guess",
      choices: true,
      options: ["Higher", "Lower"],
      tint: "#3ddc84",
      howTo: [
        "A football number appears on screen.",
        "Teams write down whether the real answer is higher or lower."
      ],
      points: "5 points per guess",
      items: [
        { q: "A football goal is 5 metres wide.", correct: 1, a: "7.32 metres (8 yards)." },
        { q: "Brazil have won the World Cup 7 times.", correct: 2, a: "5 times." },
        { q: "The penalty spot is 20 metres from the goal line.", correct: 2, a: "11 metres (12 yards)." },
        { q: "Wembley Stadium holds 50,000 people.", correct: 1, a: "90,000." },
        { q: "There are 24 clubs in the Premier League.", correct: 2, a: "20." },
        { q: "A football weighs 1 kg.", correct: 2, a: "About 410 to 450 grams." },
        { q: "The first Premier League season was in 2000.", correct: 2, a: "1992." },
        { q: "32 teams play at the 2026 World Cup.", correct: 1, a: "48, the most ever." },
        { q: "A Premier League team can make 3 substitutions in a game.", correct: 1, a: "5." },
        { q: "The Ballon d'Or was first awarded in 1990.", correct: 2, a: "1956. Stanley Matthews won it." },
        { q: "The centre circle has a radius of 20 metres.", correct: 2, a: "9.15 metres (10 yards)." },
        { q: "Lionel Messi scored 400 goals for Barcelona.", correct: 1, a: "672, in all competitions." }
      ]
    },

    /* ---------- Movies ---------- */
    {
      id: "movie-music",
      kind: "music",
      number: null,
      theme: "Movies",
      name: "Movie Hits",
      blurb: "Name the song from the film.",
      tint: "#4ad6ff",
      howTo: [
        "The host plays the first few seconds of a song from a film.",
        "Each team writes down the title AND the artist."
      ],
      points: "10 points for both · 5 for one",
      items: [
        { title: "My Heart Will Go On", artist: "Celine Dion" },
        { title: "Let It Go", artist: "Idina Menzel" },
        { title: "Shallow", artist: "Lady Gaga & Bradley Cooper" },
        { title: "Skyfall", artist: "Adele" },
        { title: "Eye of the Tiger", artist: "Survivor" },
        { title: "Stayin' Alive", artist: "Bee Gees" },
        { title: "Lose Yourself", artist: "Eminem" },
        { title: "Footloose", artist: "Kenny Loggins" },
        { title: "Don't You (Forget About Me)", artist: "Simple Minds" },
        { title: "(I've Had) The Time of My Life", artist: "Bill Medley & Jennifer Warnes" },
        { title: "What Was I Made For?", artist: "Billie Eilish" },
        { title: "Can't Stop the Feeling!", artist: "Justin Timberlake" }
      ]
    },
    {
      id: "movie-quotes",
      kind: "quiz",
      number: null,
      theme: "Movies",
      name: "Name the Film",
      blurb: "A famous line. Which film is it from?",
      rulesKey: "whoSaid",
      noun: "Quote",
      choices: true,
      tint: "#4ad6ff",
      howTo: [
        "A famous film line appears with three films.",
        "Teams write down which film it's from."
      ],
      points: "10 points per quote",
      items: [
        { q: "“You're gonna need a bigger boat.”", options: ["Jaws", "Titanic", "Finding Nemo"], correct: 1, a: "Jaws, 1975." },
        { q: "“Here's looking at you, kid.”", options: ["Casablanca", "Gone with the Wind", "Citizen Kane"], correct: 1, a: "Casablanca, 1942." },
        { q: "“Houston, we have a problem.”", options: ["Gravity", "Apollo 13", "Interstellar"], correct: 2, a: "Apollo 13, 1995." },
        { q: "“I see dead people.”", options: ["The Sixth Sense", "Ghost", "The Others"], correct: 1, a: "The Sixth Sense, 1999." },
        { q: "“Hakuna matata!”", options: ["The Jungle Book", "The Lion King", "Madagascar"], correct: 2, a: "The Lion King, 1994." },
        { q: "“You can't handle the truth!”", options: ["A Few Good Men", "Top Gun", "The Firm"], correct: 1, a: "A Few Good Men, 1992." },
        { q: "“Show me the money!”", options: ["Jerry Maguire", "The Wolf of Wall Street", "Moneyball"], correct: 1, a: "Jerry Maguire, 1996." },
        { q: "“Wax on, wax off.”", options: ["Rocky", "The Karate Kid", "Kung Fu Panda"], correct: 2, a: "The Karate Kid, 1984." },
        { q: "“I feel the need… the need for speed!”", options: ["Fast & Furious", "Top Gun", "Cars"], correct: 2, a: "Top Gun, 1986." },
        { q: "“Ogres are like onions.”", options: ["Shrek", "Monsters, Inc.", "Ice Age"], correct: 1, a: "Shrek, 2001." },
        { q: "“Keep the change, ya filthy animal.”", options: ["Home Alone", "Elf", "The Grinch"], correct: 1, a: "Home Alone, 1990." },
        { q: "“After all this time?” “Always.”", options: ["Harry Potter", "Twilight", "The Notebook"], correct: 1, a: "Harry Potter and the Deathly Hallows: Part 2, 2011." }
      ]
    },
    {
      id: "movie-emoji",
      kind: "quiz",
      number: null,
      theme: "Movies",
      name: "Movie Emoji",
      blurb: "Blockbusters told in emojis.",
      rulesKey: "emoji",
      noun: "Emoji",
      style: "emoji",
      tint: "#4ad6ff",
      howTo: [
        "A film is spelled out in emojis.",
        "Teams write down which film it is."
      ],
      points: "10 points per emoji",
      items: [
        { hint: "Film", q: "🦖 🏝️ 🧬", a: "Jurassic World" },
        { hint: "Film", q: "👸 🐸 💋", a: "The Princess and the Frog" },
        { hint: "Film", q: "🐀 👨‍🍳 🇫🇷", a: "Ratatouille" },
        { hint: "Film", q: "🧸 🍯 🎈", a: "Winnie the Pooh" },
        { hint: "Film", q: "🎈 🏠 👴", a: "Up" },
        { hint: "Film", q: "🤖 🌱 🚀", a: "WALL-E" },
        { hint: "Film", q: "🐼 🥋", a: "Kung Fu Panda" },
        { hint: "Film", q: "💍 🌋 🧙", a: "The Lord of the Rings" },
        { hint: "Film", q: "🦇 🃏 🌃", a: "The Dark Knight" },
        { hint: "Film", q: "🧞 🪔 🐒", a: "Aladdin" },
        { hint: "Film", q: "🚢 🧊 💔", a: "Titanic" },
        { hint: "Film", q: "👻 🚫 🔫", a: "Ghostbusters" },
        { hint: "Film", q: "🩷 👱‍♀️ 🏖️", a: "Barbie" },
        { hint: "Film", q: "🐠 🔍", a: "Finding Nemo" }
      ]
    },
    {
      id: "movie-higherlower",
      kind: "quiz",
      number: null,
      theme: "Movies",
      name: "Movie Higher or Lower",
      blurb: "Years, lengths and numbers from the films.",
      rulesKey: "higherLower",
      noun: "Guess",
      choices: true,
      options: ["Higher", "Lower"],
      tint: "#4ad6ff",
      howTo: [
        "A film number appears on screen.",
        "Teams write down whether the real answer is higher or lower."
      ],
      points: "5 points per guess",
      items: [
        { q: "“Titanic” came out in 2005.", correct: 2, a: "1997." },
        { q: "The first Harry Potter film came out in 2005.", correct: 2, a: "2001." },
        { q: "There are 5 Harry Potter films.", correct: 1, a: "8." },
        { q: "The first Star Wars film came out in 1990.", correct: 2, a: "1977." },
        { q: "“Black Panther” came out in 2010.", correct: 1, a: "2018." },
        { q: "The cartoon “The Lion King” came out in 2000.", correct: 2, a: "1994." },
        { q: "Snow White meets 5 dwarfs.", correct: 1, a: "7." },
        { q: "“Avengers: Endgame” is 2 hours long.", correct: 1, a: "About 3 hours (181 minutes)." },
        { q: "An Oscar statuette is 1 metre tall.", correct: 2, a: "About 34 cm." },
        { q: "“Home Alone” came out in 2000.", correct: 2, a: "1990." },
        { q: "The first “Shrek” came out in 2010.", correct: 2, a: "2001." },
        { q: "“Avatar” (2009) is 1 hour 30 minutes long.", correct: 1, a: "About 2 hours 42 minutes." }
      ]
    },

    /* ---------- Kids ---------- */
    {
      id: "kids-music",
      kind: "music",
      number: null,
      theme: "Kids",
      name: "Kids' Film Songs",
      blurb: "Sing-along hits from family films.",
      tint: "#ffd84a",
      howTo: [
        "The host plays the first few seconds of a song from a family film.",
        "Each team writes down the title AND who sings it (or the film)."
      ],
      points: "10 points for both · 5 for one",
      items: [
        { title: "How Far I'll Go", artist: "Auli'i Cravalho" },
        { title: "You've Got a Friend in Me", artist: "Randy Newman" },
        { title: "Try Everything", artist: "Shakira" },
        { title: "Into the Unknown", artist: "Idina Menzel & AURORA" },
        { title: "Under the Sea", artist: "Samuel E. Wright" },
        { title: "Surface Pressure", artist: "Jessica Darrow" },
        { title: "Everything Is AWESOME!!!", artist: "Tegan and Sara" },
        { title: "The Bare Necessities", artist: "Phil Harris" },
        { title: "Baby Shark", artist: "Pinkfong" },
        { title: "You're Welcome", artist: "Dwayne Johnson" },
        { title: "A Whole New World", artist: "Lea Salonga & Brad Kane" },
        { title: "Speechless", artist: "Naomi Scott" }
      ]
    },
    {
      id: "kids-truefalse",
      kind: "quiz",
      number: null,
      theme: "Kids",
      name: "Kids' True or False",
      blurb: "Easy-peasy facts for younger players.",
      rulesKey: "trueFalse",
      noun: "Statement",
      choices: true,
      options: TF,
      tint: "#ffd84a",
      howTo: [
        "A statement appears on screen.",
        "Each team says True or False before time runs out."
      ],
      points: "5 points per statement",
      items: [
        { q: "A spider has eight legs.", correct: 1 },
        { q: "The Sun is a star.", correct: 1, a: "The closest star to Earth." },
        { q: "Penguins can fly.", correct: 2, a: "They swim instead." },
        { q: "A baby kangaroo is called a joey.", correct: 1 },
        { q: "Bananas grow on the ground.", correct: 2, a: "They grow in bunches on banana plants." },
        { q: "Frogs start life as tadpoles.", correct: 1 },
        { q: "There are 10 days in a week.", correct: 2, a: "There are 7." },
        { q: "Mixing blue and yellow paint makes green.", correct: 1 },
        { q: "Cows drink milk to make milk.", correct: 2, a: "They eat grass and drink water." },
        { q: "An octopus has three hearts.", correct: 1 },
        { q: "Snakes have legs.", correct: 2 },
        { q: "The Moon makes its own light.", correct: 2, a: "It reflects light from the Sun." }
      ]
    },
    {
      id: "kids-emoji",
      kind: "quiz",
      number: null,
      theme: "Kids",
      name: "Cartoon Emoji",
      blurb: "Cartoons and characters told in emojis.",
      rulesKey: "emoji",
      noun: "Emoji",
      style: "emoji",
      tint: "#ffd84a",
      howTo: [
        "A cartoon or character is spelled out in emojis.",
        "Teams shout out (or write down) who or what it is."
      ],
      points: "10 points per emoji",
      items: [
        { hint: "Character", q: "🧽 🍍 🌊", a: "SpongeBob SquarePants" },
        { hint: "Character", q: "🐷 🌧️ 🥾", a: "Peppa Pig" },
        { hint: "Film", q: "👹 💚 🧅", a: "Shrek" },
        { hint: "Film", q: "🚗 ⚡ 🏁", a: "Cars" },
        { hint: "Film", q: "👾 😱 🚪", a: "Monsters, Inc." },
        { hint: "Character", q: "🐭 🎩 🏰", a: "Mickey Mouse" },
        { hint: "Film", q: "🍯 🐝 🎬", a: "Bee Movie" },
        { hint: "Film", q: "😊 😢 😡 😨 🤢", a: "Inside Out" },
        { hint: "Film", q: "🧑‍🚀 🤠 🧸", a: "Toy Story" },
        { hint: "Film", q: "🌺 🌊 ⛵", a: "Moana" },
        { hint: "Show", q: "🐶 🐶 🔵", a: "Bluey" },
        { hint: "Film", q: "🦁 🦓 🦒 🦛 🗽", a: "Madagascar" }
      ]
    },
    {
      id: "kids-oddone",
      kind: "quiz",
      number: null,
      theme: "Kids",
      name: "Kids' Odd One Out",
      blurb: "Four things. Which one doesn't belong?",
      rulesKey: "oddOne",
      noun: "Puzzle",
      choices: true,
      tint: "#ffd84a",
      howTo: [
        "Four things appear on screen. One doesn't belong.",
        "Teams say which one is the odd one out."
      ],
      points: "10 points per puzzle",
      items: [
        { q: "Which is the odd one out?", options: ["Dog", "Cat", "Car", "Rabbit"], correct: 3, a: "Car: the others are animals." },
        { q: "Which is the odd one out?", options: ["Red", "Blue", "Banana", "Green"], correct: 3, a: "Banana: the others are colours." },
        { q: "Which is the odd one out?", options: ["Elsa", "Anna", "Olaf", "Buzz Lightyear"], correct: 4, a: "Buzz is from Toy Story, not Frozen." },
        { q: "Which is the odd one out?", options: ["Apple", "Orange", "Pear", "Carrot"], correct: 4, a: "Carrot: a vegetable." },
        { q: "Which is the odd one out?", options: ["Bus", "Train", "Bicycle", "Sofa"], correct: 4, a: "Sofa: you can't ride it anywhere." },
        { q: "Which is the odd one out?", options: ["Fish", "Shark", "Octopus", "Lion"], correct: 4, a: "Lion: the others live in the sea." },
        { q: "Which is the odd one out?", options: ["Circle", "Square", "Triangle", "Seven"], correct: 4, a: "Seven is a number." },
        { q: "Which is the odd one out?", options: ["Spoon", "Fork", "Knife", "Sock"], correct: 4, a: "Sock: you don't eat with it." },
        { q: "Which is the odd one out?", options: ["Mario", "Luigi", "Sonic", "Princess Peach"], correct: 3, a: "Sonic isn't from the Mario games." },
        { q: "Which is the odd one out?", options: ["Summer", "Winter", "Tuesday", "Autumn"], correct: 3, a: "Tuesday is a day, not a season." },
        { q: "Which is the odd one out?", options: ["Owl", "Bat", "Fox", "Cow"], correct: 4, a: "Cow: the others come out at night." },
        { q: "Which is the odd one out?", options: ["Drum", "Guitar", "Piano", "Pillow"], correct: 4, a: "Pillow isn't an instrument." }
      ]
    }
  ];

  // Into the library, before the tie-breaker (which always stays last).
  const rounds = GN.defaultPack.rounds;
  const tb = rounds.findIndex((r) => r.kind === "tiebreak");
  rounds.splice(tb < 0 ? rounds.length : tb, 0, ...themed);
})();
