import Image from "next/image";
import { regions } from "@/data/properties";
import { motion } from "framer-motion";

export function RegionHighlights() {
  return (
    <section>
      <div className="section-title">Explore Nepal&apos;s Regions</div>
      <p className="section-subtitle">
        Tailored real estate curated for Terai lowlands, Pahad mid-hills, and the majestic Himal.
      </p>
      <div className="grid grid--two">
        {regions.map((region) => (
          <motion.article
            key={region.name}
            className="region-card"
            style={{ backgroundImage: region.gradient }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            <Image src={region.image} alt={region.name} fill sizes="(max-width:768px) 100vw, 50vw" />
            <div className="region-card__content">
              <span className="chip">{region.tagline}</span>
              <h3>{region.name}</h3>
              <p>{region.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
