"use client";

import { MapView } from "@/components/MapView";
import { properties } from "@/data/properties";
import Image from "next/image";
import { notFound } from "next/navigation";
import { useMemo } from "react";

export default function ListingDetail({ params }: { params: { id: string } }) {
  const property = useMemo(() => properties.find((item) => item.id === params.id), [params.id]);

  if (!property) {
    notFound();
  }

  return (
    <div className="screen scrollable" style={{ display: "grid", gap: 24 }}>
      <article className="elevated-card" style={{ overflow: "hidden" }}>
        <div style={{ position: "relative", width: "100%", aspectRatio: "16/11" }}>
          <Image
            src={property.image}
            alt={property.title}
            fill
            sizes="100vw"
            priority
            style={{ objectFit: "cover" }}
          />
        </div>
        <div style={{ padding: 24, display: "grid", gap: 12 }}>
          <span className="chip">{property.region} Region</span>
          <h1 className="section-title" style={{ marginBottom: 0 }}>
            {property.title}
          </h1>
          <h2 className="property-card__price">{property.price}</h2>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            {property.address}, {property.city}
          </p>
          <div className="property-card__amenities">
            <span>{property.area} sq.ft</span>
            <span>{property.bedrooms} Bedrooms</span>
            <span>{property.bathrooms} Bathrooms</span>
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.6 }}>{property.description}</p>
          <div style={{ display: "grid", gap: 8 }}>
            <strong>Key Amenities</strong>
            <ul style={{ paddingLeft: 18, display: "grid", gap: 6 }}>
              {property.amenities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <section>
        <h2 className="section-title">Location Overview</h2>
        <MapView properties={[property]} />
      </section>

      <section className="elevated-card" style={{ padding: 24, display: "grid", gap: 12 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>Schedule a Virtual Tour</h3>
        <button className="primary-button" type="button">
          Request Tour via Messages
        </button>
      </section>
    </div>
  );
}
