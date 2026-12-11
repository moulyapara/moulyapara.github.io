{
/* =========================================================
   EDIT HERE: your links. Leave a value as "" to hide it.
   ========================================================= */
const CONFIG = {
  email: "moulyap.techart@gmail.com",          // e.g. "you@example.com"  (shown as text and as a link)
  linkedin: "www.linkedin.com/in/moulya-paramesh",       // full https:// link to your LinkedIn profile
  youtube: "",        // full https:// link to your YouTube channel (reels)
  github: "",         // add once your Python tool is up
  resume: "",         // e.g. "resume.pdf" after you put the PDF in this folder
  artstation: "https://www.artstation.com/moulya",
  instagram: "https://www.instagram.com/_alixto_",
  showRigging: true   // set false to hide the Rigging section until it has finished pieces
};

/* =========================================================
   Your projects. img = grid thumbnail. page = the project's own
   page (its text and images are in pages.js). A card without
   a page opens in the pop-up viewer instead (big = viewer image).
   ========================================================= */
const PROJECTS = [
  { id:"ganymede", group:"environment", wide:true, page:"ganymede.html",
    title:"Seafood Restaurant on Ganymede", tag:"Lighting study · Unreal Engine 5",
    img:"images/ganymede-wide.jpg", big:"images/ganymede-wide.jpg",
    desc:"A seafood restaurant in the suburbs on Ganymede. Lighting study with models made in Maya and textured in Substance; a few models come from Unreal megapacks.",
    tools:"Maya · Substance · Unreal Engine 5",
    url:"https://www.artstation.com/artwork/YB15KK" },
  { id:"ruins", group:"environment", wide:true, page:"ruins.html",
    title:"Ruins", tag:"Lighting study · Unreal Engine 5",
    img:"images/ruins-wide.jpg", big:"images/ruins-wide.jpg",
    desc:"A lighting study to try out the Quixel ecosystem, set-dressed with Megascans assets. Lighting is fully dynamic with no baked lightmaps, and I tweaked the foliage shaders for better color and wind movement.",
    tools:"Unreal Engine 5 · Megascans · After Effects",
    url:"https://www.artstation.com/artwork/LRPYOl" },
  { id:"sky-gas", page:"sky-gas-station.html", group:"environment", title:"Sky Gas Station", tag:"3D environment",
    img:"images/sky-gas-station.jpg", url:"https://www.artstation.com/artwork/685nQx" },
  { id:"game-night", page:"game-night.html", group:"environment", title:"Game Night", tag:"Redshift lighting study",
    img:"images/game-night.jpg", url:"https://www.artstation.com/artwork/kDKdzy" },
  { id:"city-scape", page:"city-scape.html", group:"environment", title:"City Scape", tag:"3D environment",
    img:"images/city-scape.jpg", url:"https://www.artstation.com/artwork/zO4qmL" },

  { id:"scythewing", group:"hard-surface", badge:"Video", page:"scythewing.html",
    title:"Scythewing", tag:"Alien interceptor · Unreal Engine 5",
    img:"images/scythewing.jpg", 
    desc:"Ship design by me. Modeled and animated in Maya, textured in Substance Painter and Designer, and set up, lit and rendered in Unreal Engine 5 with VFX. The full post has the canyon flight video and wireframes.",
    tools:"Maya · Substance 3D Painter · Substance 3D Designer · Unreal Engine 5 · Marmoset Toolbag · After Effects",
    url:"https://www.artstation.com/artwork/5W0w2w" },
  { id:"airship", page:"steampunk-airship.html", group:"hard-surface",
    title:"Steam Punk Insect Airship", tag:"Game asset",
    img:"images/steampunk-airship.jpg", 
    desc:"A steampunk airship inspired by insect design, modeled in Maya and textured in Substance Painter. Made for Above the Horizon, my final project team's game at Kwantlen Polytechnic University.",
    tools:"Maya · Substance 3D Painter",
    url:"https://www.artstation.com/artwork/6Nn5Or" },
  { id:"food-truck", page:"food-truck.html", group:"hard-surface", title:"Food Truck", tag:"Prop and diorama",
    img:"images/food-truck.jpg", url:"https://www.artstation.com/artwork/qeQ9vn" },

  { id:"above-horizon", page:"above-the-horizon.html", group:"games", badge:"Video",
    title:"Above the Horizon", tag:"Team game · Unity",
    img:"images/above-the-horizon.jpg",
    desc:"Team game from the Advanced Game Design program at Kwantlen Polytechnic University. I made the steampunk insect airship for it.",
    url:"https://www.artstation.com/artwork/r9kA9L" },
  { id:"pepe", page:"pepe-penguin.html", group:"games", badge:"Video", title:"PePe Penguin", tag:"Character model and gameplay",
    img:"images/pepe-penguin.jpg", url:"https://www.artstation.com/artwork/Ea4O5A" },
  { id:"slime", page:"rolling-slime.html", group:"games", title:"Rolling Slime", tag:"Level design · Unity",
    img:"images/rolling-slime.jpg", url:"https://www.artstation.com/artwork/qeQybL" },

  // Planned pieces: shown as "in progress" slots. Give one an img and url when it's done and delete wip:true.
  { id:"rig-drone", group:"rigging", wip:true, title:"Scythewing rig upgrade", tag:"Wing fold, spline IK hoses, engine aim" },
  { id:"rig-tool", group:"rigging", wip:true, title:"Maya rigging tool", tag:"Python and PySide, on GitHub" },
  { id:"walkthrough", group:"rigging", wip:true, title:"Interactive house walkthrough", tag:"Unreal Engine 5 Blueprints" },
  { id:"cyborg", group:"rigging", wip:true, title:"Cyborg character and face rig", tag:"Body and face rig, in engine" },

  { id:"livery", page:"rs-v8-livery.html", group:"other", title:"RS V8 Livery", tag:"FiveM / GTA V",
    img:"images/rs-v8-livery.jpg", url:"https://www.artstation.com/artwork/L40ZZl" },
  { id:"peppermint", page:"peppermint-condition.html", group:"other", title:"Peppermint Condition", tag:"Illustration",
    img:"images/peppermint-condition.jpg", url:"https://www.artstation.com/artwork/oAKRWL" }
];

/* ---------- rendering ---------- */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const openable = PROJECTS.filter(p => !p.wip && !p.page);

const card = p => p.wip
  ? `<div class="card wip" aria-label="${esc(p.title)}, in progress">
       <div class="thumb"><span>In progress</span></div>
       <div class="meta"><div class="t">${esc(p.title)}</div><div class="s">${esc(p.tag)}</div></div>
     </div>`
  : (() => {
      const inner = `<div class="thumb">${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}
         <img src="${esc(p.img)}" alt="${esc(p.title)}" loading="lazy"></div>
       <div class="meta"><div class="t">${esc(p.title)}</div><div class="s">${esc(p.tag)}</div></div>`;
      return p.page
        ? `<a class="card${p.wide ? " wide" : ""}" href="${esc(p.page)}">${inner}</a>`
        : `<button class="card${p.wide ? " wide" : ""}" data-id="${esc(p.id)}" type="button">${inner}</button>`;
    })();

document.querySelectorAll("[data-group]").forEach(g => {
  g.innerHTML = PROJECTS.filter(p => p.group === g.dataset.group).map(card).join("");
});

if (!CONFIG.showRigging) {
  document.querySelector('[data-section="rigging"]')?.remove();
  document.querySelector('.nav a[href="#rigging"]')?.remove();
  document.querySelector('.ctas a[href="#rigging"]')?.remove();
}

/* resume */
const resume = document.getElementById("resume-link");
if (CONFIG.resume) resume.href = CONFIG.resume;
else { resume.textContent = "Resume (add your PDF)"; resume.classList.add("is-placeholder"); resume.removeAttribute("href"); }

/* contact links */
const links = [
  CONFIG.email && { label:"Email", href:"mailto:" + CONFIG.email, note:CONFIG.email, primary:true },
  CONFIG.artstation && { label:"ArtStation", href:CONFIG.artstation },
  CONFIG.youtube && { label:"YouTube reels", href:CONFIG.youtube },
  CONFIG.linkedin && { label:"LinkedIn", href:CONFIG.linkedin },
  CONFIG.github && { label:"GitHub", href:CONFIG.github },
  CONFIG.instagram && { label:"Instagram", href:CONFIG.instagram }
].filter(Boolean);
const missing = ["email","youtube","linkedin"].filter(k => !CONFIG[k]);
document.getElementById("contact-links").innerHTML =
  links.map(l => `<li><a class="btn${l.primary ? " primary" : ""}" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}${l.note ? ` <span class="note">&nbsp;${esc(l.note)}</span>` : ""}</a></li>`).join("") +
  (missing.length ? `<li class="is-placeholder"><span class="btn" style="cursor:default;border-style:dashed">Add your ${missing.join(", ")} in main.js</span></li>` : "");

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- viewer ---------- */
const dlg = document.getElementById("viewer");
const $ = id => document.getElementById(id);
let cur = 0;
function show(i) {
  cur = (i + openable.length) % openable.length;
  const p = openable[cur];
  $("v-img").src = p.big || p.img;
  $("v-img").alt = p.title;
  $("v-tag").textContent = p.tag || "";
  $("v-title").textContent = p.title;
  $("v-desc").textContent = p.desc || "Images, video and process shots are in the full project on ArtStation.";
  $("v-tools").textContent = p.tools ? "Tools: " + p.tools : "";
  $("v-link").href = p.url;
  $("v-link").target = "_blank"; $("v-link").rel = "noopener";
}
document.addEventListener("click", e => {
  const c = e.target.closest("button.card");
  if (!c) return;
  show(openable.findIndex(p => p.id === c.dataset.id));
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
});
$("v-close").addEventListener("click", () => dlg.close());
$("v-prev").addEventListener("click", () => show(cur - 1));
$("v-next").addEventListener("click", () => show(cur + 1));
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
});
}
