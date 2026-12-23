"use client";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type { WasteLocation } from "@/lib/data/types";

export type MapViewProps = {
  locations: WasteLocation[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  userLocation: { lat: number; lng: number } | null;
};

const DEFAULT_CENTER: [number, number] = [-6.2, 106.816666];
const DEFAULT_ZOOM = 11;

const MARKER_SVGS = {
  tps: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6 7 1 13h10l1-13"/><path d="M10 11v5M14 11v5"/></svg>`,
  bank: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4C11 4 5 8 5 15c0 2.5 2 4.5 4.5 4.5C16.5 19.5 20 13 20 4Z"/><path d="M4 20c2-5 6-8 11-10"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>`,
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function createPinIcon(kind: "tps" | "bank" | "user") {
  const classModifier =
    kind === "tps"
      ? "sirkula-marker__pin--tps"
      : kind === "bank"
        ? "sirkula-marker__pin--bank"
        : "sirkula-marker__pin--user";

  return L.divIcon({
    className: "sirkula-marker",
    html: `<div class="sirkula-marker__pin ${classModifier}">${MARKER_SVGS[kind]}</div>`,
    iconSize: [38, 46],
    iconAnchor: [19, 44],
    popupAnchor: [0, -42],
  });
}

function buildRouteUrl(location: WasteLocation): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${location.lat},${location.lng}`;
}

function buildPopupHtml(location: WasteLocation): string {
  const typeLabel = location.type === "BANK_SAMPAH" ? "Bank Sampah" : "TPS";
  const accepted = location.accepted_waste.length
    ? `<p class="map-popup__text">Menerima: ${escapeHtml(
        location.accepted_waste.join(", ")
      )}</p>`
    : "";
  const hours = location.opening_hours
    ? `<p class="map-popup__text">${escapeHtml(location.opening_hours)}</p>`
    : "";
  const contact = location.contact
    ? `<p class="map-popup__text">Kontak: ${escapeHtml(location.contact)}</p>`
    : "";
  const sampleBadge = location.is_sample
    ? `<span class="map-popup__badge map-popup__sample">Data contoh</span>`
    : "";

  return `<div>
    <p class="map-popup__title">${escapeHtml(location.name)}</p>
    <span class="map-popup__badge">${typeLabel}</span>
    ${sampleBadge}
    <p class="map-popup__text">${escapeHtml(location.address)}</p>
    ${hours}
    ${accepted}
    ${contact}
    <a class="map-popup__route" href="${buildRouteUrl(
      location
    )}" target="_blank" rel="noopener noreferrer">Buka rute</a>
  </div>`;
}

export default function MapView({
  locations,
  selectedId,
  onSelect,
  userLocation,
}: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const userMarkerRef = useRef<L.Marker | null>(null);
  const onSelectRef = useRef(onSelect);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) {
      return;
    }

    const map = L.map(containerRef.current, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    L.control.zoom({ position: "bottomright" }).addTo(map);

    mapRef.current = map;
    const markers = markersRef.current;
    const sizeTimer = window.setTimeout(() => map.invalidateSize(), 200);

    const handleResize = () => {
      map.invalidateSize();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.clearTimeout(sizeTimer);
      window.removeEventListener("resize", handleResize);
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
      markers.clear();
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) {
      return;
    }

    if (!layerGroupRef.current) {
      layerGroupRef.current = L.layerGroup().addTo(map);
    }

    layerGroupRef.current.clearLayers();
    markersRef.current.clear();

    locations.forEach((location) => {
      const kind = location.type === "BANK_SAMPAH" ? "bank" : "tps";
      const marker = L.marker([location.lat, location.lng], {
        icon: createPinIcon(kind),
        title: location.name,
        alt: location.name,
      }).bindPopup(buildPopupHtml(location), { maxWidth: 280 });

      marker.on("click", () => {
        onSelectRef.current(location.id);
      });

      marker.addTo(layerGroupRef.current as L.LayerGroup);
      markersRef.current.set(location.id, marker);
    });
  }, [locations]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedId) {
      return;
    }

    const location = locations.find((item) => item.id === selectedId);
    const marker = markersRef.current.get(selectedId);
    if (!location || !marker) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      map.setView([location.lat, location.lng], 15);
    } else {
      map.flyTo([location.lat, location.lng], 15, { duration: 0.8 });
    }
    marker.openPopup();
  }, [locations, selectedId]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) {
      return;
    }

    if (userMarkerRef.current) {
      userMarkerRef.current.remove();
      userMarkerRef.current = null;
    }

    if (!userLocation) {
      return;
    }

    userMarkerRef.current = L.marker([userLocation.lat, userLocation.lng], {
      icon: createPinIcon("user"),
      title: "Lokasi saya",
      alt: "Lokasi saya",
    })
      .bindPopup(
        `<div><p class="map-popup__title">Lokasi kamu</p><p class="map-popup__text">Titik ini dipakai untuk mengurutkan lokasi terdekat.</p></div>`,
        { maxWidth: 240 }
      )
      .addTo(map);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      map.setView([userLocation.lat, userLocation.lng], 13);
    } else {
      map.flyTo([userLocation.lat, userLocation.lng], 13, { duration: 0.8 });
    }
  }, [userLocation]);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Peta interaktif TPS dan bank sampah"
      className="h-full w-full"
    />
  );
}
