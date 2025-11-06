"use client";

import { PropertyCard } from "@/components/PropertyCard";
import { RegionHighlights } from "@/components/RegionHighlights";
import { MapView } from "@/components/MapView";
import { properties } from "@/data/properties";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type GeoLocation = { lat: number; lng: number } | null;

export default function HomeScreen() {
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
      () => {
        setUserLocation(null);
      },
      { enableHighAccuracy: true, maximumAge: 120000 }
    );
  }, []);

  const featured = properties.filter((property) => property.featured);
  const recent = properties.slice(0, 4);

  return (
    <div className="home-screen">
      <header style={{ marginBottom: 24, display: "grid", gap: 12 }}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="chip"
        >
          Nepal Abodes • Crafted for mobile living
        </motion.div>
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.06 }}
          style={{ lineHeight: 1.1 }}
        >
          Discover homes where the Terai sun meets the Himal sky.
        </motion.h1>
        <p className="section-subtitle">
          Match with authentic sellers, verify with biometric-ready KYC, and explore immersive
          listings across Nepal&apos;s iconic landscapes.
        </p>
      </header>

      <section className="metrics-grid">
        <Metric label="Active Listings" value="320+" />
        <Metric label="Verified Agents" value="85" />
        <Metric label="Avg. Match Time" value="36 hrs" />
        <Metric label="Regions Served" value="7 Provinces" />
      </section>

      <section style={{ display: "grid", gap: 16, marginBottom: 32 }}>
        <h2 className="section-title">Featured Luxury</h2>
        <div className="grid">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} variant="featured" />
          ))}
        </div>
      </section>

      <RegionHighlights />

      <section style={{ display: "grid", gap: 16, marginTop: 32 }}>
        <h2 className="section-title">Latest Listings Near You</h2>
        <div className="grid grid--two">
          {recent.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <section style={{ marginTop: 32 }}>
        <h2 className="section-title">Map Your Next Move</h2>
        <p className="section-subtitle">
          Allow location access to discover curated homes and apartments within your neighborhood.
        </p>
        <MapView properties={properties} userLocation={userLocation} />
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      className="metric-card"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <strong>{value}</strong>
      <span>{label}</span>
    </motion.div>
  );
}
