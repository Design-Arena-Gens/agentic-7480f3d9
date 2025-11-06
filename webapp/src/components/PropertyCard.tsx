import Image from "next/image";
import Link from "next/link";
import { Property } from "@/data/properties";
import { motion } from "framer-motion";

type PropertyCardProps = {
  property: Property;
  variant?: "featured" | "default";
};

export function PropertyCard({ property, variant = "default" }: PropertyCardProps) {
  return (
    <motion.article
      layout
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="elevated-card property-card"
    >
      <div className="property-card__image">
        <Image
          src={property.image}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          priority={variant === "featured"}
        />
        <div className="property-card__tags safe-area">
          <span className="chip">{property.region}</span>
          {property.verified && <span className="chip chip--verified">Verified</span>}
        </div>
      </div>
      <div className="property-card__content">
        <header>
          <h3>{property.title}</h3>
          <p className="property-card__price">{property.price}</p>
          <p className="property-card__meta">
            {property.city} • {property.area} sq.ft • {property.bedrooms} BR •{" "}
            {property.bathrooms} BA
          </p>
          <p className="property-card__description">{property.description}</p>
        </header>
        <footer>
          <div className="property-card__amenities">
            {property.amenities.slice(0, 3).map((amenity) => (
              <span key={amenity}>{amenity}</span>
            ))}
          </div>
          <Link href={`/listings/${property.id}`} className="primary-button property-card__cta">
            View Details
          </Link>
        </footer>
      </div>
    </motion.article>
  );
}
