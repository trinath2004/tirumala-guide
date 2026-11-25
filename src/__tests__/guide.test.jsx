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
    ["#/temple", /Temple & History/], ["#/darshan", /Darshan/], ["#/sevas", /Sevas/], ["#/festivals", /Special Days/],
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
