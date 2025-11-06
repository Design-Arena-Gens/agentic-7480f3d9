"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type DocumentImages = {
  front?: string;
  back?: string;
  selfie?: string;
};

export function KYCFlow() {
  const [documents, setDocuments] = useState<DocumentImages>({});
  const [status, setStatus] = useState<"idle" | "uploading" | "verified">("idle");
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const handleCapture = async (side: "front" | "back", event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setDocuments((prev) => ({ ...prev, [side]: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const startCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia) return;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user" },
      audio: false,
    });
    streamRef.current = stream;
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
    }
  };

  const captureSelfie = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL("image/jpeg", 0.9);
    setDocuments((prev) => ({ ...prev, selfie: data }));
    streamRef.current?.getTracks().forEach((track) => track.stop());
  };

  const submitForVerification = () => {
    setStatus("uploading");
    setTimeout(() => setStatus("verified"), 1500);
  };

  return (
    <section className="elevated-card" style={{ padding: 20, display: "grid", gap: 18 }}>
      <div className="chip" style={{ background: "rgba(15,76,129,0.15)" }}>KYC Verification</div>
      <h2 className="section-title" style={{ marginBottom: 4 }}>Borderless digital KYC</h2>
      <p className="section-subtitle">
        Submit your Nepalese citizenship or passport with biometric selfie capture. Our OCR scans
        and verifies within minutes.
      </p>

      <div className="kyc-steps">
        <div className="kyc-step">
          <strong>1. Scan citizenship / passport</strong>
          <p>Use your phone camera for crisp scans. Ensure each corner is visible and avoid glare.</p>
          <div className="kyc-actions">
            <label className="capture-button" htmlFor="doc-front">
              Capture Front
            </label>
            <input
              id="doc-front"
              type="file"
              accept="image/*"
              capture="environment"
              hidden
              onChange={(event) => handleCapture("front", event)}
            />
            <label className="capture-button" htmlFor="doc-back">
              Capture Back
            </label>
            <input
              id="doc-back"
              type="file"
              accept="image/*"
              capture="environment"
              hidden
              onChange={(event) => handleCapture("back", event)}
            />
          </div>
          <div className="capture-preview">
            {documents.front && (
              <Image
                src={documents.front}
                alt="Front document"
                width={320}
                height={200}
                style={{ width: "100%", height: "auto", borderRadius: "16px", objectFit: "cover" }}
              />
            )}
            {documents.back && (
              <Image
                src={documents.back}
                alt="Back document"
                width={320}
                height={200}
                style={{ width: "100%", height: "auto", borderRadius: "16px", objectFit: "cover" }}
              />
            )}
          </div>
        </div>

        <div className="kyc-step">
          <strong>2. Live selfie with liveness detection</strong>
          <p>Tap start to activate the front camera. Align your face within the guiding circle.</p>
          <div className="kyc-actions">
            <button className="capture-button" type="button" onClick={startCamera}>
              Start Camera
            </button>
            <button className="capture-button" type="button" onClick={captureSelfie}>
              Capture Selfie
            </button>
          </div>
          <div style={{ display: "grid", gap: 12 }}>
            <video
              ref={videoRef}
              playsInline
              muted
              style={{
                width: "100%",
                maxHeight: 260,
                borderRadius: "18px",
                background: "rgba(15,76,129,0.08)",
              }}
            />
            {documents.selfie && (
              <div className="capture-preview">
                <Image
                  src={documents.selfie}
                  alt="Selfie preview"
                  width={320}
                  height={320}
                  style={{ width: "100%", height: "auto", borderRadius: "16px", objectFit: "cover" }}
                />
              </div>
            )}
          </div>
        </div>

        <div className="kyc-step">
          <strong>3. Submit for verification</strong>
          <p>
            Once submitted, our system cross-matches government IDs, verifies geo-location, and
            notifies you via push.
          </p>
          <motion.button
            type="button"
            className="primary-button"
            disabled={!documents.front || !documents.back || !documents.selfie || status === "uploading"}
            onClick={submitForVerification}
            whileTap={{ scale: 0.97 }}
            style={
              !documents.front || !documents.back || !documents.selfie
                ? { opacity: 0.7, cursor: "not-allowed" }
                : undefined
            }
          >
            {status === "uploading" ? "Uploading…" : "Verify Now"}
          </motion.button>
          {status === "verified" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="profile-card"
            >
              <strong>KYC successful!</strong>
              <p>You are now verified. Higher trust boosts listing visibility and transactions.</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
