# Huddl (games night)

A game-show website for hosting games night on a TV. It runs in any modern browser,
needs no sign-up, and works offline after the first visit.

## Game night in five minutes

1. Open the show on the laptop, connect the TV and set the display to **Extend**.
2. Drag the show onto the TV, press **F**, and **click it once** (so it can make sound).
3. Press **H** for the host controls on the laptop, then **Get clips ready**.
4. Set up the teams, pick the games, then keep pressing **Space**.

### Picking the games

After the teams comes **Pick the games**: choose how many rounds (up to 10), which game each
round is, and how many questions it has. A game can be played more than once; each time it
gets the next questions in the pack, never the same ones again. Ready-made line-ups are one
tap away (The classic, Family night, Quick game, Quiz night, Party games), and the tie-breaker
can be switched off. Changing the games in the middle of a game starts the scores again, so the
screen asks first.

**Flags of the World** is a picture round: a flag fills the screen and teams pick the country
from three. The flags are drawn by the app (26 of them, in `js/flags.js`), so there are no image
files and it works offline. It's in Quiz night, or pick it for any round; in the editor, each
question has a list to choose its flag from.

**Themed nights:** Christmas special, Afrobeats party, Throwback night (90s and 2000s), Football
night, Movie night, Kids' party, Church night and Bible quiz night. Their games (for example Christmas Hits, Afro Quiz, Football
Higher or Lower, Name the Film, Movie Emoji, Kids' Film Songs, Cartoon Emoji) can also be picked
one by one: they're grouped by theme in each round's list.

**Church nights:** *Church night* (9 rounds of 8 questions, one per team when 8 teams play,
about 65 minutes: Apostle Iren & Gospel Hits, Brain Games, Bible Quiz: Intermediate, True or
False, Bible Emoji, Who Said It? Bible Edition, Odd One Out: Harder, Bible Quiz: Hard and CCI
Trivia) and *Bible quiz night* (Bible games only, no music needed). Their games, under
**Church** in each round's list:

- **Apostle Iren & Gospel Hits**: 36 songs by Apostle Emmanuel Iren, from *Refresh* (December 2026),
  *Spirituals*, *Apostolos* and songs he sings on with others (Ty Bello, Steph Ade, EBEN…),
  mixed with the 15 Gospel Hits (about one song in three). Teams name the song and the singer;
  for his songs, who sings with him (or "solo"). A song whose title says "(Live)" plays the
  live recording.
- **Gospel Hits**: 15 gospel and worship songs (Sinach, Nathaniel Bassey, Mercy Chinwo,
  Moses Bliss, Hillsong, Kirk Franklin and more).
- **CCI Trivia**: Celebration Church International, its story and Apostle Iren's music.
- **Bible Quiz** in three levels (**Standard**, **Intermediate** and **Hard**, no question in two of
  them), **Bible True or False**, **Who Said It? Bible Edition**, **Bible Emoji**,
  **Finish the Hymn**, **Name 5: Bible Edition** and **Odd One Out: Harder** (Bible and general
  knowledge).
- **Church Mini Games** (Bible Charades Relay, New Testament Sprint, Sword Drill, Church
  Memory Tray) and the **Church Category Bank**.

The songs were checked against Apple Music, where every one has a preview, so press
**Get clips ready** before the night as usual. The CCI facts were checked in December 2026
(sources are listed at the top of `data/church.js`); the host can change any question in the
editor.

**Brain Games** has a pool of 500 questions (sequences, mental maths, logic puzzles, riddles,
word puzzles and some Bible maths; 389 of them are in `data/brain.js`). Every new game picks its
Brain Games questions at random from the whole pool, with no switch to turn on, so no two nights
start with the same ones. The TV and the host window always agree on the pick, and a game played
twice in one night still never repeats a question.

The **Church night games** and **True or False** pick at random the same way. In
**Apostle Iren & Gospel Hits** his songs and the gospel hits are shuffled separately and keep
their places, so a round of 8 still has 3 gospel hits. **Get clips ready** saves every song the
round could pick (all 51), so whichever ones come up still play if the Wi-Fi drops.

**Shuffle the questions** mixes up every other game's questions too. Most games have 20, more than one
night uses, so **New mix** gives a fresh set each time. The classic night plays the original
10 songs, 8 words and 10 categories; with shuffle on, it picks from all of
them.

The printable **host cheat sheet** (`cheatsheet.html`, also under Settings and in the host
controls) has the keys, the setup and a "before the night" checklist on one A4 page.

**Install it as an app** (optional): it then opens full screen from the home screen, desktop
or Start menu, and works offline.

- **Android, Chrome, Edge:** tap **Add to home screen** on the title screen, or Settings → App →
  **Install on this device**.
- **iPhone and iPad:** Share → **Add to Home Screen** (the same button shows these steps).

The first visit shows a short **welcome guide**; it's under Settings → App → **How Games Night
works** any time.

### Teams and saved game nights

Play with 2 to 8 teams, each with its own colour (Ember, Iris, Acid, Ice, Rose, Gold, Mint,
Steel). Number keys 1–8 score for that team.

At the bottom of **Pick the games**, **Save this night** keeps the teams (names, colours,
captains, players), the games and the points and timers under a name, in this browser.
Saved nights appear on the title screen too: one tap sets everything up, with every score
at 0, and goes straight to the house rules. If a game is under way, loading asks for a
second tap first.

## Running it

- **Online:** open the published link (GitHub Pages, see below) on the laptop that's
  plugged into the TV. Visit it once before the night so it is saved for offline use.
- **On your own computer:** in this folder, run `python3 -m http.server 8000`, then open
  <http://localhost:8000>.

### Setting up the TV

The show runs in two windows:

- **The big screen** (the normal link) goes on the TV. Press **F** for full screen.
- **Host controls** (press **H**, or add `#host` to the end of the link) stay on the
  laptop. They show the answer before it's revealed, the timer, scoring and every round.
  Each press updates the TV straight away.

For the host window to stay private, set the laptop to **extend** the display to the TV,
not mirror it (Windows: <kbd>Win</kbd>+<kbd>P</kbd> → Extend. Mac: System Settings →
Displays → untick Mirror). If you mirror, run everything from the keyboard on the big
screen instead: it never shows an answer until you reveal it.

### Keys on the big screen

| Key | What it does |
|---|---|
| Space, →, Page Down, Enter | Next step (start timer → time's up → reveal → next question) |
| ←, Page Up | Back a step |
| P | Pause / resume the timer |
| T | Restart the timer |
| R | Reveal the answer now |
| X | Word scramble: shuffle the letters into a new order |
| A | Music: play the clip again |
| 1–8 | Give team 1–8 this round's points (Shift + number takes them away) |
| U | Undo the last score change |
| C / W | Phone buzzers: the team that buzzed is right / wrong |
| J, then 1–8 | Play (or take back) that team's joker on this round, when jokers are on |
| G | Show the scoreboard; press again for round by round, again to hide |
| Esc | Leave the round, back to the running order |
| F | Full screen |
| M | Sound on/off |
| H | Open host controls |
| S | Settings (points, timers, animation, new game) |

Click a team's score at the bottom of the screen for +points, a custom amount or undo.
A presentation clicker sends Page Up/Page Down, so it works as a simple remote.
The buttons in the corners hide themselves after 3 seconds without mouse movement.

## Music clips

The music round plays official 30-second previews from Apple Music, found
automatically through Apple's free iTunes search. Nothing is hosted on this site.

- **Before the night:** open the host controls (press **H**) and press **Get clips ready**
  under *Music clips*. Every clip and album cover is saved in the browser, so the round
  still plays if the Wi-Fi drops. Use the same laptop and browser on the night.
- **Sound needs one click per window.** Browsers keep a page silent until someone clicks
  or presses a key in it. After opening or reloading the big screen, click it once: it
  shows a *Click to turn on sound* button until you do, and the host controls warn you too.
  Clips play from whichever window you pressed Play in, so the host's click is enough.
- **During the round:** press Space (or *Play clip*). The clip plays for the
  "Music: clip length" set in Settings (10 seconds), then the answer timer starts by itself.
  Press Space during a clip to cut it short and start the timer. **A** plays it again.
  On the reveal, the album cover turns over in the spiral and the clip plays once more.
- **Wrong version or wrong part of the song?** In the host controls, pick another
  *Version*, or set *Start at* to skip into the clip. Apple chooses which 30 seconds the
  preview covers, often the chorus.
- **Song not found?** Type a different search under *Music clips*, or play the song from
  your own phone. The round works the same either way.

## Mini games

Each challenge has its own screen. The winner gets the points (20) with one tap: in the
host controls under *Winner*, or a number key on the result screen.

- **Alphabet Sprint, Charades Relay (turn by turn):** teams play one at a time on their
  own clock. Space starts the next team's turn. Press Space again (or *Finished*) when
  they finish. After every team has played, the result suggests the fastest.
- **Wall Sit, One-Leg Stand (last one standing):** Space starts the clock. Press a team's
  *Out* button (or number key) as each one drops. When one team is left, the clock stops
  and that team is suggested as the winner.
- **Charades prompts** show only in the host controls: let the actor read them there.
  Press *Guessed!* as each one is guessed and it turns over on the TV.
  *Reset for the next team* starts again.
- **Memory Tray:** Space starts 20 seconds of looking (the tiles glow), then "Cover it!".
  Space again starts 45 seconds of writing. Choose and set out the 12 items yourself.

During a challenge, number keys mark a team finished or out (Shift + number undoes it), and
**P** starts or stops the race clock. On the result screen, a number key picks the winner.

## Category Bank, tie-breaker and finale

- **Category Bank:** Space starts the category, and the first team's 5-second turn begins
  (a different team starts each category). Space (or *✓ Valid answer*) gives the team
  their points and passes the turn on. **X** (or *✗ Out*) puts a team out for a repeat or a
  wrong answer, and running out of time puts them out automatically. The last team
  standing gets the bonus. *Bring back* undoes an out.
- **Tie-breaker:** only played if the top two teams are level after Round 5. Type each
  team's guess in the host controls. The reveal ranks the guesses, and you give the
  tie-break (+1 point) to the closest. The backup question is offered if still level.
- **Finale:** "And the winner is…", a drumroll, the winner in their colour, confetti and
  the final scores. *Play again with these teams* resets the scores. The host controls
  can replay the reveal any time, or show it early from the Rounds list.

## Take turns (optional)

Normally every team answers every question (written down, or with phone buzzers). Turn on
**Take turns** under *Pick the games* and each question goes to one team instead, in team
order: question 1 to team 1, question 2 to team 2, and so on. The TV and the host controls
show "Your turn" with the team's name, the phone buzzers rest, and the host scores with the
number keys as usual. It covers question rounds, music and word scrambles; Category Bank and
mini games already go team by team. Give each round as many questions as there are teams (or
a multiple) so every team gets the same number of turns. The switch works straight away,
even mid-game, and doesn't touch the scores.

## Jokers (optional)

Turn on **Jokers** under *Pick the games* (they're off until you do; the switch doesn't
reset the scores). Each team then has one joker for the night: played on a round, every
point that team scores in it counts double. Points taken away count double too, so a
mistake undoes cleanly.

- **Playing one:** on the round intro, tap the team on the TV, press **J** then the team's
  number, or press *Play joker this round* under the team in the host controls (and on the
  phone remote). Press it again to take it back.
- **Forgot to play it?** The host can still play it during the round: the points that team
  has already scored in the round are doubled there and then. **U** straight after undoes it.
- Once a round reaches its standings, its jokers are spent. The TV shows a ×2 card on the
  team's score, on the standings and in the running order; the house rules explain it.

## Round by round

Every point is counted against the round it was scored in. Press **G** once for the
scoreboard and again for **round by round**: a table of each team's points in every round,
with the best score in each round lit up and joker rounds marked ×2 (**G** a third time hides
it). It's also on the finale (*Round by round*, next to *Replay the reveal*), and under
**Round by round** in the host controls' Scores card. Points given outside a round show as
*Bonus points*.

## Hall of Fame

Every game's winners are saved when the winner is revealed, night after night, on this
laptop. The **Hall of Fame** screen shows the teams with the most wins (a draw counts as a
win for each) and the latest games with their scores. Teams count as the same champions
when their names match (capitals and spaces don't matter), so keep your team names to
build up a record. The finale says when a team has won before ("2nd win in the Hall of Fame").

Open it from the title screen, the finale, the host controls (Rounds list) or **Settings**.
In Settings, *Remove a game…* deletes a practice run or a mistake (tap twice). Replaying
the reveal updates the same game, and a game where nobody scored isn't saved.

## Phone remote

Run the show from your phone: answers, timer, scoring and every round.

1. In the host controls (or **Settings** on the TV), press **Turn on phone remote**.
2. Scan the QR code with your phone's camera (or open the link shown).
3. The phone shows the host controls. Every button runs on the TV straight away.

- It needs the internet to connect (it uses PeerJS, a free connection service).
  Without internet, the laptop and keyboard work as always.
- Keep the TV window open: it's what the phone talks to. If the TV window reloads,
  the phone reconnects by itself within a few seconds. The phone stays awake while open.
- Click the TV window once before playing, so it's allowed to make sound (music clips
  started from the phone play there).
- Anyone with the code can control the show and see the answers. **New code**
  disconnects every phone. The remote stays on (with the same code) until you turn it off.

## Phone buzzers

Each team buzzes in from a phone. One phone per team, so the team talks it over and agrees
before anyone buzzes.

1. In the host controls (or **Settings** on the TV), press **Turn on phone buzzers**.
2. Before the show and between rounds, the TV shows a QR code in the corner. Each team scans
   it with one phone and taps their team. The TV ticks off each team as its phone joins.
3. On every question of the quiz, flag, word scramble and music rounds, the buzzers open by
   themselves. The first buzz to reach the TV wins: the timer (or music clip) stops, the TV
   shows that team, and the other phones say "Too late".
4. Press **C** on the TV (or **Correct** in the host controls) to give the round's points
   and reveal the answer. Press **W** (or **Wrong**) to lock that team out for this question;
   the timer carries on and the other teams can buzz.

- Turn-based rounds (Category Bank, mini games, tie-breaker, Name 5) don't use the buzzers.
  Number keys still score in every round, buzzers or not.
- If two buzzes are very close, the TV says by how much ("0.12s ahead of Team Iris").
  The buzz that reaches the TV first wins.
- Players never see the questions or answers on their phone, and their code is separate
  from the phone remote's, so a player can't control the show. **New code** disconnects
  every buzzer.
- Like the phone remote, it needs the internet (PeerJS). Keep the TV window open: it's what
  the phones talk to. Phones reconnect by themselves if it reloads.

## Changing the questions (content editor)

Open **Settings → Edit questions and packs** (or *Edit questions* in the host controls).
The editor opens in its own tab; the address ends in `#edit`.

- Edit the show title, house rules, each round's name and intro rules, every song, word,
  question, challenge and category, the tie-breaker, and the points and timers. Add,
  remove (tap *Remove* twice) and reorder items.
- Problems are listed at the top and outlined in orange. For example, an empty answer,
  or a scramble that doesn't use the word's letters. *Shuffle* makes a fresh scramble;
  leave the scramble empty and the show shuffles the word itself.
- **Use this pack for the show** sends your changes to the TV. If a round is being
  played, it asks first and returns the TV to the running order (scores are kept).
  Music clips are kept for songs you didn't change.
- **Save to this browser** keeps named packs on this laptop (listed under *Game packs*).
  **Download file** saves a `.gamesnight.json` file to back up or share, and
  **Open file…** loads one. **Load the original questions** brings back the built-in game.
- **Share by link** makes a link to the pack to send to another host by message or email.
  Opening it shows the pack in their editor; they press *Use this pack for the show*.
  The pack travels inside the link itself (only what differs from the built-in
  questions, squeezed small), so nothing is uploaded and there's no account. The link
  includes the answers, so send it to hosts, not players. If a lot has changed the link
  gets long; if it won't open, send a file instead.
- Unsaved edits are kept as you type, even if you close the tab.

## Decisions (from the deck)

The deck contradicted itself in a few places. This is what the show uses. Points and
timers can be changed in **Settings**.

- **Music:** 10 points for title and artist, 5 if only one is right.
- **Category Bank:** 10 points per valid answer, plus 20 bonus to the last team standing.
- **Tie-breaker:** closest answer wins (minutes in a week: 10,080). Backup if still tied:
  seconds in a day (86,400).
- **Word scramble:** CHOCOLATE and TELEVISION weren't scrambled in the deck. They are now,
  and the app refuses any scramble that matches the answer.
- **Memory Tray:** the host chooses the 12 items; the screen runs the timers.

## How it's built (for whoever edits it next)

Plain HTML, CSS and JavaScript. No build step, nothing to install.

- `index.html`: the page, which loads everything else
- `data/default-pack.js`: the built-in questions, songs, categories and points (the "game pack")
- `data/pictures.js`, `js/flags.js`: the Flags of the World round and its flag drawings
- `data/themes.js`: the themed games (Christmas, Afrobeats, 90s & 2000s, Football, Movies, Kids),
  added to the same pack
- `data/church.js`: the church games (Bible, gospel songs, hymns, CCI trivia), added the same way
- `js/packs.js`, `js/editor.js`: checking, saving and switching packs, and the editor page
- `js/share.js`: turning a pack into a link (after `#pack=`) and back
- `js/buzz.js`: the phone buzzers (the TV's join code, the buzz rules and the team's phone page, `?play=CODE`)
- `js/jokers.js`: the optional jokers (one double-points round per team)
- `js/breakdown.js`: the round-by-round score table
- `js/fame.js`, `js/screens/fame.js`: the Hall of Fame, kept in the browser, and its screen
- `js/store.js`: teams, scores and settings, saved in the browser and shared with the host window
- `js/game.js`: the show's steps, the countdown and scoring
- `js/host.js`: the host controls window
- `js/sound.js`: sound effects (synthesised, no audio files)
- `js/screens/`: one file per screen
- `js/fx/`: the visual effects (liquid ripple, hanging cards, box grid, ASCII text)
- `js/ui/`: the score strip and pop-up messages
- `sw.js`: offline support. Add any new file to its list.
- `cheatsheet.html`: the printable one-page host cheat sheet
- `vendor/`: third-party libraries (see `vendor/README.md`)
- `tools/build-single.mjs`: bundles everything into one HTML file
  (`node tools/build-single.mjs games-night.html`)

## Publishing

`.github/workflows/games-night-pages.yml` publishes this folder to GitHub Pages every time
it changes on `main`. One-time setup: in the repository on GitHub, go to
**Settings → Pages** and set **Source** to **GitHub Actions**.

### Its own address

The show's own address (https://playhuddl.com, on Cloudflare) is set in one place, `HOME` at the top of `js/site.js` (the
"share a pack" links and the move banner use it; buzzer and remote QR codes always use
whatever address the show is open on, so they follow it automatically).

On the old GitHub Pages address the title screen shows a banner pointing to the new one,
with **Move my saved nights there**: it carries saved nights, the Hall of Fame, question
packs and an unsaved draft across inside the link (nothing is uploaded), and the new
address adds them to what it already has. Player and remote phones on the old address
see no banner, so a game already running there carries on.

### Cloudflare (the main host)

A Cloudflare Worker named `miyebi-s-code` serves this folder as static files, set up by
`wrangler.jsonc` at the repository root (`.assetsignore` keeps README and tools out).
In Cloudflare, under **Workers & Pages → miyebi-s-code → Settings → Builds**: build command
empty, deploy command `npx wrangler deploy`, root directory `/`. Every merge to `main`
republishes it; the domain is added under **Domains**. `_headers` keeps `sw.js` uncached.
