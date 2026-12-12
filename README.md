# Total Loss! • Midnight Run

[**Play Total Loss!**](https://pwshfan1980h.github.io/total-loss/)

A six-block, controller-driven arcade game built with Phaser 4.3.0. Click inside the game for sound, connect a gamepad and press a button. Use the D-pad to choose a monster and LB or RB to revisit unlocked blocks.

| Control | Action |
| --- | --- |
| Left stick or D-pad | Walk, climb near an edge, release by pushing away |
| Right stick or LT + left stick | Aim while holding position |
| A | Skip, play, jump or continue |
| X or RT | Punch, hold to repeat |
| Down + X | Smash the street or a roof |
| Y | Roar |
| Start | Pause or resume |
| B or Back | Return to monster selection |

## Breaking a building

Each floor has a left room and a right room. Punch once to crack a room and again to break it open. Hold the right stick to aim at another floor, or move to the opposite side to reach the other column. The bars above each side show how many more rooms you need to break. Both bars must empty before the building falls.

## GitHub Pages

Keep index.html, game.js, phaser.min.js, phaser-license.txt, .nojekyll and the assets folder together at the root of the publishing branch. Commit the extracted files, including the contents of assets. No build step or external CDN is required.

Under **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)** and save. See [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). The game also works in a subfolder of an existing static site.

For a local test, serve this directory over HTTP with `python3 -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://localhost:8000/). The hosted build loads audio via HTTP. Use the standalone offline edition for direct file opening.

Progress is stored in the current browser. The WebGL renderer includes dynamic lights, fire and weather. Browsers without WebGL use simpler canvas effects.
