// Core facts, official links and helplines.
// Everything in this app is an INFORMATION guide. Nothing here books or sells anything.
// `check: true` means the value changes often (prices, timings, rules): always confirm with TTD before travelling.

export const SITE = {
  name: "Tirumala Guide",
  tagline: "Temple, darshan, stay, food and places to visit on the Seven Hills",
  // The guide's reference date for "as published" facts. Update it when you review the data.
  reviewed: "November 2026",
};

export const QUICK_FACTS = [
  { label: "Deity", value: "Sri Venkateswara (also called Balaji, Srinivasa and Govinda)" },
  { label: "Place", value: "Tirumala, on the Seshachalam hills, Tirupati district, Andhra Pradesh" },
  { label: "Height of the hill town", value: "Roughly 850 to 980 m (about 2,800 to 3,200 ft) above sea level. Sources differ." },
  { label: "Seven hills", value: "Seshadri, Neeladri, Garudadri, Anjanadri, Vrushabhadri, Narayanadri and Venkatadri" },
  { label: "Run by", value: "Tirumala Tirupati Devasthanams (TTD), under the TTD Act of 1932" },
  { label: "Closest big town", value: "Tirupati, at the foot of the hills (about 22 to 26 km by ghat road)" },
  { label: "Diet on the hill", value: "Strictly vegetarian. Meat, alcohol and tobacco are prohibited." },
  { label: "Temple style", value: "Dravidian architecture with a gold-plated Ananda Nilayam vimana over the sanctum" },
];

export const OFFICIAL_LINKS = [
  { name: "TTD official portal (darshan, sevas, rooms)", url: "https://ttdevasthanams.ap.gov.in", note: "The only place TTD tickets and rooms should be arranged." },
  { name: "TTD information site", url: "https://tirumala.org", note: "Background information and seva details." },
];

export const HELPLINES = [
  { name: "TTD pilgrim helpline (toll-free short code)", value: "155257", note: "Complaints, emergencies and reporting touts or fake agents.", check: true },
  { name: "TTD general queries (toll-free)", value: "1800 425 4141", note: "General information.", check: true },
  { name: "TTD contact centre", value: "0877 2233333", note: "From outside the toll-free area.", check: true },
  { name: "All-India emergency number", value: "112", note: "Police, fire and ambulance anywhere in India." },
];

// Used by the home page "At a glance" tiles.
export const HOME_TILES = [
  { to: "/today", icon: "📈", title: "Today", text: "Pilgrims today, waiting times by darshan type, and rooms full or vacant." },
  { to: "/darshan", icon: "🙏", title: "Darshan", text: "Every type of darshan, timings, ticket prices and how to get a slot." },
  { to: "/stay", icon: "🛏️", title: "Stay", text: "TTD rooms, availability, guest houses, mutts and hotels in Tirupati." },
  { to: "/travel", icon: "🚌", title: "Getting there", text: "Air, rail, road, bus and the two footpaths up the hill." },
  { to: "/sevas", icon: "🪔", title: "Sevas", text: "Daily and weekly sevas with timings and published prices." },
  { to: "/festivals", icon: "🎉", title: "Special days", text: "Brahmotsavam, Vaikunta Ekadasi, Garuda Seva and more by month." },
  { to: "/places", icon: "🏞️", title: "Places to visit", text: "Temples, waterfalls, museums and viewpoints, with timings and entry fees." },
  { to: "/food", icon: "🍛", title: "Food", text: "Free Annaprasadam, canteens, food stalls and restaurants." },
  { to: "/map", icon: "🗺️", title: "Map", text: "Every place, stay and food spot on one map." },
];
