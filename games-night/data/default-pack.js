/*
 * The default game pack: everything from the "Ultimate Games Night – 6 Players" deck,
 * with the deck's contradictions settled (see README "Decisions").
 *
 * A pack is plain data. The content editor (Stage 8) will read and write this same shape,
 * so nothing in here should ever need code to change.
 */
window.GN = window.GN || {};

GN.defaultPack = {
  id: "ultimate-games-night",
  title: "Huddl",
  tagline: "The Ultimate Showdown",
  strapline: "5 rounds • one winning team",

  houseRules: [
    "Pick a team name and a captain.",
    "Rotate speakers and players so everyone takes part.",
    "No phones. Answers are revealed only when time is up."
  ],

  // Points and timers. The settings panel edits a copy of these for the current game.
  rules: {
    musicBoth: 10,          // title AND artist right
    musicOne: 5,            // only one of the two right
    scramble: 10,
    brain: 10,
    mini: 20,
    categoryAnswer: 10,     // each valid answer
    categoryBonus: 20,      // last team standing
    musicSeconds: 10,
    musicClipSeconds: 10,   // how much of each song to play
    scrambleSeconds: 20,
    brainSeconds: 30,
    categoryTurnSeconds: 5,
    memoryShowSeconds: 20,
    memoryWriteSeconds: 45,
    // The games in the library (picked on "Pick the games").
    trueFalse: 5,
    trueFalseSeconds: 15,
    higherLower: 5,
    higherLowerSeconds: 15,
    lyrics: 10,
    lyricsSeconds: 20,
    oddOne: 10,
    oddOneSeconds: 20,
    emoji: 10,
    emojiSeconds: 30,
    whoSaid: 10,
    whoSaidSeconds: 20,
    nameFive: 20,
    nameFiveSeconds: 30
  },

  rounds: [
    {
      id: "music",
      kind: "music",
      play: 10, // how many the classic night plays; the rest are spares
      number: 1,
      name: "Music Challenge",
      blurb: "Name that tune from the first few seconds.",
      howTo: [
        "The host plays the first 5–10 seconds of a song.",
        "Each team writes down the title AND the artist.",
        "10 seconds to answer once the clip stops."
      ],
      points: "10 points for both · 5 for one",
      items: [
        { title: "Crazy in Love", artist: "Beyoncé ft. Jay-Z" },
        { title: "Yeah!", artist: "Usher ft. Lil Jon & Ludacris" },
        { title: "Water", artist: "Tyla" },
        { title: "Calm Down", artist: "Rema" },
        { title: "Dynamite", artist: "BTS" },
        { title: "Shape of You", artist: "Ed Sheeran" },
        { title: "Last Last", artist: "Burna Boy" },
        { title: "Umbrella", artist: "Rihanna ft. Jay-Z" },
        { title: "Ojuelegba", artist: "Wizkid" },
        { title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars" },
        { title: "Rolling in the Deep", artist: "Adele" },
        { title: "Blinding Lights", artist: "The Weeknd" },
        { title: "Single Ladies (Put a Ring on It)", artist: "Beyoncé" },
        { title: "Billie Jean", artist: "Michael Jackson" },
        { title: "Bad Guy", artist: "Billie Eilish" },
        { title: "Happy", artist: "Pharrell Williams" },
        { title: "Flowers", artist: "Miley Cyrus" },
        { title: "Hips Don't Lie", artist: "Shakira ft. Wyclef Jean" },
        { title: "Old Town Road", artist: "Lil Nas X" },
        { title: "Levitating", artist: "Dua Lipa" }
      ]
    },
    {
      id: "scramble",
      kind: "scramble",
      play: 8, // how many the classic night plays; the rest are spares
      number: 2,
      name: "Nauseous",
      subtitle: "Word Scramble",
      blurb: "Unscramble the letters into a real word.",
      howTo: [
        "Unscramble the letters into a real word.",
        "20 seconds per word."
      ],
      points: "10 points per word",
      // `scrambled` is optional. If it is missing or invalid, the app makes a fresh one.
      items: [
        { answer: "NAUSEOUS", scrambled: "SUAENOUS" },
        { answer: "AIRPORT", scrambled: "TROPAIR" },
        { answer: "CHOCOLATE", scrambled: "COLHECOTA" },
        { answer: "TREASURE", scrambled: "TRAUSERE" },
        { answer: "CAMERA", scrambled: "RACEMA" },
        { answer: "CAPTAIN", scrambled: "NAITCAP" },
        { answer: "TELEVISION", scrambled: "ESILVOTNIE" },
        { answer: "UMBRELLA", scrambled: "ERBMULLA" },
        { answer: "ELEPHANT" },
        { answer: "BIRTHDAY" },
        { answer: "KANGAROO" },
        { answer: "PINEAPPLE" },
        { answer: "VOLCANO" },
        { answer: "GUITAR" },
        { answer: "DINOSAUR" },
        { answer: "PASSPORT" }
      ]
    },
    {
      id: "brain",
      kind: "quiz",
      play: 10, // how many the classic night plays; the rest are spares
      pick: true, // a fresh random set from all 500 every game (js/lineup.js); more in data/brain.js
      number: 3,
      name: "Brain Games",
      blurb: "Logic, riddles and a little maths.",
      howTo: [
        "Logic, riddles and a little maths.",
        "30 seconds per question."
      ],
      points: "10 points per question",
      items: [
        { q: "A recipe needs 2½ cups of flour for 20 cookies. How much for 32 cookies?", a: "4 cups" },
        { q: "What comes next? 2, 6, 12, 20, 30, __", a: "42" },
        { q: "A bat and ball cost £1.10. The bat costs £1 more than the ball. How much is the ball?", a: "5p" },
        { q: "If five machines make five items in five minutes, how long for 100 machines to make 100 items?", a: "5 minutes" },
        { q: "What has keys but cannot open locks?", a: "A piano (or keyboard)" },
        { q: "You overtake the runner in second place. What position are you in?", a: "Second" },
        { q: "Which is heavier: 1 kg of feathers or 1 kg of bricks?", a: "Neither. Both weigh 1 kg" },
        { q: "A farmer has 17 sheep. All but 9 run away. How many remain?", a: "9" },
        { q: "What has many teeth but cannot bite?", a: "A comb" },
        { q: "If yesterday was Monday, what day is tomorrow?", a: "Wednesday" },
        { q: "How many months have 28 days?", a: "All 12 of them" },
        { q: "What can you catch but not throw?", a: "A cold" },
        { q: "What comes next? 1, 1, 2, 3, 5, 8, __", a: "13 (add the two before)" },
        { q: "Tom's mother has three children: April, May and who?", a: "Tom" },
        { q: "What gets wetter the more it dries?", a: "A towel" },
        { q: "What is half of 2, plus 2?", a: "3" },
        { q: "How many times can you take 5 away from 25?", a: "Once. After that it's 20" },
        { q: "I'm tall when I'm young and short when I'm old. What am I?", a: "A candle" },
        { q: "A train leaves at 10:45 and the journey takes 2 hours 30 minutes. When does it arrive?", a: "1:15" },
        { q: "A clock shows 3:15. What's the angle between the hands?", a: "7.5°. The hour hand has moved a quarter of the way to 4" },
        { q: "What comes next? 3, 6, 12, 24, __", a: "48" },
        { q: "What comes next? 1, 4, 9, 16, 25, __", a: "36 (square numbers)" },
        { q: "What comes next? 100, 95, 85, 70, 50, __", a: "25 (take away 5, 10, 15, 20, 25)" },
        { q: "What comes next? 2, 3, 5, 7, 11, __", a: "13 (prime numbers)" },
        { q: "What comes next? J, F, M, A, M, __", a: "J (the months: June)" },
        { q: "What comes next? O, T, T, F, F, S, S, __", a: "E (One, Two, Three… Eight)" },
        { q: "What comes next? 1, 3, 6, 10, 15, __", a: "21 (add 2, 3, 4, 5, 6)" },
        { q: "What comes next? 81, 27, 9, 3, __", a: "1" },
        { q: "What comes next? 1, 2, 4, 7, 11, 16, __", a: "22 (add 1, 2, 3, 4, 5, 6)" },
        { q: "What comes next? 10, 9, 7, 4, __", a: "0 (take away 1, 2, 3, 4)" },
        { q: "What comes next? A, C, F, J, O, __", a: "U (skip 1, 2, 3, 4, 5 letters)" },
        { q: "What comes next? Monday, Wednesday, Friday, __", a: "Sunday" },
        { q: "A shirt costs £20 and is reduced by 25%. What's the new price?", a: "£15" },
        { q: "How many minutes are in a day?", a: "1,440" },
        { q: "How many seconds are in an hour?", a: "3,600" },
        { q: "If 3 cats catch 3 mice in 3 minutes, how many cats are needed to catch 100 mice in 100 minutes?", a: "3" },
        { q: "A snail climbs 3 m up a 10 m wall each day and slides back 2 m each night. On which day does it reach the top?", a: "Day 8" },
        { q: "What is 15% of 200?", a: "30" },
        { q: "Half of a number is 4 more than a quarter of it. What's the number?", a: "16" },
        { q: "A father is 4 times as old as his son. In 20 years he'll be twice as old. How old is the son now?", a: "10" },
        { q: "How many sides do 3 triangles and 2 squares have altogether?", a: "17" },
        { q: "What is 12 × 12, take away 44?", a: "100" },
        { q: "Writing the numbers from 1 to 100, how many times do you write the digit 9?", a: "20" },
        { q: "How many animals of each kind did Moses take on the ark?", a: "None. It was Noah" },
        { q: "What has a neck but no head?", a: "A bottle" },
        { q: "What has hands but can't clap?", a: "A clock" },
        { q: "What goes up but never comes down?", a: "Your age" },
        { q: "What has one eye but can't see?", a: "A needle" },
        { q: "What can travel around the world while staying in a corner?", a: "A stamp" },
        { q: "What has legs but doesn't walk?", a: "A table (or a chair)" },
        { q: "What gets bigger the more you take away from it?", a: "A hole" },
        { q: "What can you hold without ever touching it?", a: "Your breath" },
        { q: "What runs but never walks, and has a mouth but never talks?", a: "A river" },
        { q: "The more you take, the more you leave behind. What are they?", a: "Footsteps" },
        { q: "What has a head and a tail but no body?", a: "A coin" },
        { q: "Which building has the most stories?", a: "A library" },
        { q: "What begins with T, ends with T and has T in it?", a: "A teapot" },
        { q: "What is full of holes but still holds water?", a: "A sponge" },
        { q: "Which word is spelled wrong in every dictionary?", a: "“Wrong”" },
        { q: "What has to be broken before you can use it?", a: "An egg" },
        { q: "What question can you never answer “yes” to?", a: "“Are you asleep?”" },
        { q: "I have cities but no houses, forests but no trees, and water but no fish. What am I?", a: "A map" },
        { q: "What can fill a room but takes up no space?", a: "Light" },
        { q: "Forward I'm heavy, backward I'm not. What am I?", a: "A ton (“not” backwards)" },
        { q: "Which 5-letter word becomes shorter when you add two letters to it?", a: "Short (shorter)" },
        { q: "What belongs to you, but other people use it more than you do?", a: "Your name" },
        { q: "What comes once in a minute, twice in a moment, but never in a thousand years?", a: "The letter M" },
        { q: "A rooster lays an egg on top of a roof. Which way does it roll?", a: "Neither. Roosters don't lay eggs" },
        { q: "Mary's father has five daughters: Nana, Nene, Nini, Nono and…?", a: "Mary" },
        { q: "If a red house is made of red bricks and a blue house of blue bricks, what is a greenhouse made of?", a: "Glass" },
        { q: "How can someone go 8 days without sleep?", a: "They sleep at night" },
        { q: "There are 3 apples and you take away 2. How many do you have?", a: "2, the ones you took" },
        { q: "A doctor gives you 3 tablets and says take one every half hour. How long until they're all gone?", a: "1 hour" },
        { q: "Some months have 31 days. How many have 30?", a: "4 (April, June, September, November)" },
        { q: "How many months have 31 days?", a: "7" },
        { q: "Writing the numbers from one to one hundred in words, how many times do you use the letter A?", a: "None" },
        { q: "Which is the odd one out: 2, 4, 6, 9, 10?", a: "9: the only odd number" },
        { q: "When does 10 + 3 = 1?", a: "On a clock: 3 hours after 10 o'clock is 1 o'clock" },
        { q: "How many squares of every size are on a chessboard?", a: "204" },
        { q: "A bus has 12 people. At the first stop 4 get off and 6 get on. At the second stop, half get off. How many are left?", a: "7" },
        { q: "What's the smallest number you can divide exactly by 2, 3, 4, 5 and 6?", a: "60" },
        { q: "A brick weighs 1 kg plus half a brick. How much does a whole brick weigh?", a: "2 kg" },
        { q: "It takes 6 minutes to boil one egg. How long does it take to boil 4 eggs together in the same pot?", a: "6 minutes" },
        { q: "Divide 30 by a half and add 10. What do you get?", a: "70 (30 ÷ ½ = 60)" },
        { q: "In a race, you overtake the last runner. What position are you in now?", a: "You can't overtake the last runner" },
        { q: "What is 25% of 25% of 400?", a: "25" },
        { q: "If 2 is company and 3 is a crowd, what are 4 and 5?", a: "9" },
        { q: "A clock takes 5 seconds to strike 6 o'clock. How long does it take to strike 12?", a: "11 seconds (5 gaps take 5 seconds, so 11 gaps take 11)" },
        { q: "Which is bigger: 2 to the power of 5, or 5 squared?", a: "2 to the power of 5 (32 against 25)" },
        { q: "A water lily doubles in size every day and covers the whole pond on day 30. On which day did it cover half the pond?", a: "Day 29" },
        { q: "Two fathers and two sons go fishing. They catch 3 fish, one each. How?", a: "There are only three of them: a grandfather, his son and his grandson" },
        { q: "What can you break without touching it?", a: "A promise" },
        { q: "What has words but never speaks?", a: "A book" },
        { q: "What has four wheels and flies?", a: "A rubbish truck" },
        { q: "Which 8-letter word has only one letter in it?", a: "Envelope" },
        { q: "I'm an odd number. Take away one letter and I become even. What am I?", a: "Seven (take away the S)" },
        { q: "What has its bottom at the top?", a: "Your legs" },
        { q: "Which is correct: “The yolk of the egg is white” or “The yolk of the egg are white”?", a: "Neither. Egg yolks are yellow" },
        { q: "You walk into a cold, dark room with one match. There's a lamp, a candle and a fireplace. What do you light first?", a: "The match" },
        { q: "A train 1 km long travels at 1 km a minute through a tunnel 1 km long. How long until the whole train is through?", a: "2 minutes" },
        { q: "Five sisters each have one brother. How many children are in the family?", a: "6" },
        { q: "Multiply together all the numbers on a phone keypad. What do you get?", a: "0" },
        { q: "How many legs do 2 ducks and 3 dogs have altogether?", a: "16" },
        { q: "Ruth is older than Esther, and Esther is older than Mary. Who is the youngest?", a: "Mary" },
        { q: "A drawer has 6 red socks and 4 blue socks. In the dark, how many must you take to be sure of a matching pair?", a: "3" },
        { q: "I'm a 3-digit number. My tens digit is 5 more than my ones digit, and my hundreds digit is 8 less than my tens digit. What am I?", a: "194" },
        { q: "What is 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10?", a: "55" },
        { q: "If today is Saturday, what day will it be in 10 days?", a: "Tuesday" },
        { q: "A shop sells 4 puff-puff for ₦200. How much for 10?", a: "₦500" },
        { q: "What is half of a quarter of 80?", a: "10" },
        { q: "What do you get if you add the number of days in a week to the number of months in a year?", a: "19" }
      ]
    },
    {
      id: "mini",
      kind: "mini",
      number: 4,
      name: "Mini Games",
      blurb: "Physical challenges, team against team.",
      howTo: [
        "Physical challenges, team against team.",
        "Clear a safe space and get your props ready."
      ],
      points: "20 points per win",
      items: [
        { name: "Alphabet Sprint", mode: "stopwatch", turns: true, text: "Teams take turns. Name an animal for every letter from A to Z, in order, as a team. Skip Q, X and Z. Fastest team wins.", note: "No props. One team at a time: the host stops the clock at Y." },
        { name: "Wall Sit", mode: "last-standing", text: "One player per team holds a wall sit. Last one holding wins.", note: "Stop if it hurts. No pushing." },
        { name: "One-Leg Stand", mode: "last-standing", text: "Stand on one leg, hands on head. Last player standing wins.", note: "No hopping, no contact." },
        { name: "Charades Relay", mode: "stopwatch", turns: true, text: "One teammate acts out 5 prompts without speaking. Fastest team to guess all five wins.", prompts: ["Brushing teeth", "Flying a plane", "Changing a tyre", "Walking a dog", "Making popcorn"] },
        { name: "Memory Tray", mode: "memory", text: "12 household items are shown for 20 seconds, then covered. Teams have 45 seconds to write down as many as they can. Most correct wins." }
      ]
    },
    {
      id: "category",
      kind: "category",
      play: 10, // how many the classic night plays; the rest are spares
      number: 5,
      name: "Category Bank",
      blurb: "Teams take turns naming things in a category.",
      howTo: [
        "Teams take turns naming an item in the category.",
        "5 seconds per turn. No repeats. No phones."
      ],
      points: "10 per answer · 20 bonus to the last team standing",
      items: [
        "Fast food restaurants",
        "Countries in Africa",
        "Sports",
        "Car brands",
        "Things in a refrigerator",
        "Musical instruments",
        "Fruits",
        "Things smaller than your phone",
        "Things with wheels",
        "Celebrities with one-word stage names",
        "Things at the beach",
        "Pizza toppings",
        "Animals that live in water",
        "Breakfast foods",
        "TV shows",
        "Words that rhyme with “cat”",
        "Card and board games",
        "Things you pack for a holiday",
        "Jobs",
        "Colours"
      ]
    },

    /* ---------- The game library ----------
       Games with no round number aren't in the classic running order: pick them on the
       "Pick the games" screen. They're all question games ("quiz"), with extras:
       rulesKey  their own points and timer (rules.trueFalse, rules.trueFalseSeconds)
       noun      what one question is called ("Statement 03 / 10")
       choices   multiple choice: `options` per question, or one set for the round;
                 `correct` is the right option, counting from 1
       style     "emoji": the question is shown huge
       turns     one team per question, taking turns
       tint      the game's colour on the setup screen
       (Any game can have `play`: how many questions the classic night uses.) */
    {
      id: "truefalse",
      pick: true, // a fresh random set every game (js/lineup.js)
      kind: "quiz",
      number: null,
      name: "True or False",
      blurb: "Fact or fiction? Decide together.",
      rulesKey: "trueFalse",
      noun: "Statement",
      choices: true,
      options: ["True", "False"],
      tint: "#5ce1ff",
      howTo: [
        "A statement appears on screen.",
        "Each team writes down True or False before time runs out."
      ],
      points: "5 points per statement",
      items: [
        { q: "A group of flamingos is called a flamboyance.", correct: 1, a: "It really is." },
        { q: "Goldfish have a three-second memory.", correct: 2, a: "They can remember things for months." },
        { q: "Bananas are berries.", correct: 1, a: "To a botanist, yes. Strawberries aren't." },
        { q: "The Great Wall of China can be seen from space with the naked eye.", correct: 2, a: "It's far too narrow. Astronauts say they can't see it." },
        { q: "An octopus has three hearts.", correct: 1, a: "Two pump blood to the gills, one to the body." },
        { q: "Lightning never strikes the same place twice.", correct: 2, a: "The Empire State Building is hit many times a year." },
        { q: "Venus is the hottest planet in our solar system.", correct: 1, a: "Hotter than Mercury, thanks to its thick clouds." },
        { q: "Bulls charge at the colour red.", correct: 2, a: "They charge at the cape's movement, not its colour." },
        { q: "A day on Venus is longer than a year on Venus.", correct: 1, a: "One spin takes 243 Earth days; one orbit takes 225." },
        { q: "Sharks are mammals.", correct: 2, a: "They're fish. Whales and dolphins are the mammals." },
        { q: "Honey can stay edible for thousands of years.", correct: 1, a: "Sealed honey keeps almost for ever." },
        { q: "Napoleon was unusually short.", correct: 2, a: "He was about 1.69 m, average for his time." },
        { q: "The Pacific is the largest ocean on Earth.", correct: 1, a: "Bigger than all the land on Earth put together." },
        { q: "A tomato is a fruit.", correct: 1, a: "To a botanist, yes: it grows from the flower and holds seeds." },
        { q: "Mount Kilimanjaro is in Kenya.", correct: 2, a: "It's in Tanzania." },
        { q: "Penguins live at the North Pole.", correct: 2, a: "Wild penguins live almost only in the southern half of the world." },
        { q: "Water boils at a lower temperature at the top of a mountain.", correct: 1, a: "Less air pressure, so it boils sooner." },
        { q: "The Sahara is the largest desert in the world.", correct: 2, a: "Antarctica is. The Sahara is the largest hot desert." },
        { q: "Spiders are insects.", correct: 2, a: "They're arachnids: eight legs, not six." },
        { q: "Nigeria has the largest population in Africa.", correct: 1, a: "More than 200 million people." }
      ]
    },
    {
      id: "higherlower",
      kind: "quiz",
      number: null,
      name: "Higher or Lower",
      blurb: "Is the real number higher or lower?",
      rulesKey: "higherLower",
      noun: "Guess",
      choices: true,
      options: ["Higher", "Lower"],
      tint: "#ffb020",
      howTo: [
        "A number appears on screen.",
        "Teams write down whether the real answer is higher or lower."
      ],
      points: "5 points per guess",
      items: [
        { q: "The Eiffel Tower is 200 metres tall.", correct: 1, a: "About 330 metres." },
        { q: "There are 150 countries in the world.", correct: 1, a: "About 195." },
        { q: "Mount Everest is 10,000 metres high.", correct: 2, a: "8,849 metres." },
        { q: "An adult human has 300 bones.", correct: 2, a: "206 bones." },
        { q: "The Titanic sank in 1925.", correct: 2, a: "1912." },
        { q: "A piano has 100 keys.", correct: 2, a: "88 keys." },
        { q: "Sunlight takes 30 minutes to reach Earth.", correct: 2, a: "About 8 minutes." },
        { q: "The River Amazon is 2,000 km long.", correct: 1, a: "About 6,400 km." },
        { q: "The first iPhone came out in 2010.", correct: 2, a: "2007." },
        { q: "Usain Bolt's 100 m world record is 9.9 seconds.", correct: 2, a: "9.58 seconds." },
        { q: "The Moon is 100,000 km from Earth.", correct: 1, a: "About 384,000 km." },
        { q: "A blue whale's heart weighs 50 kg.", correct: 1, a: "About 180 kg." },
        { q: "A cheetah's top speed is 60 km/h.", correct: 1, a: "About 100 to 120 km/h." },
        { q: "The Great Pyramid of Giza is 1,000 years old.", correct: 1, a: "About 4,500 years old." },
        { q: "An octopus has 6 arms.", correct: 1, a: "8 arms." },
        { q: "The first football World Cup was in 1950.", correct: 2, a: "1930, in Uruguay." },
        { q: "A marathon is 50 km long.", correct: 2, a: "42.195 km." },
        { q: "The human body is 30% water.", correct: 1, a: "About 60%." },
        { q: "The Burj Khalifa is 500 metres tall.", correct: 1, a: "828 metres." },
        { q: "Africa has 30 countries.", correct: 1, a: "54 countries." }
      ]
    },
    {
      id: "lyrics",
      kind: "quiz",
      number: null,
      name: "Finish the Lyric",
      blurb: "Sing the words that come next.",
      rulesKey: "lyrics",
      noun: "Lyric",
      tint: "var(--neon)",
      howTo: [
        "The start of a famous lyric appears on screen.",
        "Teams write down (or sing) how it ends."
      ],
      points: "10 points per lyric",
      items: [
        { hint: "Queen · Bohemian Rhapsody", q: "“Is this the real life? Is this just…”", a: "…fantasy?" },
        { hint: "Adele · Hello", q: "“Hello from the…”", a: "…other side" },
        { hint: "The Black Eyed Peas · I Gotta Feeling", q: "“I gotta feeling that tonight's gonna be a…”", a: "…good night" },
        { hint: "Taylor Swift · Shake It Off", q: "“The players gonna play, play, play, and the haters gonna…”", a: "…hate, hate, hate" },
        { hint: "Journey · Don't Stop Believin'", q: "“Just a small-town girl, livin' in a…”", a: "…lonely world" },
        { hint: "Carly Rae Jepsen · Call Me Maybe", q: "“Hey, I just met you, and this is crazy, but here's my number, so…”", a: "…call me, maybe" },
        { hint: "Rick Astley · Never Gonna Give You Up", q: "“We're no strangers to…”", a: "…love" },
        { hint: "Neil Diamond · Sweet Caroline", q: "“Sweet Caroline, ba ba ba…”", a: "Good times never seemed so good" },
        { hint: "Miley Cyrus · Wrecking Ball", q: "“I came in like a…”", a: "…wrecking ball" },
        { hint: "Queen · We Will Rock You", q: "“We will, we will…”", a: "…rock you" },
        { hint: "Justin Bieber · Baby", q: "“Baby, baby, baby, oh, like baby, baby, baby…”", a: "…no" },
        { hint: "Bruno Mars · Just the Way You Are", q: "“'Cause you're amazing, just the way…”", a: "…you are" },
        { hint: "Pharrell Williams · Happy", q: "“Clap along if you feel like a room without a…”", a: "…roof" },
        { hint: "ABBA · Dancing Queen", q: "“You can dance, you can jive, having the time of…”", a: "…your life" },
        { hint: "Gloria Gaynor · I Will Survive", q: "“At first I was afraid, I was…”", a: "…petrified" },
        { hint: "Whitney Houston · I Wanna Dance with Somebody", q: "“I wanna dance with somebody, I wanna feel the heat with…”", a: "…somebody" },
        { hint: "Ed Sheeran · Perfect", q: "“I found a love for…”", a: "…me" },
        { hint: "Lady Gaga · Bad Romance", q: "“I want your love and I want your revenge, you and me could write a…”", a: "…bad romance" },
        { hint: "Michael Jackson · Billie Jean", q: "“Billie Jean is not my…”", a: "…lover" },
        { hint: "Katy Perry · Roar", q: "“'Cause I am a champion, and you're gonna hear me…”", a: "…roar" }
      ]
    },
    {
      id: "oddoneout",
      kind: "quiz",
      number: null,
      name: "Odd One Out",
      blurb: "Four things. One doesn't belong.",
      rulesKey: "oddOne",
      noun: "Puzzle",
      choices: true,
      tint: "#c6ff3d",
      howTo: [
        "Four things appear on screen. One doesn't belong.",
        "Teams write down the odd one out."
      ],
      points: "10 points per puzzle",
      items: [
        { q: "Which is the odd one out?", options: ["Mercury", "Venus", "Pluto", "Mars"], correct: 3, a: "Pluto is a dwarf planet." },
        { q: "Which is the odd one out?", options: ["Tomato", "Cucumber", "Carrot", "Pepper"], correct: 3, a: "Carrot: the others are fruits." },
        { q: "Which is the odd one out?", options: ["Dolphin", "Shark", "Whale", "Seal"], correct: 2, a: "Shark: the others are mammals." },
        { q: "Which is the odd one out?", options: ["Python", "Cobra", "Gecko", "Anaconda"], correct: 3, a: "Gecko: a lizard, not a snake." },
        { q: "Which is the odd one out?", options: ["Paris", "Rome", "Sydney", "Madrid"], correct: 3, a: "Sydney isn't a capital. Canberra is." },
        { q: "Which is the odd one out?", options: ["Guitar", "Violin", "Harp", "Trumpet"], correct: 4, a: "Trumpet: no strings." },
        { q: "Which is the odd one out?", options: ["Square", "Triangle", "Circle", "Rectangle"], correct: 3, a: "Circle: no straight sides." },
        { q: "Which is the odd one out?", options: ["Ruby", "Emerald", "Pearl", "Sapphire"], correct: 3, a: "Pearl: grown by an oyster, not mined." },
        { q: "Which is the odd one out?", options: ["Lagos", "Accra", "Nairobi", "Kinshasa"], correct: 1, a: "Lagos isn't a capital. Abuja is." },
        { q: "Which is the odd one out?", options: ["Penguin", "Ostrich", "Eagle", "Emu"], correct: 3, a: "Eagle: the others can't fly." },
        { q: "Which is the odd one out?", options: ["Apple", "Banana", "Potato", "Mango"], correct: 3, a: "Potato: the others are fruits." },
        { q: "Which is the odd one out?", options: ["Lion", "Tiger", "Wolf", "Leopard"], correct: 3, a: "Wolf: the others are big cats." },
        { q: "Which is the odd one out?", options: ["Monday", "Friday", "June", "Sunday"], correct: 3, a: "June is a month." },
        { q: "Which is the odd one out?", options: ["Nile", "Amazon", "Sahara", "Thames"], correct: 3, a: "Sahara: a desert, not a river." },
        { q: "Which is the odd one out?", options: ["Football", "Tennis", "Golf", "Chess"], correct: 4, a: "Chess: no ball." },
        { q: "Which is the odd one out?", options: ["Jupiter", "Saturn", "The Moon", "Neptune"], correct: 3, a: "The Moon isn't a planet." },
        { q: "Which is the odd one out?", options: ["Kettle", "Toaster", "Pillow", "Microwave"], correct: 3, a: "Pillow: it doesn't plug in." },
        { q: "Which is the odd one out?", options: ["Hexagon", "Pentagon", "Octagon", "Cube"], correct: 4, a: "Cube: a solid, not a flat shape." },
        { q: "Which is the odd one out?", options: ["Bee", "Butterfly", "Spider", "Ant"], correct: 3, a: "Spider: not an insect." },
        { q: "Which is the odd one out?", options: ["Red", "Blue", "Yellow", "Green"], correct: 4, a: "Green: not a primary colour for painting." }
      ]
    },
    {
      id: "emoji",
      kind: "quiz",
      number: null,
      name: "Guess the Emoji",
      blurb: "Films and songs, told in emojis.",
      rulesKey: "emoji",
      noun: "Emoji",
      style: "emoji",
      tint: "#ffd84d",
      howTo: [
        "A film, song or thing is spelled out in emojis.",
        "Teams write down what it is."
      ],
      points: "10 points per emoji",
      items: [
        { hint: "Film", q: "🦁 👑", a: "The Lion King" },
        { hint: "Film", q: "❄️ 👸 👸", a: "Frozen" },
        { hint: "Film", q: "🚢 🧊 💔", a: "Titanic" },
        { hint: "Film", q: "🕷️ 🧑", a: "Spider-Man" },
        { hint: "Film", q: "🧙‍♂️ 💍 🌋", a: "The Lord of the Rings" },
        { hint: "Film", q: "🦈 🌊 😱", a: "Jaws" },
        { hint: "Film", q: "🍫 🏭 🎫", a: "Charlie and the Chocolate Factory" },
        { hint: "Film", q: "👻 🚫 🔫", a: "Ghostbusters" },
        { hint: "Film", q: "🏴‍☠️ 🌊 ⚓", a: "Pirates of the Caribbean" },
        { hint: "Film", q: "🐠 🔍", a: "Finding Nemo" },
        { hint: "Song", q: "☔ 🌂", a: "Umbrella (Rihanna)" },
        { hint: "Celebration", q: "🎃 👻 🍬", a: "Halloween" },
        { hint: "Film", q: "🦖 🏝️", a: "Jurassic Park" },
        { hint: "Film", q: "👽 📞 🏠", a: "E.T." },
        { hint: "Film", q: "🐀 👨‍🍳", a: "Ratatouille" },
        { hint: "Film", q: "🐼 🥋", a: "Kung Fu Panda" },
        { hint: "Film", q: "🖤 🐆 👑", a: "Black Panther" },
        { hint: "Film", q: "🧊 🦣 🦥", a: "Ice Age" },
        { hint: "Film", q: "⚡ 👓 🧙", a: "Harry Potter" },
        { hint: "Song", q: "💃 👑", a: "Dancing Queen (ABBA)" }
      ]
    },
    {
      id: "whosaid",
      kind: "quiz",
      number: null,
      name: "Who Said It?",
      blurb: "Famous words. Who said them?",
      rulesKey: "whoSaid",
      noun: "Quote",
      choices: true,
      tint: "#ff7ab8",
      howTo: [
        "A famous line appears with three names.",
        "Teams write down who said it."
      ],
      points: "10 points per quote",
      items: [
        { q: "“I have a dream.”", options: ["Nelson Mandela", "Martin Luther King Jr.", "Barack Obama"], correct: 2, a: "Washington, 1963." },
        { q: "“That's one small step for man, one giant leap for mankind.”", options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong"], correct: 3, a: "On the Moon, 1969." },
        { q: "“Float like a butterfly, sting like a bee.”", options: ["Muhammad Ali", "Mike Tyson", "Usain Bolt"], correct: 1, a: "The boxer's famous boast." },
        { q: "“I'll be back.”", options: ["Rocky", "James Bond", "The Terminator"], correct: 3, a: "The Terminator, 1984." },
        { q: "“To infinity and beyond!”", options: ["Woody", "Buzz Lightyear", "Shrek"], correct: 2, a: "Toy Story." },
        { q: "“Education is the most powerful weapon which you can use to change the world.”", options: ["Nelson Mandela", "Mahatma Gandhi", "Malala Yousafzai"], correct: 1 },
        { q: "“Life is like a box of chocolates.”", options: ["Willy Wonka", "Forrest Gump", "Mr Bean"], correct: 2, a: "Forrest Gump, 1994." },
        { q: "“Why so serious?”", options: ["Darth Vader", "Batman", "The Joker"], correct: 3, a: "The Dark Knight, 2008." },
        { q: "“I'm the king of the world!”", options: ["Jack in Titanic", "Simba", "Elvis Presley"], correct: 1, a: "Titanic, 1997." },
        { q: "“Elementary, my dear Watson.”", options: ["Hercule Poirot", "Sherlock Holmes", "James Bond"], correct: 2, a: "Though never in those exact words in the books." },
        { q: "“May the Force be with you.”", options: ["Han Solo", "Captain Kirk", "Gandalf"], correct: 1, a: "Star Wars, 1977." },
        { q: "“You shall not pass!”", options: ["Dumbledore", "Gandalf", "Merlin"], correct: 2, a: "The Lord of the Rings." },
        { q: "“Just keep swimming.”", options: ["Nemo", "Dory", "Marlin"], correct: 2, a: "Finding Nemo." },
        { q: "“I'm gonna make him an offer he can't refuse.”", options: ["Tony Montana", "Vito Corleone", "Al Capone"], correct: 2, a: "The Godfather, 1972." },
        { q: "“There's no place like home.”", options: ["Dorothy", "Alice", "Cinderella"], correct: 1, a: "The Wizard of Oz." },
        { q: "“With great power comes great responsibility.”", options: ["Uncle Ben", "Professor X", "Alfred"], correct: 1, a: "Spider-Man." },
        { q: "“No, I am your father.”", options: ["Darth Vader", "Mufasa", "Thanos"], correct: 1, a: "The Empire Strikes Back, 1980." },
        { q: "“Let it go, let it go!”", options: ["Elsa", "Anna", "Moana"], correct: 1, a: "Frozen." },
        { q: "“Wakanda forever!”", options: ["T'Challa", "Black Widow", "Captain America"], correct: 1, a: "Black Panther." },
        { q: "“You're a wizard, Harry.”", options: ["Dumbledore", "Hagrid", "Snape"], correct: 2, a: "Harry Potter." }
      ]
    },
    {
      id: "namefive",
      kind: "quiz",
      number: null,
      name: "Name 5",
      subtitle: "in 30 seconds",
      blurb: "Five answers before the clock runs out.",
      rulesKey: "nameFive",
      noun: "Turn",
      turns: true,
      tint: "#ff4a1c",
      howTo: [
        "Teams take turns. Each turn is a new topic.",
        "Shout out five answers before time runs out to win the points."
      ],
      points: "20 points if the team names five",
      items: [
        { q: "Name 5 red fruits", a: "Strawberry, cherry, raspberry, apple, pomegranate, cranberry…" },
        { q: "Name 5 countries in Europe", a: "France, Spain, Italy, Germany, Portugal, Greece…" },
        { q: "Name 5 Disney films", a: "Frozen, The Lion King, Moana, Aladdin, Encanto…" },
        { q: "Name 5 things you find in a kitchen", a: "Fridge, kettle, oven, sink, toaster…" },
        { q: "Name 5 sea creatures", a: "Shark, octopus, dolphin, jellyfish, crab…" },
        { q: "Name 5 capital cities", a: "London, Paris, Abuja, Tokyo, Nairobi…" },
        { q: "Name 5 things that are yellow", a: "Banana, sun, lemon, sweetcorn, a school bus…" },
        { q: "Name 5 superheroes", a: "Superman, Batman, Black Panther, Spider-Man, Wonder Woman…" },
        { q: "Name 5 board games", a: "Monopoly, Scrabble, Ludo, Chess, Cluedo…" },
        { q: "Name 5 football clubs", a: "Arsenal, Barcelona, Real Madrid, Chelsea, Liverpool…" },
        { q: "Name 5 African animals", a: "Lion, elephant, giraffe, zebra, hippo…" },
        { q: "Name 5 kinds of bread", a: "Baguette, pitta, naan, agege bread, bagel…" },
        { q: "Name 5 things in a classroom", a: "Desk, chair, whiteboard, pen, books…" },
        { q: "Name 5 West African dishes", a: "Jollof rice, suya, egusi soup, fufu, puff-puff…" },
        { q: "Name 5 planets", a: "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune" },
        { q: "Name 5 cartoon characters", a: "Mickey Mouse, SpongeBob, Bart Simpson, Peppa Pig, Bugs Bunny…" },
        { q: "Name 5 sports played with a ball", a: "Football, tennis, basketball, cricket, rugby…" },
        { q: "Name 5 things you wear in winter", a: "Coat, scarf, gloves, hat, boots…" },
        { q: "Name 5 words that start with Z", a: "Zebra, zoo, zip, zero, zigzag…" },
        { q: "Name 5 colours of the rainbow", a: "Red, orange, yellow, green, blue, indigo, violet" }
      ]
    },

    {
      id: "tiebreak",
      kind: "tiebreak",
      number: null,
      name: "Tie-breaker",
      blurb: "Only if the scores are level.",
      howTo: [
        "Each team writes down one number.",
        "Closest answer wins. Still tied? Use the backup question."
      ],
      points: "Closest answer wins",
      items: [
        { q: "How many minutes are there in one week?", a: "10,080", value: 10080 },
        { q: "Backup: how many seconds are there in one day?", a: "86,400", value: 86400 }
      ]
    }
  ]
};
