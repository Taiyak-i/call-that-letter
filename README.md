<p align="center"><img src="icons/icon.svg" width="96" alt=""></p>

# Call That Letter

A single-player word puzzle game set on the railway. Spin the wheel, call a letter, solve the phrase and add another carriage to your train.

It is one HTML file with no dependencies, no build step and no tracking, and it works offline.

![The game board, prize wheel and train at a station](docs/game.png)

## Play

Download `index.html` and open it in any modern browser. That one file is the whole game.

## Modes

| Ticket | What you get |
| --- | --- |
| **3 stops** | A quick trip |
| **5 stops** | A longer journey |
| **Endless** | Keep going until you end it. Progress is saved after every stop. |
| **Train Around the World** | A new 12-stop route each time, drawn from 30 real stations. Read each station's history and fun facts for clues. Progress is saved. |

![A station page with its history and fun facts](docs/station.png)

## Rules in brief

- Spin, then call a consonant to earn the wheel's miles for each time it appears.
- Vowels cost 250 miles.
- You have five chances per stop. Wrong letters, wrong answers, "Missed stop" and "Derailed" each cost one.
- "Derailed" also wipes out your miles for that stop. A spare ticket saves a chance, but not from a derailment.
- Solve to bank your miles, always at least 1,000.
- Skip shows the answer and moves on, with nothing banked.
- The last stop (every fifth on Endless) pays double and leads to a 30-second bonus round if you have miles banked.

**Keyboard:** Space spins, letters call or type, Enter submits, Esc cancels.

## Put it online with GitHub Pages

1. In your repository, open **Settings > Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, then your main branch and the **/ (root)** folder.
3. Save. After a minute or two the game is live at `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

The hosted version can also be installed as an app, and it keeps working offline after the first visit.

## Add puzzles and stations

Players can add their own phrases on the start screen. To change the built-in ones, see [CONTRIBUTING.md](CONTRIBUTING.md).

## What's in here

| Path | Purpose |
| --- | --- |
| `index.html` | The whole game |
| `icons/`, `manifest.webmanifest`, `sw.js` | App icon, install details and offline support for the hosted version |
| `tests/check.mjs` | Checks that every phrase fits the board and every station is complete |
| `SOURCES.md` | Where the station facts come from |

## Privacy

Scores, saved trips and custom puzzles stay in your browser's local storage. The game sends nothing anywhere.

## Credits

Inspired by classic spin-and-guess TV word games. This is an independent project with its own name, art and puzzles, and it is not affiliated with or endorsed by any TV show. The dot map is drawn from [Natural Earth](https://www.naturalearthdata.com/) public-domain data.

Released under the [MIT License](LICENSE).
