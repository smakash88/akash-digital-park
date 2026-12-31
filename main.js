const $ = (selector) => document.querySelector(selector);
const residences = [
  [
    "Ruma Ruli Villa",
    "Jolshiri Abashon",
    "Plot 11, Road 504 F, Sector 16",
    "Near the lakeside walkway, each apartment occupies a full floor and includes four bedrooms, six bathrooms and five verandas.",
  ],
  [
    "Jannat Mahal",
    "Bashundhara R/A",
    "Block L",
    "Explore the front and side views below. Contact the team for apartment sizes and floor plans.",
  ],
  [
    "Arcadia",
    "Mirpur 02",
    "561 Monipur",
    "Two west-facing apartments per floor measure 1,250 and 1,275 sq ft. Each has three bedrooms, three bathrooms and four verandas.",
  ],
  [
    "Ferdowsi Peace Mahal",
    "Bashundhara R/A",
    "Block G",
    "On a southwest corner plot, each floor holds one three-bedroom apartment of approximately 1,600 sq ft with five verandas.",
  ],
  [
    "Rahima Castle",
    "Bashundhara R/A",
    "Block J",
    "Each south-facing home spans a full 2,070 sq ft floor with four bedrooms, four bathrooms and four verandas.",
  ],
  [
    "Mary Heights",
    "Mirpur 11",
    "Block D",
    "This north-facing building has two homes per floor, each with three bedrooms, four bathrooms and four verandas.",
  ],
];
const viewer = $("#viewer");
let images, current;
function display(step) {
  current = (current + step + images.length) % images.length;
  const [src, title] = images[current];
  $("#viewer img").src = src;
  $("#viewer img").alt = title;
  $("#viewer span").textContent =
    title + " · " + (current + 1) + " / " + images.length;
}
function show(list, index) {
  images = list;
  current = index;
  display(0);
  viewer.classList.toggle("single", list.length === 1);
  viewer.showModal();
}
$("#viewer .row button:first-child").onclick = () => display(-1);
$("#viewer .row button:last-child").onclick = () => display(1);
viewer.onkeydown = (e) => {
  if (e.key === "ArrowLeft") display(-1);
  if (e.key === "ArrowRight") display(1);
};
document.querySelectorAll("dialog").forEach((d) => {
  d.querySelector(".close").onclick = () => d.close();
  d.onclick = (e) => {
    if (e.target === d) d.close();
  };
});
function details(id) {
  const [name, area, address, description] = residences[id];
  const list = [
    ["p" + id + ".jpg", name],
    ...plans.filter((p) => p[0] === id).map((p) => p.slice(1)),
  ];
  $("#info").innerHTML =
    `<img tabindex="0" role="button" src="${list[0][0]}" alt="Enlarge ${name}"><div><div class="kicker">${area}</div><h2 id="residence">${name}</h2><p>${address}, ${area}</p><p>${description}</p><div>${list
      .slice(1)
      .map((p) => "<button>" + p[1] + "</button>")
      .join(
        "",
      )}</div><a class="button" href="mailto:dpl.bd.info@gmail.com?subject=${encodeURIComponent("Enquiry about " + name)}">Enquire about this home</a> <a class="text" href="https://www.digitalparkltd.com.bd/projects/${slugs[id]}" target="_blank" rel="noopener">Original listing ↗</a></div>`;
  document
    .querySelectorAll("#info img,#info button")
    .forEach((b, i) => (b.onclick = () => show(list, i)));
  $("#info img").onkeydown = (e) => {
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      show(list, 0);
    }
  };
  $("#project").setAttribute("aria-labelledby", "residence");
  $("#project").showModal();
  $("#project").scrollTop = 0;
}
const count = () => (innerWidth <= 680 ? 1 : innerWidth <= 950 ? 2 : 3);
let start = 0,
  expanded = false,
  columns = count();
function render() {
  const area = $("select").value;
  const ids = expanded
    ? residences
        .map((_, i) => i)
        .filter((i) => area === "All areas" || residences[i][1].includes(area))
    : Array.from({ length: columns }, (_, i) => (start + i) % 6);
  $("#cards").replaceChildren();
  $("#projects h2").textContent = expanded
    ? "All residences"
    : "Featured residences";
  ids.forEach((i) => {
    const [name, location] = residences[i];
    const b = document.createElement("button");
    b.innerHTML = `<span class="photo"><img src="p${i}.jpg" alt=""></span><strong><svg class="up"><use href="#arrow"/></svg>${name}</strong><small>${location}</small>`;
    b.onclick = () => details(i);
    $("#cards").append(b);
  });
  $("#position").textContent = expanded
    ? ids.length + " of 6"
    : "0" + (start + 1) + " / 06";
}
$("#prev").onclick = () => {
  start = (start + 5) % 6;
  render();
};
$("#next").onclick = () => {
  start = (start + 1) % 6;
  render();
};
$("#expand").onclick = () => {
  expanded = !expanded;
  $("#expand").textContent = expanded
    ? "Show featured projects"
    : "View all 6 projects";
  $("#filters").hidden = !expanded;
  $(".arrows").style.display = expanded ? "none" : "";
  render();
  $("#projects").scrollIntoView();
};
$("select").onchange = render;
window.onresize = () => {
  if (count() !== columns) {
    columns = count();
    render();
  }
};
$("#menu").onclick = () =>
  $("#menu").setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
$("#nav").onclick = () => {
  if ($("#nav").classList.contains("open")) $("#menu").click();
};
render();

const photoTitles = [
  "Md. Nazrul Islam",
  "Shanghai waterfront",
  "In the lounge",
  "A walk among the trees",
  "Genting SkyWorlds",
  "Flower garden",
];
const gallery = photoTitles
  .slice(0, 0)
  .map((title, i) => ["chairman-" + i + ".jpg", title]);
if ($("#portrait")) $("#portrait").onclick = () => show(gallery, 0);
if ($("#album")) {
  gallery.slice(1).forEach(([src, title], index) => {
    const b = document.createElement("button");
    const img = new Image();
    img.loading = "lazy";
    img.alt = title;
    img.src = src;
    b.append(img);
    b.onclick = () => show(gallery, index + 1);
    $("#album").append(b);
  });
  $("#openAlbum").onclick = () => show(gallery, 0);
}
let touch;
viewer.addEventListener(
  "touchstart",
  (e) => {
    touch = e.touches.length === 1 ? e.touches[0] : null;
  },
  { passive: true },
);
viewer.addEventListener(
  "touchend",
  (e) => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.clientX,
      dy = e.changedTouches[0].clientY - touch.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5)
      display(dx < 0 ? 1 : -1);
    touch = null;
  },
  { passive: true },
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#nav").classList.contains("open")) {
    $("#menu").click();
    $("#menu").focus();
  }
});
