# Getting started

## Play locally

Open **play/Moonstone Mysteries.html** for the collection. The separate Butterfly Gate file preserves the original release. For development, run this command from the repository root using Python 3:

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory sites/butterfly-gate/dist
```

Visit [localhost:8000](http://127.0.0.1:8000/). Edit the static files directly and refresh the page. Stop the server with Ctrl+C. Only the game directory is served.

If you hear no music, tap the menu once. Some browsers require a gesture before playing audio. Check the in-game music and effects controls. Progress belongs to the browser and location where you played: the downloaded HTML and localhost can have separate saves.

## Build the offline edition

Use Node.js 22 or newer. There are no runtime packages to install. From the repository root:

```sh
node sites/butterfly-gate/offline.mjs play
```

The packer embeds the scripts, fonts and their licenses, painted scenes, masks and score. Run it after editing game files. Check the resulting HTML with networking off before distributing it.

## Edit the game

The static directory is source-controlled. In it, `story.js` (garden), `palace.js` and `gym.js` define the words, answers, evidence and tappable regions. Answer indices start at zero. Each hotspot uses center X, center Y, width and height as percentages of the picture, in choice order. The optional `after` field selects a new picture after a correct answer. The engine in `game.js` controls navigation, hints, the casebook and saved progress. `flight.js` draws moving wings over separate background plates. `audio.js` handles the scores, clicks and scene effects.

Use the art numbers in the story data rather than assuming they equal scene numbers. Keep the illustration, alternate text and feedback consistent. A child should be able to find the answer from information already on screen or in the casebook.

## Check the game

Use Python 3.10 or newer with Playwright. Chrome on Windows is detected automatically; install the bundled Chromium for other machines. From the repository root:

```sh
python -m pip install playwright
python -m playwright install chromium
python sites/butterfly-gate/check.py
```

The walkthrough opens the offline collection, tries 81 answers and 54 hints, checks music with and without autoplay, samples the moving wings and still reflection, and tests resuming and replay across cases. Pass a URL as an argument to test a server instead. Local screenshots go under `tmp/game-qa/`. To export the two new illustrated storyboards and a menu screenshot, run `python storyboards/render-boards.py` after the offline build.

## Optional: regenerate art or music

Ready-to-play assets are committed. Only install these dependencies if changing the artwork or score.

```sh
cd sites/butterfly-gate
npm install --no-save --package-lock=false sharp@0.35.5
node artwork/render.mjs
```

Pass art IDs to rebuild a subset, for example `node artwork/render.mjs 4 15 p7 g11`. Plain numbers select the garden, `p` the palace and `g` the gym. The renderer produces stills, motion backgrounds and masks. Text rendered into illustrations uses system fonts and may vary slightly across platforms.

To regenerate the music, install NumPy and make FFmpeg available on PATH. Run `python artwork/compose.py` (garden), `python artwork/compose_palace.py` or `python artwork/compose_gym.py` from the same directory. Each script checks the loop and writes its MP3 into `artwork`. Copy the reviewed recording to `dist` and rerun the offline build from the repository root.

## Original prototype

The interactive prototype and its separate generator live in `storyboards/Butterfly Gate/`. Its wording and layout document an earlier design. See [the prototype instructions](../storyboards/Butterfly%20Gate/Read%20me.txt) to recreate it. Play the game itself to see the current puzzles.
