"use client";

import { KYCFlow } from "@/components/KYCFlow";
import { motion } from "framer-motion";

export default function ProfileScreen() {
  return (
    <div style={{ display: "grid", gap: 24 }}>
      <header style={{ display: "grid", gap: 12 }}>
        <h1 className="section-title">Your Profile</h1>
        <p className="section-subtitle">
          Manage your account, secure KYC credentials, and keep devices synced for instant updates.
        </p>
      </header>

      <section className="profile-card">
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "linear-gradient(135deg, rgba(15,76,129,0.8), rgba(45,106,79,0.8))",
              display: "grid",
              placeItems: "center",
              color: "#fff",
              fontWeight: 700,
              fontSize: 22,
            }}
          >
            RN
          </div>
          <div>
            <h3>Rita Nepal</h3>
            <p style={{ color: "var(--color-neutral)" }}>Premium Seller • Kathmandu</p>
          </div>
        </div>
        <div className="profile-actions">
          <button className="capture-button" type="button">
            Manage Notifications
          </button>
          <button className="capture-button" type="button">
            Sync Calendar
          </button>
          <button className="capture-button" type="button">
            Export Transactions
          </button>
        </div>
      </section>

      <KYCFlow />

      <section className="elevated-card" style={{ padding: 20, display: "grid", gap: 12 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>Recently Viewed</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {RECENTS.map((item) => (
            <motion.div
              key={item.title}
              className="profile-card"
              style={{ padding: 16, boxShadow: "none" }}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <strong>{item.title}</strong>
              <p style={{ color: "var(--color-neutral)" }}>{item.meta}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

const RECENTS = [
  {
    title: "Skyline View Penthouse",
    meta: "Scheduled virtual tour • 27 May • 10:30 AM",
  },
  {
    title: "Lakeside Eco Villa",
    meta: "Chat thread reopened • Support team",
  },
  {
    title: "Terai Heritage Estate",
    meta: "Documents under KYC Review • 92% complete",
  },
];
