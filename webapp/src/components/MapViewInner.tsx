"use client";

import { Property } from "@/data/properties";
import "leaflet/dist/leaflet.css";
import { Icon } from "leaflet";
import { useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const propertyIcon = new Icon({
  iconUrl: "https://res.cloudinary.com/dg3gyk0gu/image/upload/v1696429909/map-pin_blue_orange.png",
  iconRetinaUrl:
    "https://res.cloudinary.com/dg3gyk0gu/image/upload/v1696429909/map-pin_blue_orange.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -28],
});

const userIcon = new Icon({
  iconUrl: "https://res.cloudinary.com/dg3gyk0gu/image/upload/v1696430438/map-pin_green.png",
  iconRetinaUrl: "https://res.cloudinary.com/dg3gyk0gu/image/upload/v1696430438/map-pin_green.png",
  iconSize: [28, 28],
  iconAnchor: [14, 28],
  popupAnchor: [0, -24],
});

type MapViewInnerProps = {
  properties: Property[];
  userLocation?: { lat: number; lng: number } | null;
};

export default function MapViewInner({ properties, userLocation }: MapViewInnerProps) {
  const center = useMemo(() => {
    if (userLocation) {
      return [userLocation.lat, userLocation.lng] as [number, number];
    }
    const fallback = properties[0]?.coordinates ?? { lat: 27.7172, lng: 85.324 };
    return [fallback.lat, fallback.lng] as [number, number];
  }, [properties, userLocation]);

  return (
    <div className="map-shell">
      <MapContainer center={center} zoom={7} scrollWheelZoom={false} style={{ height: 360 }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {properties.map((property) => (
          <Marker
            key={property.id}
            position={[property.coordinates.lat, property.coordinates.lng]}
            icon={propertyIcon}
          >
            <Popup>
              <strong>{property.title}</strong>
              <br />
              {property.city} • {property.price}
            </Popup>
          </Marker>
        ))}
        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
            <Popup>Your current location</Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
