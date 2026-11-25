// Navigation. `key` is a translation key.
export const PRIMARY = [
  { key: "today", to: "/today" },
  { key: "darshan", to: "/darshan" },
  { key: "stay", to: "/stay" },
  { key: "places", to: "/places" },
  { key: "map", to: "/map" },
];

export const MENU = [
  {
    group: "Plan your visit",
    items: [
      { key: "today", to: "/today", icon: "📈" },
      { key: "darshan", to: "/darshan", icon: "🙏" },
      { key: "sevas", to: "/sevas", icon: "🪔" },
      { key: "festivals", to: "/festivals", icon: "🎉" },
      { key: "travel", to: "/travel", icon: "🚌" },
      { key: "plan", to: "/plan", icon: "🗓️" },
    ],
  },
  {
    group: "Stay and eat",
    items: [
      { key: "stay", to: "/stay", icon: "🛏️" },
      { key: "food", to: "/food", icon: "🍛" },
    ],
  },
  {
    group: "Explore",
    items: [
      { key: "temple", to: "/temple", icon: "🛕" },
      { key: "places", to: "/places", icon: "🏞️" },
      { key: "nature", to: "/nature", icon: "🦌" },
      { key: "map", to: "/map", icon: "🗺️" },
    ],
  },
  {
    group: "Help",
    items: [
      { key: "essentials", to: "/essentials", icon: "ℹ️" },
      { key: "suggest", to: "/suggest", icon: "✍️" },
      { key: "about", to: "/about", icon: "📘" },
    ],
  },
];

export const FOOTER_LINKS = [
  { key: "about", to: "/about" },
  { key: "credits", to: "/credits" },
  { key: "privacy", to: "/privacy" },
  { key: "contact", to: "/contact" },
  { key: "suggest", to: "/suggest" },
  { key: "stats", to: "/stats" },
];

export const OPEN_SEARCH_EVENT = "mts:open-search";
export const openSearch = () => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT));
