# Moulya Paramesh portfolio site

A plain HTML/CSS/JS site. No build step, no framework. Open `index.html` in a browser to see it.

```
portfolio-site/
  index.html   page layout and text (bio is in the About section)
  styles.css   look and layout
  main.js      YOUR LINKS (CONFIG) and the home page project cards (PROJECTS)
  pages.js     text, facts, images and videos for every project page
  *.html       one page per project (scythewing.html, food-truck.html ...)
  images/      card covers, plus one folder of stills per project
```

## Before it goes live

1. **Images.** The files in `images/` are screen grabs from your ArtStation pages so the layout works (see "About the current images" below). Export proper stills and overwrite them with the same names:
   - Wide images (about 2400 px wide): `ganymede-wide.jpg`, `ruins-wide.jpg`, and the numbered stills in each project folder (`images/food-truck/1.jpg` and so on)
   - Square card covers (1200 x 1200): `scythewing.jpg`, `steampunk-airship.jpg`, `food-truck.jpg`, `sky-gas-station.jpg`, `game-night.jpg`, `city-scape.jpg`, `above-the-horizon.jpg`, `pepe-penguin.jpg`, `rolling-slime.jpg`, `rs-v8-livery.jpg`, `peppermint-condition.jpg`
   - Keep each file under about 500 KB (JPG quality 80 or WebP) so the page loads fast.
   - The home page hero is `images/scythewing/1.jpg`. Once the Scythewing canyon re-render is done, swap in a new hero still.
2. **Links** in `main.js` → `CONFIG`: email, LinkedIn, YouTube, GitHub. Empty ones are hidden on the page.
   - Email: a separate work address cuts down spam, since a public page gets scraped.
   - Instagram is filled in from your ArtStation profile. Delete it if that account isn't art.
3. **Resume.** Put `resume.pdf` in this folder and set `resume: "resume.pdf"` in `CONFIG`.
4. **Bio** in `index.html` (About section): rewrite in your own words, add studios or titles you can name, and your location.
5. **Rigging section.** It shows four "In progress" slots. Keep them, or set `showRigging: false` until the first rig is finished.
6. **Hide the notes.** Change `<body>` to `<body class="live">` to hide the orange placeholder notes.
7. **Link previews.** After you have the live address, change `og:image` in `index.html` to the full address, e.g. `https://yourname.github.io/images/scythewing/1.jpg`.

Two links for two kinds of roles: `yoursite/#environment` and `yoursite/#rigging` jump straight to each section.

## Publish it free: GitHub Pages (recommended)

You need a GitHub account for your Python scripts anyway, so the site and the code live in one place.

1. Sign up at github.com (free).
2. Click **New repository**. Name it exactly `YOURUSERNAME.github.io`, set it to **Public**, and create it.
3. Click **uploading an existing file**. Drag in everything *inside* `portfolio-site` (so `index.html` sits at the top, next to the `images` folder). Click **Commit changes**.
4. Go to **Settings → Pages**. Under **Source** pick **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
5. After a minute or two the site is at `https://YOURUSERNAME.github.io`.

To update: upload the changed files again the same way. The site refreshes in a minute or two.

## Even quicker: Netlify Drop

1. Go to app.netlify.com/drop and drag the whole `portfolio-site` folder onto the page.
2. You get a live link straight away. Make a free account to keep it (otherwise it expires) and rename it under **Site configuration → Change site name**.

## Custom domain (optional, costs money)

A domain like `alix3d.com` is a yearly fee from a registrar (Namecheap, Cloudflare, Porkbun and others). After buying one:
- GitHub Pages: **Settings → Pages → Custom domain**, type the domain, then add the DNS records GitHub shows at your registrar. Tick **Enforce HTTPS** once it's ready.
- Netlify: **Domain management → Add a domain** and follow its DNS steps.

## Project pages

Every card on the home page opens its own page, all filled in by `pages.js`:
`ganymede`, `ruins`, `sky-gas-station`, `game-night`, `city-scape`, `scythewing`, `steampunk-airship`, `food-truck`, `above-the-horizon`, `pepe-penguin`, `rolling-slime`, `rs-v8-livery`, `peppermint-condition` (each is `name.html`). "Next project" at the bottom walks through them in that order.

To finish each page, open `pages.js` and find the project:

1. **Video:** the YouTube videos from your ArtStation posts are already in: Ganymede, Ruins, Above the Horizon (trailer), PePe Penguin and Rolling Slime (playthroughs). Each shows the page's first still with a play button, and the YouTube player loads when someone clicks it, which keeps the page fast. To change one, paste a new ID into `youtube: ""` (the part after `v=` in the link). Leave it empty and the page has no video box. Scythewing's canyon flight video is off for now (its ID is in a note on that line). Sky Gas Station's clip is hosted on ArtStation, so its box links to the ArtStation post; upload it to YouTube and paste the ID to play it in place. The player won't load inside the Claude preview, only on the live site.
2. **Play link:** Above the Horizon and PePe Penguin link to their itch.io download pages, and Rolling Slime to its itch.io page, where it plays in the browser. To change one, edit `play` (full `https://` link) and `playLabel`.
3. **Stills:** each project has a folder in `images/` with numbered stills (`1.jpg`, `2.jpg` ...) in the order of its `gallery` list. Overwrite them with your own exports, or add more and list them in `gallery`.
   A file listed in `gallery` that isn't there is skipped, so no empty box shows.
   Optional extra stills that would make Ganymede and Ruins stronger as environment pieces (export, drop in the folder, add a `gallery` line):
   - Ganymede: restaurant front close-up, neon and hologram detail, wet rock material graph, lighting passes, wireframe or clay pass
   - Ruins: a second angle, foliage shader changes, lighting setup
4. **Facts and breakdown:** the intro, tools and credits come from your ArtStation posts. Lines starting with "Add:" are notes for you; replace them with your own words (approach, materials, lighting, what you'd change). An empty `breakdown: []` hides that section. PePe Penguin needs your role filled in.
5. **Credits:** if any page uses Megascans or someone else's assets, say so in the intro or facts.
6. When a page is done, add `class="live"` to its `<body>` tag (next to `data-project`).

The "Also on ArtStation" link at the bottom of each page stays, so people can still find likes and comments there.

## About the current images

Every image in `images/` is a screen grab from your ArtStation pages, because ArtStation blocks direct downloads from here. They are about 700 to 1400 px wide: fine for checking the layout, but not your originals.
Each project folder holds every image from that ArtStation post. Some are frames from a video or a GIF: Sky Gas Station `2.jpg`, PePe Penguin `1.jpg`, and probably RS V8 Livery `1.jpg` (the first item on that post is a video).
Before going live, swap in your own exports with the same file names: about 1200 px square for card covers, about 2400 px wide for page images. The Ganymede and Ruins wide images still show the Unreal logo baked in.
Credit note: your ArtStation post for Sky Gas Station says it was inspired by Filip Hodas's work, so the page says so too.
