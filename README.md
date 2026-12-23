# కోనసీమకు స్వాగతం | Sankranti 2027, Gang Edition

A silly welcome site for the gang coming to Yanam (Konaseema) on 13 January 2027:
Revanth and Pradeep (Tenali), Jagadish (Delhi) and Vasanth Kala (Hyderabad) by train to Rajamahendravaram, Surendra (Bangalore) by bus.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## What's inside

The page is one walk through a village house on Sankranti morning. Painted red-ochre borders with white muggu join every section.

| Section | What it does |
| --- | --- |
| Front door | Carved teak door with a turmeric threshold, mango-leaf toranam and a muggu that draws itself. One tap opens it and starts the song (`assets/song.mp3`), because phones only allow sound after a tap |
| Courtyard | Welcome cloth with the gang's photos over a real Konaseema sunrise, a boiling pongal pot that counts down the days, gangireddu, and the doodle gang dancing on the porch |
| Teenmaar / Cheraku Debba buttons | Stop or restart the song. Send Revanth down the line to bonk everyone with a sugarcane (also happens on its own every 25 s) |
| Guest list | Each friend arrives on a prabha (the decorated arch carried on Kanuma) with their own dialogues. "Once more!" replays the entry |
| Rajamahendravaram station | LED arrivals board: trains for everyone, overnight bus for Surendra, final stop Yanam |
| Day-wise plan | Palm leaf manuscript (thaalapatram) with etched drawings: 13 to 17 Jan |
| Kodi pandem | Pick two friends, they turn into roosters and fight. The slate score is saved in the browser |
| Banana leaf | Tap pindi vantalu to eat them, watch the nap-o-meter. The leaf stands upright on phones |
| House wall | Rules painted on the wall, Pakkinti Aunty at her window with an excuse generator, packing list on a school slate |
| Konaseema Vaartha | Newspaper on the charpai: skip the trip and Ammamma files a missing complaint. Pick a suspect to print their ad (with siren) |
| Farewell | Bhogi fire, Haridasu, gobbemma and the last muggu |

## Edit the content

Everything editable is at the top of `app.js` in the `DATA` block:
names, roasts, itinerary, food, rules, the arrival date, who swings the sugarcane (`BONKER`),
and the song (`SONG_FILE`, `SONG_START` to skip an intro, `SONG_BPM` for dance speed). To change the song, replace `assets/song.mp3`.

Faces live in `assets/faces/*.webp` (background removed, 420 px tall). Konaseema photos used as backgrounds live in `assets/bg/`. All the drawings (door, prabha, pot, bull and so on) are SVG files in `assets/art/`.

When you change `styles.css` or `app.js`, raise the `?v=` number on their links in `index.html` so phones do not keep the old copy.

## Run locally

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173. (Serve it over http rather than opening the file directly, so the song and fonts load.)

## Deploy on Netlify (easiest)

**Option A, drag and drop:** go to https://app.netlify.com/drop and drag this whole folder in. Done.

**Option B, from GitHub:** push this repo, then in Netlify choose *Add new site → Import an existing project*,
pick the repo, leave the build command empty and the publish directory as `.` (already set in `netlify.toml`).

## Deploy on GitHub Pages

1. Create a repo on GitHub and push this folder to the `main` branch.
2. In the repo, open *Settings → Pages* and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy-pages.yml` publishes the site on every push to `main`.
   The URL shows up in the Actions run, usually `https://<username>.github.io/<repo>/`.

## After deploying

If you move the site to another address, update the `og:url` and `og:image` tags in `index.html` so WhatsApp still shows the link preview.

Heads up: the site shows your friends' photos to anyone with the link, so check they're fine with that before sharing widely.
