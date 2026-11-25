import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// A thin wrapper around Leaflet + OpenStreetMap tiles (free, no API key).
// Pins use divIcon (no image files). Popups are built from DOM nodes, never from HTML strings.

const START_VIEW = [13.66, 79.4];
// eslint-disable-next-line react-refresh/only-export-components
export const KIND_COLOUR = { temple: "#dc2626", stay: "#2563eb", food: "#d97706", nature: "#16a34a", museum: "#7c3aed", transport: "#0891b2", other: "#475569" };

function popup({ title, lines = [], links = [] }) {
  const root = document.createElement("div");
  root.className = "tg-popup";
  const h = document.createElement("strong");
  h.textContent = title;
  root.appendChild(h);
  lines.filter(Boolean).forEach((l) => {
    const p = document.createElement("p");
    p.textContent = l;
    root.appendChild(p);
  });
  if (links.length) {
    const row = document.createElement("div");
    row.className = "tg-popup-links";
    links.forEach((l) => {
      const a = document.createElement("a");
      a.textContent = l.text;
      a.href = l.href;
      if (l.external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      row.appendChild(a);
    });
    root.appendChild(row);
  }
  return root;
}

const pinIcon = (p) =>
  L.divIcon({
    className: "tg-pin",
    html: `<span class="tg-pin-badge" style="border-color:${KIND_COLOUR[p.kind] || KIND_COLOUR.other}">${p.emoji || "📍"}</span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -14],
  });

const NONE = [];

/**
 * pins    : [{ id, name, ll, kind, emoji, sub, links: [{text, href, external}] }]
 * route   : [[lat, lng], ...] drawn as a dashed line
 * user    : [lat, lng] shown as a blue dot
 * fitKey  : change this value to re-fit the view to the pins
 * flyTo   : { ll, zoom } to move the view
 * openId  : id of a pin whose popup should open
 */
export default function LeafletMap({ pins = NONE, route = NONE, user = null, fitKey = "", flyTo = null, openId = "", label = "Map", className = "" }) {
  const elRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);
  const fitRef = useRef(null);
  const markersRef = useRef(new Map());

  useEffect(() => {
    const map = L.map(elRef.current, { zoomControl: false, scrollWheelZoom: true, minZoom: 5, maxZoom: 18 });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    }).addTo(map);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    map.setView(START_VIEW, 10);
    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    const markers = markersRef.current;
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => map.invalidateSize()) : null;
    ro?.observe(elRef.current);
    return () => {
      ro?.disconnect();
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
      markers.clear();
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerRef.current;
    if (!map || !group) return;
    group.clearLayers();
    markersRef.current.clear();
    const points = [];

    pins.forEach((p) => {
      points.push(p.ll);
      const m = L.marker(p.ll, { icon: pinIcon(p), title: p.name, alt: p.name })
        .bindPopup(() => popup({ title: p.name, lines: [p.sub], links: p.links }))
        .addTo(group);
      markersRef.current.set(p.id, m);
    });

    if (route.length > 1) L.polyline(route, { color: "#dc2626", weight: 4, opacity: 0.75, dashArray: "8 8" }).addTo(group);
    if (user) L.circleMarker(user, { radius: 8, color: "#fff", weight: 3, fillColor: "#2563eb", fillOpacity: 1 }).bindTooltip("You are here").addTo(group);

    if (fitRef.current !== fitKey) {
      fitRef.current = fitKey;
      if (points.length > 1) map.fitBounds(L.latLngBounds(points).pad(0.12), { maxZoom: 15 });
      else if (points.length === 1) map.setView(points[0], 14);
    }
  }, [pins, route, user, fitKey]);

  useEffect(() => {
    if (flyTo && mapRef.current) mapRef.current.flyTo(flyTo.ll, flyTo.zoom ?? 15, { duration: 0.8 });
  }, [flyTo]);

  useEffect(() => {
    if (openId && markersRef.current.get(openId)) markersRef.current.get(openId).openPopup();
  }, [openId, pins]);

  return <div ref={elRef} className={`tg-map ${className}`} role="region" aria-label={label} />;
}
