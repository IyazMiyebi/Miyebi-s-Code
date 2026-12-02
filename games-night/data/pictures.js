/*
 * Picture rounds. "Flags of the World": a flag on screen (drawn by js/flags.js), three
 * countries to choose from. Items name the flag by its code (see GN.flags.list).
 */
(function () {
  const Q = "Which country's flag is this?";
  const f = (flag, options, correct, a) => (a ? { q: Q, flag, options, correct, a } : { q: Q, flag, options, correct });
  const flags = {
    id: "flags",
    kind: "quiz",
    number: null,
    name: "Flags of the World",
    blurb: "A flag on screen. Which country is it?",
    rulesKey: "flags",
    noun: "Flag",
    choices: true,
    style: "flag",
    tint: "#5ab0ff",
    howTo: [
      "A flag appears on screen with three countries.",
      "Teams write down which country it belongs to."
    ],
    points: "10 points per flag",
    items: [
      f("ng", ["Nigeria", "Ghana", "Cameroon"], 1),
      f("fr", ["Italy", "France", "Netherlands"], 2),
      f("it", ["Ireland", "Mexico", "Italy"], 3, "Mexico's is very similar, with an eagle in the middle."),
      f("ie", ["Ireland", "Côte d'Ivoire", "India"], 1, "Côte d'Ivoire uses the same colours the other way round."),
      f("ci", ["Ireland", "Côte d'Ivoire", "Niger"], 2, "Orange first, the opposite of Ireland's."),
      f("de", ["Belgium", "Germany", "Uganda"], 2, "Belgium uses the same colours, standing up."),
      f("be", ["Germany", "Belgium", "Romania"], 2),
      f("jp", ["Japan", "Bangladesh", "South Korea"], 1),
      f("bd", ["Japan", "Palau", "Bangladesh"], 3, "The red circle sits a little towards the flagpole."),
      f("se", ["Sweden", "Finland", "Norway"], 1),
      f("dk", ["Switzerland", "Denmark", "Norway"], 2),
      f("no", ["Iceland", "Denmark", "Norway"], 3),
      f("fi", ["Finland", "Sweden", "Greece"], 1),
      f("ch", ["Switzerland", "Denmark", "Austria"], 1, "One of only two square national flags, with Vatican City."),
      f("gh", ["Ghana", "Senegal", "Cameroon"], 1),
      f("sn", ["Mali", "Senegal", "Cameroon"], 2, "Mali's is the same without the star."),
      f("cm", ["Senegal", "Cameroon", "Guinea"], 2),
      f("jm", ["Jamaica", "Tanzania", "South Africa"], 1),
      f("ua", ["Sweden", "Ukraine", "Colombia"], 2),
      f("pl", ["Indonesia", "Poland", "Monaco"], 2, "Indonesia's and Monaco's are red over white."),
      f("vn", ["China", "Vietnam", "Morocco"], 2),
      f("co", ["Ecuador", "Colombia", "Venezuela"], 2, "Ecuador's is similar but has a coat of arms."),
      f("th", ["Thailand", "Costa Rica", "Netherlands"], 1, "Costa Rica's has the same stripes with the colours swapped."),
      f("gr", ["Greece", "Uruguay", "Finland"], 1, "Nine blue and white stripes."),
      f("tr", ["Tunisia", "Turkey", "Pakistan"], 2, "Tunisia's has the crescent inside a white circle."),
      f("nl", ["Netherlands", "Luxembourg", "Croatia"], 1, "Luxembourg's is similar, with a lighter blue.")
    ]
  };
  const rounds = GN.defaultPack.rounds;
  const tb = rounds.findIndex((r) => r.kind === "tiebreak");
  rounds.splice(tb < 0 ? rounds.length : tb, 0, flags);
  // Points and timer for the flags round.
  GN.defaultPack.rules = Object.assign({ flags: 10, flagsSeconds: 15 }, GN.defaultPack.rules);
})();
