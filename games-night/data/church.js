/*
 * Church night: Bible games, gospel songs, hymns and Celebration Church International (CCI)
 * trivia. They join the game library like the other themed games (data/themes.js), grouped
 * under "Church" on "Pick the games", with the "Church night" and "Bible quiz night" line-ups.
 *
 * Checked in December 2026:
 * - Apostle Iren's songs: titles and singers copied from Apple Music: "Refresh" (10 tracks,
 *   released 6 December 2026, album 6840052653), "Spirituals" (2024), "Apostolos" (2022) and
 *   singles he sings on. Every song has a preview. The game's id is still "church-refresh"
 *   (it began as the Refresh album round), so saved nights keep working.
 * - Every gospel song was found with a preview in Apple's iTunes search (country GB).
 * - CCI facts: Wikipedia ("Celebration Church International", "Emmanuel Iren") and news
 *   coverage of Reboot Camp 2026. Membership and campus counts differ between sources,
 *   so no question depends on them.
 * Bible answers follow the KJV / NIV wording.
 */
(function () {
  const TF = ["True", "False"];
  const TINT = "#8fb8ff";
  const THEME = "Church";
  const church = [
    {
      id: "church-refresh",
      pick: true, // a fresh random set every game (js/lineup.js)
      mixBy: "Emmanuel Iren", // shuffle his songs and the gospel hits separately, keeping about 1 in 3 hits
      kind: "music",
      number: null,
      theme: THEME,
      name: "Apostle Iren & Gospel Hits",
      blurb: "Apostle Emmanuel Iren's songs (Refresh, Spirituals, Apostolos and more), mixed with gospel hits.",
      tint: TINT,
      howTo: [
        "The host plays a few seconds of a song: one of Apostle Iren's, or a gospel hit.",
        "Each team names the song AND the singer. For Apostle Iren's songs, name who sings with him (or “solo”)."
      ],
      points: "10 points for both · 5 for one",
      items: [
        { title: "Refresh", artist: "Pastor Emmanuel Iren ft. Moses Akoh" },
        { title: "Way Maker", artist: "Sinach" },
        { title: "Agalliao", artist: "Pastor Emmanuel Iren ft. Nathaniel Bassey" },
        { title: "Grace Changes Everything (Live)", artist: "Pastor Emmanuel Iren ft. Sinach" },
        { title: "Imela", artist: "Nathaniel Bassey ft. Enitan Adaba" },
        { title: "Abba, Abba", artist: "Ty Bello ft. Apostle Emmanuel Iren" },
        { title: "Walk on Water", artist: "Pastor Emmanuel Iren ft. Todd Dulaney" },
        { title: "Excess Love", artist: "Mercy Chinwo" },
        { title: "Like The Sun", artist: "Pastor Emmanuel Iren (solo)" },
        { title: "Fire on My Altar (Live)", artist: "Pastor Emmanuel Iren (solo)" },
        { title: "Too Faithful", artist: "Moses Bliss" },
        { title: "Jesus", artist: "Pastor Emmanuel Iren ft. Steph Ade" },
        { title: "Everytime I Call", artist: "Pastor Emmanuel Iren ft. Chinedu Ndubueze" },
        { title: "Fragrance to Fire", artist: "Dunsin Oyekan" },
        { title: "In Your Name", artist: "Pastor Emmanuel Iren ft. Judikay" },
        { title: "I Love the Lord", artist: "Steph Ade & Pastor Emmanuel Iren" },
        { title: "Nara", artist: "Tim Godfrey ft. Travis Greene" },
        { title: "Shekinah", artist: "Pastor Emmanuel Iren ft. Sunmisola Agbebi" },
        { title: "Anointed", artist: "Pastor Emmanuel Iren ft. Godswill Oyor" },
        { title: "The Final Say", artist: "Ada Ehi" },
        { title: "Holy Ghost (Live)", artist: "Pastor Emmanuel Iren ft. Sinach" },
        { title: "Agbara Olorun Po", artist: "Pastor Emmanuel Iren ft. Yetunde Are" },
        { title: "Ekwueme", artist: "Prospa Ochimana ft. Osinachi Nwachukwu" },
        { title: "I'm Undone", artist: "Pastor Emmanuel Iren ft. Love Abolade" },
        { title: "A Joyful Noise", artist: "Ty Bello ft. Apostle Emmanuel Iren" },
        { title: "Obinasom", artist: "Mercy Chinwo" },
        { title: "Glory to the Lamb", artist: "Pastor Emmanuel Iren (solo)" },
        { title: "How Can I Fail", artist: "Pastor Emmanuel Iren (solo)" },
        { title: "Jireh", artist: "Elevation Worship & Maverick City Music" },
        { title: "The Glory (Live)", artist: "Pastor Emmanuel Iren ft. Outburst Music Group" },
        { title: "Make a Name", artist: "EBEN ft. Pastor Emmanuel Iren" },
        { title: "What a Beautiful Name", artist: "Hillsong Worship" },
        { title: "I Believe", artist: "Pastor Emmanuel Iren ft. Joy Bliss" },
        { title: "My Story", artist: "Pastor Emmanuel Iren ft. Greatman Takit" },
        { title: "Made a Way", artist: "Travis Greene" },
        { title: "Apostolos", artist: "Pastor Emmanuel Iren (solo)" },
        { title: "Thank You", artist: "Pastor Emmanuel Iren ft. Mike Abdul" },
        { title: "I Smile", artist: "Kirk Franklin" },
        { title: "Joy Like a River", artist: "Ty Bello & Pastor Emmanuel Iren" },
        { title: "Pressing Into Jesus", artist: "Pastor Emmanuel Iren ft. EmmaOMG & Ebuka Songs" },
        { title: "Graves Into Gardens", artist: "Elevation Worship" },
        { title: "Yes to Your Will", artist: "Pastor Emmanuel Iren (solo)" },
        { title: "Sing over Me", artist: "Pastor Emmanuel Iren ft. 121 Selah" },
        { title: "How Great Is Our God", artist: "Chris Tomlin" },
        { title: "Overcome (Live)", artist: "Pastor Emmanuel Iren ft. E. Daniels" },
        { title: "Devotion", artist: "World Famous Abraham, Pastor Emmanuel Iren & Danielle D" },
        { title: "You Gave", artist: "Pastor Emmanuel Iren ft. Neon Adejo" },
        { title: "Lead Me", artist: "Pastor Emmanuel Iren (solo)" },
        { title: "Answer", artist: "Miracle Paul ft. Pastor Emmanuel Iren" },
        { title: "Your Grace Is Enough", artist: "Pastor Emmanuel Iren (solo)" },
        { title: "Call to Prayer", artist: "Pastor Emmanuel Iren (solo)" }
      ]
    },
    {
      id: "church-gospel",
      kind: "music",
      number: null,
      theme: THEME,
      name: "Gospel Hits",
      blurb: "Name the gospel and worship song.",
      tint: TINT,
      howTo: [
        "The host plays a few seconds of a gospel song.",
        "Each team writes down the title AND the artist."
      ],
      points: "10 points for both · 5 for one",
      items: [
        { title: "Way Maker", artist: "Sinach" },
        { title: "Imela", artist: "Nathaniel Bassey ft. Enitan Adaba" },
        { title: "Excess Love", artist: "Mercy Chinwo" },
        { title: "Too Faithful", artist: "Moses Bliss" },
        { title: "Fragrance to Fire", artist: "Dunsin Oyekan" },
        { title: "Nara", artist: "Tim Godfrey ft. Travis Greene" },
        { title: "The Final Say", artist: "Ada Ehi" },
        { title: "Ekwueme", artist: "Prospa Ochimana ft. Osinachi Nwachukwu" },
        { title: "Obinasom", artist: "Mercy Chinwo" },
        { title: "Jireh", artist: "Elevation Worship & Maverick City Music" },
        { title: "What a Beautiful Name", artist: "Hillsong Worship" },
        { title: "Made a Way", artist: "Travis Greene" },
        { title: "I Smile", artist: "Kirk Franklin" },
        { title: "Graves Into Gardens", artist: "Elevation Worship" },
        { title: "How Great Is Our God", artist: "Chris Tomlin" }
      ]
    },
    {
      id: "church-cci",
      pick: true, // a fresh random set every game (js/lineup.js)
      kind: "quiz",
      number: null,
      theme: THEME,
      name: "CCI Trivia",
      blurb: "How well do you really know Celebration Church International?",
      rulesKey: "whoSaid",
      noun: "Question",
      choices: true,
      tint: TINT,
      howTo: [
        "A question about CCI appears with three answers.",
        "Teams write down the right one."
      ],
      points: "10 points per question",
      items: [
        { q: "What was the name of the student fellowship that CCI grew out of?", options: ["Triumphal Youth Fellowship", "Covenant Youth Fellowship", "Life Campus Fellowship"], correct: 1, a: "Started at Covenant University in 2008." },
        { q: "On what date did the church open in Lagos?", options: ["1 January 2012", "11 November 2012", "11 November 2014"], correct: 2, a: "As Life Triumphal Church." },
        { q: "In which year did Life Triumphal Church become Celebration Church International?", options: ["2012", "2016", "2014"], correct: 3 },
        { q: "What did Apostle Iren study at Covenant University?", options: ["Civil Engineering", "Building Technology", "Architecture"], correct: 2, a: "He graduated in 2011." },
        { q: "Who sings with Apostle Iren on “Grace Changes Everything”?", options: ["Ada Ehi", "Mercy Chinwo", "Sinach"], correct: 3, a: "From the album Apostolos (2022)." },
        { q: "Apostle Iren was executive producer of which film, released in July 2024?", options: ["What About Us", "Sunday Best", "Second Chances"], correct: 1 },
        { q: "In which part of Lagos was the church's first branch?", options: ["Lekki", "Ikotun", "Yaba"], correct: 2 },
        { q: "In which year did Apostle Iren marry Pastor Laju Iren?", options: ["2012", "2014", "2016"], correct: 2, a: "In November 2014." },
        { q: "Which American gospel singer features on “Walk on Water” from Spirituals?", options: ["Todd Dulaney", "Travis Greene", "Kirk Franklin"], correct: 1 },
        { q: "In which year was Apostle Iren's album Apostolos released?", options: ["2020", "2022", "2024"], correct: 2, a: "Spirituals followed in 2024, Refresh in 2026." },
        { q: "Reboot Camp 2026 started in which city before moving to Lagos in December?", options: ["London", "Houston", "Toronto"], correct: 3, a: "In September." },
        { q: "Apostle Iren's family roots are in which Nigerian state?", options: ["Akwa Ibom", "Cross River", "Edo"], correct: 1 },
        { q: "In 2025, Apostle Iren became president of the youth wing of which body?", options: ["CAN", "PFN", "NIFES"], correct: 2, a: "The Pentecostal Fellowship of Nigeria, in June 2025." },
        { q: "Which singer features on “In Your Name” from Apostolos?", options: ["Sinach", "Ada Ehi", "Judikay"], correct: 3 },
        { q: "Which of these books did Apostle Iren write?", options: ["Leading Seeks You", "Good Morning, Holy Spirit", "The Power of a Praying Wife"], correct: 1, a: "The others are by Benny Hinn and Stormie Omartian." },
        { q: "Which music group is Apostle Iren the president of?", options: ["Glory Voices", "Outburst Music Group", "Kingdom Sound"], correct: 2 },
        { q: "Apostle Iren's online class is called “100 Days of…” what?", options: ["Prayer", "Fire", "Discipleship"], correct: 3, a: "Shown on weekdays on his YouTube channel." },
        { q: "Who features on “Refresh”, the title track of the 2026 album?", options: ["Moses Akoh", "Dunsin Oyekan", "Moses Bliss"], correct: 1 },
        { q: "Which track opens the Refresh album?", options: ["Like The Sun", "Call to Prayer", "My Story"], correct: 2 },
        { q: "Who sings with Apostle Iren on “Agalliao”?", options: ["Sinach", "Mercy Chinwo", "Nathaniel Bassey"], correct: 3, a: "Released in 2024." }
      ]
    },
    {
      id: "church-bible",
      pick: true, // a fresh random set every game (js/lineup.js)
      kind: "quiz",
      number: null,
      theme: THEME,
      name: "Bible Quiz: Standard",
      blurb: "A warm-up for teams who know the main Bible stories.",
      rulesKey: "whoSaid",
      noun: "Question",
      choices: true,
      tint: TINT,
      howTo: [
        "A Bible question appears with three answers.",
        "Teams write down the right one."
      ],
      points: "10 points per question",
      items: [
        { q: "Who was King Saul's son and David's best friend?", options: ["Jonathan", "Absalom", "Abner"], correct: 1, a: "1 Samuel 18." },
        { q: "Which son did Abraham nearly sacrifice on Mount Moriah?", options: ["Ishmael", "Isaac", "Jacob"], correct: 2, a: "Genesis 22." },
        { q: "Who interpreted Pharaoh's dreams of the fat and thin cows?", options: ["Moses", "Daniel", "Joseph"], correct: 3, a: "Genesis 41." },
        { q: "What was the name of Ruth's mother-in-law?", options: ["Naomi", "Orpah", "Leah"], correct: 1, a: "Ruth 1." },
        { q: "Which apostle was a tentmaker by trade?", options: ["Peter", "Paul", "Luke"], correct: 2, a: "Acts 18:3." },
        { q: "Which queen risked her life to save the Jews from Haman's plot?", options: ["Vashti", "Jezebel", "Esther"], correct: 3, a: "Esther 4 to 7." },
        { q: "Who hid the two Israelite spies in Jericho?", options: ["Rahab", "Miriam", "Deborah"], correct: 1, a: "Joshua 2." },
        { q: "Which king ordered the baby boys of Bethlehem to be killed?", options: ["Pharaoh", "Herod", "Nebuchadnezzar"], correct: 2, a: "Matthew 2:16." },
        { q: "What did John the Baptist eat in the wilderness?", options: ["Manna and quail", "Figs and dates", "Locusts and wild honey"], correct: 3, a: "Mark 1:6." },
        { q: "What was the name of Adam and Eve's third son?", options: ["Seth", "Enoch", "Abel"], correct: 1, a: "Genesis 4:25." },
        { q: "Which of his wives did Jacob love more?", options: ["Leah", "Rachel", "Bilhah"], correct: 2, a: "Genesis 29:30." },
        { q: "In the parable of the Good Samaritan, who passed by the injured man first?", options: ["A Levite", "A scribe", "A priest"], correct: 3, a: "Luke 10:31." },
        { q: "Which prophet anointed David as king?", options: ["Samuel", "Nathan", "Elijah"], correct: 1, a: "1 Samuel 16." },
        { q: "Who took over from Moses as leader of Israel?", options: ["Caleb", "Joshua", "Aaron"], correct: 2, a: "Joshua 1." },
        { q: "How many baskets of leftovers were gathered after Jesus fed the 5,000?", options: ["7", "5", "12"], correct: 3, a: "John 6:13." },
        { q: "In John's Gospel, who was the first person to see Jesus after he rose?", options: ["Mary Magdalene", "Peter", "Mary his mother"], correct: 1, a: "John 20:14-16." },
        { q: "Whose daughter did Jesus raise from the dead?", options: ["Simon the Pharisee", "Jairus", "Cornelius"], correct: 2, a: "Mark 5:22-42." },
        { q: "Which blind man did Jesus heal on the road out of Jericho?", options: ["Zacchaeus", "Lazarus", "Bartimaeus"], correct: 3, a: "Mark 10:46-52." },
        { q: "Which Pharisee came to Jesus at night?", options: ["Nicodemus", "Gamaliel", "Joseph of Arimathea"], correct: 1, a: "John 3." },
        { q: "How many books are in the Old Testament?", options: ["27", "39", "46"], correct: 2, a: "Most Protestant Bibles." },
        { q: "Who was the wife of wicked King Ahab?", options: ["Bathsheba", "Delilah", "Jezebel"], correct: 3, a: "1 Kings 16:31." },
        { q: "Which disciple was Peter's brother?", options: ["Andrew", "James", "John"], correct: 1, a: "John 1:40." }
      ]
    },
    {
      id: "church-bible-medium",
      pick: true, // a fresh random set every game (js/lineup.js)
      kind: "quiz",
      number: null,
      theme: THEME,
      name: "Bible Quiz: Intermediate",
      blurb: "A step up: for teams who know their Bible.",
      rulesKey: "whoSaid",
      noun: "Question",
      choices: true,
      tint: TINT,
      howTo: [
        "A Bible question appears with three answers.",
        "Teams write down the right one."
      ],
      points: "10 points per question",
      items: [
        { q: "Who was the father of John the Baptist?", options: ["Zechariah", "Joseph", "Simeon"], correct: 1, a: "Luke 1." },
        { q: "Which prophet was taken up to heaven in a whirlwind?", options: ["Enoch", "Elijah", "Elisha"], correct: 2, a: "2 Kings 2:11." },
        { q: "Who replaced Judas Iscariot as one of the twelve apostles?", options: ["Barnabas", "Silas", "Matthias"], correct: 3, a: "Chosen by lot (Acts 1:26)." },
        { q: "How many plagues did God send on Egypt?", options: ["10", "7", "12"], correct: 1, a: "Exodus 7 to 12." },
        { q: "What was the name of Abraham's wife?", options: ["Rachel", "Sarah", "Rebekah"], correct: 2, a: "First called Sarai." },
        { q: "Which of Jacob's sons did his brothers sell into slavery?", options: ["Benjamin", "Reuben", "Joseph"], correct: 3, a: "Genesis 37." },
        { q: "Who was the first Christian martyr?", options: ["Stephen", "James", "Peter"], correct: 1, a: "Stoned in Jerusalem (Acts 7)." },
        { q: "What did Esau sell to his brother Jacob for a bowl of stew?", options: ["His blessing", "His birthright", "His flocks"], correct: 2, a: "Genesis 25." },
        { q: "Ruth was the great-grandmother of which king?", options: ["Solomon", "Saul", "David"], correct: 3, a: "Ruth → Obed → Jesse → David." },
        { q: "What was the name of Abraham's nephew who escaped from Sodom?", options: ["Lot", "Laban", "Isaac"], correct: 1, a: "Genesis 19." },
        { q: "What was the apostle Paul's name before his conversion?", options: ["Simon", "Saul", "Silas"], correct: 2, a: "Acts 13:9." },
        { q: "On which mountain did Elijah face the prophets of Baal?", options: ["Mount Sinai", "Mount Zion", "Mount Carmel"], correct: 3, a: "1 Kings 18." },
        { q: "Which king asked God for wisdom?", options: ["Solomon", "David", "Hezekiah"], correct: 1, a: "1 Kings 3." },
        { q: "For how many days and nights did it rain in Noah's flood?", options: ["150", "40", "7"], correct: 2, a: "Genesis 7:12." },
        { q: "Which woman led Israel as a judge?", options: ["Miriam", "Jael", "Deborah"], correct: 3, a: "Judges 4." },
        { q: "At which feast was the Holy Spirit poured out in Acts 2?", options: ["Pentecost", "Passover", "Tabernacles"], correct: 1, a: "Acts 2:1." },
        { q: "What food did God send from heaven for the Israelites in the desert?", options: ["Hyssop", "Manna", "Myrrh"], correct: 2, a: "Exodus 16." },
        { q: "Who was Moses' brother?", options: ["Joshua", "Caleb", "Aaron"], correct: 3, a: "He spoke for Moses before Pharaoh." },
        { q: "Which Gospel writer was a doctor?", options: ["Luke", "Mark", "John"], correct: 1, a: "“Luke, the beloved physician” (Colossians 4:14)." },
        { q: "Which disciple walked on water towards Jesus?", options: ["Andrew", "Peter", "John"], correct: 2, a: "Matthew 14:29." },
        { q: "Who was the mother of the prophet Samuel?", options: ["Elizabeth", "Naomi", "Hannah"], correct: 3, a: "1 Samuel 1." },
        { q: "In which garden did Jesus pray on the night he was arrested?", options: ["Gethsemane", "Gilgal", "Golgotha"], correct: 1, a: "Matthew 26:36." }
      ]
    },
    {
      id: "church-bible-hard",
      pick: true, // a fresh random set every game (js/lineup.js)
      kind: "quiz",
      number: null,
      theme: THEME,
      name: "Bible Quiz: Hard",
      blurb: "Deep cuts from Judges to Revelation.",
      rulesKey: "whoSaid",
      noun: "Question",
      choices: true,
      tint: TINT,
      howTo: [
        "A hard Bible question appears with three answers.",
        "Teams write down the right one."
      ],
      points: "10 points per question",
      items: [
        { q: "Which left-handed judge killed King Eglon of Moab?", options: ["Ehud", "Othniel", "Gideon"], correct: 1, a: "Judges 3." },
        { q: "How many men did Gideon take to defeat the Midianites?", options: ["32,000", "300", "10,000"], correct: 2, a: "Judges 7." },
        { q: "What was the name of Moses' wife?", options: ["Miriam", "Leah", "Zipporah"], correct: 3, a: "Exodus 2:21." },
        { q: "Which king of Salem blessed Abram and received a tenth from him?", options: ["Melchizedek", "Abimelech", "Jethro"], correct: 1, a: "Genesis 14:18–20." },
        { q: "Which prophet was told to marry Gomer?", options: ["Micah", "Hosea", "Amos"], correct: 2, a: "Hosea 1." },
        { q: "How old was Abraham when Isaac was born?", options: ["90", "75", "100"], correct: 3, a: "Genesis 21:5." },
        { q: "Who was the high priest that year when Jesus was put on trial?", options: ["Caiaphas", "Annas", "Eli"], correct: 1, a: "John 18:13. Annas was his father-in-law." },
        { q: "Which Old Testament book comes straight after Nehemiah?", options: ["Ezra", "Esther", "Job"], correct: 2, a: "Ezra, Nehemiah, Esther, Job." },
        { q: "Who was Ruth's second husband?", options: ["Mahlon", "Obed", "Boaz"], correct: 3, a: "Obed was their son." },
        { q: "Which king of Judah began to reign at seven years old?", options: ["Joash", "Josiah", "Uzziah"], correct: 1, a: "2 Kings 11:21. Josiah was eight." },
        { q: "Which is the longest chapter in the Bible?", options: ["Numbers 7", "Psalm 119", "1 Chronicles 6"], correct: 2, a: "176 verses." },
        { q: "On which island was John when he received the book of Revelation?", options: ["Cyprus", "Malta", "Patmos"], correct: 3, a: "Revelation 1:9." },
        { q: "What was the name of the servant whose ear Peter cut off?", options: ["Malchus", "Onesimus", "Rhoda"], correct: 1, a: "John 18:10." },
        { q: "What was the name of Timothy's grandmother?", options: ["Priscilla", "Lois", "Eunice"], correct: 2, a: "Eunice was his mother (2 Timothy 1:5)." },
        { q: "Which prophet saw a vision of a valley of dry bones?", options: ["Daniel", "Jeremiah", "Ezekiel"], correct: 3, a: "Ezekiel 37." },
        { q: "Jeremiah prophesied the exile in Babylon would last how many years?", options: ["70", "40", "400"], correct: 1, a: "Jeremiah 29:10." },
        { q: "Who became the first king of the northern kingdom of Israel after it split?", options: ["Ahab", "Jeroboam", "Rehoboam"], correct: 2, a: "1 Kings 12. Rehoboam kept Judah." },
        { q: "What Babylonian name was Daniel given?", options: ["Abednego", "Shadrach", "Belteshazzar"], correct: 3, a: "Daniel 1:7." },
        { q: "Which disciple in Joppa did Peter raise from the dead?", options: ["Tabitha (Dorcas)", "Lydia", "Eutychus"], correct: 1, a: "Acts 9:36–41." },
        { q: "Which young man fell asleep and fell from a window while Paul preached?", options: ["John Mark", "Eutychus", "Timothy"], correct: 2, a: "Acts 20:9." },
        { q: "Who was the father of Methuselah?", options: ["Lamech", "Noah", "Enoch"], correct: 3, a: "Genesis 5:21." },
        { q: "How many people were saved in Noah's ark?", options: ["8", "10", "12"], correct: 1, a: "Noah, his wife, three sons and their wives (1 Peter 3:20)." },
        { q: "Which tribe of Israel did Paul come from?", options: ["Levi", "Benjamin", "Judah"], correct: 2, a: "Philippians 3:5." },
        { q: "Which Gospel does not tell the story of Jesus's birth or childhood, and begins with John the Baptist?", options: ["Matthew", "Luke", "Mark"], correct: 3, a: "Mark starts with John the Baptist." }
      ]
    },
    {
      id: "church-oddone",
      pick: true, // a fresh random set every game (js/lineup.js)
      kind: "quiz",
      number: null,
      theme: THEME,
      name: "Odd One Out: Harder",
      blurb: "Four things, one doesn't belong. Bible and general knowledge, and trickier.",
      rulesKey: "oddOne",
      noun: "Puzzle",
      choices: true,
      tint: TINT,
      howTo: [
        "Four things appear on screen. One doesn't belong.",
        "Teams say which one is the odd one out, and why."
      ],
      points: "10 points per puzzle",
      items: [
        { q: "Which is the odd one out?", options: ["Matthew", "Acts", "Mark", "Luke"], correct: 2, a: "Acts: the others are Gospels." },
        { q: "Which is the odd one out?", options: ["Nehemiah", "Isaiah", "Jeremiah", "Ezekiel"], correct: 1, a: "Nehemiah: the others are major prophets." },
        { q: "Which is the odd one out?", options: ["Peter", "Andrew", "James", "Paul"], correct: 4, a: "Paul wasn't one of the twelve disciples." },
        { q: "Which is the odd one out?", options: ["Mercury", "Venus", "Jupiter", "Earth"], correct: 3, a: "Jupiter: a gas giant. The others are rocky planets." },
        { q: "Which is the odd one out?", options: ["Abuja", "Johannesburg", "Nairobi", "Accra"], correct: 2, a: "Johannesburg isn't a capital city." },
        { q: "Which is the odd one out?", options: ["9", "2", "3", "5"], correct: 1, a: "9: the others are prime numbers." },
        { q: "Which is the odd one out?", options: ["Copper", "Iron", "Gold", "Bronze"], correct: 4, a: "Bronze: a mix of metals, not an element." },
        { q: "Which is the odd one out?", options: ["Whale", "Bat", "Shark", "Platypus"], correct: 3, a: "Shark: the others are mammals." },
        { q: "Which is the odd one out?", options: ["Brazil", "Mexico", "Argentina", "Peru"], correct: 2, a: "Mexico isn't in South America." },
        { q: "Which is the odd one out?", options: ["Samuel", "Saul", "David", "Solomon"], correct: 1, a: "Samuel was a prophet, not a king." },
        { q: "Which is the odd one out?", options: ["Gold", "Frankincense", "Myrrh", "Silver"], correct: 4, a: "Silver wasn't one of the wise men's gifts." },
        { q: "Which is the odd one out?", options: ["16", "25", "48", "36"], correct: 3, a: "48: the others are square numbers." },
        { q: "Which is the odd one out?", options: ["Kilogram", "Litre", "Metre", "Second"], correct: 2, a: "Litre: the others are SI base units." },
        { q: "Which is the odd one out?", options: ["Peso", "Naira", "Cedi", "Rand"], correct: 1, a: "Peso: the others are African currencies." },
        { q: "Which is the odd one out?", options: ["Ruth", "Esther", "Job", "Sarah"], correct: 4, a: "Sarah: the others have books of the Bible named after them." },
        { q: "Which is the odd one out?", options: ["Love", "Joy", "Wisdom", "Peace"], correct: 3, a: "Wisdom isn't one of the fruits of the Spirit (Galatians 5:22–23)." },
        { q: "Which is the odd one out?", options: ["Square", "Trapezium", "Rhombus", "Rectangle"], correct: 2, a: "Trapezium: the others are parallelograms." },
        { q: "Which is the odd one out?", options: ["Volleyball", "Tennis", "Badminton", "Squash"], correct: 1, a: "Volleyball: a team sport. The others are racket sports." },
        { q: "Which is the odd one out?", options: ["Nile", "Niger", "Congo", "Danube"], correct: 4, a: "Danube: the others are African rivers." },
        { q: "Which is the odd one out?", options: ["Galatians", "Ephesians", "Hebrews", "Philippians"], correct: 3, a: "Hebrews: the others are Paul's letters to churches." },
        { q: "Which is the odd one out?", options: ["Violin", "Clarinet", "Cello", "Viola"], correct: 2, a: "Clarinet: a woodwind. The others are strings." },
        { q: "Which is the odd one out?", options: ["June", "March", "May", "July"], correct: 1, a: "June has 30 days. The others have 31." },
        { q: "Which is the odd one out?", options: ["Oxygen", "Hydrogen", "Nitrogen", "Ammonia"], correct: 4, a: "Ammonia: a compound. The others are elements." },
        { q: "Which is the odd one out?", options: ["Abraham", "Isaac", "Moses", "Jacob"], correct: 3, a: "Moses wasn't one of the three patriarchs." }
      ]
    },
    {
      id: "church-truefalse",
      kind: "quiz",
      number: null,
      theme: THEME,
      name: "Bible True or False",
      blurb: "In the Bible, or not quite?",
      rulesKey: "trueFalse",
      noun: "Statement",
      choices: true,
      options: TF,
      tint: TINT,
      howTo: [
        "A Bible statement appears on screen.",
        "Each team writes down True or False before time runs out."
      ],
      points: "5 points per statement",
      items: [
        { q: "Adam and Eve's first two sons were Cain and Abel.", correct: 1, a: "Genesis 4." },
        { q: "Jonah was inside the great fish for seven days.", correct: 2, a: "Three days and three nights." },
        { q: "The Bible says three wise men visited baby Jesus.", correct: 2, a: "It names three gifts, but never says how many wise men came." },
        { q: "Zacchaeus climbed a sycamore tree to see Jesus.", correct: 1, a: "Luke 19." },
        { q: "Paul was blinded on the road to Damascus.", correct: 1, a: "Acts 9." },
        { q: "David was the first king of Israel.", correct: 2, a: "Saul was the first." },
        { q: "Lazarus had been dead for four days when Jesus raised him.", correct: 1, a: "John 11." },
        { q: "Jesus was baptised in the River Jordan.", correct: 1, a: "By John the Baptist." },
        { q: "God is mentioned by name in the Book of Esther.", correct: 2, a: "Esther never names God." },
        { q: "The Ten Commandments were written on tablets of stone.", correct: 1 },
        { q: "Jesus fed the five thousand with five loaves and two fish.", correct: 1 },
        { q: "Methuselah lived for 969 years.", correct: 1, a: "The longest life in the Bible (Genesis 5:27)." },
        { q: "Peter was a tax collector before he followed Jesus.", correct: 2, a: "Peter was a fisherman. Matthew was the tax collector." },
        { q: "Mary and Joseph found the boy Jesus in the temple after three days.", correct: 1, a: "Luke 2:46." },
        { q: "The New Testament has 27 books.", correct: 1 },
        { q: "Goliath was from the city of Jericho.", correct: 2, a: "He was from Gath, a Philistine city." }
      ]
    },
    {
      id: "church-whosaid",
      pick: true, // a fresh random set every game (js/lineup.js)
      kind: "quiz",
      number: null,
      theme: THEME,
      name: "Who Said It? Bible Edition",
      blurb: "Famous words from the Bible. Who said them?",
      rulesKey: "whoSaid",
      noun: "Quote",
      choices: true,
      tint: TINT,
      howTo: [
        "A line from the Bible appears with three names.",
        "Teams write down who said it."
      ],
      points: "10 points per quote",
      items: [
        { q: "“Am I my brother's keeper?”", options: ["Esau", "Cain", "Abel"], correct: 2, a: "Genesis 4:9." },
        { q: "“Here am I; send me.”", options: ["Isaiah", "Jonah", "Jeremiah"], correct: 1, a: "Isaiah 6:8." },
        { q: "“As for me and my house, we will serve the Lord.”", options: ["Moses", "David", "Joshua"], correct: 3, a: "Joshua 24:15." },
        { q: "“The Lord is my shepherd; I shall not want.”", options: ["David", "Solomon", "Asaph"], correct: 1, a: "Psalm 23, a psalm of David." },
        { q: "“Whither thou goest, I will go… thy God my God.”", options: ["Naomi", "Ruth", "Esther"], correct: 2, a: "Ruth 1:16." },
        { q: "“If I perish, I perish.”", options: ["Deborah", "Ruth", "Esther"], correct: 3, a: "Esther 4:16." },
        { q: "“Lord, to whom shall we go? thou hast the words of eternal life.”", options: ["Peter", "John", "Thomas"], correct: 1, a: "John 6:68." },
        { q: "“Except I shall see in his hands the print of the nails… I will not believe.”", options: ["Peter", "Thomas", "Judas"], correct: 2, a: "John 20:25." },
        { q: "“I can do all things through Christ which strengtheneth me.”", options: ["James", "Peter", "Paul"], correct: 3, a: "Philippians 4:13." },
        { q: "“Speak; for thy servant heareth.”", options: ["Samuel", "Eli", "Elijah"], correct: 1, a: "1 Samuel 3:10." },
        { q: "“Behold the Lamb of God, which taketh away the sin of the world.”", options: ["Simeon", "John the Baptist", "Zechariah"], correct: 2, a: "John 1:29." },
        { q: "“Lord, remember me when thou comest into thy kingdom.”", options: ["The centurion", "Barabbas", "The thief on the cross"], correct: 3, a: "Luke 23:42." },
        { q: "“What is truth?”", options: ["Pontius Pilate", "Herod", "Caiaphas"], correct: 1, a: "John 18:38." },
        { q: "“I have fought a good fight, I have finished my course, I have kept the faith.”", options: ["Timothy", "Paul", "Stephen"], correct: 2, a: "2 Timothy 4:7." },
        { q: "“Silver and gold have I none; but such as I have give I thee.”", options: ["Paul", "John", "Peter"], correct: 3, a: "Acts 3:6." },
        { q: "“Thou art the man.”", options: ["Nathan", "Samuel", "Elijah"], correct: 1, a: "Nathan to David (2 Samuel 12:7)." }
      ]
    },
    {
      id: "church-emoji",
      pick: true, // a fresh random set every game (js/lineup.js)
      kind: "quiz",
      number: null,
      theme: THEME,
      name: "Bible Emoji",
      blurb: "Bible stories, told in emojis.",
      rulesKey: "emoji",
      noun: "Emoji",
      style: "emoji",
      tint: TINT,
      howTo: [
        "A Bible story is spelled out in emojis.",
        "Teams write down which story it is."
      ],
      points: "10 points per emoji",
      items: [
        { hint: "Bible story", q: "🚢 🦒 🦒 🐘 🐘 🌧️", a: "Noah's Ark" },
        { hint: "Bible story", q: "🐋 🧔 3️⃣ 🌙", a: "Jonah and the big fish" },
        { hint: "Bible story", q: "👦 🪨 🆚 🧔‍♂️⬆️", a: "David and Goliath" },
        { hint: "Bible story", q: "🦁 🦁 🙏 🧔", a: "Daniel in the lions' den" },
        { hint: "Bible story", q: "🌊 ✋ 🌊 🚶 🚶", a: "Moses parts the Red Sea" },
        { hint: "Bible story", q: "🌳 🐍 🍎 👫", a: "Adam and Eve in the Garden of Eden" },
        { hint: "Miracle", q: "🍞 🍞 🍞 🍞 🍞 🐟 🐟", a: "Feeding the 5,000" },
        { hint: "Miracle", q: "💧 ➡️ 🍷 💒", a: "Water into wine at Cana" },
        { hint: "Bible story", q: "⭐ 🐫 🎁 👶", a: "The wise men visit Jesus" },
        { hint: "Bible story", q: "🧥 🌈 👦 😠 👬", a: "Joseph's coat of many colours" },
        { hint: "Bible story", q: "🧱 🗼 ☁️ 🗣️ ❓", a: "The Tower of Babel" },
        { hint: "Bible story", q: "💪 💇‍♂️ ✂️", a: "Samson and Delilah" },
        { hint: "Parable", q: "🐑 🔍 9️⃣9️⃣ ➕ 1️⃣", a: "The lost sheep" },
        { hint: "Parable", q: "👦 💰 🐷 🏠 🤗", a: "The prodigal son" },
        { hint: "Bible story", q: "🧍‍♂️ 🌳 👀 🏠", a: "Zacchaeus" },
        { hint: "Miracle", q: "🚶‍♂️ 🌊 ⛵ 😮", a: "Jesus walks on water" },
        { hint: "Bible story", q: "🧱 🧱 🎺 🎺 💥", a: "The walls of Jericho" },
        { hint: "Bible story", q: "🔥 🌳 👞 🧔", a: "Moses and the burning bush" },
        { hint: "Bible story", q: "🔥 🔥 👨 👨 👨 👼", a: "Shadrach, Meshach and Abednego" },
        { hint: "Parable", q: "🚶 🤕 🛣️ 🫏 ❤️", a: "The good Samaritan" }
      ]
    },
    {
      id: "church-hymns",
      kind: "quiz",
      number: null,
      theme: THEME,
      name: "Finish the Hymn",
      blurb: "Sing the hymn to the end of the line.",
      rulesKey: "lyrics",
      noun: "Hymn",
      tint: TINT,
      howTo: [
        "The start of a well-known hymn appears on screen.",
        "Teams write down (or sing!) how the line ends."
      ],
      points: "10 points per hymn",
      items: [
        { hint: "Amazing Grace · John Newton", q: "“Amazing grace! How sweet the sound, that saved a wretch like…”", a: "…me" },
        { hint: "Blessed Assurance · Fanny Crosby", q: "“Blessed assurance, Jesus is mine! O what a foretaste of…”", a: "…glory divine" },
        { hint: "What a Friend We Have in Jesus", q: "“What a friend we have in Jesus, all our sins and griefs to…”", a: "…bear" },
        { hint: "It Is Well with My Soul", q: "“When peace like a river attendeth my way, when sorrows like sea billows…”", a: "…roll" },
        { hint: "To God Be the Glory · Fanny Crosby", q: "“To God be the glory, great things He hath…”", a: "…done" },
        { hint: "Holy, Holy, Holy", q: "“Holy, holy, holy! Lord God Almighty! Early in the morning our song shall…”", a: "…rise to Thee" },
        { hint: "Count Your Blessings", q: "“Count your blessings, name them one by one, count your blessings, see what God hath…”", a: "…done" },
        { hint: "Great Is Thy Faithfulness", q: "“Great is Thy faithfulness, O God my Father, there is no shadow of turning with…”", a: "…Thee" },
        { hint: "Joy to the World", q: "“Joy to the world, the Lord is come! Let earth receive her…”", a: "…King" },
        { hint: "Rock of Ages", q: "“Rock of Ages, cleft for me, let me hide myself in…”", a: "…Thee" },
        { hint: "Onward, Christian Soldiers", q: "“Onward, Christian soldiers, marching as to war, with the cross of Jesus going on…”", a: "…before" },
        { hint: "Jesus Loves Me", q: "“Jesus loves me, this I know, for the Bible tells me…”", a: "…so" },
        { hint: "Pass Me Not · Fanny Crosby", q: "“Pass me not, O gentle Saviour, hear my humble…”", a: "…cry" },
        { hint: "Standing on the Promises", q: "“Standing on the promises of Christ my…”", a: "…King" },
        { hint: "I Surrender All", q: "“All to Jesus I surrender, all to Him I freely…”", a: "…give" },
        { hint: "Nothing but the Blood", q: "“What can wash away my sin? Nothing but the blood of…”", a: "…Jesus" }
      ]
    },
    {
      id: "church-namefive",
      kind: "quiz",
      number: null,
      theme: THEME,
      name: "Name 5: Bible Edition",
      subtitle: "in 30 seconds",
      blurb: "Five Bible answers before the clock runs out.",
      rulesKey: "nameFive",
      noun: "Turn",
      turns: true,
      tint: TINT,
      howTo: [
        "Teams take turns. Each turn is a new topic.",
        "Shout out five answers before time runs out to win the points."
      ],
      points: "20 points if the team names five",
      items: [
        { q: "Name 5 books of the Old Testament", a: "Genesis, Exodus, Leviticus, Numbers, Deuteronomy, Psalms, Isaiah…" },
        { q: "Name 5 of Jesus's twelve disciples", a: "Peter, Andrew, James, John, Philip, Bartholomew, Thomas, Matthew, Simon, Thaddaeus, James son of Alphaeus, Judas" },
        { q: "Name 5 animals in the Bible", a: "Lion, sheep, donkey, snake, fish, dove, camel, raven…" },
        { q: "Name 5 women in the Bible", a: "Mary, Ruth, Esther, Sarah, Deborah, Hannah, Martha, Rahab…" },
        { q: "Name 5 miracles of Jesus", a: "Water into wine, walking on water, feeding the 5,000, raising Lazarus, healing the blind…" },
        { q: "Name 5 of the Ten Commandments", a: "No other gods, no idols, don't misuse God's name, keep the Sabbath, honour your parents, don't murder, steal, lie or covet…" },
        { q: "Name 5 kings in the Bible", a: "Saul, David, Solomon, Hezekiah, Josiah, Ahab, Nebuchadnezzar, Herod…" },
        { q: "Name 5 fruits of the Spirit", a: "Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control (Galatians 5:22–23)" },
        { q: "Name 5 books of the New Testament", a: "Matthew, Mark, Luke, John, Acts, Romans, Galatians, Hebrews, Revelation…" },
        { q: "Name 5 parables of Jesus", a: "The good Samaritan, the prodigal son, the lost sheep, the sower, the mustard seed…" },
        { q: "Name 5 prophets in the Bible", a: "Isaiah, Jeremiah, Ezekiel, Daniel, Elijah, Elisha, Jonah, Samuel…" },
        { q: "Name 5 gospel singers", a: "Sinach, Nathaniel Bassey, Mercy Chinwo, Moses Bliss, CeCe Winans, Kirk Franklin…" },
        { q: "Name 5 places in the Bible", a: "Bethlehem, Jerusalem, Nazareth, Egypt, Jericho, Galilee, Babylon…" },
        { q: "Name 5 Christmas carols", a: "Silent Night, Joy to the World, O Come All Ye Faithful, Hark! The Herald Angels Sing, Away in a Manger…" }
      ]
    },
    {
      id: "church-mini",
      kind: "mini",
      number: null,
      theme: THEME,
      name: "Church Mini Games",
      blurb: "Bible challenges, team against team.",
      tint: TINT,
      howTo: [
        "Bible challenges, team against team.",
        "Have a Bible (or a Bible app) ready for each team."
      ],
      points: "20 points per win",
      items: [
        { name: "Bible Charades Relay", mode: "stopwatch", turns: true, text: "One teammate acts out 5 Bible stories without speaking. Fastest team to guess all five wins.", prompts: ["Noah building the ark", "David and Goliath", "Jonah and the big fish", "Jesus walking on water", "The walls of Jericho falling"] },
        { name: "New Testament Sprint", mode: "stopwatch", turns: true, text: "Teams take turns. Say the 27 books of the New Testament in order, as a team, from Matthew to Revelation. Fastest team wins.", note: "One team at a time. A mistake means going back to the last book said correctly." },
        { name: "Sword Drill", mode: "stopwatch", turns: true, text: "The host calls out a verse (for example John 3:16). One player finds it in the Bible and reads it out. Fastest team wins.", note: "Paper Bibles only, or everyone uses the same app. Give every team a different verse of the same kind." },
        { name: "Church Memory Tray", mode: "memory", text: "12 church items are shown for 20 seconds, then covered (a Bible, a hymn book, an offering envelope…). Teams have 45 seconds to write down as many as they can. Most correct wins." }
      ]
    },
    {
      id: "church-category",
      kind: "category",
      number: null,
      theme: THEME,
      name: "Church Category Bank",
      blurb: "Teams take turns naming Bible and church things.",
      tint: TINT,
      howTo: [
        "Teams take turns naming an item in the category.",
        "5 seconds per turn. No repeats. No phones."
      ],
      points: "10 per answer · 20 bonus to the last team standing",
      items: [
        "Books of the Bible",
        "People in the Bible",
        "Gospel singers",
        "Worship songs",
        "Places in the Bible",
        "Things you find in church",
        "Hymns",
        "Animals in the Bible",
        "Miracles of Jesus",
        "Names and titles of Jesus",
        "Food in the Bible",
        "Christmas carols"
      ]
    }
  ];

  // Into the library, before the tie-breaker (which always stays last).
  const rounds = GN.defaultPack.rounds;
  const tb = rounds.findIndex((r) => r.kind === "tiebreak");
  rounds.splice(tb < 0 ? rounds.length : tb, 0, ...church);
})();
