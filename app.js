// =============================================================
// Gazeta Do'koni — kitobdek varaqlanadigan oq-qora gazetalar.
// Yangiliklar ochiq RSS lentalaridan, ob-havo open-meteo'dan,
// valyuta kurslari O'zbekiston Markaziy bankidan olinadi.
// =============================================================

// ---------- Manbalar ----------
const F = {
  kunuz:     { name: "kun.uz",          city: "Toshkent",   url: "https://kun.uz/news/rss" },
  daryo:     { name: "daryo.uz",        city: "Toshkent",   url: "https://daryo.uz/feed/" },
  uza:       { name: "UzA",             city: "Toshkent",   url: "https://uza.uz/uz/rss" },
  gazeta:    { name: "gazeta.uz",       city: "Toshkent",   url: "https://www.gazeta.uz/uz/rss/" },
  gazetaoz:  { name: "gazeta.uz",       city: "Тошкент",    url: "https://www.gazeta.uz/oz/rss/" },
  gazetaen:  { name: "gazeta.uz",       city: "Tashkent",   url: "https://www.gazeta.uz/en/rss/" },
  bbcuz:     { name: "BBC O'zbek",      city: "London",     url: "https://feeds.bbci.co.uk/uzbek/rss.xml" },
  spot:      { name: "spot.uz",         city: "Toshkent",   url: "https://www.spot.uz/rss/" },
  xabar:     { name: "xabar.uz",        city: "Toshkent",   url: "https://www.xabar.uz/rss" },
  sputnikuz: { name: "Sputnik",         city: "Toshkent",   url: "https://uz.sputniknews.ru/export/rss2/archive/index.xml" },
  uzdaily:   { name: "UzDaily",         city: "Tashkent",   url: "https://uzdaily.uz/rss" },
  podrobno:  { name: "podrobno.uz",     city: "Ташкент",    url: "https://podrobno.uz/rss/" },
  gazetaru:  { name: "gazeta.uz",       city: "Ташкент",    url: "https://www.gazeta.uz/ru/rss/" },
  kunru:     { name: "kun.uz",          city: "Ташкент",    url: "https://kun.uz/ru/news/rss" },
  nuz:       { name: "nuz.uz",          city: "Ташкент",    url: "https://nuz.uz/feed" },
  meduza:    { name: "Meduza",          city: "Рига",       url: "https://meduza.io/rss/all" },
  bbcru:     { name: "BBC Русская",     city: "Лондон",     url: "https://feeds.bbci.co.uk/russian/rss.xml" },
  bbcworld:  { name: "BBC",             city: "London",     url: "https://feeds.bbci.co.uk/news/world/rss.xml" },
  aljaz:     { name: "Al Jazeera",      city: "Doha",       url: "https://www.aljazeera.com/xml/rss/all.xml" },
  guardian:  { name: "The Guardian",    city: "London",     url: "https://www.theguardian.com/world/rss" },
  nyt:       { name: "NYT",             city: "New York",   url: "https://rss.nytimes.com/services/xml/rss/nyt/World.xml" },
  npr:       { name: "NPR",             city: "Washington", url: "https://feeds.npr.org/1001/rss.xml" },
  dw:        { name: "DW",              city: "Bonn",       url: "https://rss.dw.com/rdf/rss-en-world" },
  cnn:       { name: "CNN",             city: "Atlanta",    url: "http://rss.cnn.com/rss/edition_world.rss" },
  sky:       { name: "Sky News",        city: "London",     url: "https://feeds.skynews.com/feeds/rss/world.xml" },
  abc:       { name: "ABC News",        city: "New York",   url: "https://abcnews.go.com/abcnews/internationalheadlines" },
  france24:  { name: "France 24",       city: "Paris",      url: "https://www.france24.com/en/rss" },
  euronews:  { name: "Euronews",        city: "Lyon",       url: "https://www.euronews.com/rss" },
  toi:       { name: "Times of India",  city: "Mumbai",     url: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms" },
  bbcbiz:    { name: "BBC",             city: "London",     url: "https://feeds.bbci.co.uk/news/business/rss.xml" },
  cnbc:      { name: "CNBC",            city: "New York",   url: "https://www.cnbc.com/id/100003114/device/rss/rss.html" },
  mw:        { name: "MarketWatch",     city: "New York",   url: "https://feeds.content.dowjones.io/public/rss/mw_topstories" },
  bbctech:   { name: "BBC",             city: "London",     url: "https://feeds.bbci.co.uk/news/technology/rss.xml" },
  verge:     { name: "The Verge",       city: "New York",   url: "https://www.theverge.com/rss/index.xml" },
  ars:       { name: "Ars Technica",    city: "New York",   url: "https://feeds.arstechnica.com/arstechnica/index" },
  tc:        { name: "TechCrunch",      city: "San Francisco", url: "https://techcrunch.com/feed/" },
  wired:     { name: "Wired",           city: "San Francisco", url: "https://www.wired.com/feed/rss" },
  engadget:  { name: "Engadget",        city: "New York",   url: "https://www.engadget.com/rss.xml" },
  bbcsci:    { name: "BBC",             city: "London",     url: "https://feeds.bbci.co.uk/news/science_and_environment/rss.xml" },
  nasa:      { name: "NASA",            city: "Washington", url: "https://www.nasa.gov/news-release/feed/" },
  sciday:    { name: "ScienceDaily",    city: "Rockville",  url: "https://www.sciencedaily.com/rss/all.xml" },
  space:     { name: "Space.com",       city: "New York",   url: "https://www.space.com/feeds/all" },
  newsci:    { name: "New Scientist",   city: "London",     url: "https://www.newscientist.com/feed/home/" },
  nature:    { name: "Nature",          city: "London",     url: "https://www.nature.com/nature.rss" },
  bbcsport:  { name: "BBC Sport",       city: "London",     url: "https://feeds.bbci.co.uk/sport/rss.xml" },
  espn:      { name: "ESPN",            city: "Bristol",    url: "https://www.espn.com/espn/rss/news" },
  sportsuz:  { name: "sports.uz",       city: "Toshkent",   url: "https://sports.uz/rss" },
  skyfoot:   { name: "Sky Sports",      city: "London",     url: "https://www.skysports.com/rss/12040" },
  gfoot:     { name: "The Guardian",    city: "London",     url: "https://www.theguardian.com/football/rss" },
  bbcent:    { name: "BBC",             city: "London",     url: "https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml" },
  variety:   { name: "Variety",         city: "Los Angeles", url: "https://variety.com/feed/" },
  gcult:     { name: "The Guardian",    city: "London",     url: "https://www.theguardian.com/culture/rss" },
  bbchealth: { name: "BBC",             city: "London",     url: "https://feeds.bbci.co.uk/news/health/rss.xml" },
  who:       { name: "JSST (WHO)",      city: "Geneva",     url: "https://www.who.int/rss-feeds/news-english.xml" },
  ign:       { name: "IGN",             city: "San Francisco", url: "https://feeds.feedburner.com/ign/all" },
  polygon:   { name: "Polygon",         city: "New York",   url: "https://www.polygon.com/rss/index.xml" },
  motor1:    { name: "Motor1",          city: "Miami",      url: "https://www.motor1.com/rss/news/all/" },
  gtravel:   { name: "The Guardian",    city: "London",     url: "https://www.theguardian.com/travel/rss" },
  gfood:     { name: "The Guardian",    city: "London",     url: "https://www.theguardian.com/food/rss" },
  gfashion:  { name: "The Guardian",    city: "London",     url: "https://www.theguardian.com/fashion/rss" }
};

// ---------- Gazetalar (javonlar bo'yicha) ----------
const SHELVES = [
  { title: "O'zbekiston", icon: "map-pin", papers: [
    { id: "toshkent-tongi", name: "Toshkent Tongi",     font: "gothic", tag: "O'zbekiston yangiliklari",      price: 500,  feeds: ["kunuz", "daryo", "uza"] },
    { id: "kundalik-xabar", name: "Kundalik Xabarnoma", font: "roman",  tag: "Har kuni — rost so'z",           price: 700,  feeds: ["gazeta", "bbcuz", "spot"] },
    { id: "ovoz",           name: "Ovoz",               font: "gothic", tag: "Xalq ovozi — haq ovozi",         price: 400,  feeds: ["xabar", "gazetaoz", "sputnikuz"] },
    { id: "uzbek-herald",   name: "Uzbek Herald",       font: "roman",  tag: "Uzbekistan news in English",     price: 1200, feeds: ["uzdaily", "gazetaen"] },
    { id: "vestnik",        name: "Toshkent Vestnik",   font: "gothic", tag: "Новости на русском языке",       price: 600,  feeds: ["podrobno", "gazetaru", "kunru"] },
    { id: "kechki-pochta",  name: "Kechki Pochta",      font: "roman",  tag: "Вечерние новости",               price: 600,  feeds: ["nuz", "bbcru", "meduza"] }
  ]},
  { title: "Dunyo", icon: "globe-hemisphere-east", papers: [
    { id: "jahon-sahifasi", name: "Jahon Sahifasi",     font: "roman",  tag: "Dunyo bir varaqda",              price: 900,  feeds: ["bbcworld", "aljaz", "guardian"] },
    { id: "xalqaro-kuryer", name: "Xalqaro Kuryer",     font: "gothic", tag: "World news in English",          price: 1000, feeds: ["nyt", "npr", "dw"] },
    { id: "dunyo-telegrafi",name: "Dunyo Telegrafi",    font: "roman",  tag: "Telegraf tezligida",             price: 900,  feeds: ["cnn", "sky", "abc"] },
    { id: "yevrosiyo",      name: "Yevrosiyo Sharhi",   font: "gothic", tag: "Yevropadan Osiyogacha",          price: 900,  feeds: ["france24", "euronews", "toi"] },
    { id: "iqtisod",        name: "Iqtisod Kuryeri",    font: "roman",  tag: "Bozor, pul va biznes",           price: 1100, feeds: ["bbcbiz", "cnbc", "mw"] }
  ]},
  { title: "Fan va texnika", icon: "atom", papers: [
    { id: "texno-varaq",    name: "Texno Varaq",        font: "roman",  tag: "Texnika va internet",            price: 800,  feeds: ["bbctech", "verge", "ars"] },
    { id: "raqamli-asr",    name: "Raqamli Asr",        font: "gothic", tag: "Gadjetlar va startaplar",        price: 800,  feeds: ["tc", "wired", "engadget"] },
    { id: "fan-olami",      name: "Fan Olami",          font: "gothic", tag: "Fan, koinot va tabiat",          price: 800,  feeds: ["bbcsci", "nasa", "sciday"] },
    { id: "koinot",         name: "Koinot Xabarnomasi", font: "roman",  tag: "Yulduzlar orasidan",             price: 700,  feeds: ["space", "newsci", "nature"] }
  ]},
  { title: "Sport", icon: "soccer-ball", papers: [
    { id: "sport",          name: "Sport Varag'i",      font: "roman",  tag: "Maydondan tezkor xabarlar",      price: 400,  feeds: ["sportsuz", "bbcsport", "espn"] },
    { id: "futbol",         name: "Futbol Tongi",       font: "gothic", tag: "To'p dumaloq — xabar tezkor",    price: 400,  feeds: ["skyfoot", "gfoot"] }
  ]},
  { title: "Hayot va madaniyat", icon: "palette", papers: [
    { id: "sanat",          name: "San'at Sahifasi",    font: "gothic", tag: "Kino, musiqa, kitob",            price: 600,  feeds: ["bbcent", "variety", "gcult"] },
    { id: "salomatlik",     name: "Salomatlik",         font: "roman",  tag: "Sog' tanda — sog'lom aql",       price: 500,  feeds: ["bbchealth", "who"] },
    { id: "oyin-olami",     name: "O'yin Olami",        font: "roman",  tag: "Video o'yinlar dunyosi",         price: 500,  feeds: ["ign", "polygon"] },
    { id: "avto",           name: "Avto Gazeta",        font: "gothic", tag: "Yo'llar va mashinalar",          price: 600,  feeds: ["motor1"] },
    { id: "hayot-tarzi",    name: "Hayot Tarzi",        font: "gothic", tag: "Sayohat, taom va moda",          price: 700,  feeds: ["gtravel", "gfood", "gfashion"] }
  ]}
];
const PAPERS = SHELVES.flatMap(s => s.papers);

const app = document.getElementById("app");

// ---------- Yordamchilar ----------
const MONTHS = ["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentyabr","oktyabr","noyabr","dekabr"];
const DAYS = ["Yakshanba","Dushanba","Seshanba","Chorshanba","Payshanba","Juma","Shanba"];
const fmtDate = d => `${DAYS[d.getDay()]}, ${d.getDate()}-${MONTHS[d.getMonth()]}, ${d.getFullYear()}-yil`;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = n => String(n).padStart(2, "0");
const timeStr = t => { const d = new Date(t); return !t || isNaN(d) ? "" : `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const trim = (t, n) => t && t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : (t || "");
const money = n => Math.round(n).toLocaleString("ru-RU").replace(/,/g, " ");
const issueNo = p => 100 + PAPERS.indexOf(p) * 37;
const sleep = ms => new Promise(r => setTimeout(r, ms));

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

document.getElementById("today").textContent = fmtDate(new Date());

// ---------- Tarmoq: navbat (bir vaqtda ko'p so'rov yubormaslik uchun) ----------
let active = 0;
const waiting = [];
async function limited(fn) {
  while (active >= 3) await new Promise(r => waiting.push(r));
  active++;
  try { return await fn(); }
  finally { active--; waiting.shift()?.(); }
}

async function viaRss2json(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const j = await (await fetch("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(url))).json();
    if (j.status === "ok" && j.items?.length) {
      return j.items.map(it => ({
        title: it.title,
        link: it.link,
        date: it.pubDate ? new Date(it.pubDate.replace(" ", "T") + "Z").getTime() : 0,
        text: stripHtml(it.description || it.content),
        img: it.thumbnail || it.enclosure?.link || firstImg(it.content) || firstImg(it.description)
      }));
    }
    if (!/too many/i.test(j.message || "")) break;
    await sleep(2500 * (attempt + 1)); // xizmat "sekinroq" desa — kutib qayta urinamiz
  }
  throw new Error("rss2json");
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
      title: get("title"), link: get("link"),
      date: get("pubDate") ? new Date(get("pubDate")).getTime() : 0,
      text: stripHtml(desc),
      img: media?.getAttribute("url") || it.querySelector("enclosure")?.getAttribute("url") || firstImg(desc)
    };
  });
}

// Yangilanish oraliqlari
const CACHE_MS = 3 * 60 * 1000;          // manba 3 daqiqa keshlanadi
const READER_REFRESH_MS = 3 * 60 * 1000; // o'qilayotgan gazeta har 3 daqiqada tekshiriladi
const KIOSK_REFRESH_MS = 5 * 60 * 1000;  // kioskdagi muqovalar har 5 daqiqada
let refreshTimer;

const feedPromises = {};
function forgetFeed(key) {
  delete feedPromises[key];
  try { sessionStorage.removeItem("feed2:" + key); } catch {}
}
function loadFeed(key) {
  if (feedPromises[key]) return feedPromises[key];
  const f = F[key];
  const storeKey = "feed2:" + key;
  feedPromises[key] = (async () => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storeKey) || "null");
      if (saved && Date.now() - saved.t < CACHE_MS) return saved.items;
    } catch {}
    const raw = await limited(async () => {
      try { return await viaRss2json(f.url); } catch { return await viaAllOrigins(f.url); }
    });
    const items = raw.filter(i => i.title).map(i => ({
      title: stripHtml(i.title),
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

async function loadNews(paper, onlyFirst = false) {
  const keys = onlyFirst ? paper.feeds.slice(0, 1) : paper.feeds;
  const res = await Promise.allSettled(keys.map(loadFeed));
  const seen = new Set();
  const all = res.flatMap(r => r.status === "fulfilled" ? r.value : [])
    .filter(i => { const k = i.title.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; })
    .sort((a, b) => b.date - a.date);
  if (!all.length) throw new Error("bo'sh");
  return all;
}

// ---------- Ob-havo va valyuta (haqiqiy ma'lumot) ----------
const WMO = c =>
  c === 0 ? "Ochiq osmon" : c <= 2 ? "Qisman bulutli" : c === 3 ? "Bulutli" : c <= 48 ? "Tuman" :
  c <= 57 ? "Mayda yomg'ir" : c <= 67 ? "Yomg'ir" : c <= 77 ? "Qor" : c <= 82 ? "Jala" : c <= 86 ? "Qor yog'adi" : "Momaqaldiroq";
// Ikonkalar — Phosphor Icons (internetdan, CDN orqali)
const icon = (name, cls = "") => `<i class="ph-bold ph-${name} ${cls}" aria-hidden="true"></i>`;
const WICON = c => icon(
  c === 0 ? "sun" : c <= 2 ? "cloud-sun" : c === 3 ? "cloud" : c <= 48 ? "cloud-fog" :
  c <= 67 || (c >= 80 && c <= 82) ? "cloud-rain" : c <= 86 ? "snowflake" : "cloud-lightning", "wx");
const deg = t => (t > 0 ? "+" : t < 0 ? "−" : "") + Math.abs(Math.round(t)) + "°";

let weatherP, ratesP;
function loadWeather() {
  return weatherP ??= fetch("https://api.open-meteo.com/v1/forecast?latitude=41.31&longitude=69.28&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=Asia%2FTashkent&forecast_days=3")
    .then(r => r.json()).catch(() => null);
}
function loadRates() {
  return ratesP ??= fetch("https://cbu.uz/uz/arkhiv-kursov-valyut/json/")
    .then(r => r.json())
    .then(list => Object.fromEntries(list.map(c => [c.Ccy, c])))
    .catch(() => null);
}

// ---------- Varaq ovozi (WebAudio bilan yasalgan shitirlash) ----------
let audioCtx, soundOn = localStorage.getItem("sound") !== "off";
function rustle(duration = 0.9) {
  if (!soundOn) return;
  try {
    audioCtx ??= new (window.AudioContext || window.webkitAudioContext)();
    const len = Math.floor(audioCtx.sampleRate * duration);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const env = Math.sin(Math.PI * Math.min(1, t * 1.2)) ** 2 * (0.6 + 0.4 * Math.random());
      data[i] = (Math.random() * 2 - 1) * env * (Math.random() < 0.02 ? 1 : 0.35);
    }
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const bp = audioCtx.createBiquadFilter();
    bp.type = "bandpass"; bp.frequency.value = 2600; bp.Q.value = 0.6;
    const g = audioCtx.createGain(); g.gain.value = 0.22;
    src.connect(bp).connect(g).connect(audioCtx.destination);
    src.start();
  } catch {}
}

// =============================================================
// KIOSK
// =============================================================
let clockTimer;
function renderKiosk() {
  destroyBook();
  document.body.classList.remove("reading");
  const tilts = [-2, 1.5, -1, 2, -1.5, 1, -2.2, 1.6];
  app.innerHTML = `
    <div class="sky-fx" id="sky-fx" aria-hidden="true"></div>
    <div class="kiosk-wrap">
      <div class="night-sky" aria-hidden="true"><i class="ph-fill ph-moon-stars"></i></div>
      <div class="fascia" aria-hidden="true">
        <span class="bolt"></span><span>Gazetalar</span><i class="ph-fill ph-star-four"></i><span>Jurnallar</span><i class="ph-fill ph-star-four"></i><span>Tezkor xabarlar</span><span class="bolt"></span>
      </div>
      <div class="awning" aria-hidden="true"></div>
      <div class="awning-fringe" aria-hidden="true"></div>
      <div class="kiosk-board">
        <span class="open-sign">Ochiq</span>
        <span class="clock">${icon("clock")} <span id="clock">--:--</span></span>
        <span class="board-weather" id="board-weather">Toshkent</span>
        <span class="board-rate" id="board-rate">USD …</span>
      </div>
      <div class="ticker" aria-label="Tezkor sarlavhalar">
        <span class="ticker-label">Tezkor!</span>
        <div class="ticker-track"><div class="ticker-move" id="ticker">Yangiliklar yetib kelmoqda…</div></div>
      </div>
      <div class="counter">
        <div class="counter-deco left" aria-hidden="true">
          <span class="deco-register"><i class="ph-fill ph-cash-register"></i></span>
          <span class="deco-coins"><i class="ph-fill ph-coins"></i></span>
        </div>
        <div class="counter-deco right" aria-hidden="true">
          <span class="deco-radio"><i class="ph-fill ph-radio"></i><span class="notes"><i class="ph-fill ph-music-note"></i><i class="ph-fill ph-music-notes"></i></span></span>
          <span class="deco-cup"><span class="steam"><b></b><b></b><b></b></span><i class="ph-fill ph-coffee"></i></span>
        </div>
        <div class="counter-stats">
          <span>${icon("newspaper-clipping")} <b>${PAPERS.length}</b> gazeta</span>
          <span>${icon("broadcast")} <b>${Object.keys(F).length}</b> manba</span>
          <span>${icon("arrows-clockwise")} har 5 daqiqada yangilanadi</span>
          <button class="lucky" id="lucky" type="button" title="Tasodifiy gazetani ochish"><i class="ph-fill ph-dice-five"></i> Omadingizni sinang</button>
        </div>
        <label class="search">${icon("magnifying-glass")}<input id="kiosk-search" type="search" placeholder="Gazeta yoki mavzuni qidiring…" autocomplete="off"></label>
        <nav class="chips" aria-label="Bo'limlar">
          <button class="chip on" data-shelf="all">${icon("squares-four")} Hammasi</button>
          ${SHELVES.map((s, k) => `<button class="chip" data-shelf="${k}">${icon(s.icon)} ${esc(s.title)}</button>`).join("")}
        </nav>
      </div>
      <p class="shelf-intro">${icon("hand-grabbing")} Javondan gazetani oling — u qo'lingizda kitobdek ochiladi</p>
      <p class="no-match" id="no-match" hidden>${icon("smiley-sad")} Bunday gazeta topilmadi</p>
      ${SHELVES.map((shelf, k) => `
        <section class="shelf" data-shelf="${k}">
          <h2 class="shelf-label"><span>${icon(shelf.icon)} ${esc(shelf.title)}</span></h2>
          <div class="kiosk">
            ${shelf.papers.map(p => {
              const i = PAPERS.indexOf(p);
              return `
              <a class="paper-card" href="#/${p.id}" data-id="${p.id}" style="--tilt:${tilts[i % tilts.length]}deg" aria-label="${esc(p.name)} gazetasini ochish">
                <span class="string" aria-hidden="true"></span>
                <div class="card-price">${money(p.price)}<small>so'm</small></div>
                <div class="card-mast">
                  <span class="extra-box">Extra</span>
                  <span class="card-name ${p.font}" style="--n:${p.name.length}">${esc(p.name)}</span>
                  <span class="extra-box">Extra</span>
                </div>
                <div class="card-meta"><span>№ ${issueNo(p)}</span><span>${esc(p.tag)}</span><span>${p.feeds.length} manba</span></div>
                <h3 class="card-head" data-head>…</h3>
                <figure class="photo card-photo" data-fig hidden><img data-img alt=""></figure>
                <p class="card-text" data-text></p>
              </a>`; }).join("")}
          </div>
        </section>`).join("")}
      <div class="shop-floor" aria-hidden="true">
        <div class="bundle b1"><span class="twine"></span><span class="tag">Kechagi son</span></div>
        <div class="bundle b2"><span class="twine"></span></div>
        <div class="floor-sign">
          <b>Ish vaqti</b>
          <span>Har kuni 06:00 — 23:00</span>
          <span>Yangi son har 5 daqiqada</span>
        </div>
        <div class="shop-cat"><i class="ph-fill ph-cat"></i><span class="zzz">z<small>z</small><small>z</small></span></div>
        <button class="newsboy" id="newsboy" type="button" aria-label="Gazetachi bola: sarlavhani ochish">
          <span class="bubble" id="newsboy-bubble"><b>Extra! Extra!</b> Bugungi yangiliklar!</span>
          <i class="ph-fill ph-person-simple-walk boy"></i><i class="ph-fill ph-newspaper boy-paper"></i>
        </button>
        <div class="bundle b3"><span class="twine"></span><span class="tag">Arxiv</span></div>
      </div>
      <div class="pavement">
        ${[1, 2, 3].map(k => `<button class="pigeon p${k}" type="button" aria-label="Kaptar"><i class="ph-fill ph-bird"></i></button>`).join("")}
      </div>
    </div>`;

  // Soat
  const tick = () => { const c = document.getElementById("clock"); if (c) { const d = new Date(); c.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}`; } };
  tick(); clearInterval(clockTimer); clockTimer = setInterval(tick, 10000);

  loadWeather().then(w => {
    const el = document.getElementById("board-weather");
    if (el && w?.current) el.innerHTML = `Toshkent ${WICON(w.current.weather_code)} ${deg(w.current.temperature_2m)}`;
  });
  loadRates().then(r => {
    const el = document.getElementById("board-rate");
    if (el && r?.USD) el.innerHTML = `${icon("currency-dollar")}1 = ${money(+r.USD.Rate)} so'm`;
  });

  kioskExtras();

  // Yangi xabarlar chiqishi bilan muqovalar yangilanadi
  clearInterval(refreshTimer);
  refreshTimer = setInterval(refreshKiosk, KIOSK_REFRESH_MS);

  // Muqovalar ko'rinishga kelganda yuklanadi
  const headlines = [];
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    fillCard(e.target, headlines);
  }), { rootMargin: "300px" });
  app.querySelectorAll(".paper-card").forEach(c => io.observe(c));

  // Bo'lim tugmalari va qidiruv
  let shelfSel = "all";
  const applyFilter = () => {
    const q = (document.getElementById("kiosk-search")?.value || "").trim().toLowerCase();
    let shown = 0;
    app.querySelectorAll(".shelf").forEach(sec => {
      const okShelf = shelfSel === "all" || sec.dataset.shelf === shelfSel;
      let any = 0;
      sec.querySelectorAll(".paper-card").forEach(card => {
        const p = PAPERS.find(x => x.id === card.dataset.id);
        const hay = (p.name + " " + p.tag + " " + (card.dataset.top || "")).toLowerCase();
        const ok = okShelf && (!q || hay.includes(q));
        card.hidden = !ok; if (ok) any++;
      });
      sec.hidden = !any; shown += any;
    });
    document.getElementById("no-match").hidden = shown > 0;
  };
  app.querySelectorAll(".chip").forEach(b => b.onclick = () => {
    app.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === b));
    shelfSel = b.dataset.shelf; applyFilter();
  });
  document.getElementById("kiosk-search").oninput = applyFilter;
}

// ---- Do'kon jonlantiruvchilari: tun/kun, ob-havo, gazetachi bola, kaptarlar, tasodifiy gazeta ----
const KIOSK_TOPS = [];
let boyTimer;
function kioskExtras() {
  // Tun va kun — Toshkentdagi quyosh chiqishi/botishiga qarab
  const setNight = (rise, set) => {
    const h = new Date(), m = h.getHours() * 60 + h.getMinutes();
    const toM = t => { const [a, b] = t.slice(11, 16).split(":"); return +a * 60 + +b; };
    const night = rise && set ? (m < toM(rise) || m > toM(set)) : (m < 360 || m > 1080);
    document.body.classList.toggle("night", night);
    const o = app.querySelector(".open-sign"); if (o) o.textContent = night ? "Tunda ham ochiq" : "Ochiq";
  };
  setNight();
  loadWeather().then(w => {
    if (!app.querySelector(".kiosk-wrap")) return;
    setNight(w?.daily?.sunrise?.[0], w?.daily?.sunset?.[0]);
    // Ob-havo effekti: qor yoki yomg'ir haqiqiy ob-havoga qarab
    const c = w?.current?.weather_code;
    const kind = [71, 73, 75, 77, 85, 86].includes(c) ? "snow" : ((c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95) ? "rain" : "";
    const fx = document.getElementById("sky-fx");
    if (!fx || !kind) return;
    fx.className = "sky-fx " + kind;
    fx.innerHTML = Array.from({ length: kind === "snow" ? 46 : 70 }, () =>
      `<i style="left:${(Math.random() * 100).toFixed(1)}%;animation-duration:${(kind === "snow" ? 7 + Math.random() * 7 : .7 + Math.random() * .5).toFixed(2)}s;animation-delay:-${(Math.random() * 10).toFixed(2)}s;--s:${(.5 + Math.random()).toFixed(2)}"></i>`).join("");
  });

  // Gazetachi bola sarlavhalarni baqirib turadi
  const boy = document.getElementById("newsboy"), bub = document.getElementById("newsboy-bubble");
  let k = 0, cur = null;
  clearInterval(boyTimer);
  boyTimer = setInterval(() => {
    if (!bub.isConnected) return clearInterval(boyTimer);
    if (!KIOSK_TOPS.length) return;
    cur = KIOSK_TOPS[k++ % KIOSK_TOPS.length];
    bub.classList.remove("pop"); void bub.offsetWidth; bub.classList.add("pop");
    bub.innerHTML = `<b>Extra! ${esc(cur.name)}:</b> ${esc(trim(cur.title, 70))}`;
  }, 5000);
  boy.onclick = () => { if (cur) location.hash = "#/" + cur.id; };

  // Kaptarlar bosilsa (yoki sichqoncha yaqinlashsa) uchib ketadi
  app.querySelectorAll(".pigeon").forEach(p => {
    const fly = () => {
      if (p.classList.contains("fly")) return;
      p.classList.add("fly");
      setTimeout(() => p.classList.remove("fly"), 5200);
    };
    p.onclick = fly; p.onmouseenter = fly;
  });

  // Tasodifiy gazeta
  document.getElementById("lucky").onclick = e => {
    const btn = e.currentTarget; btn.classList.add("roll");
    const p = PAPERS[Math.floor(Math.random() * PAPERS.length)];
    setTimeout(() => { toast?.(`🎲 Sizga «${p.name}» chiqdi!`); location.hash = "#/" + p.id; }, 700);
  };
}

async function refreshKiosk() {
  const cards = [...app.querySelectorAll(".paper-card[data-top]")];
  const headlines = [];
  for (const card of cards) {
    const p = PAPERS.find(x => x.id === card.dataset.id);
    forgetFeed(p.feeds[0]);
    await fillCard(card, headlines, true);
  }
}

async function fillCard(card, headlines, isRefresh = false) {
  const p = PAPERS.find(x => x.id === card.dataset.id);
  const head = card.querySelector("[data-head]");
  if (!isRefresh) head.textContent = "Yuklanmoqda…";
  try {
    const items = await loadNews(p, true);
    if (!card.isConnected) return;
    const top = items.find(i => i.img) || items[0];
    if (isRefresh && card.dataset.top && card.dataset.top !== top.title) {
      card.classList.remove("fresh"); void card.offsetWidth; card.classList.add("fresh");
    }
    card.dataset.top = top.title;
    head.textContent = trim(top.title, 70);
    if (top.img) {
      card.querySelector("[data-img]").src = top.img;
      card.querySelector("[data-fig]").hidden = false;
    }
    card.querySelector("[data-text]").textContent =
      items.filter(i => i !== top).slice(0, 4).map(i => i.title + ". " + i.text).join(" ");
    headlines.push(`<b>${esc(p.name)}:</b> ${esc(top.title)}`);
    if (!KIOSK_TOPS.some(t => t.id === p.id)) KIOSK_TOPS.push({ id: p.id, name: p.name, title: top.title });
    const t = document.getElementById("ticker");
    if (t && (!isRefresh || headlines.length >= 3)) t.innerHTML = headlines.join(" &nbsp;★&nbsp; ") + " &nbsp;★&nbsp; ";
  } catch {
    if (card.isConnected) head.textContent = "Bugungi son hali yetib kelmadi";
  }
}

// =============================================================
// GAZETA — sahifa bloklari
// =============================================================
const ITEMS = []; // o'qish oynasi uchun: data-i → maqola
function reg(it) { ITEMS.push(it); return ITEMS.length - 1; }

const dateline = it => `<span class="dateline">${esc(it.city.toUpperCase())} (${esc(it.source)}) —</span> `;
const byline = it => `<div class="byline">${esc(it.source)} · soat ${timeStr(it.date)}</div>`;
const bannerSize = t => t.length <= 26 ? "xl" : t.length <= 50 ? "l" : t.length <= 80 ? "m" : "s";

function photo(it, cls = "", caption = true) {
  if (!it?.img) return "";
  return `<figure class="photo ${cls}">
    <img src="${esc(it.img)}" alt="" draggable="false">
    ${caption ? `<figcaption>${esc(trim(it.title, 90))} <i>(${esc(it.source)} surati)</i></figcaption>` : ""}
  </figure>`;
}
function story(it, opts = {}) {
  const { cls = "", n = 400, img = false } = opts;
  return `
    <article class="story ${cls}" data-i="${reg(it)}">
      <h3>${esc(it.title)}</h3>
      ${byline(it)}
      ${img ? photo(it, "", false) : ""}
      ${it.text ? `<p class="body-text">${dateline(it)}${esc(trim(it.text, n))}</p>` : ""}
      <span class="jump">Batafsil ►</span>
    </article>`;
}
const fleuron = `<div class="fleuron" aria-hidden="true">❦</div>`;
const stars = `<div class="stars" aria-hidden="true">★ ★ ★</div>`;

function folio(paper, n, side, section) {
  const left = `<span>${n}</span><span>${esc(paper.name)}</span><span>${esc(section)}</span>`;
  const right = `<span>${esc(section)}</span><span>${fmtDate(new Date())}</span><span>${n}</span>`;
  return `<div class="folio">${side === "left" ? left : right}</div>`;
}
function barcode(paper) {
  const seed = issueNo(paper);
  let bars = "";
  for (let i = 0; i < 46; i++) bars += `<i style="width:${((seed * (i + 3)) % 3) + 1}px"></i>`;
  return `<div class="barcode"><div class="bars">${bars}</div><div class="digits">4 780${seed} ${pad(new Date().getDate())}${pad(new Date().getMonth() + 1)}26</div></div>`;
}

// ---- 1-sahifa (muqova) ----
const dayOfYear = (d = new Date()) => Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5);
function frontPage(paper, f, total, weather, rates) {
  const t = f.lead.text;
  const first = t ? ((t.match(/^.{30,220}?[.!?](\s|$)/) || [t])[0]) : "";
  const deck = trim(first, 210);
  const w = weather?.current, d = weather?.daily;
  const leadRest = { ...f.lead, text: t.slice(first.length).trim() };
  return `
    <div class="pg front">
      <div class="crease" aria-hidden="true"></div>
      <div class="top-line"><span>Mustaqil tezkor gazeta</span><span class="edition">★ ★ ★ Shahar nashri</span><span>I jild · № ${issueNo(paper)}</span></div>
      ${f.teasers?.length ? `<div class="skyboxes" style="grid-template-columns:repeat(${f.teasers.length},1fr)">${f.teasers.map(t => `
        <div class="skybox" data-goto="${t.p - 1}">
          ${t.it.img ? `<img src="${esc(t.it.img)}" alt="" loading="eager">` : `<span class="sky-ic">${icon(SECTION_ICONS[t.sec] || "newspaper")}</span>`}
          <div><small>${esc(t.sec)} · ${t.p}-sahifa ►</small><b>${esc(trim(t.it.title, 58))}</b></div>
        </div>`).join("")}</div>` : ""}
      <header class="masthead">
        <div class="ear">
          ${w ? `<div class="ear-title">Toshkentda havo</div>
                 <div class="ear-big">${WICON(w.weather_code)} ${deg(w.temperature_2m)}</div>
                 <div>${WMO(w.weather_code)}</div>
                 <div>Kunduz ${deg(d.temperature_2m_max[0])}, tun ${deg(d.temperature_2m_min[0])}</div>`
              : `<div class="ear-title">Extra</div><div class="ear-big">★</div><div>Tezkor son</div>`}
        </div>
        <div class="nameplate">
          <h1 class="np-name ${paper.font}" style="--n:${paper.name.length}">${esc(paper.name)}</h1>
          <div class="np-motto">❧ ${esc(paper.tag)} ❧</div>
        </div>
        <div class="ear">
          ${rates?.USD ? `<div class="ear-title">Markaziy bank</div>
                 <div class="ear-row"><b>$</b> ${money(+rates.USD.Rate)}</div>
                 <div class="ear-row"><b>€</b> ${money(+rates.EUR.Rate)}</div>
                 <div class="ear-row"><b>₽</b> ${(+rates.RUB.Rate).toFixed(2)}</div>`
              : `<div class="ear-title">Extra</div><div class="ear-big">★</div><div>So'nggi nashr</div>`}
        </div>
      </header>
      <div class="np-strip">
        <span>${total} sahifa</span>
        <span>Toshkent, ${fmtDate(new Date())}</span>
        <span>Narxi ${money(paper.price)} so'm</span>
      </div>
      ${f.breaking ? `<div class="breaking" data-i="${reg(f.breaking)}"><span class="br-k">${icon("lightning")} So'nggi daqiqa</span><span class="br-t">${timeStr(f.breaking.date)} · ${esc(trim(f.breaking.title, 110))}</span></div>` : ""}

      <div class="over-line">${esc(f.lead.source)} xabar qilishicha · soat ${timeStr(f.lead.date)}</div>
      <h2 class="banner ${bannerSize(f.lead.title)}" data-i="${reg(f.lead)}">${esc(f.lead.title)}</h2>
      ${deck ? `<p class="deck">${esc(deck)}</p>` : ""}

      <div class="front-grid">
        <div class="front-photo">${photo(f.lead, "big")}<div class="seal" aria-hidden="true"><span>Tezkor</span><b>№${issueNo(paper)}</b><span>son</span></div></div>
        <div class="front-side">
          ${leadRest.text.length > 40 ? `
            <article class="story lead-story" data-i="${reg(f.lead)}">
              <h3 class="stack">Bosh xabar</h3>
              <p class="body-text dropcap">${dateline(f.lead)}${esc(trim(leadRest.text, 600))}</p>
              <span class="jump">Batafsil ►</span>
            </article>` : ""}
          ${f.side ? story(f.side, { cls: "stack", n: 320 }) : ""}
          ${f.quick?.length ? `<div class="quick"><div class="quick-k">Qisqa qatorda</div>${f.quick.map(it => `<p class="quick-row" data-i="${reg(it)}"><b>${timeStr(it.date)}</b> ${esc(trim(it.title, 90))} <i>${esc(it.source)}</i></p>`).join("")}</div>` : ""}
        </div>
      </div>

      <div class="front-bottom">
        ${f.row.map(it => story(it, { n: 240 })).join("")}
        <div class="index-box">
          <div class="index-title">Ichkarida</div>
          ${f.index.map(([name, n]) => `<div class="index-row" data-goto="${n - 1}"><span>${esc(name)}</span><i></i><span>${n}</span></div>`).join("")}
          <div class="almanac">
            <div>${icon("calendar-blank")} Yilning <b>${dayOfYear()}</b>-kuni</div>
            ${d ? `<div>${icon("sun-horizon")} ${d.sunrise[0].slice(11)} · ${icon("moon-stars")} ${d.sunset[0].slice(11)}</div>` : ""}
          </div>
          ${barcode(paper)}
        </div>
      </div>
    </div>`;
}

// ---- Ichki sahifa ----
// Bo'lim ikonkalari (Phosphor)
const SECTION_ICONS = { "Voqealar": "lightning", "Jamiyat": "users-three", "Mintaqa": "map-trifold", "Turli xabarlar": "shuffle", "Dunyo": "globe-hemisphere-east", "Kun mavzusi": "push-pin", "Sharh": "chat-centered-text", "Xronika": "clock-counter-clockwise", "Tafsilotlar": "magnifying-glass", "So'nggi xabarlar": "broadcast" };
// O'zbek xalq maqollari
const PROVERBS = [
  "Mehnatning tagi — rohat.",
  "Ilm olish — igna bilan quduq qazish.",
  "Yaxshi so'z — jon ozig'i, yomon so'z — bosh qozig'i.",
  "Sabrning tagi — sariq oltin.",
  "Bir yigitga yetmish hunar oz.",
  "Oz-oz o'rganib dono bo'lur, qatra-qatra yig'ilib daryo bo'lur.",
  "Til — dil kaliti.",
  "Vaqt — oltindan qimmat.",
  "Bilagi zo'r birni yiqar, bilimi zo'r — mingni.",
  "Do'st achitib gapirar, dushman — kuldirib.",
];
// Sonning umumiy ma'lumotlari (buildPages to'ldiradi) — "Son raqamlarda" va ob-havo qutichalari uchun
let ISSUE = {};
const HOUSE_ADS = [
  { icon: "storefront", k: "Gazeta Do'koni", h: () => `${PAPERS.length} xil gazeta`, t: "Javondan sevimli gazetangizni tanlang" },
  { icon: "telegram-logo", k: "Muallif bilan aloqa", h: () => "@x3_stone", t: "Taklif, savol va hamkorlik uchun yozing" },
  { icon: "device-mobile", k: "Telefonda ham", h: () => "Barmoq bilan varaqlang", t: "Gazeta qo'lingizda kitobdek ochiladi" },
  { icon: "arrows-clockwise", k: "Har doim yangi", h: () => "Har 5 daqiqada", t: "Yangi xabar chiqishi bilan son yangilanadi" },
];
const CLASSIFIEDS = [
  ["Kerak", "Tajribali muxbir. Tahririyatga murojaat qiling."],
  ["Obuna", "Bepul. Har safar ochganingizda yangi son."],
  ["Xizmat", "Gazetani istalgan sahifasidan o'qish — panel orqali."],
  ["Diqqat", "Maqolani bosing — u kattalashib ochiladi."],
  ["Fon", "Stol fonini palitra tugmasi bilan almashtiring."],
];
function fillerBoxes(n, compact) {
  // kichikdan kattaga: ustun oxiridagi bo'shliqqa qaysi biri sig'sa, o'shasi ko'rinadi
  const out = [];
  if (ISSUE.wcode != null) out.push(`<aside class="filler line">${WICON(ISSUE.wcode)} Toshkentda <b>${deg(ISSUE.temp)}</b> · ${esc(WMO(ISSUE.wcode))}</aside>`);
  if (ISSUE.usd) out.push(`<aside class="filler line">${icon("currency-dollar")} $1 = <b>${money(ISSUE.usd)}</b> so'm · Markaziy bank</aside>`);
  out.push(`<aside class="filler line">${icon("telegram-logo")} Muallif bilan aloqa: <b>@x3_stone</b></aside>`);
  if (ISSUE.count) out.push(`<aside class="filler numbers"><div class="filler-k">${icon("hash")} Son raqamlarda</div>
    <div class="num-row"><b>${ISSUE.count}</b><span>ta xabar</span></div>
    <div class="num-row"><b>${ISSUE.sources}</b><span>ta manba</span></div></aside>`);
  const ad = HOUSE_ADS[n % HOUSE_ADS.length];
  out.push(`<aside class="filler house-ad"><div class="ad-ic">${icon(ad.icon)}</div><div class="filler-k">${esc(ad.k)}</div><b>${esc(ad.h())}</b><small>${esc(ad.t)}</small></aside>`);
  if (!compact) out.push(`<aside class="filler classifieds"><div class="filler-k">${icon("megaphone-simple")} Kichik e'lonlar</div>${CLASSIFIEDS.map(([k, t]) => `<p><b>${k}.</b> ${t}</p>`).join("")}</aside>`);
  return out.join("");
}


const SECTIONS = ["Voqealar", "Jamiyat", "Mintaqa", "Turli xabarlar", "Dunyo", "Kun mavzusi", "Sharh", "Xronika", "Tafsilotlar", "So'nggi xabarlar"];
function innerPage(paper, list, n, compact) {
  const side = n % 2 === 0 ? "left" : "right";
  const section = SECTIONS[(n - 2) % SECTIONS.length];
  const [lead, ...rest] = list;
  return `
    <div class="pg inner ${side} ${compact ? "compact" : ""}">
      ${folio(paper, n, side, section)}
      <div class="section-head"><span>${icon(SECTION_ICONS[section] || "newspaper")} ${esc(section)}</span></div>
      <h2 class="banner inner-banner ${bannerSize(lead.title)}" data-i="${reg(lead)}">${esc(lead.title)}</h2>
      <div class="inner-lead" data-i="${reg(lead)}">
        ${photo(lead, "big")}
        <div class="inner-lead-text">
          ${byline(lead)}
          ${lead.text ? `<p class="body-text dropcap">${dateline(lead)}${esc(trim(lead.text, compact ? 260 : 520))}</p>` : ""}
          <span class="jump">Batafsil ►</span>
          ${rest.length > 1 ? `<div class="on-page"><div class="filler-k">Shu sahifada</div>${rest.slice(0, 4).map(it => `<div class="on-page-row" data-i="${reg(it)}">■ ${esc(trim(it.title, 60))}</div>`).join("")}</div>` : ""}
        </div>
      </div>
      ${rest.length ? `<div class="inner-cols">${rest.map((it, i) => story(it, { img: (i === 0 || i === 4) && !compact, n: compact ? 240 : 520 })).join(stars)}${fillerBoxes(n, compact)}</div>` : fleuron}
      <div class="page-ribbon"><small>Kun maqoli</small>${icon("quotes")} ${esc(PROVERBS[(n * 3) % PROVERBS.length])} ${icon("quotes")}</div>
      <div class="turn-note">${side === "right" ? "Davomi keyingi sahifada ►" : "◄ Oldingi sahifadan"}</div>
    </div>`;
}

// ---- E'lonlar sahifasi (sahifalar juft bo'lishi uchun) ----
function adsPage(paper, n) {
  const side = n % 2 === 0 ? "left" : "right";
  const others = PAPERS.filter(p => p !== paper).slice(0, 6);
  return `
    <div class="pg inner ads ${side}">
      ${folio(paper, n, side, "E'lonlar")}
      <div class="section-head"><span>E'lonlar</span></div>
      <div class="ads-grid">
        <div class="ad big"><div class="ad-ic">${icon("megaphone")}</div><div class="ad-k">Diqqat!</div><div class="ad-h">Gazeta Do'konida<br>${PAPERS.length} xil gazeta</div><div>Har biri — bugungi eng so'nggi xabarlar bilan</div></div>
        <div class="ad"><div class="ad-ic">${icon("ticket")}</div><div class="ad-h">Obuna — bepul</div><div>Har safar ochganingizda yangi son tayyor</div></div>
        <div class="ad inv"><div class="ad-ic">${icon("device-mobile")}</div><div class="ad-h">Telefonda ham</div><div>Barmoq bilan varaqlang</div></div>
        <div class="ad"><div class="ad-k">Javondan oling:</div>${others.map(p => `<div class="ad-row ${p.font}">${esc(p.name)}</div>`).join("")}</div>
        <div class="ad"><div class="ad-ic">${icon("printer")}</div><div class="ad-h">Bosmaxona</div><div>Ushbu son ${timeStr(Date.now())} da bosishga topshirildi</div></div>
        <div class="ad contact-ad"><div class="ad-ic">${icon("telegram-logo")}</div><div class="ad-k">Reklama va hamkorlik</div><div class="ad-h">@x3_stone</div><div>pb8074485@gmail.com</div></div>
        <div class="ad classifieds-ad"><div class="ad-k">Kichik e'lonlar</div>${CLASSIFIEDS.map(([k, t]) => `<p><b>${k}.</b> ${t}</p>`).join("")}</div>
      </div>
      ${fleuron}
    </div>`;
}

// ---- Orqa muqova: ma'lumotnoma ----
// ---- Orqa sahifa: dam olish burchagi ----
const AFANDI = [
  "Afandining eshagi yo'qolibdi. U tinmay «Shukr, shukr!» der emish. «Nimaga shukr qilasiz?» deb so'rashibdi. «Yaxshiyamki, ustida o'zim yo'q ekanman, bo'lmasa men ham yo'qolardim», — debdi Afandi.",
  "Qo'shnisi Afandidan eshagini so'rabdi. «Eshak uyda yo'q», — debdi Afandi. Shu payt og'ilda eshak hangrab yuboribdi. «Ana, eshak uyda-ku!» — «Ajab odamsiz, oq soqolli menga ishonmay, eshakka ishonasizmi?»",
  "Afandidan so'rashibdi: «Quyosh foydaliroqmi yo oy?» — «Albatta oy, — debdi Afandi. — Quyosh kunduzi, baribir yorug' paytda chiqadi. Oy esa qorong'ida yo'l ko'rsatadi».",
  "Afandi qo'shnisidan qozon olib, ichiga kichkina qozoncha solib qaytaribdi: «Qozoningiz tug'di». Keyingi safar qozonni qaytarmabdi: «Qozoningiz o'ldi». — «Qozon ham o'ladimi?» — «Tug'ishiga ishondingiz-ku, o'lishiga nega ishonmaysiz?»",
  "Afandi bozorda baqiribdi: «Kim menga eshagimni topib bersa, eshakni o'ziga tekin beraman!» — «Unda nega qidirasiz?» — «Topilganini bilish ham bir xursandchilik-da!»",
  "Afandi tunda hovlida nimadir qidirayotgan ekan. «Nima yo'qotdingiz?» — «Uzugimni uyda tushirib qo'ydim». — «Unda nega hovlida qidiryapsiz?» — «Uyda qorong'i, bu yer oydin-da».",
];

// Sudoku: son raqamidan kelib chiqib har kuni yangi, doim to'g'ri yechimli
function sudoku(seed) {
  let x = seed * 9301 + 49297;
  const rnd = () => (x = (x * 9301 + 49297) % 233280) / 233280;
  const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const digits = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const order = () => shuf([0, 1, 2]).flatMap(b => shuf([0, 1, 2]).map(r => b * 3 + r));
  const rows = order(), cols = order();
  const sol = rows.map(r => cols.map(c => digits[(r * 3 + Math.floor(r / 3) + c) % 9]));
  const holes = new Set();
  while (holes.size < 46) { const i = Math.floor(rnd() * 81); holes.add(i); holes.add(80 - i); }
  return `<div class="sudoku">${sol.flat().map((v, i) => holes.has(i)
    ? `<span class="blank"><em>${v}</em></span>` : `<span>${v}</span>`).join("")}</div>`;
}

// Oy fazasi (hisoblab topiladi) va kun uzunligi
function moonBox(d) {
  const syn = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14);
  const p = (((Date.now() - ref) / 864e5) % syn + syn) % syn / syn;
  const names = ["Yangi oy", "O'suvchi hilol", "Birinchi chorak", "O'suvchi oy", "To'lin oy", "Kamayuvchi oy", "Oxirgi chorak", "Kamayuvchi hilol"];
  const name = names[Math.round(p * 8) % 8];
  const lit = Math.round((1 - Math.cos(2 * Math.PI * p)) / 2 * 100);
  const rx = Math.abs(Math.cos(2 * Math.PI * p)) * 40;
  const wax = p < .5;
  const outer = wax ? 1 : 0, term = wax ? (p < .25 ? 0 : 1) : (p < .75 ? 0 : 1);
  const moon = `<svg class="moon" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="40" class="moon-dark"/>
    <path class="moon-lit" d="M50 10 A40 40 0 0 ${outer} 50 90 A${rx.toFixed(2)} 40 0 0 ${term} 50 10Z"/>
    <circle cx="50" cy="50" r="40" class="moon-rim"/></svg>`;
  let day = "";
  if (d?.sunrise?.[0]) {
    const m = t => { const [a, b] = t.slice(11, 16).split(":"); return +a * 60 + +b; };
    const len = m(d.sunset[0]) - m(d.sunrise[0]);
    day = `<table class="tbl">
      <tr><td>${icon("sun-horizon")} Chiqishi</td><td>${d.sunrise[0].slice(11)}</td></tr>
      <tr><td>${icon("moon")} Botishi</td><td>${d.sunset[0].slice(11)}</td></tr>
      <tr><td>${icon("hourglass-medium")} Kun</td><td>${Math.floor(len / 60)} soat ${len % 60} daq.</td></tr></table>`;
  }
  return `<div class="moon-wrap">${moon}<div><b>${name}</b><span>Yoritilgan: ${lit}%</span></div></div>${day}`;
}

function backPage(paper, briefs, n, weather, rates) {
  const side = n % 2 === 0 ? "left" : "right";
  const d = weather?.daily, w = weather?.current;
  const ccy = ["USD", "EUR", "RUB", "GBP", "CNY", "KZT", "TRY", "JPY", "KRW", "AED"];
  return `
    <div class="pg inner back ${side}">
      ${folio(paper, n, side, "Ma'lumotnoma")}
      <div class="section-head"><span>Ma'lumotnoma</span></div>
      <div class="back-grid">
        <div class="box">
          <div class="box-title">Ob-havo · Toshkent</div>
          ${w ? `
            <div class="weather-now">${WICON(w.weather_code)} <b>${deg(w.temperature_2m)}</b> ${WMO(w.weather_code)}</div>
            <div class="small">Shamol ${Math.round(w.wind_speed_10m)} km/soat · Namlik ${w.relative_humidity_2m}%</div>
            <table class="tbl">
              ${d.time.map((t, i) => `<tr><td>${i === 0 ? "Bugun" : i === 1 ? "Ertaga" : DAYS[new Date(t).getDay()]}</td><td>${WICON(d.weather_code[i])}</td><td>${deg(d.temperature_2m_max[i])} / ${deg(d.temperature_2m_min[i])}</td></tr>`).join("")}
            </table>
            <div class="small">Quyosh chiqishi ${d.sunrise[0].slice(11)} · botishi ${d.sunset[0].slice(11)}</div>`
          : `<div class="small">Ma'lumot olinmadi</div>`}
        </div>
        <div class="box">
          <div class="box-title">Valyuta kurslari</div>
          ${rates ? `
            <table class="tbl rates">
              ${ccy.filter(c => rates[c]).map(c => {
                const r = rates[c], diff = +r.Diff;
                return `<tr><td><b>${c}</b> ${r.Nominal !== "1" ? `<small>×${r.Nominal}</small>` : ""}</td><td>${(+r.Rate).toLocaleString("ru-RU")}</td><td class="${diff > 0 ? "up" : diff < 0 ? "down" : ""}">${diff > 0 ? "▲" : diff < 0 ? "▼" : "•"}${Math.abs(diff)}</td></tr>`;
              }).join("")}
            </table>
            <div class="small">O'zbekiston Markaziy banki, ${esc(rates.USD?.Date || "")}</div>`
          : `<div class="small">Ma'lumot olinmadi</div>`}
        </div>
      </div>
      ${briefs.length ? `
      <div class="box briefs">
        <div class="box-title">Bugun qisqacha</div>
        ${briefs.map(b => `<p class="brief" data-i="${reg(b)}"><b>${timeStr(b.date)}</b> ${esc(b.title)} <i>(${esc(b.source)})</i></p>`).join("")}
      </div>` : ""}
      <div class="leisure">
        <div class="box sudoku-box" title="Bosing — javobini ko'rish">
          <div class="box-title">${icon("grid-nine")} Sudoku</div>
          ${sudoku(issueNo(paper))}
          <div class="small">Har qator, ustun va 3×3 katakda 1–9 bir martadan. <b>Bosing — javob</b></div>
        </div>
        <div class="box afandi">
          <div class="box-title">${icon("smiley")} Afandi latifasi</div>
          <p>${esc(AFANDI[issueNo(paper) % AFANDI.length])}</p>
          <div class="afandi-hat" aria-hidden="true">${icon("person-simple")}${icon("horse")}</div>
        </div>
        <div class="box sky-box">
          <div class="box-title">${icon("moon-stars")} Osmon</div>
          ${moonBox(d)}
        </div>
      </div>
      <div class="back-proverb">${icon("quotes")} «${esc(PROVERBS[issueNo(paper) % PROVERBS.length])}» <small>— xalq maqoli</small></div>
      <div class="colophon">
        <div class="np-name small-name ${paper.font}">${esc(paper.name)}</div>
        <div>Muassis: Gazeta Do'koni. Gazeta ochiq yangilik lentalari asosida avtomatik teriladi.</div>
        <div>Manbalar: ${[...new Set(paper.feeds.map(k => F[k].name))].map(esc).join(", ")}. Har bir xabar asl manbaga havola qilingan.</div>
        <div>Bosishga topshirildi: ${timeStr(Date.now())} · Adadi: cheksiz · Buyurtma № ${issueNo(paper) * 7} · Keyingi son — 5 daqiqadan so'ng</div>
        <div class="colo-foot">
          <span class="qc-stamp" aria-hidden="true"><small>Bosishga</small>ruxsat etildi<small>Bosh muharrir ✓</small></span>
          ${barcode(paper)}
          <span class="colo-ink" aria-hidden="true">${icon("printer")}<small>Gazeta Do'koni<br>bosmaxonasi</small></span>
        </div>
      </div>
    </div>`;
}

// Maqolalarni sahifalarga taqsimlash
function buildPages(paper, items, compact, weather, rates) {
  ITEMS.length = 0;
  ISSUE = {
    count: items.length,
    sources: new Set(items.map(i => i.source)).size,
    usd: rates?.USD ? +rates.USD.Rate : null,
    temp: weather?.current ? weather.current.temperature_2m : null,
    wcode: weather?.current ? weather.current.weather_code : null,
  };
  const pool = [...items];
  const take = (pred = () => true) => { const i = pool.findIndex(pred); return i < 0 ? null : pool.splice(i, 1)[0]; };

  const front = { lead: take(i => i.img) || take() };
  front.side = compact ? null : take();
  front.row = compact ? [] : [take(), take()].filter(Boolean);
  front.quick = Array.from({ length: compact ? 0 : 4 }, () => take()).filter(Boolean);   // "Qisqa qatorda"
  front.breaking = items.find(i => i !== front.lead) || null;                           // "So'nggi daqiqa"
  const briefs = [];
  const backBriefCount = compact ? 4 : 6;

  // ichki sahifalar
  const perPage = compact ? 4 : 9;
  const innerLists = [];
  while (pool.length > backBriefCount + 1) {
    const lead = take(i => i.img) || take();
    const rest = Array.from({ length: perPage - 1 }, () => take()).filter(Boolean);
    innerLists.push([lead, ...rest]);
  }
  briefs.push(...pool.splice(0, backBriefCount));

  let total = 1 + innerLists.length + 1;
  const needAds = total % 2 === 1;
  if (needAds) total++;

  front.index = [
    ...innerLists.map((_, i) => [SECTIONS[i % SECTIONS.length], i + 2]),
    ...(needAds ? [["E'lonlar", innerLists.length + 2]] : []),
    ["Ma'lumotnoma", total]
  ].slice(0, compact ? 6 : 8);

  front.teasers = innerLists.slice(0, compact ? 2 : 3).map((l, i) => ({ it: l[0], p: i + 2, sec: SECTIONS[i % SECTIONS.length] }));
  const pages = [frontPage(paper, front, total, weather, rates)];
  innerLists.forEach((l, i) => pages.push(innerPage(paper, l, i + 2, compact)));
  if (needAds) pages.push(adsPage(paper, pages.length + 1));
  pages.push(backPage(paper, briefs, total, weather, rates));
  return pages;
}

// =============================================================
// GAZETA — kitob
// =============================================================
let book = null, bookPaper = null, turnNext = null, turnPrev = null, turnTo = null, curReal = null, repaintBlanks = null;
function destroyBook() {
  clearInterval(refreshTimer);
  if (book) { try { book.destroy(); } catch {} book = null; bookPaper = null; turnNext = turnPrev = turnTo = curReal = null; }
}
// Stol fonlari — "palitra" tugmasi bilan almashtiriladi
const BG_THEMES = [
  { id: "walnut", name: "Yong'oq stol" },
  { id: "cafe", name: "Kafe dasturxoni" },
  { id: "leather", name: "Qora charm" },
  { id: "marble", name: "Marmar" },
  { id: "newsprint", name: "Gazetalar devori" },
  { id: "night", name: "Tungi chiroq" },
];
const bgTheme = () => { const k = +localStorage.getItem("bg-theme"); return k >= 0 && k < BG_THEMES.length ? k : 0; };
const isCompact = () => window.innerWidth < 600;                          // telefon: kattaroq harflar, kamroq maqola
const isSingle = () => window.innerWidth / window.innerHeight < 1.15;     // tik ekran: bitta katta sahifa

async function renderPaper(paper, startPage = 0) {
  destroyBook();
  document.body.classList.add("reading");
  app.innerHTML = `
    <div class="reader" data-bg="${BG_THEMES[bgTheme()].id}">
      <nav class="fb-bar" aria-label="Gazeta boshqaruvi">
        <button class="fb-btn" id="to-shop" title="Do'konga qaytish">${icon("storefront")}</button>
        <button class="fb-btn wide-only" id="first" title="Birinchi sahifa">${icon("arrow-line-left")}</button>
        <button class="fb-btn" id="prev-bar" title="Oldingi sahifa">${icon("arrow-left")}</button>
        <input class="fb-page" id="page-ind" inputmode="numeric" aria-label="Sahifa raqami" value="…">
        <button class="fb-btn" id="next-bar" title="Keyingi sahifa">${icon("arrow-right")}</button>
        <button class="fb-btn wide-only" id="last" title="Oxirgi sahifa">${icon("arrow-line-right")}</button>
        <span class="fb-sep wide-only"></span>
        <button class="fb-btn" id="zoom-btn" title="Kattalashtirish">${icon("magnifying-glass-plus")}</button>
        <button class="fb-btn" id="toc-btn" title="Mundarija">${icon("list-bullets")}</button>
        <button class="fb-btn" id="play-btn" title="Avtomatik varaqlash">${icon("play")}</button>
        <button class="fb-btn" id="bg-btn" title="Fonni almashtirish">${icon("palette")}</button>
        <button class="fb-btn" id="print-btn" title="Chop etish yoki PDF saqlash (Ctrl+P)">${icon("printer")}</button>
        <button class="fb-btn" id="sound-btn" title="Varaq ovozi">${icon(soundOn ? "speaker-high" : "speaker-slash")}</button>
        <button class="fb-btn wide-only" id="full-btn" title="To'liq ekran">${icon("corners-out")}</button>
      </nav>
      <div class="fresh-bar" id="fresh-bar" hidden></div>
      <div class="book-stage" id="stage">
        <div class="status"><span class="spinner">${icon("newspaper")}</span><br>Bosmaxonadan yangi son olib kelinmoqda…</div>
      </div>
      <button class="side-arrow left" id="prev" aria-label="Oldingi sahifa">${icon("caret-left")}</button>
      <button class="side-arrow right" id="next" aria-label="Keyingi sahifa">${icon("caret-right")}</button>
      <div class="reader-foot">
        <span class="foot-name ${paper.font}">${esc(paper.name)}</span>
        <span class="hint">${icon("hand-grabbing")} Burchagidan ushlab varaqlang · maqolani bosib kattalashtiring</span>
        <span class="updated" id="updated"></span>
      </div>
      <aside class="toc" id="toc" hidden></aside>
    </div>
    <div class="lupa" id="lupa" hidden></div>`;
  window.scrollTo(0, 0);
  document.getElementById("to-shop").onclick = () => { location.hash = ""; };
  document.getElementById("bg-btn").onclick = () => {
    const k = (bgTheme() + 1) % BG_THEMES.length;
    localStorage.setItem("bg-theme", k);
    document.querySelector(".reader").dataset.bg = BG_THEMES[k].id;
    repaintBlanks?.();
    toast(`Fon: ${BG_THEMES[k].name}`);
  };
  document.getElementById("print-btn").onclick = () => printPaper();
  document.getElementById("sound-btn").onclick = e => {
    soundOn = !soundOn;
    localStorage.setItem("sound", soundOn ? "on" : "off");
    e.currentTarget.innerHTML = icon(soundOn ? "speaker-high" : "speaker-slash");
  };

  const stage = document.getElementById("stage");
  let items, weather, rates;
  try {
    [items, weather, rates] = await Promise.all([loadNews(paper), loadWeather(), loadRates()]);
  } catch {
    stage.innerHTML = `<div class="status">Afsus, bugungi sonni yuklab bo'lmadi.<br><br><button class="tool-btn" id="retry">Qayta urinish</button></div>`;
    document.getElementById("retry").onclick = () => renderPaper(paper, startPage);
    return;
  }
  if (!location.hash.startsWith("#/" + paper.id)) return;

  const compact = isCompact();
  const pages = buildPages(paper, items, compact, weather, rates);

  // Haqiqiy gazeta o'lchami: sahifa nisbati ~2:3 (tabloid gazeta), ekranni deyarli to'liq egallaydi.
  // Tik ekranda — bitta katta sahifa (gazetani qo'lda ushlagandek), yotiq ekranda — ikki sahifa yonma-yon.
  const RATIO = 0.66;                       // eni / bo'yi
  const single = isSingle();
  const availH = window.innerHeight - 46 - (compact ? 34 : 40);
  const availW = stage.clientWidth - (compact ? 0 : 90);   // chetdagi strelkalarga joy
  const baseW = Math.floor(single ? Math.min(availW, availH * RATIO) : Math.min(availW, availH * RATIO * 2));
  // Landshaftda muqova oldidan va orqa sahifadan keyin "stol" sahifasi qo'yamiz:
  // yolg'iz muqova varaqlanganda uning ostidan bo'sh stol ko'rinadi (avval oldingi sahifa ko'rinib qolardi)
  const OFF = single ? 0 : 1, N = pages.length;
  const blank = `<div class="page blank" data-density="soft" aria-hidden="true"><div class="blank-fill"></div></div>`;
  stage.innerHTML = `<div class="book-holder ${compact ? "compact-mode" : ""} ${single ? "single" : ""}" id="holder" style="width:${baseW}px"><div class="book" id="book">${OFF ? blank : ""}${pages.map((p, i) => `<div class="page" data-density="soft" data-n="${i}">${p}</div>`).join("")}${OFF ? blank : ""}</div></div>`;
  const toIdx = r => Math.max(0, Math.min(N - 1, r)) + OFF;
  const toReal = i => Math.max(0, Math.min(N - 1, i - OFF));

  book = new St.PageFlip(document.getElementById("book"), {
    width: 528, height: 800,
    size: "stretch",
    // StPageFlip blok eni < minWidth*2 bo'lsa bitta sahifali rejimga o'tadi —
    // tik ekranda kattalashtirilganda ham bitta sahifa qolishi uchun minWidth ni katta qo'yamiz
    minWidth: single ? Math.floor(baseW / 2) + 2 : 200,
    maxWidth: 2400, minHeight: 303, maxHeight: 3636,
    showCover: single,
    usePortrait: single,
    flippingTime: 1600,          // sekin va mayin, silliq varaqdek
    maxShadowOpacity: 0.55,
    drawShadow: true,
    showPageCorners: true,
    disableFlipByClick: true,    // bosganda varaqlamasin — maqolani ochadi
    mobileScrollSupport: false,
    swipeDistance: 20,
    startPage: toIdx(startPage)
  });
  book.loadFromHTML(document.querySelectorAll("#book .page"));
  bookPaper = paper;

  // Ustunlarga sig'magan (ko'rinmas 4-ustunga o'tgan) maqolalarni olib tashlaymiz —
  // bo'shagan joyni ob-havo, kurs, e'lon kabi qutichalar to'ldiradi
  const fitPage = p => {
    const c = p.querySelector(".inner-cols");
    if (!c || p.dataset.fit || !c.clientWidth) return;
    for (let guard = 0; guard < 20; guard++) {
      const cr = c.getBoundingClientRect();
      const over = [...c.querySelectorAll(":scope > .story")].filter(st => st.getBoundingClientRect().left - cr.left >= cr.width - 2);
      if (!over.length) break;
      const last = over[over.length - 1];
      if (last.previousElementSibling?.classList.contains("stars")) last.previousElementSibling.remove();
      last.remove();
    }
    p.dataset.fit = "1";
  };
  const fitVisible = () => document.querySelectorAll("#book .page").forEach(p => { if (p.style.display !== "none" && getComputedStyle(p).display !== "none") fitPage(p); });
  fitVisible(); setTimeout(fitVisible, 60); setTimeout(fitVisible, 400);
  document.fonts?.ready.then(() => { document.querySelectorAll("#book .page").forEach(p => delete p.dataset.fit); fitVisible(); });
  book.on("changeState", fitVisible);
  book.on("flip", fitVisible);

  // StPageFlip "showCover" rejimida 1-va oxirgi sahifani qattiq (karton muqova) qilib qo'yadi.
  // Gazeta muqovasi ham oddiy yupqa qog'oz — barcha sahifalarni yumshoq (egiluvchan) qilamiz.
  const softenPages = () => {
    try {
      const pc = book.getPageCollection();
      for (let i = 0; i < book.getPageCount(); i++) {
        const pg = pc.getPage(i);
        if (!pg.__soft) {
          pg.setDensity = function () { this.createdDensity = "soft"; this.nowDrawingDensity = "soft"; };
          pg.setDrawingDensity = function () { this.nowDrawingDensity = "soft"; };
          pg.__soft = true;
        }
        pg.setDensity();
      }
    } catch {}
  };
  softenPages();
  book.on("changeOrientation", softenPages);

  const stageEl = document.getElementById("stage");
  const ind = document.getElementById("page-ind");
  // Yopiq gazeta markazda turadi; ochilayotganda o'rtaga surilishi varaqlash BILAN BIR VAQTDA boshlanadi
  const lastSpread = () => Math.floor((book.getPageCount() - 1) / 2);
  const syncCover = i => {
    stageEl.classList.toggle("closed", !single && Math.floor(i / 2) === 0);
    stageEl.classList.toggle("closed-back", !single && Math.floor(i / 2) === lastSpread());
  };
  // Hozir ko'rinib turgan haqiqiy sahifalar (0 dan)
  const visibleReal = () => {
    const i = book.getCurrentPageIndex();
    if (single) return [toReal(i)];
    const s = Math.floor(i / 2) * 2;
    return [s, s + 1].map(x => x - OFF).filter(r => r >= 0 && r < N);
  };
  const updateInd = () => {
    const v = visibleReal();
    ind.value = v.length > 1 ? `${v[0] + 1}-${v[1] + 1}/${N}` : `${v[0] + 1}/${N}`;
  };
  // Varaqlash yo'nalishi: qaysi yarmidan ushlangani yoki qaysi tugma bosilgani
  let flipDir = 1;
  const bookEl = document.getElementById("book");
  const grab = e => {
    const p = e.touches ? e.touches[0] : e;
    const r = bookEl.getBoundingClientRect();
    flipDir = p.clientX < r.left + r.width / 2 ? -1 : 1;
  };
  bookEl.addEventListener("mousedown", grab, true);
  bookEl.addEventListener("touchstart", grab, { capture: true, passive: true });
  const predict = () => {
    const i = book.getCurrentPageIndex(), total = book.getPageCount();
    if (single) return Math.max(0, Math.min(total - 1, i + flipDir));
    return Math.max(0, Math.min(lastSpread(), Math.floor(i / 2) + flipDir)) * 2;
  };
  syncCover(book.getCurrentPageIndex());
  updateInd();
  book.on("flip", e => {
    updateInd();
    syncCover(e.data);
    history.replaceState(null, "", `#/${paper.id}/${visibleReal()[0] + 1}`);
  });
  // "Stol" sahifalari orqa fonning aynan o'sha bo'lagini ko'rsatadi — ko'rinmas bo'ladi
  const readerEl = document.querySelector(".reader");
  const paintBlanks = () => {
    const blanks = document.querySelectorAll("#book .blank-fill");
    if (!blanks.length || !readerEl) return;
    const cs = getComputedStyle(readerEl), rr = readerEl.getBoundingClientRect();
    const z = parseFloat(document.getElementById("holder")?.style.zoom) || 1;
    const sizes = cs.backgroundSize.split(/,\s*/).map(t => t.split(/\s+/).map((v, k) =>
      v.endsWith("%") ? (parseFloat(v) / 100 * (k ? rr.height : rr.width)) / z + "px" : v.endsWith("px") ? parseFloat(v) / z + "px" : v).join(" ")).join(", ");
    blanks.forEach(b => {
      const br = b.getBoundingClientRect();
      const x = (rr.left - br.left) / z, y = (rr.top - br.top) / z;
      b.style.backgroundImage = cs.backgroundImage;
      b.style.backgroundColor = cs.backgroundColor;
      b.style.backgroundRepeat = cs.backgroundRepeat;
      b.style.backgroundSize = sizes;
      b.style.backgroundPosition = sizes.split(", ").map(() => `${x}px ${y}px`).join(", ");
    });
  };
  let flipState = "read", paintUntil = 0;
  // Tinch holatda "stol" sahifasi shaffof (fon o'zi ko'rinadi, chok bo'lmaydi);
  // varaq qimirlaganda esa har kadrda aniq joyiga moslab bo'yaladi
  const paintLoop = () => {
    const active = book && (flipState !== "read" || performance.now() < paintUntil);
    if (active) paintBlanks();
    document.getElementById("book")?.classList.toggle("moving", !!active && flipState !== "read");
    if (active) requestAnimationFrame(paintLoop);
    else paintLoop.on = false;
  };
  const kickPaint = () => { paintUntil = performance.now() + 1900; if (!paintLoop.on) { paintLoop.on = true; requestAnimationFrame(paintLoop); } };
  repaintBlanks = kickPaint;
  kickPaint();
  book.on("changeState", e => { flipState = e.data; kickPaint(); });
  book.on("changeState", e => {
    // gazeta faqat varaq rostdan ag'darila boshlaganda suriladi (burchakni ushlab turganda emas)
    if (e.data === "flipping") { rustleOnce(); syncCover(predict()); }
    if (e.data === "user_fold") rustleOnce();
    if (e.data === "read") syncCover(book.getCurrentPageIndex()); // varaq qaytarib qo'yilsa
  });
  const $ = id => document.getElementById(id);
  const goNext = () => { flipDir = 1; syncCover(predict()); book.flipNext("top"); };
  const goPrev = () => { flipDir = -1; syncCover(predict()); book.flipPrev("top"); };
  // n — haqiqiy sahifa (0 dan)
  const goTo = r => {
    const n = toIdx(r);
    if (visibleReal().includes(Math.max(0, Math.min(N - 1, r)))) return;
    flipDir = n > book.getCurrentPageIndex() ? 1 : -1; syncCover(n); book.flip(n, "top");
  };
  turnNext = goNext; turnPrev = goPrev; turnTo = goTo; curReal = () => visibleReal()[0];
  $("prev").onclick = $("prev-bar").onclick = goPrev;
  $("next").onclick = $("next-bar").onclick = goNext;
  $("first").onclick = () => goTo(0);
  $("last").onclick = () => goTo(N - 1);

  // Sahifa raqamini yozib o'tish
  ind.onfocus = () => ind.select();
  ind.onkeydown = e => { if (e.key === "Enter") ind.blur(); e.stopPropagation(); };
  ind.onchange = ind.onblur = () => {
    const n = parseInt(ind.value, 10);
    if (n >= 1 && n <= N && !visibleReal().includes(n - 1)) goTo(n - 1);
    else updateInd();
  };

  // Mundarija
  const toc = $("toc");
  toc.innerHTML = `<div class="toc-head">Mundarija <button class="fb-btn" id="toc-close" aria-label="Yopish">${icon("x")}</button></div>` +
    [...document.querySelectorAll("#book .page:not(.blank)")].map((pg, i) => {
      const title = pg.querySelector(".banner")?.textContent || pg.querySelector(".section-head span")?.textContent || "";
      const sec = i === 0 ? "Muqova" : pg.querySelector(".section-head span")?.textContent || "";
      return `<button class="toc-row" data-p="${i}"><b>${i + 1}</b><span><small>${esc(sec)}</small>${esc(trim(title, 80))}</span></button>`;
    }).join("");
  $("toc-btn").onclick = () => { toc.hidden = !toc.hidden; };
  toc.onclick = e => {
    if (e.target.closest("#toc-close")) { toc.hidden = true; return; }
    const row = e.target.closest("[data-p]");
    if (row) { goTo(+row.dataset.p); toc.hidden = true; }
  };

  // Avtomatik varaqlash
  let playT = null;
  const stopPlay = () => { clearInterval(playT); playT = null; $("play-btn").innerHTML = icon("play"); };
  $("play-btn").onclick = () => {
    if (playT) return stopPlay();
    $("play-btn").innerHTML = icon("pause");
    playT = setInterval(() => {
      if (!book || bookPaper !== paper) return stopPlay();
      if (visibleReal().includes(N - 1)) goTo(0);
      else goNext();
    }, 6000);
  };

  // Kattalashtirish (gazetani yuzga yaqinlashtirgandek)
  let zoom = 1;
  $("stage").addEventListener("scroll", () => repaintBlanks?.(), { passive: true });
  $("zoom-btn").onclick = () => {
    setTimeout(() => repaintBlanks?.(), 0);
    zoom = zoom === 1 ? 1.6 : zoom === 1.6 ? 2.2 : 1;
    const holder = $("holder"), st = $("stage");
    st.classList.toggle("zoomed", zoom > 1);
    holder.style.zoom = zoom; // CSS zoom — kitob o'lchami o'zgarmaydi, varaqlash ishlayveradi
    $("zoom-btn").innerHTML = icon(zoom === 2.2 ? "magnifying-glass-minus" : "magnifying-glass-plus");
    $("zoom-btn").title = zoom > 1 ? `Kattalik ×${zoom}` : "Kattalashtirish";
    // ko'rinib turgan sahifani markazga suramiz (yopiq muqovada — o'ng, orqa muqovada — chap yarmi)
    const maxX = st.scrollWidth - st.clientWidth;
    st.scrollLeft = st.classList.contains("closed") ? maxX : st.classList.contains("closed-back") ? 0 : maxX / 2;
    st.scrollTop = 0;
  };

  // To'liq ekran
  $("full-btn").onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().then(() => setTimeout(() => renderPaper(paper, curReal?.() || 0), 300));
  };

  // Yangi xabarlar chiqqanini kuzatamiz — o'qishni buzmasdan "yangi son" taklif qilamiz
  const known = new Set(items.map(i => i.title));
  document.getElementById("updated").textContent = `Yangilandi ${timeStr(Date.now())}`;
  clearInterval(refreshTimer);
  refreshTimer = setInterval(async () => {
    if (bookPaper !== paper) return;
    paper.feeds.forEach(forgetFeed);
    try {
      const fresh = await loadNews(paper);
      if (bookPaper !== paper) return;
      document.getElementById("updated").textContent = `Tekshirildi ${timeStr(Date.now())}`;
      const news = fresh.filter(i => !known.has(i.title));
      if (!news.length) return;
      const bar = document.getElementById("fresh-bar");
      bar.innerHTML = `${icon("bell-ringing")} <b>${news.length} ta yangi xabar!</b> <span>${esc(trim(news[0].title, 70))}</span> <button class="tool-btn" id="fresh-btn">${icon("arrow-clockwise")} Yangi sonni olish</button>`;
      bar.hidden = false;
      document.getElementById("fresh-btn").onclick = () => renderPaper(paper, 0);
    } catch {}
  }, READER_REFRESH_MS);

  // Maqolani "lupa" bilan o'qish
  document.getElementById("book").addEventListener("click", e => {
    const g = e.target.closest("[data-goto]");
    if (g) { goTo(+g.dataset.goto); return; }
    const sb = e.target.closest(".sudoku-box");
    if (sb) { sb.classList.toggle("solved"); return; }
    const el = e.target.closest("[data-i]");
    if (el) openLupa(ITEMS[+el.dataset.i]);
  });
}
let rustleLock = false;
function rustleOnce() {
  if (rustleLock) return;
  rustleLock = true; rustle(1.1);
  setTimeout(() => (rustleLock = false), 900);
}

function openLupa(it) {
  if (!it) return;
  const l = document.getElementById("lupa");
  l.innerHTML = `
    <div class="lupa-sheet" role="dialog" aria-modal="true" aria-label="${esc(it.title)}">
      <button class="lupa-close" aria-label="Yopish">${icon("x")}</button>
      <div class="over-line">${esc(it.source)} · ${fmtDate(new Date(it.date || Date.now()))}, soat ${timeStr(it.date)}</div>
      <h2 class="lupa-title">${esc(it.title)}</h2>
      ${photo(it, "big")}
      ${it.text ? `<p class="body-text dropcap">${dateline(it)}${esc(it.text)}</p>` : ""}
      ${it.link ? `<a class="lupa-link" href="${esc(it.link)}" target="_blank" rel="noopener">To'liq maqolani ${esc(it.source)} saytida o'qish ►</a>` : ""}
    </div>`;
  l.hidden = false;
  const close = () => { l.hidden = true; l.innerHTML = ""; };
  l.querySelector(".lupa-close").onclick = close;
  l.onclick = e => { if (e.target === l) close(); };
}

// =============================================================
// Yo'naltirish va boshqaruv
// =============================================================
function route() {
  const [id, page] = location.hash.replace(/^#\/?/, "").split("/");
  const paper = PAPERS.find(p => p.id === id);
  if (!paper) return renderKiosk();
  const n = Math.max(0, (parseInt(page, 10) || 1) - 1);
  if (book && bookPaper === paper) { turnTo?.(n); return; }
  renderPaper(paper, n);
}

// ---- Chop etish: varaqlash effektisiz, har sahifa alohida A4 varaqda ----
function buildPrintRoot() {
  document.getElementById("print-root")?.remove();
  const pages = [...document.querySelectorAll("#book .page:not(.blank)")].sort((a, b) => a.dataset.n - b.dataset.n);
  if (!pages.length) return null;
  const root = document.createElement("div");
  root.id = "print-root";
  if (document.getElementById("holder")?.classList.contains("compact-mode")) root.className = "compact-mode";
  root.innerHTML = pages.map(p => `<div class="print-sheet">${p.innerHTML}</div>`).join("");
  root.querySelectorAll(".solved").forEach(el => el.classList.remove("solved"));   // Sudoku bo'sh chiqadi
  root.querySelectorAll("img").forEach(img => { img.loading = "eager"; });
  document.body.appendChild(root);
  return root;
}
async function printPaper() {
  const root = buildPrintRoot();
  if (!root) return;
  toast("Chop etishga tayyorlanmoqda…");
  // rasmlar yuklanib bo'lishini kutamiz (ko'pi bilan 4 soniya)
  await Promise.race([
    Promise.all([...root.querySelectorAll("img")].map(img => img.decode().catch(() => {}))),
    new Promise(r => setTimeout(r, 4000)),
  ]);
  printing = true;
  window.print();
}
let printing = false;
// Brauzer menyusidan yoki Ctrl+P orqali chop etilganda ham ishlaydi
window.addEventListener("beforeprint", () => { if (!printing && book) buildPrintRoot(); });
window.addEventListener("afterprint", () => { printing = false; document.getElementById("print-root")?.remove(); });

document.addEventListener("keydown", e => {
  if (book && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") { e.preventDefault(); printPaper(); return; }
  const l = document.getElementById("lupa");
  if (e.key === "Escape" && l && !l.hidden) { l.hidden = true; return; }
  if (!book) return;
  if (e.key === "ArrowRight") turnNext?.();
  if (e.key === "ArrowLeft") turnPrev?.();
});

// Ekran o'lchami o'zgarsa (telefon burilsa) — gazetani qayta teramiz
// Ekran o'lchami o'zgarsa — gazetani yangi o'lchamga qayta teramiz
let lastSize = `${window.innerWidth}x${window.innerHeight}`, resizeT;
window.addEventListener("resize", () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => {
    const size = `${window.innerWidth}x${window.innerHeight}`;
    if (book && bookPaper && size !== lastSize && !document.getElementById("stage")?.classList.contains("zoomed")) {
      renderPaper(bookPaper, curReal?.() || 0);
    }
    lastSize = size;
  }, 350);
});

// Yuklanmagan rasmlarni yashiramiz
document.addEventListener("error", e => {
  if (e.target.tagName === "IMG") (e.target.closest("figure") || e.target).hidden = true;
}, true);

// Sahifaga qaytilganda darhol yangilash
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  if (!book && app.querySelector(".kiosk")) refreshKiosk();
});


// =============================================================
// MUALLIF BILAN ALOQA
// =============================================================
const AUTHOR = {
  telegram: "x3_stone",
  email: "pb8074485@gmail.com",
  phone: "+998932838133",
  phoneText: "+998 93 283 81 33",
};
const CONTACTS = [
  { icon: "telegram-logo", label: "Telegram", value: "@" + AUTHOR.telegram, href: `https://t.me/${AUTHOR.telegram}`, cls: "tg" },
  { icon: "envelope-simple", label: "Gmail", value: AUTHOR.email, href: `mailto:${AUTHOR.email}?subject=${encodeURIComponent("Gazeta Do'koni")}`, cls: "mail" },
  { icon: "phone-call", label: "Telefon", value: AUTHOR.phoneText, href: `tel:${AUTHOR.phone}`, cls: "tel" },
];

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 2800);
}

function renderContacts() {
  document.querySelectorAll("[data-contact-links]").forEach(box => {
    box.innerHTML = CONTACTS.map(c => `
      <div class="contact-row ${c.cls}">
        <a class="contact-link" href="${c.href}" target="_blank" rel="noopener">
          <span class="contact-ic"><i class="ph-fill ph-${c.icon}"></i></span>
          <span class="contact-txt"><small>${c.label}</small><b>${esc(c.value)}</b></span>
        </a>
        <button class="copy-btn" data-copy="${esc(c.value)}" title="Nusxalash" aria-label="${c.label}ni nusxalash"><i class="ph-bold ph-copy"></i></button>
      </div>`).join("");
  });
  document.querySelectorAll("[data-contact-form]").forEach(box => {
    box.innerHTML = `
      <form class="contact-form">
        <input name="name" required maxlength="60" placeholder="Ismingiz" autocomplete="name">
        <textarea name="msg" required maxlength="1500" rows="3" placeholder="Xabaringiz — taklif, savol yoki hamkorlik…"></textarea>
        <div class="send-row">
          <button type="submit" class="send-btn tg" data-via="tg"><i class="ph-fill ph-telegram-logo"></i> Telegramda yuborish</button>
          <button type="submit" class="send-btn mail" data-via="mail"><i class="ph-fill ph-envelope-simple"></i> Gmailga yuborish</button>
        </div>
        <p class="form-note"><i class="ph-bold ph-info"></i> Telegram tanlansa, xabar nusxalanadi va muallif chati ochiladi — joylab yuboring.</p>
      </form>`;
  });
}

document.addEventListener("click", async e => {
  const cp = e.target.closest(".copy-btn");
  if (cp) {
    try { await navigator.clipboard.writeText(cp.dataset.copy); toast("Nusxalandi: " + cp.dataset.copy); }
    catch { toast(cp.dataset.copy); }
    return;
  }
  if (e.target.closest("#contact-fab")) { document.getElementById("contact-modal").hidden = false; return; }
  if (e.target.closest("#contact-close") || e.target.id === "contact-modal") document.getElementById("contact-modal").hidden = true;
});

document.addEventListener("submit", async e => {
  const f = e.target.closest(".contact-form");
  if (!f) return;
  e.preventDefault();
  const via = e.submitter?.dataset.via || "tg";
  const name = f.elements.name.value.trim(), msg = f.elements.msg.value.trim();
  const text = `Gazeta Do'koni saytidan xabar\nIsm: ${name}\n\n${msg}`;
  if (via === "mail") {
    location.href = `mailto:${AUTHOR.email}?subject=${encodeURIComponent("Gazeta Do'koni — " + name)}&body=${encodeURIComponent(text)}`;
    toast("Pochta dasturi ochilmoqda…");
  } else {
    try { await navigator.clipboard.writeText(text); } catch {}
    window.open(`https://t.me/${AUTHOR.telegram}`, "_blank", "noopener");
    toast("Xabar nusxalandi — Telegram chatiga joylab yuboring");
  }
  f.reset();
});
document.addEventListener("keydown", e => {
  const m = document.getElementById("contact-modal");
  if (e.key === "Escape" && m && !m.hidden) m.hidden = true;
});
document.getElementById("year").textContent = new Date().getFullYear();
renderContacts();

window.addEventListener("hashchange", route);
route();
