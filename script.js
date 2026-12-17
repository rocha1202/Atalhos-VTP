// Lógica da página. Os atalhos estão em shortcuts.js.
const CATEGORY_ICONS = {
  "Excel": "📈", "SharePoint": "☁️", "Power BI": "📊", "Portais Forn.": "🌐",
  "Configuradores": "🛠️", "Sites Forn. Vidro": "🪟", "Forn. Consum. Vidro": "🧰",
  "Forn. Consum. Escritório": "🖇️", "Comunicação": "📣", "Energia": "⚡",
  "Ambiente": "🌿", "Forn. Equip.": "⚙️", "Forn. Serviços": "🚚",
  "Fin/RH": "💼", "S.O.S.": "🆘"
};
const FAV_ICON = "⭐";
const FAV_LABEL = "Favoritos";

const $ = id => document.getElementById(id);
const grid = $("shortcuts"), filtersEl = $("filters"), search = $("search"), empty = $("empty");

// ---------- utilitários ----------
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-PT");
const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const isInternal = url => /^https?:\/\/(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(url);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento */ } }
};

const items = SHORTCUTS.map(s => ({ ...s, internal: isInternal(s.url), key: s.url, haystack: norm(`${s.name} ${s.category}`) }));
const categories = [...new Set(items.map(s => s.category))];
let favorites = new Set(store.get("vitropor-favs", []));
let active = new Set();

// Filtros guardados no endereço (#excel,power-bi)
function readHash() {
  const wanted = location.hash.slice(1).split(",").filter(Boolean);
  active = new Set(categories.filter(c => wanted.includes(slug(c))));
}
function writeHash() {
  const h = [...active].map(slug).join(",");
  history.replaceState(null, "", h ? `#${h}` : location.pathname + location.search);
}

// ---------- filtros ----------
function renderFilters() {
  filtersEl.replaceChildren();
  ["Todos", ...categories].forEach(cat => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "filter";
    b.setAttribute("aria-pressed", String(cat === "Todos" ? active.size === 0 : active.has(cat)));
    const ic = document.createElement("span");
    ic.className = "filter-icon";
    ic.setAttribute("aria-hidden", "true");
    ic.textContent = CATEGORY_ICONS[cat] || "🗂️";
    const lb = document.createElement("span");
    lb.textContent = cat;
    b.append(ic, lb);
    b.addEventListener("click", () => {
      if (cat === "Todos") active.clear();
      else if (active.has(cat)) active.delete(cat);
      else active.add(cat);
      writeHash();
      renderFilters();
      renderShortcuts();
    });
    filtersEl.append(b);
  });
}

// ---------- cartões ----------
function card(s) {
  const wrap = document.createElement("div");
  wrap.className = "shortcut";

  const link = document.createElement("a");
  link.className = "shortcut-link";
  link.href = s.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  const icon = document.createElement("span");
  icon.className = "icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = CATEGORY_ICONS[s.category] || "🔗";

  const text = document.createElement("span");
  text.className = "shortcut-text";
  const name = document.createElement("span");
  name.className = "shortcut-name";
  name.textContent = s.name;
  const sub = document.createElement("span");
  sub.className = "shortcut-sub";
  sub.textContent = s.category;
  text.append(name, sub);
  link.append(icon, text);

  if (s.internal) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = "Rede interna";
    badge.title = "Só funciona dentro da rede da empresa";
    link.append(badge);
  }

  const fav = document.createElement("button");
  const on = favorites.has(s.key);
  fav.type = "button";
  fav.className = "fav";
  fav.setAttribute("aria-pressed", String(on));
  fav.setAttribute("aria-label", `${on ? "Remover dos" : "Adicionar aos"} favoritos: ${s.name}`);
  fav.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1.100 5.800L12 16.800 6.700 19.600l1.100-5.800L3.500 9.700l5.900-.8z"/></svg>';
  fav.addEventListener("click", () => {
    favorites.has(s.key) ? favorites.delete(s.key) : favorites.add(s.key);
    store.set("vitropor-favs", [...favorites]);
    renderShortcuts();
  });

  wrap.append(link, fav);
  return wrap;
}

function section(title, icon, list, extraClass = "") {
  const sec = document.createElement("section");
  sec.className = `shortcut-section ${extraClass}`.trim();
  const h = document.createElement("h2");
  h.className = "section-heading";
  const ic = document.createElement("span");
  ic.className = "section-icon";
  ic.setAttribute("aria-hidden", "true");
  ic.textContent = icon;
  const t = document.createElement("span");
  t.textContent = title;
  const n = document.createElement("span");
  n.className = "section-count";
  n.textContent = `${list.length} ${list.length === 1 ? "atalho" : "atalhos"}`;
  h.append(ic, t, n);
  const cards = document.createElement("div");
  cards.className = "shortcut-grid";
  list.forEach(s => cards.append(card(s)));
  sec.append(h, cards);
  return sec;
}

let visible = [];
function renderShortcuts() {
  const q = norm(search.value.trim());
  visible = items.filter(s =>
    (active.size === 0 || active.has(s.category)) && s.haystack.includes(q));

  grid.replaceChildren();

  const favs = visible.filter(s => favorites.has(s.key));
  if (favs.length) grid.append(section(FAV_LABEL, FAV_ICON, favs, "favorites"));

  const groups = new Map();
  visible.forEach(s => {
    if (!groups.has(s.category)) groups.set(s.category, []);
    groups.get(s.category).push(s);
  });
  groups.forEach((list, cat) => grid.append(section(cat, CATEGORY_ICONS[cat] || "🔗", list)));

  empty.hidden = visible.length > 0;
}

// ---------- tema ----------
$("theme").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("vitropor-theme", next); } catch { /* ignorar */ }
});

// ---------- teclado ----------
document.addEventListener("keydown", e => {
  const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
  if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) {
    e.preventDefault();
    search.focus();
    search.select();
  }
});
search.addEventListener("keydown", e => {
  if (e.key === "Enter" && visible.length && search.value.trim()) {
    window.open(visible[0].url, "_blank", "noopener,noreferrer");
  } else if (e.key === "Escape") {
    search.value = "";
    renderShortcuts();
    search.blur();
  }
});

search.addEventListener("input", renderShortcuts);
window.addEventListener("hashchange", () => { readHash(); renderFilters(); renderShortcuts(); });

readHash();
renderFilters();
renderShortcuts();
