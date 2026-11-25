import { FOOD_FREE, FOOD_STALLS } from "../data/food";
import { PLACES, SANCTUARIES } from "../data/places";
import { MUTTS, STAY_AREAS, STAY_POINTS } from "../data/stay";
import { mapsSearchUrl } from "../utils/maps";

// Every pin on the map. ll values are APPROXIMATE. Each popup also links to Google Maps by NAME for exact directions.

export const TRANSPORT_POINTS = [
  { id: "x-station", name: "Tirupati Railway Station", ll: [13.6286, 79.4192], query: "Tirupati Railway Station", sub: "Nearest main station. TTD's Vishnu Nivasam is opposite." },
  { id: "x-busstation", name: "Tirupati Bus Station (APSRTC)", ll: [13.6296, 79.4181], query: "Tirupati Bus Station APSRTC", sub: "Buses to Tirumala leave from here. Srinivasam is opposite." },
  { id: "x-alipiri", name: "Alipiri (start of the Alipiri footpath)", ll: [13.6528, 79.413], query: "Alipiri Tirupati", sub: "About 3,550 steps to Tirumala. Free TTD buses run here." },
  { id: "x-airport", name: "Tirupati Airport (Renigunta)", ll: [13.6325, 79.5433], query: "Tirupati Airport Renigunta", sub: "About 40 to 45 km from Tirumala." },
  { id: "x-renigunta", name: "Renigunta Junction", ll: [13.634, 79.5085], query: "Renigunta Junction railway station", sub: "A large railway junction before Tirupati." },
  { id: "x-tirumala-bus", name: "Tirumala Bus Station", ll: [13.683, 79.351], query: "Tirumala Bus Station", sub: "Where buses from Tirupati arrive on the hill." },
];

const KIND_BY_CAT = { temple: "temple", nature: "nature", waterfall: "nature", museum: "museum", fort: "museum", wildlife: "nature", viewpoint: "nature" };
const EMOJI_BY_CAT = { temple: "🛕", nature: "🌳", waterfall: "💧", museum: "🏛️", fort: "🏰", wildlife: "🦌", viewpoint: "⛰️" };

const maps = (q) => ({ text: "Open in Maps", href: mapsSearchUrl(q), external: true });

/** group = filter chip id on the map page */
export function allPins() {
  const pins = [];
  PLACES.filter((p) => p.ll).forEach((p) => pins.push({ id: p.id, group: "places", name: p.name, ll: p.ll, kind: KIND_BY_CAT[p.cat] || "other", emoji: EMOJI_BY_CAT[p.cat], sub: `${p.timings}. Entry: ${p.entry}`, links: [{ text: "Details", href: `#/places?hl=${p.id}` }, maps(p.query)] }));
  SANCTUARIES.filter((s) => s.ll).forEach((s) => pins.push({ id: s.id, group: "nature", name: s.name, ll: s.ll, kind: "nature", emoji: "🦌", sub: s.text, links: [{ text: "Details", href: "#/nature" }, maps(s.query)] }));
  STAY_POINTS.forEach((s) => pins.push({ id: s.id, group: "stay", name: s.name, ll: s.ll, kind: "stay", emoji: "🛏️", sub: s.text, links: [{ text: "Stay page", href: `#/stay?hl=${s.id}` }, maps(s.query)] }));
  STAY_AREAS.forEach((s) => pins.push({ id: s.id, group: "stay", name: s.name, ll: s.ll, kind: "stay", emoji: "🏘️", sub: s.text, links: [{ text: "Stay page", href: "#/stay" }, maps(s.name + " Tirumala")] }));
  MUTTS.forEach((m) => pins.push({ id: m.id, group: "stay", name: m.name, ll: m.ll, kind: "stay", emoji: "🛕", sub: m.text, links: [{ text: "Stay page", href: `#/stay?hl=${m.id}` }, maps(m.query)] }));
  [...FOOD_FREE, ...FOOD_STALLS].filter((f) => f.ll).forEach((f) => pins.push({ id: f.id, group: "food", name: f.name, ll: f.ll, kind: "food", emoji: f.icon, sub: f.text, links: [{ text: "Food page", href: "#/food" }, maps(f.query)] }));
  TRANSPORT_POINTS.forEach((t) => pins.push({ id: t.id, group: "transport", name: t.name, ll: t.ll, kind: "transport", emoji: "🚌", sub: t.sub, links: [{ text: "Getting there", href: "#/travel" }, maps(t.query)] }));
  return pins;
}

export const MAP_GROUPS = [
  { id: "places", label: "Places to visit", icon: "📍" },
  { id: "stay", label: "Stay and mutts", icon: "🛏️" },
  { id: "food", label: "Food", icon: "🍛" },
  { id: "nature", label: "Sanctuaries", icon: "🦌" },
  { id: "transport", label: "Transport", icon: "🚌" },
];
