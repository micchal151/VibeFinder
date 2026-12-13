# Vibe Finder

A travel map for finding your next spot: 62 ranked destinations, real places on a map, and food finds worth the trip.

**Live site:** https://vibefinder-public.vercel.app

It is a plain static site (HTML, JS, JSON). No build step, no server, no database.

## What's in here

| File / folder | What it is |
|---|---|
| `index.html` | Landing page, redirects to the picker |
| `destination_picker.html` | Main page: ranks countries by month (weather, safety, cost, events) |
| `country.html` | Per-country map (open with `?c=<slug>`, e.g. `country.html?c=canada`) |
| `orbit.html` | Orbit view |
| `data/` | All the data, as flat JSON (countries, spots, trips) |
| `vendor/` | Self-hosted libraries (Leaflet, marker clustering, globe.gl, textures) |
| `suggestion_endpoint.gs` + `SUGGESTION_BOX_SETUP.md` | Google Apps Script behind the "Suggest a spot" form |
| `tools/build_public.py` | How `data/` was generated from the private local version (reference only) |
| `IDEA_social_map_PARKED.md` | A parked idea, not being built |

## Work on it from a new laptop

1. Install Git (https://git-scm.com) and Node.js (https://nodejs.org, pick LTS).
2. Open a terminal and get the code:
   ```
   git clone https://github.com/micchal151/VibeFinder.git
   cd VibeFinder
   ```
3. Run it locally (pick one):
   ```
   npx serve .
   ```
   or, if you have Python: `py -m http.server 8080`. Then open the address it prints
   (for example http://localhost:8080). Opening the HTML files by double-click will NOT work,
   because the pages load `data/*.json` and browsers block that on `file://`.
4. Edit the files, refresh the browser, check it looks right.
5. Save your work to GitHub:
   ```
   git add .
   git commit -m "describe what you changed"
   git push
   ```
   The first push asks you to sign in to GitHub (account `micchal151`).

## Deploy (update the live site)

Hosting is Vercel (project `vibefinder-public`). From the repo folder:

```
npx vercel@latest login
npx vercel@latest link      # first time only: choose the existing project "vibefinder-public"
npx vercel@latest deploy --prod --yes
```

The `.vercel/` folder is not in git on purpose. `link` recreates it on each machine.

## Suggestion box

The "Suggest a spot" form posts to a Google Apps Script that appends rows to a Google Sheet owned by Michael. The script URL is the `SUGGEST_URL` constant near the bottom of `country.html` and in `destination_picker.html`. That URL is public by design (it is in the live site's source). Setup steps are in `SUGGESTION_BOX_SETUP.md`.

## Important notes

- **This repo is public.** Never commit API keys, passwords, tokens or personal files. Nothing like that is in here today.
- **Where the data comes from:** the data is a snapshot of a private local version (a Python server plus TikTok-saved spots that live on Michael's main machine, not in this repo). Day to day you can edit this repo's JSON and HTML directly. Regenerating the snapshot (`tools/build_public.py`) only works on the main machine.
- Do not add the `.vercel/` folder or any `.env` file to git.
