"use client";

import { MapView } from "@/components/MapView";
import { PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { Region } from "@/data/properties";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const priceFilters = [
  { label: "Any", value: "any" },
  { label: "Under रु 80L", value: "under-8000000" },
  { label: "रु 80L - 1.5Cr", value: "8000000-15000000" },
  { label: "Above रु 1.5Cr", value: "above-15000000" },
];

type GeoLocation = { lat: number; lng: number } | null;

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<Region | "All">("All");
  const [price, setPrice] = useState(priceFilters[0].value);
  const [radius, setRadius] = useState(50);
  const [userLocation, setUserLocation] = useState<GeoLocation>(null);

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => setUserLocation(null),
      { enableHighAccuracy: true, maximumAge: 180000 }
    );
  }, []);

  const filtered = useMemo(() => {
    return properties.filter((property) => {
      const matchesQuery =
        query.length === 0 ||
        property.title.toLowerCase().includes(query.toLowerCase()) ||
        property.city.toLowerCase().includes(query.toLowerCase());

      const matchesRegion = region === "All" || property.region === region;

      const numericPrice = parsePrice(property.price);
      const matchesPrice = matchPriceFilter(price, numericPrice);

      const matchesRadius =
        !userLocation ||
        distanceInKm(userLocation, property.coordinates) <= Math.max(radius, 1);

      return matchesQuery && matchesRegion && matchesPrice && matchesRadius;
    });
  }, [query, region, price, radius, userLocation]);

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <header style={{ display: "grid", gap: 12 }}>
        <h1 className="section-title">Find Your Perfect Match</h1>
        <p className="section-subtitle">
          Fine-tune with geo filters, explore nearby on the map, and connect securely with verified
          sellers.
        </p>
        <input
          type="search"
          className="input"
          placeholder="Search by city, neighborhood, or listing title"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </header>

      <div className="elevated-card" style={{ padding: 18, display: "grid", gap: 18 }}>
        <div className="chip" style={{ background: "rgba(45,106,79,0.15)", color: "var(--color-pahad)" }}>
          Smart Filters
        </div>
        <div
          style={{
            display: "grid",
            gap: 16,
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          }}
        >
          <FilterSelect label="Region" value={region} onChange={(value) => setRegion(value as Region | "All")}>
            <option value="All">All Nepal</option>
            <option value="Terai">Terai</option>
            <option value="Pahad">Pahad</option>
            <option value="Himal">Himal</option>
          </FilterSelect>

          <FilterSelect label="Price" value={price} onChange={setPrice}>
            {priceFilters.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            label="Radius"
            value={radius.toString()}
            onChange={(value) => setRadius(Number(value))}
            disabled={!userLocation}
          >
            <option value="10">10 km</option>
            <option value="25">25 km</option>
            <option value="50">50 km</option>
            <option value="75">75 km</option>
            <option value="150">150 km</option>
          </FilterSelect>
        </div>
        {!userLocation && (
          <small style={{ color: "var(--color-neutral)" }}>
            Enable location services for hyper-local results and community amenities within your radius.
          </small>
        )}
      </div>

      <section style={{ display: "grid", gap: 16 }}>
        <h2 className="section-title">Interactive Map</h2>
        <MapView properties={filtered} userLocation={userLocation} />
      </section>

      <section style={{ display: "grid", gap: 16 }}>
        <div className="section-title">
          {filtered.length} property{filtered.length === 1 ? "" : " listings"} found
        </div>
        <AnimatePresence mode="popLayout">
          <div className="grid grid--two">
            {filtered.map((property) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
        {filtered.length === 0 && (
          <div className="elevated-card" style={{ padding: 24, textAlign: "center" }}>
            <h3 style={{ marginBottom: 8 }}>No listings match your filters yet.</h3>
            <p>
              Try broadening your radius or adjusting the price range to uncover more homes across Nepal.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  disabled,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label style={{ display: "grid", gap: 6, fontSize: 14 }}>
      <span style={{ color: "var(--color-neutral)" }}>{label}</span>
      <select
        className="input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        style={disabled ? { opacity: 0.7, cursor: "not-allowed" } : undefined}
      >
        {children}
      </select>
    </label>
  );
}

function parsePrice(price: string) {
  const numeric = Number(price.replace(/[^\d]/g, ""));
  return Number.isNaN(numeric) ? 0 : numeric;
}

function matchPriceFilter(filter: string, price: number) {
  if (filter === "any") return true;
  if (filter.startsWith("under")) {
    const [, cap] = filter.split("-");
    return price <= Number(cap);
  }
  if (filter.startsWith("above")) {
    const [, , min] = filter.split("-");
    return price >= Number(min);
  }
  if (filter.includes("-")) {
    const [min, max] = filter.split("-").map(Number);
    return price >= min && price <= max;
  }
  return true;
}

function distanceInKm(
  from: { lat: number; lng: number },
  to: { lat: number; lng: number }
) {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const R = 6371; // Earth radius in km
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
