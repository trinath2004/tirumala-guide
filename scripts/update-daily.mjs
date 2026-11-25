// Reads TTD's own daily bulletin (news.tirumala.org) and updates public/daily.json.
// Run by GitHub Actions a few times a day. Exits with an error (so you get an email) if nothing could be read,
// and never overwrites the file with guesses.
import { readFileSync, writeFileSync } from "node:fs";
import { buildNext, parsePost, slugEntries } from "./parse-ttd.mjs";

const FILE = new URL("../public/daily.json", import.meta.url);
const CATEGORY = "https://news.tirumala.org/category/darshan/";
const HEADERS = { "User-Agent": "tirumala-guide-bot (free pilgrim info guide; reads the public TTD daily bulletin a few times a day)" };

async function get(url) {
  const r = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(30_000) });
  if (!r.ok) throw new Error(`${url} answered ${r.status}`);
  return r.text();
}

let entries = [];
for (const url of [CATEGORY, `${CATEGORY}feed/`]) {
  try {
    entries = slugEntries(await get(url));
    if (entries.length) break;
  } catch (e) { console.warn(`Could not read ${url}: ${e.message}`); }
}
if (!entries.length) { console.error("No daily posts found on news.tirumala.org. The site layout may have changed."); process.exit(1); }

let post = null;
try {
  post = parsePost(await get(entries[0].url));
  if (!post || post.date !== entries[0].date || post.pilgrims !== entries[0].pilgrims) {
    console.warn("The newest post could not be read in full; using only the count and date from its address.");
    post = null;
  }
} catch (e) { console.warn(`Could not read the newest post: ${e.message}`); }

const existing = JSON.parse(readFileSync(FILE, "utf8"));
const next = buildNext(existing, entries, post, new Date().toISOString());
const out = `${JSON.stringify(next, null, 2)}\n`;
if (out === `${JSON.stringify(existing, null, 2)}\n`) console.log("No change.");
else { writeFileSync(FILE, out); console.log(`Updated. Latest day: ${entries[0].date}, pilgrims ${entries[0].pilgrims}.`); }
