# Drinks Break Games

One collection of quick sports games for the browser. Every sport is a mode of the same game: one home screen, one coin wallet and one store. It works on phones, tablets and computers, and there's nothing to install.

**▶ Play now:** https://aashish-thakur6.github.io/Drinks-Break-Games-web/

## Modes

| Mode | What it is |
| --- | --- |
| 🏏 **Gully Cricket** | 3D street cricket. Chase the target before mummy calls you home. |
| 🎯 **Flick Cricket** | Flick the ball onto the scoring board. Play a friend or the bot. |
| 🏸 **Badminton** | Rally against the bot and take on the tournament. |
| 🏐 **Volleyball** | Beach 2v2 or indoor 3 vs 3 with stickman players. Tap to pass, set and block; swipe to serve and spike. |

### Coins and the store

- **One wallet:** every mode earns coins into the same wallet, shown at the top of the home screen. Gully Cricket pays half your runs (plus 25 for a win), a third of your runs in Unlimited, and a tenth of your Target score.
- **One store:** the **Store** tab on the home screen sells gear for every sport (volleyball balls and kits, badminton rackets, flick cricket boards and balls). The in-game stores still work and use the same wallet.
- **Daily bonus:** claim +20 coins once a day from the home screen.
- Coins each game had saved before the collection were added together into the wallet the first time it opens.

### Volleyball quick guide

- **Tap to pass, set and block. Swipe to serve and spike.** Time it as the ring closes around the ball: better timing gives a better touch.
- **Aiming a swipe:** swipe up toward the other court. The direction sets left or right, and the length sets the depth: a short swipe is a soft tip, and a very long one goes out. While you swipe, a dotted arc shows where the ball will land. Letting go right as the ring closes gives a perfect hit. The last part of your flick steers the aim, the swipe trail turns orange for POWER and red for OUT (with a light buzz as it changes), and a placed swipe that is only just out is nudged back in.
- **Flick or place:** a fast flick hits harder but a little less accurately (the preview says POWER); a smooth swipe places the ball. You can put your finger down early and flick when the ring closes. A tap or flick a split second early still counts as a weak touch instead of a miss.
- **Focus:** while you hold a swipe for a spike or serve, the game slows down a little so you can pick your spot. It only lasts about a second and uses a bit of stamina.
- **Stamina:** the bars under the scores show each side's energy. Jump serves, hard spikes, blocks and dives use it, and it slowly comes back during rallies and after each point. When you're tired, your hits get weaker and less accurate, and big serves aren't allowed. The bot gets tired too.
- **Bot defence:** well-timed, well-placed hits are harder for the bot to dig. It may shank the pass, get only a scrappy touch, or miss the dive.
- **Big plays:** a perfect pass gives a quick set that is harder to block. Big plays show a small pop-up at the edge of the screen with the move name, and comic sound words appear. In Options you can pick the pop-up style (side card, corner badge or TV banner), preview it, or turn it off. **Comic effects** turns off the sound words.
- **Serving:** choose **Float** (safe), **Jump float** (the ball wobbles) or **Jump serve** (power). Tap to toss, then swipe as the **SERVE** ring closes. On a keyboard, keys 1, 2 and 3 pick the serve, and Space plays every touch. You have an 8-second **serve clock** once your server is in place: it beeps for the last 3 seconds, then tosses for you, and you can still swipe the toss.
- **Super Spike:** good touches fill the power bar. When it's full, your next spike is unblockable and goes at full power.
- **Rules:** rally scoring, win by 2, up to 3 touches per side and no player touches twice in a row. Beach sets go to 21 and 3 vs 3 sets go to 25, with a deciding set to 15.
- **Dives:** when a ball is just out of reach, your player throws themselves at it.
- **Players:** high-resolution stickman sprites, each wearing their own shirt number, with frames for standing, ready, digging, setting, running, spike approach and swing, float and jump serves, blocking, diving onto the sand and celebrating. Jumps crouch to take off and land, and the spike swing lands on the contact. Your team wears the kit colour you pick in the Store and the bot team wears blue.
- **Ball:** a full-size panelled volleyball with a shadow on the sand, afterimages when it is hit hard, and a squash when it hits the ground.
- **Depth:** a light haze over the far court, footprints in the sand, a soft vignette, and the camera leans gently toward the ball.
- **Beach court:** waves wash up the shore, seagulls fly overhead and the palm trees sway.

Coins, unlocks and settings are saved in your browser, so each device keeps its own progress.

## Files

| File | Contents |
| --- | --- |
| `index.html` | The home screen: modes, wallet, daily bonus and the store for every sport |
| `shared.js` | The shared coin wallet that every mode uses |
| `gully.html` | Gully Cricket |
| `dbc.html` | Drinks Break Cricket |
| `dbb.html` | Drinks Break Badminton |
| `dbv.html` | Drinks Break Volleyball |

Each game is a single self-contained HTML file. Gully Cricket loads three.js and a Google Font from a CDN, so it needs an internet connection.

## Run it on your own computer

Open `index.html` through a local web server (some browsers block the game frames if you open the file directly):

```
python -m http.server 8080
```

Then go to http://localhost:8080/. Other devices on the same Wi-Fi can use `http://<this computer's IP>:8080/`.

## Updating the live site

1. Replace the changed `.html` files in this folder.
2. In GitHub Desktop, write a short summary, click **Commit to main**, then **Push origin**.
3. GitHub Pages updates the site within a minute or two. Refresh the page to see the changes.

## Version 2.0 — art update

- **Gully Cricket** now uses CC0 3D art from [Kenney](https://kenney.nl): Mini Characters for the bowler, fielders and aunty (they run and bowl with real arm and leg bones), a Car Kit taxi, City Kit buildings, trees and planters, and Retro Urban asphalt, concrete and plaster textures.
- Volleyball players are still the original sprite art; Badminton, Flick Cricket and the home screen keep their existing look.
- All Kenney assets are CC0 (public domain): free to use, no attribution required.

## Version 2.1 — gameplay and players

- **Cricket is one game now.** Gully Cricket and Flick Cricket are merged: the home screen shows one **Cricket** card, and the Flick Board opens from the Gully menu.
- **Real batsman in Gully:** a Kenney character stands at the crease with a bat. He lifts the bat as the ball comes and plays a drive, loft, pull, cut or block depending on your swipe; he slumps when he's out.
- **Harder gully:** three new deliveries (googly, slower one, swinging yorker), the two nearest fielders chase the ball, and catches get harder to avoid at higher levels.
- **Badminton players** are Kenney Toon Characters puppets: running legs, a racket arm that swings, lunges, shirts in each player's colour. The bot is sharper on every level and mixes in body smashes and tight net drops.
- **Volleyball** and **Flick Board** bots are a little sharper on every level.
