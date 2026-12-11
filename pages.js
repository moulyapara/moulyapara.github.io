{
/* =========================================================
   PROJECT PAGES: edit the text here.
   Images: drop files into images/<project>/ and add a line
   to that page's gallery. A listed file that isn't there is
   simply skipped, so no empty box ever shows.
   youtube: paste the video's ID (the part after v= in the
   YouTube address), e.g. "dQw4w9WgXcQ". With "" the page
   shows no video box until you add one.
   play: full https:// link to where the game can be played.
   ========================================================= */
const PAGES = {
  ganymede: {
    group: "environment",
    title: "Seafood Restaurant on Ganymede",
    tag: "Lighting study · Unreal Engine 5",
    intro: "A seafood restaurant in the suburbs on Ganymede. A lighting study with models made in Maya and textured in Substance.",
    youtube: "cY7av4g8HP0",
    videoLabel: "Scene flythrough",
    facts: [
      ["Role", "Modeling, texturing, lighting, rendering"],
      ["Tools", "Maya · Substance · Unreal Engine 5"],
      ["Credits", "A few models come from Unreal megapacks"]
    ],
    gallery: [
      { src: "images/ganymede/1.jpg", caption: "Street view at dusk" },
      { src: "images/ganymede/2.jpg", caption: "Street view in warm haze" },
      { src: "images/ganymede/3.jpg", caption: "Skyline and billboard detail" }
    ],
    breakdown: [
      ["Lighting", "Add: key light, neon and emissive setup, fog, exposure."],
      ["Materials", "Add: the wet rock ground material and how it works."],
      ["Real-time notes", "Add: Nanite or LODs, texture budgets, performance."]
    ],
    artstation: "https://www.artstation.com/artwork/YB15KK"
  },

  ruins: {
    group: "environment",
    title: "Ruins",
    tag: "Lighting study · Unreal Engine 5",
    intro: "A lighting study made to try out the Quixel ecosystem, set-dressed with Megascans assets. The lighting is fully dynamic with no baked lightmaps, and I tweaked the foliage shaders for better color and wind movement.",
    youtube: "uKRac4P6nOY",
    videoLabel: "Video",
    facts: [
      ["Role", "Set dressing, lighting, foliage shader tweaks"],
      ["Tools", "Unreal Engine 5 · Quixel Megascans · After Effects"],
      ["Credits", "Assets from Quixel Megascans"]
    ],
    gallery: [
      { src: "images/ruins/1.jpg", caption: "Main view in warm light" },
      { src: "images/ruins/2.jpg", caption: "Same view in cool light" }
    ],
    breakdown: [
      ["Lighting", "Add: dynamic light setup, why no lightmaps, the look you were after."],
      ["Foliage", "Add: what you changed in the shader for color and wind."]
    ],
    artstation: "https://www.artstation.com/artwork/LRPYOl"
  },

  "sky-gas-station": {
    group: "environment",
    title: "Sky Gas Station",
    tag: "3D environment · Maya and Redshift",
    intro: "A 3D environment done in Maya and rendered with Redshift, inspired by Filip Hodas's work.",
    youtube: "",
    videoLabel: "Video",
    /* this video is hosted on ArtStation, so the box links there */
    videoUrl: "https://www.artstation.com/artwork/685nQx",
    videoPoster: "images/sky-gas-station/2.jpg",
    facts: [
      ["Tools", "Maya · Redshift"],
      ["Credits", "Inspired by Filip Hodas's work"]
    ],
    gallery: [
      { src: "images/sky-gas-station/1.jpg", caption: "Final render" }
    ],
    breakdown: [
      ["Process", "Add: how you built and lit the scene, and what you took from the reference."]
    ],
    artstation: "https://www.artstation.com/artwork/685nQx"
  },

  "game-night": {
    group: "environment",
    title: "Game Night",
    tag: "Lighting study · Maya and Redshift",
    intro: "Playing with lights in Maya using Redshift.",
    facts: [
      ["Tools", "Maya · Redshift"]
    ],
    gallery: [
      { src: "images/game-night/1.jpg", caption: "Main render" },
      { src: "images/game-night/2.jpg", caption: "More angles" }
    ],
    breakdown: [
      ["Lighting", "Add: the light setup and the mood you were after."]
    ],
    artstation: "https://www.artstation.com/artwork/kDKdzy"
  },

  "city-scape": {
    group: "environment",
    title: "City Scape",
    tag: "3D city with a 2D look · Maya, Redshift and Nuke",
    intro: "The goal was to make a 3D city with a 2D effect, inspired by the cartoon show Samurai Jack. The 3D renders were composited in Nuke to look 2D.",
    facts: [
      ["Tools", "Maya · Redshift · Nuke"],
      ["Inspiration", "Samurai Jack"]
    ],
    gallery: [
      { src: "images/city-scape/1.jpg", caption: "3D renders composited in Nuke to look 2D" }
    ],
    breakdown: [
      ["Compositing", "Add: the Nuke steps that turn the 3D render into the flat look."]
    ],
    artstation: "https://www.artstation.com/artwork/zO4qmL"
  },

  scythewing: {
    group: "hard-surface",
    title: "Scythewing",
    tag: "Alien atmospheric interceptor · Unreal Engine 5",
    intro: "Ship design by me. I modeled and animated it in Maya, textured it in Substance Painter and Designer, and set up, lit and rendered the canyon flight in Unreal Engine 5 with VFX.",
    youtube: "", /* canyon flight video taken off for now; to bring it back, put "GhNS91L21SA" here */
    videoLabel: "Canyon flight video",
    facts: [
      ["Role", "Design, modeling, texturing, animation, lighting, rendering"],
      ["Tools", "Maya · Substance 3D Painter · Substance 3D Designer · Unreal Engine 5 · Marmoset Toolbag · After Effects"],
      ["Engine", "Unreal Engine 5"]
    ],
    gallery: [
      { src: "images/scythewing/1.jpg", caption: "Top view" },
      { src: "images/scythewing/2.jpg", caption: "Three-quarter view" },
      { src: "images/scythewing/3.jpg", caption: "Engine side view" },
      { src: "images/scythewing/4.jpg", caption: "Cockpit close-up" },
      { src: "images/scythewing/5.jpg", caption: "Wireframe" }
    ],
    breakdown: [
      ["Modeling", "Add: poly count, how the wings and hinges are built, what you'd want a lead to notice."],
      ["Materials", "Add: texture sets and sizes, anything built in Substance Designer."],
      ["Lighting and render", "Add: lighting setup, fog and exposure choices, Movie Render Queue settings."]
    ],
    artstation: "https://www.artstation.com/artwork/5W0w2w"
  },

  "steampunk-airship": {
    group: "hard-surface",
    title: "Steam Punk Insect Airship",
    tag: "Game asset · Maya and Substance 3D Painter",
    intro: "A steampunk airship inspired by insect design, modeled in Maya and textured in Substance Painter. Made for Above the Horizon, my final project team's game at Kwantlen Polytechnic University.",
    facts: [
      ["Role", "Modeling and texturing"],
      ["Tools", "Maya · Substance 3D Painter · Substance 3D Stager · Marmoset Toolbag · Photoshop"],
      ["Made for", "Above the Horizon (team game)"]
    ],
    gallery: [
      { src: "images/steampunk-airship/1.jpg", caption: "Front view" },
      { src: "images/steampunk-airship/2.jpg", caption: "Side view" },
      { src: "images/steampunk-airship/3.jpg", caption: "Top view" },
      { src: "images/steampunk-airship/4.jpg", caption: "Three-quarter view" },
      { src: "images/steampunk-airship/5.jpg", caption: "Three-quarter view, warm light" },
      { src: "images/steampunk-airship/6.jpg", caption: "Front view, wings open" }
    ],
    breakdown: [
      ["Game-ready notes", "Add: poly count, texture sizes, and how it was set up in the game."]
    ],
    artstation: "https://www.artstation.com/artwork/6Nn5Or"
  },

  "food-truck": {
    group: "hard-surface",
    title: "Food Truck",
    tag: "Prop and diorama · Maya and Substance 3D Painter",
    intro: "A food truck diorama, modeled in Maya and textured in Substance 3D Painter.",
    facts: [
      ["Tools", "Maya · Substance 3D Painter"]
    ],
    gallery: [
      { src: "images/food-truck/1.jpg", caption: "Night render" },
      { src: "images/food-truck/2.jpg", caption: "Night render with fog" },
      { src: "images/food-truck/3.jpg", caption: "Model on a neutral background" },
      { src: "images/food-truck/4.jpg", caption: "Close-up" },
      { src: "images/food-truck/5.jpg", caption: "Full diorama" }
    ],
    breakdown: [
      ["Texturing", "Add: how you built the wear, stickers and rust in Substance."]
    ],
    artstation: "https://www.artstation.com/artwork/qeQ9vn"
  },

  "above-the-horizon": {
    group: "games",
    title: "Above the Horizon",
    tag: "Team game · Unity",
    intro: "A team game from the Advanced Game Design program at Kwantlen Polytechnic University. I made the steampunk insect airship for it.",
    youtube: "GklHmPrH6-k",
    videoLabel: "Trailer",
    play: "https://evelynyou.itch.io/abovethehorizon",
    playLabel: "Download on itch.io",
    facts: [
      ["My part", "Steampunk insect airship"],
      ["Engine", "Unity"],
      ["Team", "Advanced Game Design program, Kwantlen Polytechnic University"]
    ],
    gallery: [
      { src: "images/above-the-horizon/1.jpg", caption: "Gameplay: the airship in flight" },
      { src: "images/above-the-horizon/2.jpg", caption: "Gameplay" },
      { src: "images/above-the-horizon/3.jpg", caption: "Gameplay" },
      { src: "images/above-the-horizon/4.jpg", caption: "Cover art" }
    ],
    breakdown: [
      ["My role", "Add: anything else you did on the team besides the airship."]
    ],
    artstation: "https://www.artstation.com/artwork/r9kA9L"
  },

  "pepe-penguin": {
    group: "games",
    title: "PePe Penguin",
    tag: "Character model and gameplay · Unity",
    intro: "A game made in Unity, with assets made in Maya and Substance 3D Painter.",
    youtube: "cT2vrfZEq-8",
    videoLabel: "Playthrough",
    play: "https://evelynyou.itch.io/pepepenguin",
    playLabel: "Download on itch.io",
    facts: [
      ["Role", "Add: your role on this game"],
      ["Tools", "Maya · Unity · Substance 3D Painter"]
    ],
    gallery: [
      { src: "images/pepe-penguin/1.jpg", caption: "PePe in game" }
    ],
    breakdown: [
      ["Character", "Add: how you modeled, textured and set up PePe for the game."]
    ],
    artstation: "https://www.artstation.com/artwork/Ea4O5A"
  },

  "rolling-slime": {
    group: "games",
    title: "Rolling Slime",
    tag: "Level design · Unity",
    intro: "I worked on the level design for this game. You tilt the screen to roll Mr. Slime to the flower ring. He has a liquid form and a solid form: ice freezes him solid and fire turns him back to liquid, and each form faces different dangers in the level.",
    youtube: "yLh295laHsU",
    videoLabel: "Playthrough",
    play: "https://septarap.itch.io/rollingslime",
    playLabel: "Play in browser on itch.io",
    facts: [
      ["Role", "Level design"],
      ["Engine", "Unity"]
    ],
    gallery: [
      { src: "images/rolling-slime/1.jpg", caption: "Gameplay" }
    ],
    breakdown: [
      ["Level design", "Add: how you laid out the levels and used the two forms in the puzzles."]
    ],
    artstation: "https://www.artstation.com/artwork/qeQybL"
  },

  "rs-v8-livery": {
    group: "other",
    title: "RS V8 Livery",
    tag: "Vehicle livery · FiveM / GTA V",
    intro: "Two livery designs for the RS V8, made in Photoshop and shown in FiveM (GTA V).",
    facts: [
      ["Tools", "Photoshop"],
      ["Note", "Assets used are for personal use and not commercial"]
    ],
    gallery: [
      { src: "images/rs-v8-livery/1.jpg", caption: "Black and white livery, front three-quarter" },
      { src: "images/rs-v8-livery/2.jpg", caption: "Black and white livery, top view" },
      { src: "images/rs-v8-livery/3.jpg", caption: "Black and white livery, side" },
      { src: "images/rs-v8-livery/4.jpg", caption: "Red, black and white livery, front three-quarter" },
      { src: "images/rs-v8-livery/5.jpg", caption: "Red, black and white livery, top view" },
      { src: "images/rs-v8-livery/6.jpg", caption: "Red, black and white livery, side" }
    ],
    breakdown: [],
    artstation: "https://www.artstation.com/artwork/L40ZZl"
  },

  "peppermint-condition": {
    group: "other",
    title: "Peppermint Condition",
    tag: "Illustration · Procreate",
    intro: "A character illustration painted in Procreate.",
    facts: [
      ["Tools", "Procreate"]
    ],
    gallery: [
      { src: "images/peppermint-condition/1.jpg", caption: "Illustration" },
      { src: "images/peppermint-condition/2.jpg", caption: "Full figure" }
    ],
    breakdown: [],
    artstation: "https://www.artstation.com/artwork/oAKRWL"
  }
};
const ORDER = ["ganymede", "ruins", "sky-gas-station", "game-night", "city-scape",
  "scythewing", "steampunk-airship", "food-truck",
  "above-the-horizon", "pepe-penguin", "rolling-slime",
  "rs-v8-livery", "peppermint-condition"];

/* ---------- rendering (no need to edit below) ---------- */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const key = document.body.dataset.project;
const p = PAGES[key];
if (p) {
  document.title = p.title + " | Moulya Paramesh";
  const i = ORDER.indexOf(key);
  const next = PAGES[ORDER[(i + 1) % ORDER.length]], nextKey = ORDER[(i + 1) % ORDER.length];
  const ytId = /^[\w-]{6,20}$/.test(p.youtube || "") ? p.youtube : "";
  /* video: shows a still with a play button; the YouTube player only loads when clicked */
  const poster = p.videoPoster || (p.gallery[0] || {}).src || "";
  const linkOut = !ytId && /^https:\/\//.test(p.videoUrl || "") ? p.videoUrl : "";
  const video = linkOut ? `
    <a class="video yt" href="${esc(linkOut)}" target="_blank" rel="noopener" aria-label="Watch ${esc(p.videoLabel || "the video")}">
      ${poster ? `<img src="${esc(poster)}" alt="">` : ""}
      <span class="yt-play" aria-hidden="true"></span>
      <span class="yt-label">${esc(p.videoLabel || "Video")}</span>
    </a>
    <p class="yt-link"><a class="small-link" href="${esc(linkOut)}" target="_blank" rel="noopener">Watch on ArtStation</a></p>` : ytId ? `
    <div class="video yt" data-yt="${ytId}" role="button" tabindex="0" aria-label="Play ${esc(p.videoLabel || "video")}">
      ${poster ? `<img src="${esc(poster)}" alt="">` : ""}
      <span class="yt-play" aria-hidden="true"></span>
      <span class="yt-label">${esc(p.videoLabel || "Video")}</span>
    </div>
    <p class="yt-link"><a class="small-link" href="https://www.youtube.com/watch?v=${ytId}" target="_blank" rel="noopener">Watch on YouTube</a></p>` : "";
  const play = p.playLabel === undefined ? ""
    : /^https:\/\//.test(p.play || "")
      ? `<a class="btn" href="${esc(p.play)}" target="_blank" rel="noopener">${esc(p.playLabel)}</a>`
      : `<span class="btn is-placeholder" style="cursor:default;border-style:dashed">${esc(p.playLabel)}: add the link in pages.js</span>`;
  const breakdown = (p.breakdown || []).length ? `
    <section class="band p-break">
      <h2>Breakdown</h2>
      <div class="p-cols">${p.breakdown.map(([h, t]) => `<div><h3>${esc(h)}</h3><p class="todo" data-placeholder>${esc(t)}</p></div>`).join("")}</div>
    </section>` : "";

  document.getElementById("project").innerHTML = `
    <header class="p-head band">
      <a class="back" href="index.html#${esc(p.group || "top")}">← All work</a>
      <h1>${esc(p.title)}</h1>
      <p class="p-tag">${esc(p.tag)}</p>
      <p class="p-intro">${esc(p.intro)}</p>
      <dl class="p-facts">${p.facts.map(([k, v]) => `<div${/^Add:/.test(v) ? " data-placeholder" : ""}><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </header>
    <section class="band p-media">
      ${video}
      <div class="shots">${p.gallery.map((g, n) => `
        <figure class="shot">
          <img src="${esc(g.src)}" alt="${esc(p.title)}: ${esc(g.caption)}" loading="${n ? "lazy" : "eager"}">
          <figcaption>${esc(g.caption)}</figcaption>
        </figure>`).join("")}
      </div>
    </section>
    ${breakdown}
    <nav class="band p-next">
      <span class="p-links">${play}<a class="small-link" href="${esc(p.artstation)}" target="_blank" rel="noopener">Also on ArtStation</a></span>
      <a class="btn primary" href="${esc(nextKey)}.html">Next project: ${esc(next.title)} →</a>
    </nav>`;

  /* click the video still -> load the YouTube player in its place */
  document.querySelectorAll("div.video.yt").forEach(box => {
    const go = () => { box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${box.dataset.yt}?autoplay=1" title="Video" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`; box.classList.remove("yt"); };
    box.addEventListener("click", go);
    box.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });

  /* missing image -> hide that shot so no empty box shows */
  document.querySelectorAll(".shot img").forEach(img => {
    const swap = () => { img.closest(".shot").hidden = true; };
    if (img.complete && img.naturalWidth === 0) swap(); else img.addEventListener("error", swap);
  });
}
document.getElementById("year").textContent = new Date().getFullYear();
}
