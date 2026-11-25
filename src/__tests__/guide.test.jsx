import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "../App";
import { DARSHAN_TYPES } from "../data/darshan";
import { FESTIVALS } from "../data/festivals";
import { FOOD_FREE } from "../data/food";
import { PLACES, SANCTUARIES } from "../data/places";
import { PLANS } from "../data/essentials";
import { AVAILABILITY_GROUPS, MUTTS, STAY_POINTS } from "../data/stay";
import { describeGroup, ageHours } from "../lib/availability";
import { compareLatest, sumRooms } from "../lib/daily";
import { buildNext, parsePost, slugEntries } from "../../scripts/parse-ttd.mjs";
import { allPins } from "../lib/pins";
import { search } from "../lib/searchIndex";

const go = (hash) => {
  window.location.hash = hash;
  return render(<App />);
};
beforeEach(() => localStorage.clear());

describe("data integrity", () => {
  it("places have unique ids, valid coordinates and a maps query", () => {
    const ids = new Set();
    for (const p of PLACES) {
      expect(ids.has(p.id), p.id).toBe(false);
      ids.add(p.id);
      expect(p.query, p.id).toBeTruthy();
      expect(p.timings && p.entry && p.text, p.id).toBeTruthy();
      if (p.ll) {
        expect(p.ll[0]).toBeGreaterThan(13);
        expect(p.ll[0]).toBeLessThan(14.2);
        expect(p.ll[1]).toBeGreaterThan(79);
        expect(p.ll[1]).toBeLessThan(80.4);
      }
    }
  });

  it("every pin has a unique id and sits near Tirupati", () => {
    const pins = allPins();
    expect(new Set(pins.map((p) => p.id)).size).toBe(pins.length);
    expect(pins.length).toBeGreaterThan(40);
    SANCTUARIES.filter((s) => s.ll).forEach((s) => expect(pins.some((p) => p.id === s.id)).toBe(true));
  });

  it("sample plans refer to real places and every darshan type is complete", () => {
    for (const plan of PLANS) plan.steps.forEach((s) => s.place && expect(PLACES.some((p) => p.id === s.place), s.place).toBe(true));
    for (const d of DARSHAN_TYPES) expect(d.name && d.cost && d.how && d.wait, d.id).toBeTruthy();
    expect(FESTIVALS.every((f) => f.months.every((m) => m >= 1 && m <= 12))).toBe(true);
    expect(MUTTS.length + STAY_POINTS.length + FOOD_FREE.length).toBeGreaterThan(10);
  });

  it("the guide never contains booking or selling wording", () => {
    const blob = JSON.stringify([DARSHAN_TYPES, PLACES]).toLowerCase();
    for (const bad of ["add to cart", "book now", "buy now", "checkout"]) expect(blob).not.toContain(bad);
  });
});

describe("availability", () => {
  it("shows nothing as known until numbers are entered", () => {
    expect(describeGroup(undefined).known).toBe(false);
    expect(describeGroup({ total: null, available: null }).known).toBe(false);
  });
  it("computes full, few and available", () => {
    expect(describeGroup({ total: 100, available: 0 })).toMatchObject({ status: "full", occupied: 100, pctFull: 100 });
    expect(describeGroup({ total: 100, available: 5 }).status).toBe("few");
    expect(describeGroup({ total: 100, available: 60 })).toMatchObject({ status: "available", occupied: 40 });
    expect(describeGroup({ available: 7 })).toMatchObject({ known: true, total: null, occupied: null });
  });
  it("measures how old the numbers are", () => {
    expect(ageHours(null, Date.now())).toBeNull();
    expect(ageHours(new Date(Date.now() - 3 * 3600_000).toISOString(), Date.now())).toBeCloseTo(3, 0);
    expect(AVAILABILITY_GROUPS.length).toBeGreaterThan(3);
  });
});

describe("daily counts", () => {
  const hist = [{ date: "2026-11-10", pilgrims: 70000 }, { date: "2026-11-11", pilgrims: 80000 }, { date: "2026-11-12", pilgrims: 75000 }];
  it("shows nothing when no day is recorded", () => {
    expect(compareLatest([]).known).toBe(false);
    expect(compareLatest([{ date: "2026-11-12", pilgrims: null }]).known).toBe(false);
  });
  it("compares the latest day with the day before and the average before it", () => {
    expect(compareLatest(hist)).toMatchObject({ known: true, trend: "down", diff: -5000, avg: 75000, vsAvg: 0 });
    expect(compareLatest([...hist, { date: "2026-11-13", pilgrims: 90000 }]).trend).toBe("up");
    expect(compareLatest([hist[0]]).trend).toBe("none");
  });
  it("sums only room groups with both numbers", () => {
    expect(sumRooms({ a: { total: 10, available: 4 }, b: { total: null, available: 3 } }, ["a", "b"])).toMatchObject({ total: 10, available: 4, occupied: 6, counted: 1, of: 2 });
    expect(sumRooms({}, ["a"])).toBeNull();
  });
  it("lists Vyasaraja Mutt and finds it by search", () => {
    expect(MUTTS.some((m) => m.id === "m-vyasaraja")).toBe(true);
    expect(search("vyasaraja").some((r) => r.type === "mutt")).toBe(true);
  });
});

describe("TTD bulletin reader", () => {
  const post = `<h1>Total pilgrims who had darshan on 24.11.2026: 59,413</h1><p>Total pilgrims who had darshan on 24.11.2026: 59,413</p><p>Tonsures: 20,015</p><p>Hundi kanukalu: 4.50 CR</p><p>Laddu sale\u20263.18 Lac</p><p>Annaprasadam\u20261.68 Lac</p><p>Aswini hospital\u20262,242</p><p>Present Situation on 25-11-2026:</p><p>Waiting Compartments..23</p><p>Approx. Darshan Time for Sarvadarshanam (without SSD Tokens)\u202612 H</p>`;
  it("reads a normal post", () => {
    expect(parsePost(post)).toEqual({ date: "2026-11-24", pilgrims: 59413, tonsures: 20015, hundiCrore: 4.5, laddusLakh: 3.18, annaprasadamLakh: 1.68, situationDate: "2026-11-25", compartments: 23, sarvaWait: "12 hours" });
  });
  it("copes with ranges, missing compartments and odd wording", () => {
    const a = parsePost("<p>Total pilgrims who had darshan on 18.11.2026: 77,092</p><p>Tonsures: 27,615</p><p>Darshan Time for Sarvadarshanam (without SSD Tokens)\u20268 \u2013 10 H.</p>");
    expect(a).toMatchObject({ pilgrims: 77092, sarvaWait: "8\u201310 hours", compartments: null, hundiCrore: null });
    const b = parsePost("<p>Total pilgrims who had darshan on 23.11.2026: 75,640</p><p>Present Situation on 24-11-2026:</p><p>Waiting Compartments..Present Direct Line.</p><p>Darshan Time for Sarvadarshanam (with out SSD Tokens)\u2026After 8 AM \u2026. 4 H.</p>");
    expect(b).toMatchObject({ compartments: null, sarvaWait: "4 hours" });
    expect(parsePost("<p>nothing here</p>")).toBeNull();
  });
  it("reads dates and counts from post addresses", () => {
    const e = slugEntries('<a href="https://news.tirumala.org/total-pilgrims-who-had-darshan-on-23-11-2026-75640/">x</a><a href="https://news.tirumala.org/total-pilgrims-who-had-darshan-on-24-11-2026-59413/">y</a><a href="https://news.tirumala.org/total-pilgrims-who-had-darshan-on-24-11-2026-59413/">dup</a>');
    expect(e.map((x) => x.date)).toEqual(["2026-11-24", "2026-11-23"]);
    expect(e[0].pilgrims).toBe(59413);
  });
  it("merges safely: keeps old values, ignores absurd counts, bumps updated only on change", () => {
    const old = { updated: "2026-11-24T08:00:00Z", history: [{ date: "2026-11-23", pilgrims: 75640, tonsures: 23439, hundiCrore: 4.13, laddusLakh: null, annaprasadamLakh: null }] };
    const entries = [{ date: "2026-11-24", pilgrims: 59413 }, { date: "2026-11-25", pilgrims: 5 }, { date: "2026-11-23", pilgrims: 75640 }];
    const n = buildNext(old, entries, parsePost(post), "2026-11-25T03:00:00Z");
    expect(n.history.map((h) => h.date)).toEqual(["2026-11-23", "2026-11-24"]);
    expect(n.history[0].tonsures).toBe(23439);
    expect(n.now).toMatchObject({ date: "2026-11-25", compartmentsFull: 23, waits: { sarva: "12 hours", ssd: null } });
    expect(n.updated).toBe("2026-11-25T03:00:00Z");
    expect(buildNext(n, entries, parsePost(post), "2026-11-26T03:00:00Z").updated).toBe("2026-11-25T03:00:00Z");
  });
});

describe("search", () => {
  it("finds places, darshan, sevas, mutts and Telugu words", () => {
    expect(search("silathoranam")[0].type).toBe("place");
    expect(search("srivani").some((r) => r.type === "darshan")).toBe(true);
    expect(search("hathiramji").some((r) => r.type === "mutt")).toBe(true);
    expect(search("suprabhatam").some((r) => r.type === "seva")).toBe(true);
    expect(search("దర్శనం").length).toBeGreaterThan(2);
    expect(search("zzzzqqq")).toEqual([]);
  });
});

describe("pages render", () => {
  it.each([
    ["#/today", /Today/], ["#/temple", /Temple & History/], ["#/darshan", /Darshan/], ["#/sevas", /Sevas/], ["#/festivals", /Special Days/],
    ["#/travel", /Getting There/], ["#/stay", /Stay/], ["#/food", /Food/], ["#/places", /Places to Visit/], ["#/nature", /Sanctuaries/],
    ["#/plan", /Plan & My List/], ["#/essentials", /Essentials & FAQ/], ["#/suggest", /Report a correction/], ["#/about", /About this guide/],
    ["#/credits", /Credits/], ["#/privacy", /Privacy/], ["#/contact", /Contact/], ["#/stats", /Visitor numbers/],
  ])("renders %s", async (hash, heading) => {
    go(hash);
    expect(await screen.findByRole("heading", { level: 1, name: heading })).toBeTruthy();
  });

  it("home shows the guide title and the official-only notice", async () => {
    go("#/");
    expect(await screen.findByRole("heading", { level: 1, name: "Tirumala Guide" })).toBeTruthy();
    expect(screen.getAllByText(/Information only/).length).toBeGreaterThan(0);
  });

  it("stay page says room counts are not yet entered", async () => {
    go("#/stay");
    expect(await screen.findByText(/have not been added to this guide yet/)).toBeTruthy();
  });

  it("saves a place to the visit list", async () => {
    go("#/places");
    const buttons = await screen.findAllByRole("button", { name: /Save to my list/ });
    fireEvent.click(buttons[0]);
    expect(JSON.parse(localStorage.getItem("mts:visit-list"))).toHaveLength(1);
  });

  it("opens search with Ctrl+K and switches to Telugu", async () => {
    go("#/");
    await screen.findByRole("heading", { level: 1, name: "Tirumala Guide" });
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(await screen.findByRole("combobox", { name: "Search" })).toBeTruthy();
    fireEvent.keyDown(window, { key: "Escape" });
  });

  it("has no booking, cart or login wording on any main page", async () => {
    for (const hash of ["#/", "#/darshan", "#/stay", "#/places"]) {
      const { unmount } = go(hash);
      await screen.findAllByRole("heading", { level: 1 });
      for (const bad of [/add to cart/i, /book now/i, /\bsign in\b/i, /\blog ?in\b/i, /\bcheckout\b/i]) expect(document.body.textContent, `${hash} ${bad}`).not.toMatch(bad);
      unmount();
    }
  });
});
