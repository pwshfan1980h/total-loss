# Total Loss! • Black Rain

[**Play Total Loss!**](https://pwshfan1980h.github.io/total-loss/)

A six-block, controller-driven arcade game built with Phaser 4.3.0. Click inside the game for sound, connect a gamepad and press a button. Use the D-pad to choose a monster and LB or RB to revisit unlocked blocks.

The title opens high above the city with Summit on the roof. Press A to open monster selection and A again to play. Move the pointer to reveal the music, sound and fullscreen controls in the lower right. Escape exits fullscreen.

Press **R3** or click the music note to switch the score on or off. This setting is saved in your browser. The speaker button mutes everything, including the effects.

The three instrumental tracks were generated with ElevenLabs. *Above the City* plays on the title and selection screens. *Pier Pressure* covers South Shore and *Eleven Fifty-Nine* takes over in Midtown. Each block starts on a different phrase. The music dips during hits, collapses and aircraft warnings.

| Control | Action |
| --- | --- |
| Left stick or D-pad | Walk, climb near an edge, release by pushing away |
| Right stick or LT + left stick | Aim while holding position |
| A | Skip, play, jump or continue |
| X or RT | Punch or grab a nearby drop. Hold to repeat |
| Down + X | Hit passing cars, street fixtures or a roof |
| Y | Roar |
| R3 (press the right stick) | Toggle music |
| Start | Pause or resume |
| B or Back | Return to monster selection |

## Breaking a building

Each floor has a left room and a right room. Punch once to crack a room and again to break it open. Hold the right stick to aim at another floor, or move to the opposite side to reach the other column. The bars above each side show how many more rooms you need to break. Both bars must empty before the building falls.

When the building starts shaking, you have 1.5 seconds to escape. You can keep climbing during the warning. Jump away from the wall or leap to the next roof before the countdown expires. Staying attached or standing on the failing roof triggers a panic fall. The farther you fall, the more health the landing costs.

Bring down every building while you still have health. Each bonus is worth $30,000 and a star. You can finish a block with aircraft still in the sky.

## Surviving the night

| Monster | Health | Strength | Unlock |
| --- | ---: | --- | --- |
| Summit | 130 | Heavy impacts against aircraft | Start |
| Riptide | 106 | Long reach | Reach Cobalt Quay |
| Bad Penny | 84 | Fast climbing and claw strikes | Finish all three South Shore blocks |

- Food, money and live electrical parts can drop into reach. Let go of X or RT near a red bolt. A bite restores up to 22 health when the food reaches your mouth.
- Helicopters commit to a hover point on each pass. Dodge when the target appears, then close in for the **OPEN** cue. Redline dives, Mirage sweeps, and Goliath takes the most hits.
- Only one major aircraft can challenge you at a time. Rialto Row and Crown Square open with a jet. The other blocks open with a helicopter.
- Flashing arrows announce each of up to five jet passes per block. An escaping jet leaves 12–16 seconds before the next warning. Face the incoming jet and time a punch to knock it down.
- Taking out either major aircraft gives you 24 seconds clear of both on that block. Drones stay active and move between hover points. They can be outrun by all three monsters.
- Continue to the next block to carry your remaining health percentage across monster changes. After **Lights Out**, press A to retry that block with full health. Reopening the page keeps your unlocks, stars and best scores and starts a fresh run.

## GitHub Pages

Keep index.html, game.js, phaser.min.js, phaser-license.txt, .nojekyll and the assets folder together at the root of the publishing branch. Commit the extracted files, including the contents of assets. No build step or external CDN is required.

Under **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)** and save. See [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). The game also works in a subfolder of an existing static site.

For a local test, serve this directory over HTTP with `python3 -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://localhost:8000/). The hosted build loads audio via HTTP.

Progress is stored in the current browser. The WebGL renderer includes dynamic lights, fire and weather. Browsers without WebGL use simpler canvas effects.
