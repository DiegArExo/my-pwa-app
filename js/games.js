/* ==========================================================================
   GAMES.JS  -  registers every game in the "Games" dropdown.
   Each game is a complete page in the games/ folder. It is shown full-screen
   under the menu, in a frame, so its own look, sounds and code stay exactly as built.

   ADD A NEW GAME: save its .html file in games/ and add one line to GAMES.
   ========================================================================== */
(function () {
  const GAMES = [
    { id: "game-alphabet",     title: "Alphabet Spiderweb",
      desc: "Find the letters A to Z in order on a 26-letter spiderweb before the clock runs out.",
      file: "games/alphabet-spiderweb.html" },
    { id: "game-number-range", title: "Number Spiderweb (Custom Range)",
      desc: "Choose your own range, like 1–16 or 10–100, and find the numbers in order against the clock.",
      file: "games/number-spiderweb-range.html" },
    { id: "game-number-100",   title: "100 Number Spiderweb",
      desc: "The classic challenge: find 1 to 100 in order on a 100-number spiderweb before time is up.",
      file: "games/number-spiderweb-100.html" }
  ];

  GAMES.forEach(g => {
    let frame = null;

    Dune.register({
      id: g.id,
      scope: "gm",                       // CSS scope class (see css/games.css)
      group: "Games",                    // puts it in the Games dropdown
      fullscreen: true,                  // the game fills the whole window
      tag: "Game",
      title: g.title,
      desc: g.desc,

      mount(root) {
        root.innerHTML = '<div class="game-frame"><iframe allow="autoplay"></iframe></div>';
        frame = root.querySelector("iframe");
        frame.title = g.title;
        frame.src = g.file;
      },

      /* Leaving the game stops it (timer and sounds); opening it again starts fresh. */
      onHide() { if (frame) frame.src = "about:blank"; },
      onShow() { if (frame && frame.getAttribute("src") !== g.file) frame.src = g.file; }
    });
  });
})();
