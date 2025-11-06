"use client";

import { Property } from "@/data/properties";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const DynamicLeaflet = dynamic(() => import("./MapViewInner"), {
  ssr: false,
  loading: () => (
    <div className="map-shell" style={{ minHeight: 320, display: "grid", placeItems: "center" }}>
      <span>Loading map…</span>
    </div>
  ),
});

type MapViewProps = {
  properties: Property[];
  userLocation?: { lat: number; lng: number } | null;
};

export function MapView({ properties, userLocation }: MapViewProps) {
  return (
    <Suspense fallback={<div className="map-shell" style={{ minHeight: 320 }} />}>
      <DynamicLeaflet properties={properties} userLocation={userLocation} />
    </Suspense>
  );
}
