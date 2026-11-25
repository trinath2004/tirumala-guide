import { DARSHAN_TYPES } from "../data/darshan";
import { FAQ } from "../data/essentials";
import { FESTIVALS } from "../data/festivals";
import { FOOD_FREE, FOOD_PRASADAM, FOOD_STALLS, FOOD_TIRUPATI } from "../data/food";
import { PLACES, SANCTUARIES } from "../data/places";
import { SEVAS_DAILY, SEVAS_WEEKLY } from "../data/sevas";
import { MUTTS, STAY_POINTS, TIRUPATI_HOTELS, TTD_ACCOMMODATION } from "../data/stay";
import { TE_ALIASES } from "../i18n/translations";

// One searchable list across the whole guide.
const TYPE_WEIGHT = { place: 5, darshan: 4.5, seva: 4, stay: 4, mutt: 3.5, hotel: 3.5, food: 3, festival: 3, sanctuary: 3, page: 2.5, faq: 1.5 };
export const TYPE_LABEL = { place: "Place", darshan: "Darshan", seva: "Seva", stay: "Stay", mutt: "Mutt", hotel: "Hotel", food: "Food", festival: "Special day", sanctuary: "Sanctuary", page: "Page", faq: "FAQ" };

const PAGES = [
  ["Today: pilgrims, waiting times, rooms full and vacant", "/today"],
  ["Darshan types, timings and ticket prices", "/darshan"], ["Sevas and their prices", "/sevas"], ["Special days and festivals", "/festivals"],
  ["Getting to Tirumala: air, rail, road, footpaths", "/travel"], ["Stay: TTD rooms, availability, mutts, hotels", "/stay"], ["Food and Annaprasadam", "/food"],
  ["Places to visit", "/places"], ["Sanctuaries and nature", "/nature"], ["Map of Tirumala and Tirupati", "/map"], ["Temple history and legends", "/temple"],
  ["Plan your visit and my saved list", "/plan"], ["Essentials, helplines and FAQ", "/essentials"],
];

let cache = null;
export function getIndex() {
  if (cache) return cache;
  const out = [];
  const add = (e) => out.push({ ...e, hay: `${e.label} ${e.sub} ${e.extra || ""}`.toLowerCase() });
  PLACES.forEach((p) => add({ type: "place", label: p.name, sub: `${p.text} ${p.timings}`, emoji: "📍", to: `/places?hl=${p.id}`, extra: `${p.cat} ${p.zone}` }));
  SANCTUARIES.forEach((s) => add({ type: "sanctuary", label: s.name, sub: s.text, emoji: "🦌", to: "/nature" }));
  DARSHAN_TYPES.forEach((d) => add({ type: "darshan", label: d.name, sub: `${d.cost}. ${d.how}`, emoji: "🙏", to: `/darshan?hl=${d.id}` }));
  [...SEVAS_DAILY, ...SEVAS_WEEKLY].forEach((s) => add({ type: "seva", label: s.name, sub: `${s.day}. ${s.price}. ${s.note}`, emoji: "🪔", to: "/sevas" }));
  TTD_ACCOMMODATION.forEach((a) => add({ type: "stay", label: a.type, sub: `${a.price}. ${a.text}`, emoji: "🛏️", to: "/stay" }));
  STAY_POINTS.forEach((a) => add({ type: "stay", label: a.name, sub: a.text, emoji: "🏨", to: `/stay?hl=${a.id}` }));
  MUTTS.forEach((m) => add({ type: "mutt", label: m.name, sub: m.text, emoji: "🛕", to: `/stay?hl=${m.id}`, extra: `mutt matham muttam ${m.aka || ""}` }));
  TIRUPATI_HOTELS.forEach((h) => add({ type: "hotel", label: h.name, sub: `${h.tier}. ${h.text}`, emoji: "🏩", to: `/stay?hl=${h.id}` }));
  [...FOOD_FREE, ...FOOD_PRASADAM, ...FOOD_STALLS, ...FOOD_TIRUPATI].forEach((f) => add({ type: "food", label: f.name, sub: f.text, emoji: f.icon, to: "/food" }));
  FESTIVALS.forEach((f) => add({ type: "festival", label: f.name, sub: f.text, emoji: f.emoji, to: "/festivals" }));
  PAGES.forEach(([label, to]) => add({ type: "page", label, sub: "", emoji: "📄", to }));
  FAQ.forEach((f) => add({ type: "faq", label: f.q, sub: f.a, emoji: "❓", to: "/essentials" }));
  cache = out;
  return out;
}

/** Lower-cases the query and adds English words for Telugu words in it. */
export function expandQuery(q) {
  let text = String(q || "").toLowerCase().trim();
  const extra = [];
  for (const [te, en] of Object.entries(TE_ALIASES)) if (text.includes(te)) extra.push(en);
  if (extra.length) text = `${text} ${extra.join(" ")}`;
  return text;
}

export function search(q, limit = 30) {
  const tokens = expandQuery(q).split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  const index = getIndex();
  const usable = tokens.filter((t) => /[a-z0-9]/.test(t) || index.some((e) => e.hay.includes(t)));
  if (!usable.length) return [];
  const scored = [];
  for (const e of index) {
    let score = 0;
    let ok = true;
    for (const t of usable) {
      if (!e.hay.includes(t)) { ok = false; break; }
      const label = e.label.toLowerCase();
      score += label.startsWith(t) ? 4 : label.includes(t) ? 3 : 1;
    }
    if (ok) scored.push([e, score + TYPE_WEIGHT[e.type]]);
  }
  return scored.sort((a, b) => b[1] - a[1]).slice(0, limit).map(([e]) => e);
}
