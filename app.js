// Gazeta Do'koni — har bir gazeta bir nechta ochiq RSS manbasidan hozirgi yangiliklarni yig'adi.

// Manbalar (nomi, shahar — "dateline" uchun, RSS manzili)
const F = {
  kunuz:    { name: "kun.uz",        city: "Toshkent",   url: "https://kun.uz/news/rss" },
  daryo:    { name: "daryo.uz",      city: "Toshkent",   url: "https://daryo.uz/feed/" },
  uza:      { name: "UzA",           city: "Toshkent",   url: "https://uza.uz/uz/rss" },
  gazeta:   { name: "gazeta.uz",     city: "Toshkent",   url: "https://www.gazeta.uz/uz/rss/" },
  bbcuz:    { name: "BBC O'zbek",    city: "London",     url: "https://feeds.bbci.co.uk/uzbek/rss.xml" },
  podrobno: { name: "podrobno.uz",   city: "Ташкент",    url: "https://podrobno.uz/rss/" },
  gazetaru: { name: "gazeta.uz",     city: "Ташкент",    url: "https://www.gazeta.uz/ru/rss/" },
  kunru:    { name: "kun.uz",        city: "Ташкент",    url: "https://kun.uz/ru/news/rss" },
  bbcworld: { name: "BBC",           city: "London",     url: "https://feeds.bbci.co.uk/news/world/rss.xml" },
  aljaz:    { name: "Al Jazeera",    city: "Doha",       url: "https://www.aljazeera.com/xml/rss/all.xml" },
  guardian: { name: "The Guardian",  city: "London",     url: "https://www.theguardian.com/world/rss" },
  nyt:      { name: "NYT",           city: "New York",   url: "https://rss.nytimes.com/services/xml/rss/nyt/World.xml" },
  npr:      { name: "NPR",           city: "Washington", url: "https://feeds.npr.org/1001/rss.xml" },
  dw:       { name: "DW",            city: "Bonn",       url: "https://rss.dw.com/rdf/rss-en-world" },
  bbctech:  { name: "BBC",           city: "London",     url: "https://feeds.bbci.co.uk/news/technology/rss.xml" },
  verge:    { name: "The Verge",     city: "New York",   url: "https://www.theverge.com/rss/index.xml" },
  ars:      { name: "Ars Technica",  city: "New York",   url: "https://feeds.arstechnica.com/arstechnica/index" },
  bbcsport: { name: "BBC Sport",     city: "London",     url: "https://feeds.bbci.co.uk/sport/rss.xml" },
  espn:     { name: "ESPN",          city: "Bristol",    url: "https://www.espn.com/espn/rss/news" },
  bbcsci:   { name: "BBC",           city: "London",     url: "https://feeds.bbci.co.uk/news/science_and_environment/rss.xml" },
  nasa:     { name: "NASA",          city: "Washington", url: "https://www.nasa.gov/news-release/feed/" },
  sciday:   { name: "ScienceDaily",  city: "Rockville",  url: "https://www.sciencedaily.com/rss/all.xml" }
};

// Gazetalar. font: "gothic" — gotik nom, "roman" — qalin klassik nom
const PAPERS = [
  { id: "toshkent-tongi", name: "Toshkent Tongi",     font: "gothic", tag: "O'zbekiston yangiliklari",   price: "500 so'm",   feeds: ["kunuz", "daryo", "uza"] },
  { id: "kundalik-xabar", name: "Kundalik Xabarnoma", font: "roman",  tag: "Har kuni — rost so'z",        price: "700 so'm",   feeds: ["gazeta", "bbcuz", "daryo"] },
  { id: "vestnik",        name: "Toshkent Vestnik",   font: "gothic", tag: "Новости на русском языке",    price: "600 so'm",   feeds: ["podrobno", "gazetaru", "kunru"] },
  { id: "jahon-sahifasi", name: "Jahon Sahifasi",     font: "roman",  tag: "Dunyo bir varaqda",           price: "900 so'm",   feeds: ["bbcworld", "aljaz", "guardian"] },
  { id: "xalqaro-kuryer", name: "Xalqaro Kuryer",     font: "gothic", tag: "World news in English",       price: "1 000 so'm", feeds: ["nyt", "npr", "dw"] },
  { id: "texno-varaq",    name: "Texno Varaq",        font: "roman",  tag: "Texnika va internet",         price: "800 so'm",   feeds: ["bbctech", "verge", "ars"] },
  { id: "sport",          name: "Sport Varag'i",      font: "roman",  tag: "Maydondan tezkor xabarlar",   price: "400 so'm",   feeds: ["bbcsport", "espn"] },
  { id: "fan-olami",      name: "Fan Olami",          font: "gothic", tag: "Fan, koinot va tabiat",       price: "800 so'm",   feeds: ["bbcsci", "nasa", "sciday"] }
];
const SECTIONS = ["Bosh sahifa", "Voqealar", "Turli xabarlar", "Mintaqa", "So'nggi sahifa"];

const app = document.getElementById("app");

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
function timeStr(d) {
  if (!d || isNaN(d)) return "";
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function trim(t, n) { return t && t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : (t || ""); }
function issueNo(paper) { return 100 + PAPERS.indexOf(paper) * 37; }

// ---------- Yangiliklarni yuklash ----------
async function viaRss2json(url) {
  const r = await fetch("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(url));
  const j = await r.json();
  if (j.status !== "ok" || !j.items?.length) throw new Error("rss2json");
  return j.items.map(it => ({
    title: it.title,
    link: it.link,
    date: it.pubDate ? new Date(it.pubDate.replace(" ", "T") + "Z").getTime() : 0,
    text: stripHtml(it.description || it.content),
    img: it.thumbnail || it.enclosure?.link || firstImg(it.content) || firstImg(it.description)
  }));
}
async function viaAllOrigins(url) {
  const r = await fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(url));
  const xml = new DOMParser().parseFromString(await r.text(), "text/xml");
  const items = [...xml.querySelectorAll("item")];
  if (!items.length) throw new Error("allorigins");
  return items.map(it => {
    const get = sel => it.querySelector(sel)?.textContent || "";
    const desc = get("description");
    const media = it.getElementsByTagNameNS("*", "thumbnail")[0] || it.getElementsByTagNameNS("*", "content")[0];
    return {
      title: get("title"),
      link: get("link"),
      date: get("pubDate") ? new Date(get("pubDate")).getTime() : 0,
      text: stripHtml(desc),
      img: media?.getAttribute("url") || it.querySelector("enclosure")?.getAttribute("url") || firstImg(desc)
    };
  });
}

// Bir manba — 10 daqiqa keshlanadi (sahifa yangilanganda ham)
const feedPromises = {};
function loadFeed(key) {
  if (feedPromises[key]) return feedPromises[key];
  const f = F[key];
  const storeKey = "feed:" + key;
  feedPromises[key] = (async () => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storeKey) || "null");
      if (saved && Date.now() - saved.t < 10 * 60 * 1000) return saved.items;
    } catch {}
    let items;
    try { items = await viaRss2json(f.url); }
    catch { items = await viaAllOrigins(f.url); }
    items = items.filter(i => i.title).map(i => ({
      title: i.title.trim(),
      text: i.text && i.text !== i.title ? i.text : "",
      date: i.date || 0,
      link: safeUrl(i.link),
      img: safeUrl(i.img).replace(/(ichef\.bbci\.co\.uk\/.*?)\/240\//, "$1/800/"),
      source: f.name,
      city: f.city
    }));
    try { sessionStorage.setItem(storeKey, JSON.stringify({ t: Date.now(), items })); } catch {}
    return items;
  })();
  feedPromises[key].catch(() => delete feedPromises[key]);
  return feedPromises[key];
}

// Gazeta uchun barcha manbalarni birlashtiramiz: eng yangisi birinchi
async function loadNews(paper) {
  const res = await Promise.allSettled(paper.feeds.map(loadFeed));
  const seen = new Set();
  const all = res.flatMap(r => r.status === "fulfilled" ? r.value : [])
    .filter(i => { const k = i.title.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; })
    .sort((a, b) => b.date - a.date);
  if (!all.length) throw new Error("bo'sh");
  return all;
}

// ---------- Kiosk ----------
function renderKiosk() {
  const tilts = [-2, 1.5, -1, 2, -1.5, 1, -2.2, 1.6];
  app.innerHTML = `
    <div class="ticker" aria-label="Tezkor sarlavhalar">
      <span class="ticker-label">Tezkor!</span>
      <div class="ticker-track"><div class="ticker-move" id="ticker">Yangiliklar yetib kelmoqda…</div></div>
    </div>
    <p class="shelf-intro">Javondan gazetani tanlang — ichida bugungi eng so'nggi xabarlar</p>
    <section class="kiosk">
      ${PAPERS.map((p, i) => `
        <a class="paper-card" href="#/${p.id}" style="--tilt:${tilts[i % tilts.length]}deg" aria-label="${esc(p.name)} gazetasini ochish">
          <div class="card-mast">
            <span class="extra-box">Extra</span>
            <span class="card-name ${p.font}">${esc(p.name)}</span>
            <span class="extra-box">Extra</span>
          </div>
          <div class="card-meta"><span>№ ${issueNo(p)}</span><span>${esc(p.tag)}</span><span>${esc(p.price)}</span></div>
          <h3 class="card-head" data-head="${p.id}">Yuklanmoqda…</h3>
          <figure class="photo card-photo" data-fig="${p.id}" hidden><img data-img="${p.id}" alt=""></figure>
          <p class="card-text" data-text="${p.id}"></p>
        </a>`).join("")}
    </section>`;

  const headlines = [];
  PAPERS.forEach(async p => {
    const head = app.querySelector(`[data-head="${p.id}"]`);
    try {
      const items = await loadNews(p);
      if (!head?.isConnected) return;
      const top = items.find(i => i.img) || items[0];
      head.textContent = trim(top.title, 70);
      if (top.img) {
        app.querySelector(`[data-img="${p.id}"]`).src = top.img;
        app.querySelector(`[data-fig="${p.id}"]`).hidden = false;
      }
      app.querySelector(`[data-text="${p.id}"]`).textContent =
        items.filter(i => i !== top).slice(0, 4).map(i => i.title + ". " + i.text).join(" ");
      headlines.push(`<b>${esc(p.name)}:</b> ${esc(top.title)}`);
      const t = document.getElementById("ticker");
      if (t) t.innerHTML = headlines.join(" &nbsp;★&nbsp; ") + " &nbsp;★&nbsp; ";
    } catch {
      if (head?.isConnected) head.textContent = "Bugungi son hali yetib kelmadi";
    }
  });
}

// ---------- Gazeta bloklari ----------
const dateline = it => `<span class="dateline">${esc(it.city.toUpperCase())} (${esc(it.source)}) —</span> `;
const byline = it => `<div class="byline">${esc(it.source)} · soat ${timeStr(new Date(it.date))}</div>`;
const jump = (it, text = "Davomi manbada") =>
  it.link ? `<a class="jump" href="${esc(it.link)}" target="_blank" rel="noopener">${esc(text)} ►</a>` : "";
const body = (it, n, cls = "") => it.text ? `<p class="body-text ${cls}">${dateline(it)}${esc(trim(it.text, n))}</p>` : "";

function photo(it, cls = "") {
  if (!it?.img) return "";
  return `<figure class="photo ${cls}">
    <img src="${esc(it.img)}" alt="${esc(it.title)}" loading="lazy">
    <figcaption>${esc(trim(it.title, 110))} <span class="credit">(${esc(it.source)} surati)</span></figcaption>
  </figure>`;
}
function story(it, opts = {}) {
  const { cls = "", n = 320, img = false } = opts;
  return `
    <article class="story ${cls}">
      <h3>${esc(it.title)}</h3>
      ${byline(it)}
      ${img ? photo(it) : ""}
      ${body(it, n)}
      ${jump(it)}
    </article>`;
}
// Sarlavha uzunligiga qarab o'lcham
function bannerSize(t) { return t.length <= 28 ? "xl" : t.length <= 55 ? "l" : t.length <= 90 ? "m" : "s"; }

function indexBox(paper, total) {
  return `
    <div class="index-box">
      <div class="index-title">Ichkarida</div>
      ${Array.from({ length: total }, (_, i) => `
        <a class="index-row" href="#/${paper.id}/${i + 1}">
          <span>${esc(SECTIONS[Math.min(i, SECTIONS.length - 1)])}</span><i></i><span>${i + 1}</span>
        </a>`).join("")}
    </div>`;
}

function buildFront(items) {
  const pool = [...items];
  const take = (pred = () => true) => { const i = pool.findIndex(pred); return i < 0 ? null : pool.splice(i, 1)[0]; };
  const lead = take(i => i.img) || take();
  const left = take();
  const right = take(i => i.text) || take();
  const row = [take(), take(), take()].filter(Boolean);
  const boxed = take(i => i.text) || take();
  const briefs = Array.from({ length: 6 }, () => take()).filter(Boolean);
  return { lead, left, right, row, boxed, briefs, rest: pool };
}

function frontHtml(f, paper, total) {
  const t = f.lead.text;
  const first = t ? ((t.match(/^.{30,200}?[.!?](\s|$)/) || [t])[0]) : "";
  const deck = trim(first, 200);
  // Bosh xabarning qolgan matni (sarlavha ostidagi gap takrorlanmasin)
  const leadRest = { ...f.lead, text: t.slice(first.length).trim() };
  return `
    <div class="front">
      <div class="over-line">${esc(f.lead.source)} xabar qilishicha · soat ${timeStr(new Date(f.lead.date))}</div>
      <h2 class="banner ${bannerSize(f.lead.title)}">${esc(f.lead.title)}</h2>
      ${deck ? `<p class="deck">${esc(deck)} ${f.lead.link && leadRest.text.length <= 40 ? jump(f.lead, "Batafsil") : ""}</p>` : ""}

      <div class="f-main">
        <div class="col col-left">
          ${f.left ? story(f.left, { cls: "stack", n: 700 }) : ""}
        </div>
        <div class="col col-center">
          ${photo(f.lead, "big")}
          ${f.briefs.length ? `
          <div class="briefs">
            <div class="briefs-title">Bugun qisqacha</div>
            ${f.briefs.map(b => `<p class="brief"><b>${timeStr(new Date(b.date))}</b> ${b.link ? `<a href="${esc(b.link)}" target="_blank" rel="noopener">${esc(b.title)}</a>` : esc(b.title)} <span class="src">(${esc(b.source)})</span></p>`).join("")}
          </div>` : ""}
        </div>
        <div class="col col-right">
          ${leadRest.text.length > 40 ? `
          <article class="story stack lead-story">
            <h3>Bosh xabar: batafsil</h3>
            ${byline(f.lead)}
            ${body(leadRest, 900, "dropcap")}
            ${jump(f.lead, "Davomini o'qing")}
          </article>` : ""}
          ${f.right ? story(f.right, { n: 300 }) : ""}
        </div>
      </div>

      ${f.row.length ? `<div class="f-row">${f.row.map(it => story(it, { img: true, n: 260 })).join("")}</div>` : ""}

      ${f.boxed ? `
      <section class="boxed">
        <h2 class="boxed-head">${esc(f.boxed.title)}</h2>
        ${byline(f.boxed)}
        ${body(f.boxed, 1200, "cols3")}
        ${jump(f.boxed)}
      </section>` : ""}

      ${total > 1 ? indexBox(paper, total) : ""}
    </div>`;
}

function innerHtml(list) {
  const [first, ...rest] = list;
  return `
    <div class="inner">
      <h2 class="banner ${bannerSize(first.title)} inner-banner">${esc(first.title)}</h2>
      <div class="inner-lead">
        ${photo(first, "big")}
        <div>
          ${byline(first)}
          ${body(first, 800, "dropcap")}
          ${jump(first)}
        </div>
      </div>
      <div class="inner-cols">${rest.map(it => story(it, { img: true, n: 340 })).join("")}</div>
    </div>`;
}

// ---------- Gazeta ----------
async function renderPaper(paper, pageNo) {
  app.innerHTML = `
    <div class="desk">
      <div class="np-tools">
        <button class="tool-btn" onclick="location.hash=''">← Do'kon</button>
        <nav class="pager" id="pager"></nav>
      </div>
      <article class="newspaper" id="sheet">
        <header class="masthead">
          <div class="extra-box big">Extra</div>
          <div class="nameplate">
            <h1 class="np-name ${paper.font}">${esc(paper.name)}</h1>
            <div class="np-motto">${esc(paper.tag)}</div>
          </div>
          <div class="extra-box big">Extra</div>
        </header>
        <div class="np-strip">
          <span>№ ${issueNo(paper)}</span>
          <span>${fmtDate(new Date())}</span>
          <span>Narxi ${esc(paper.price)}</span>
        </div>
        <div id="np-body"><div class="status"><span class="spinner">✠</span><br>Bosmaxonadan olib kelinmoqda…</div></div>
      </article>
    </div>`;
  window.scrollTo(0, 0);

  const el = document.getElementById("np-body");
  let items;
  try { items = await loadNews(paper); }
  catch {
    el.innerHTML = `<div class="status">Afsus, bugungi sonni yuklab bo'lmadi.<br><br><button class="tool-btn dark" id="retry">Qayta urinish</button></div>`;
    document.getElementById("retry").onclick = () => renderPaper(paper, pageNo);
    return;
  }
  if (!location.hash.startsWith("#/" + paper.id)) return;

  const front = buildFront(items);
  const innerPages = [];
  for (let i = 0; i < front.rest.length; i += 7) innerPages.push(front.rest.slice(i, i + 7));
  const total = 1 + innerPages.length;
  const p = Math.min(Math.max(1, pageNo || 1), total);

  const section = SECTIONS[Math.min(p - 1, SECTIONS.length - 1)];
  el.innerHTML = `
    ${p > 1 ? `<div class="page-head"><span>${p}-sahifa</span><span class="page-section">${esc(section)}</span><span>${esc(paper.name)}</span></div>` : ""}
    ${p === 1 ? frontHtml(front, paper, total) : innerHtml(innerPages[p - 2])}
    <footer class="page-foot">
      <span>${p > 1 ? `<a href="#/${paper.id}/${p - 1}">◄ ${p - 1}-sahifa</a>` : ""}</span>
      <span>— ${p} —</span>
      <span>${p < total ? `<a href="#/${paper.id}/${p + 1}">Davomi ${p + 1}-sahifada ►</a>` : "Oxirgi sahifa"}</span>
    </footer>`;

  document.getElementById("pager").innerHTML = Array.from({ length: total }, (_, i) =>
    `<a href="#/${paper.id}/${i + 1}" class="${i + 1 === p ? "on" : ""}">${i + 1}</a>`).join("");

  const sheet = document.getElementById("sheet");
  sheet.dataset.page = p;
  sheet.dataset.total = total;
  sheet.classList.remove("turn"); void sheet.offsetWidth; sheet.classList.add("turn");
}

// ---------- Yo'naltirish ----------
function route() {
  const [id, page] = location.hash.replace(/^#\/?/, "").split("/");
  const paper = PAPERS.find(p => p.id === id);
  paper ? renderPaper(paper, parseInt(page, 10) || 1) : renderKiosk();
}

// Klaviatura bilan varaqlash: ← →
document.addEventListener("keydown", e => {
  const sheet = document.getElementById("sheet");
  if (!sheet?.dataset.page) return;
  const [id] = location.hash.replace(/^#\/?/, "").split("/");
  const p = +sheet.dataset.page, total = +sheet.dataset.total;
  if (e.key === "ArrowRight" && p < total) location.hash = `#/${id}/${p + 1}`;
  if (e.key === "ArrowLeft" && p > 1) location.hash = `#/${id}/${p - 1}`;
});

// Yuklanmagan rasmlarni yashiramiz
document.addEventListener("error", e => {
  if (e.target.tagName === "IMG") (e.target.closest("figure") || e.target).hidden = true;
}, true);

window.addEventListener("hashchange", route);
route();
