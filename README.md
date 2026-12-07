# కోనసీమకు స్వాగతం | Sankranti 2027, Gang Edition

A silly welcome site for the gang coming to Yanam (Konaseema) on 13 January 2027:
Revanth and Pradeep (Tenali), Jagadish (Delhi) and Vasanth Kala (Hyderabad) by train to Rajamahendravaram, Surendra (Bangalore) by bus.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## What's inside

| Section | What it does |
| --- | --- |
| Flex banner hero | Village welcome flexi with the gang's photos, tied between coconut trees over a real Konaseema sunrise, countdown to arrival, doodle gang dancing on a wooden stage |
| Front door + TEENMAAR sign | The site opens on a wooden front door. One tap opens it and starts the song (`assets/song.mp3`, no YouTube, no ads) with sound, because phones only allow sound after a tap. The gang dances with spotlights and marigold petals. The sign stops and restarts it. Without the mp3 a built-in dappu beat plays |
| CHERAKU DEBBA sign | Revanth walks down the line and bonks everyone with a sugarcane (also happens on its own every ~25 s) |
| Guest list | A fan banner for each friend that makes a filmy grand entry as you scroll to it (smoke, flash, stamp, "once more!" replays it), plus their doodle and scribbled roasts |
| Rajamahendravaram station | LED arrivals board: trains for everyone, overnight bus for Surendra, final stop Yanam |
| Konaseema Vaartha | Newspaper warning: skip the trip and Ammamma files a missing complaint. Pick a suspect to print their MISSING ad (with siren) |
| Day-wise plan | Palm leaf manuscript (thaalapatram) between wooden covers over a foggy coconut grove: 13 to 17 Jan |
| Kodi pandem | Pick two friends, they turn into roosters and fight. Chalk scoreboard is saved in the browser |
| Banana leaf | Tap pindi vantalu to eat them, watch the nap-o-meter |
| Notice + Pelli eppudu | House rules, excuse generator for nosy aunties, packing checklist |

## Edit the content

Everything editable is at the top of `app.js` in the `DATA` block:
names, roasts, itinerary, food, rules, the arrival date, who swings the sugarcane (`BONKER`),
and the song (`SONG_FILE`, `SONG_START` to skip an intro, `SONG_BPM` for dance speed). To change the song, replace `assets/song.mp3`.

Faces live in `assets/faces/*.webp` (background removed, 420 px tall). Konaseema photos used as backgrounds live in `assets/bg/`.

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

Change the `og:image` tag in `index.html` to the full URL, e.g.
`https://your-site.netlify.app/assets/og-image.jpg`, so WhatsApp shows the gang's faces in the link preview.

Heads up: the site shows your friends' photos to anyone with the link, so check they're fine with that before sharing widely.
