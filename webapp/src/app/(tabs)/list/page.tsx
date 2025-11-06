"use client";

import Image from "next/image";
import { regions } from "@/data/properties";
import { motion } from "framer-motion";
import { ChangeEvent, FormEvent, useState } from "react";

type FormState = {
  title: string;
  price: string;
  region: string;
  city: string;
  description: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  amenities: string;
  images: string[];
};

const initialState: FormState = {
  title: "",
  price: "",
  region: "Terai",
  city: "",
  description: "",
  bedrooms: 2,
  bathrooms: 1,
  area: 1200,
  amenities: "",
  images: [],
};

export default function ListPropertyScreen() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: ["bedrooms", "bathrooms", "area"].includes(name)
        ? Number(value)
        : value,
    }));
  };

  const handleImages = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;

    const readers = await Promise.all(
      files.slice(0, 4).map(
        (file) =>
          new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.readAsDataURL(file);
          })
      )
    );

    setForm((prev) => ({ ...prev, images: readers }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("success");
  };

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <header style={{ display: "grid", gap: 12 }}>
        <h1 className="section-title">List Your Property</h1>
        <p className="section-subtitle">
          Tell us about your space, upload rich media, and our support team will guide you through
          verification within 24 hours.
        </p>
      </header>

      <form className="elevated-card" style={{ padding: 20, display: "grid", gap: 20 }} onSubmit={handleSubmit}>
        <section style={{ display: "grid", gap: 12 }}>
          <label>
            <span className="section-subtitle" style={{ marginBottom: 6, display: "block" }}>
              Listing Title
            </span>
            <input
              required
              className="input"
              placeholder="e.g. Boutique eco villa overlooking Phewa Lake"
              name="title"
              value={form.title}
              onChange={handleChange}
            />
          </label>
          <label>
            <span className="section-subtitle" style={{ marginBottom: 6, display: "block" }}>
              Expected Price (रु)
            </span>
            <input
              className="input"
              type="number"
              name="price"
              min={1000000}
              value={form.price}
              onChange={handleChange}
              placeholder="0"
            />
          </label>
          <div
            style={{
              display: "grid",
              gap: 16,
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            }}
          >
            <label style={{ display: "grid", gap: 6 }}>
              <span style={{ color: "var(--color-neutral)" }}>Region</span>
              <select className="input" name="region" value={form.region} onChange={handleChange}>
                {regions.map((region) => (
                  <option key={region.name} value={region.name}>
                    {region.name}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 6 }}>
              <span style={{ color: "var(--color-neutral)" }}>City / Municipality</span>
              <input
                className="input"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Kathmandu Metropolitan City"
              />
            </label>
          </div>
        </section>

        <section className="kyc-step">
          <strong>Property Specifications</strong>
          <div
            style={{
              display: "grid",
              gap: 16,
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            }}
          >
            <NumberField label="Bedrooms" name="bedrooms" value={form.bedrooms} onChange={handleChange} />
            <NumberField label="Bathrooms" name="bathrooms" value={form.bathrooms} onChange={handleChange} />
            <NumberField label="Area (sq.ft)" name="area" value={form.area} onChange={handleChange} min={400} />
          </div>
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ color: "var(--color-neutral)" }}>Notable Amenities (comma separated)</span>
            <input
              className="input"
              name="amenities"
              value={form.amenities}
              onChange={handleChange}
              placeholder="Solar backup, Rooftop garden, Home theatre"
            />
          </label>
        </section>

        <section className="kyc-step">
          <strong>Storytelling Media</strong>
          <p>
            Upload up to four hero images or tap “Capture Now” to use your device camera. Our AI
            enhances lighting and color balance for Nepalese landscapes.
          </p>
          <div className="kyc-actions">
            <label className="capture-button" htmlFor="image-upload">
              <CameraIcon /> Upload / Capture
            </label>
            <input
              id="image-upload"
              type="file"
              accept="image/*"
              capture="environment"
              multiple
              hidden
              onChange={handleImages}
            />
          </div>
          {!!form.images.length && (
            <div className="capture-preview">
              {form.images.map((image, index) => (
                <Image
                  key={index}
                  src={image}
                  alt={`Preview ${index + 1}`}
                  width={320}
                  height={200}
                  style={{ width: "100%", height: "auto", borderRadius: "16px", objectFit: "cover" }}
                />
              ))}
            </div>
          )}
        </section>

        <section className="kyc-step">
          <strong>Describe the Space</strong>
          <textarea
            className="input"
            rows={5}
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Highlight unique features, connectivity, renovation history, and community perks."
          />
        </section>

        <motion.button
          type="submit"
          className="primary-button"
          whileTap={{ scale: 0.97 }}
        >
          Submit Listing for Review
        </motion.button>

        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="profile-card"
          >
            <strong>Listing received!</strong>
            <p>
              Our market specialists will reach out within a business day to align pricing,
              scheduling a 3D walkthrough capture, and initiate KYC verification.
            </p>
          </motion.div>
        )}
      </form>
    </div>
  );
}

function NumberField({
  label,
  name,
  value,
  onChange,
  min,
}: {
  label: string;
  name: string;
  value: number;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  min?: number;
}) {
  return (
    <label style={{ display: "grid", gap: 6 }}>
      <span style={{ color: "var(--color-neutral)" }}>{label}</span>
      <input
        className="input"
        type="number"
        name={name}
        min={min}
        value={value}
        onChange={onChange}
      />
    </label>
  );
}

function CameraIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none">
      <path
        d="M4.5 7.5h2l1.3-2.6a1.5 1.5 0 0 1 1.35-.9h5.7a1.5 1.5 0 0 1 1.35.9l1.3 2.6h2a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-14a2 2 0 0 1-2-2v-8.5a2 2 0 0 1 2-2Z"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13" r="3.5" strokeWidth="1.6" />
    </svg>
  );
}
