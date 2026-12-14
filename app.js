// Gazeta Do'koni — har bir gazeta ochiq RSS manbasidan hozirgi yangiliklarni oladi.
const PAPERS = [
  { id: "toshkent-tongi", name: "Toshkent Tongi", tag: "Poytaxtning ertalabki ovozi", price: "500 so'm", source: "kun.uz", rss: "https://kun.uz/news/rss" },
  { id: "kundalik-xabar", name: "Kundalik Xabarnoma", tag: "Har kuni — rost so'z", price: "700 so'm", source: "daryo.uz", rss: "https://daryo.uz/feed/" },
  { id: "jahon-sahifasi", name: "Jahon Sahifasi", tag: "Dunyo bir varaqda", price: "900 so'm", source: "BBC O'zbek", rss: "https://feeds.bbci.co.uk/uzbek/rss.xml" },
  { id: "oyna", name: "Oyna", tag: "Mamlakat ko'zgusi", price: "600 so'm", source: "gazeta.uz", rss: "https://www.gazeta.uz/uz/rss/" },
  { id: "xalqaro-kuryer", name: "Xalqaro Kuryer", tag: "World news in English", price: "1 000 so'm", source: "BBC News", rss: "https://feeds.bbci.co.uk/news/world/rss.xml" },
  { id: "texno-varaq", name: "Texno Varaq", tag: "Fan va texnika xabarlari", price: "800 so'm", source: "BBC Technology", rss: "https://feeds.bbci.co.uk/news/technology/rss.xml" }
];

const app = document.getElementById("app");
const cache = {};

const MONTHS = ["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentyabr","oktyabr","noyabr","dekabr"];
const DAYS = ["Yakshanba","Dushanba","Seshanba","Chorshanba","Payshanba","Juma","Shanba"];
function fmtDate(d) {
  return `${DAYS[d.getDay()]}, ${d.getDate()}-${MONTHS[d.getMonth()]}, ${d.getFullYear()}-yil`;
}
document.getElementById("today").textContent = fmtDate(new Date());

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function stripHtml(html) {
  const d = document.createElement("div");
  d.innerHTML = html || "";
  return (d.textContent || "").replace(/\s+/g, " ").trim();
}
function firstImg(html) {
  const m = /<img[^>]+src=["']([^"']+)["']/i.exec(html || "");
  return m ? m[1] : "";
}
function safeUrl(u) {
  try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ""; } catch { return ""; }
}

// 1-usul: rss2json; 2-usul: allorigins orqali XML
async function fetchViaRss2json(rss) {
  const r = await fetch("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(rss));
  const j = await r.json();
  if (j.status !== "ok" || !j.items?.length) throw new Error("rss2json");
  return j.items.map(it => ({
    title: it.title,
    link: it.link,
    date: it.pubDate ? new Date(it.pubDate.replace(" ", "T") + "Z") : null,
    text: stripHtml(it.description || it.content),
    img: it.thumbnail || it.enclosure?.link || firstImg(it.content) || firstImg(it.description)
  }));
}
async function fetchViaAllOrigins(rss) {
  const r = await fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(rss));
  const xml = new DOMParser().parseFromString(await r.text(), "text/xml");
  const items = [...xml.querySelectorAll("item")];
  if (!items.length) throw new Error("allorigins");
  return items.map(it => {
    const get = sel => it.querySelector(sel)?.textContent || "";
    const desc = get("description");
    const media = it.getElementsByTagNameNS("*", "thumbnail")[0] || it.getElementsByTagNameNS("*", "content")[0];
    const encl = it.querySelector("enclosure");
    return {
      title: get("title"),
      link: get("link"),
      date: get("pubDate") ? new Date(get("pubDate")) : null,
      text: stripHtml(desc),
      img: media?.getAttribute("url") || encl?.getAttribute("url") || firstImg(desc)
    };
  });
}
async function loadNews(paper) {
  if (cache[paper.id]) return cache[paper.id];
  let items;
  try { items = await fetchViaRss2json(paper.rss); }
  catch { items = await fetchViaAllOrigins(paper.rss); }
  items = items.filter(i => i.title).map(i => ({
    ...i,
    link: safeUrl(i.link),
    // BBC kichik (240px) rasmlarini kattaroq versiyaga almashtiramiz
    img: safeUrl(i.img).replace(/(ichef\.bbci\.co\.uk\/.*?)\/240\//, "$1/800/")
  }));
  cache[paper.id] = items;
  return items;
}

function timeStr(d) {
  if (!d || isNaN(d)) return "";
  return `${d.getDate()}-${MONTHS[d.getMonth()]}, ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function trim(t, n) { return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t; }

// ---------- Kiosk ----------
function renderKiosk() {
  const tilts = [-2.5, 1.8, -1, 2.4, -1.8, 1.2];
  app.innerHTML = `
    <p class="shelf-intro">Javondan istalgan gazetani tanlang — ichida bugungi eng so'nggi xabarlar.</p>
    <section class="kiosk">
      ${PAPERS.map((p, i) => `
        <a class="paper-card" href="#/${p.id}" style="--tilt:${tilts[i % tilts.length]}deg" aria-label="${esc(p.name)} gazetasini ochish">
          <div class="card-price">${esc(p.price)}</div>
          <div class="card-meta"><span>№ ${100 + i * 37}</span><span>${esc(p.source)}</span></div>
          <div class="card-name">${esc(p.name)}</div>
          <div class="card-tag">${esc(p.tag)}</div>
          <h3 class="card-head" data-head="${p.id}">Yangiliklar yuklanmoqda…</h3>
          <img class="card-img" data-img="${p.id}" alt="" hidden>
          <div class="card-lines"></div>
        </a>`).join("")}
    </section>`;

  // Muqovalarga birinchi sarlavhani qo'yamiz
  PAPERS.forEach(async p => {
    const head = app.querySelector(`[data-head="${p.id}"]`);
    const img = app.querySelector(`[data-img="${p.id}"]`);
    try {
      const items = await loadNews(p);
      if (!head?.isConnected) return;
      const top = items.find(i => i.img) || items[0];
      head.textContent = trim(top.title, 90);
      if (top.img) { img.src = top.img; img.hidden = false; }
    } catch {
      if (head?.isConnected) head.textContent = "Bugungi son hali yetib kelmadi";
    }
  });
}

// ---------- Gazeta ----------
async function renderPaper(paper) {
  const idx = PAPERS.indexOf(paper);
  app.innerHTML = `
    <article class="newspaper">
      <button class="back-btn" onclick="location.hash=''">← Do'konga qaytish</button>
      <div class="np-topbar"><span>${fmtDate(new Date())}</span><span>№ ${100 + idx * 37}</span><span>Narxi: ${esc(paper.price)}</span></div>
      <h1 class="np-name">${esc(paper.name)}</h1>
      <div class="np-strip"><span>Manba: ${esc(paper.source)}</span><em>“${esc(paper.tag)}”</em><span>Tezkor nashr</span></div>
      <div id="np-body"><div class="status"><span class="spinner">✠</span><br>Bosmaxonadan olib kelinmoqda…</div></div>
    </article>`;
  window.scrollTo(0, 0);

  const body = document.getElementById("np-body");
  let items;
  try { items = await loadNews(paper); }
  catch {
    body.innerHTML = `<div class="status">Afsus, bugungi sonni yuklab bo'lmadi.<br><br><button class="back-btn" id="retry">Qayta urinish</button></div>`;
    document.getElementById("retry").onclick = () => renderPaper(paper);
    return;
  }
  if (location.hash !== "#/" + paper.id) return;

  const leadIdx = Math.max(0, items.findIndex(i => i.img));
  const lead = items[leadIdx];
  const rest = items.filter((_, i) => i !== leadIdx).slice(0, 15);
  const more = it => it.link ? `<a class="read-more" href="${esc(it.link)}" target="_blank" rel="noopener">To'liq o'qish →</a>` : "";

  body.innerHTML = `
    <section class="lead">
      <div>
        ${lead.img ? `<img src="${esc(lead.img)}" alt="${esc(lead.title)}" loading="lazy"><div class="caption">Surat: ${esc(paper.source)}</div>` : ""}
      </div>
      <div>
        <h2>${esc(lead.title)}</h2>
        <div class="byline">${esc(paper.source)} muxbiri · ${timeStr(lead.date)}</div>
        <p class="body-text dropcap">${esc(trim(lead.text || lead.title, 600))}</p>
        ${more(lead)}
      </div>
    </section>
    <section class="columns">
      ${rest.map(it => `
        <div class="story">
          <h3>${esc(it.title)}</h3>
          ${it.img ? `<img src="${esc(it.img)}" alt="" loading="lazy">` : ""}
          <div class="byline">${timeStr(it.date)}</div>
          <p class="body-text">${esc(trim(it.text || "", 280))}</p>
          ${more(it)}
        </div>`).join("")}
    </section>`;
}

// ---------- Yo'naltirish ----------
function route() {
  const id = location.hash.replace(/^#\/?/, "");
  const paper = PAPERS.find(p => p.id === id);
  paper ? renderPaper(paper) : renderKiosk();
}
// Yuklanmagan rasmlarni yashiramiz
document.addEventListener("error", e => { if (e.target.tagName === "IMG") e.target.hidden = true; }, true);

window.addEventListener("hashchange", route);
route();
