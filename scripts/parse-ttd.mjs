// Pure helpers for reading TTD's own daily bulletin on https://news.tirumala.org (category "Darshan News").
// Each day TTD posts "Total pilgrims who had darshan on DD.MM.YYYY: N" with tonsures, hundi, laddu sales and the
// "Present Situation" (waiting compartments, approximate Sarva Darshan time). The post's web address also contains
// the date and the count, so even if the body layout changes, the count and date are still read from the address.

const toNum = (s) => Number(String(s).replace(/,/g, ""));
const iso = (dd, mm, yyyy) => `${yyyy}-${mm}-${dd}`;
const GAP = "[:.\\u2026\\s]*"; // TTD separates labels and values with ":", "..." or the "…" character

export function htmlToText(html) {
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<\/(p|div|li|h[1-6]|tr)>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&#8230;|&hellip;/g, "\u2026")
    .replace(/&#8211;|&ndash;/g, "\u2013")
    .replace(/&amp;/g, "&")
    .replace(/[ \t]+/g, " ");
}

/** Every daily post linked in a page: [{ date, pilgrims, url }], newest first, no duplicates. */
export function slugEntries(html) {
  const re = /https?:\/\/news\.tirumala\.org\/total-pilgrims-who-had-darshan-on-(\d{2})-(\d{2})-(\d{4})-(\d+)\/?/gi;
  const seen = new Map();
  for (const m of String(html).matchAll(re)) {
    const date = iso(m[1], m[2], m[3]);
    if (!seen.has(date)) seen.set(date, { date, pilgrims: Number(m[4]), url: m[0].endsWith("/") ? m[0] : `${m[0]}/` });
  }
  return [...seen.values()].sort((a, b) => (a.date < b.date ? 1 : -1));
}

const lastHours = (rest) => {
  const all = [...rest.matchAll(/(\d+(?:\s*[\u2013\u2014-]\s*\d+)?)\s*H\b/gi)];
  if (!all.length) return null;
  return `${all[all.length - 1][1].replace(/\s*[\u2013\u2014-]\s*/, "\u2013")} hours`;
};

/** Reads one daily post. Returns null when the headline is not found. */
export function parsePost(html) {
  const text = htmlToText(html);
  const head = text.match(/Total pilgrims who had darshan on\s+(\d{2})\.(\d{2})\.(\d{4})\s*:\s*([\d,]+)/i);
  if (!head) return null;
  const pick = (re) => { const m = text.match(re); return m ? m[1] : null; };
  const sit = text.match(/Present Situation on\s+(\d{2})-(\d{2})-(\d{4})/i);
  const comp = pick(new RegExp(`Waiting\\s+Compartments${GAP}(\\d+)`, "i"));
  const sarva = text.match(/Sarvadarshanam\s*\(\s*with\s*out\s*SSD\s*Tokens\s*\)([^\n]{0,80})/i);
  const num = (v) => (v === null ? null : toNum(v));
  return {
    date: iso(head[1], head[2], head[3]),
    pilgrims: toNum(head[4]),
    tonsures: num(pick(/Tonsures\s*:?\s*([\d,]+)/i)),
    hundiCrore: num(pick(new RegExp(`Hundi\\s+kanukalu${GAP}([\\d.]+)\\s*CR`, "i"))),
    laddusLakh: num(pick(new RegExp(`Laddu\\s+sale${GAP}([\\d.]+)\\s*Lac`, "i"))),
    annaprasadamLakh: num(pick(new RegExp(`Annaprasadam${GAP}([\\d.]+)\\s*Lac`, "i"))),
    situationDate: sit ? iso(sit[1], sit[2], sit[3]) : null,
    compartments: comp === null ? null : Number(comp),
    sarvaWait: sarva ? lastHours(sarva[1]) : null,
  };
}

const sane = (n) => Number.isFinite(n) && n >= 10_000 && n <= 200_000;

/**
 * Merges what was read into the existing daily.json. Never invents anything: a value that could not be
 * read keeps its old value (or stays null), and counts outside a believable range are ignored.
 */
export function buildNext(existing, entries, post, nowIso) {
  const next = JSON.parse(JSON.stringify(existing || {}));
  next.history = Array.isArray(next.history) ? next.history : [];
  const byDate = new Map(next.history.map((h) => [h.date, h]));
  const blank = { pilgrims: null, tonsures: null, hundiCrore: null, laddusLakh: null, annaprasadamLakh: null };
  for (const e of entries) {
    if (!sane(e.pilgrims)) continue;
    const old = byDate.get(e.date) || blank;
    byDate.set(e.date, { ...blank, ...old, date: e.date, pilgrims: e.pilgrims });
  }
  if (post && sane(post.pilgrims)) {
    const old = byDate.get(post.date) || blank;
    const keep = (k) => (post[k] ?? old[k] ?? null);
    byDate.set(post.date, { date: post.date, pilgrims: post.pilgrims, tonsures: keep("tonsures"), hundiCrore: keep("hundiCrore"), laddusLakh: keep("laddusLakh"), annaprasadamLakh: keep("annaprasadamLakh") });
    if (post.situationDate) {
      const same = next.now?.date === post.situationDate;
      const prevWaits = same ? next.now?.waits ?? {} : {};
      next.now = {
        date: post.situationDate,
        compartmentsFull: post.compartments,
        waits: { sarva: post.sarvaWait, ssd: prevWaits.ssd ?? null, sed: prevWaits.sed ?? null, divya: prevWaits.divya ?? null, srivani: prevWaits.srivani ?? null, vip: prevWaits.vip ?? null },
      };
    }
  }
  next.history = [...byDate.values()].sort((a, b) => (a.date < b.date ? -1 : 1)).slice(-90);
  next.source = "TTD News (news.tirumala.org), TTD's own daily darshan bulletin";
  next.sourceUrl = "https://news.tirumala.org/category/darshan/";
  const before = JSON.stringify({ ...existing, updated: undefined });
  const after = JSON.stringify({ ...next, updated: undefined });
  next.updated = before === after ? existing?.updated ?? nowIso : nowIso;
  return next;
}
