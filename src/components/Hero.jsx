import React from "react";
import { Play, Info } from "lucide-react";

const playButton = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  background: "#fff",
  color: "#000",
  border: "none",
  borderRadius: 4,
  padding: "12px 24px",
  fontSize: 16,
  fontWeight: 700,
  cursor: "pointer",
};

const infoButton = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  background: "rgba(109,109,110,0.7)",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  padding: "12px 24px",
  fontSize: 16,
  fontWeight: 700,
  cursor: "pointer",
};

export default function Hero({ title, description, image }) {
  return (
    <div
      style={{
        position: "relative",
        height: "70vh",
        marginTop: -82,
        backgroundImage: image
          ? `linear-gradient(180deg, rgba(20,20,20,0.1) 0%, rgba(20,20,20,0.5) 60%, #141414 100%), url(${image})`
          : "linear-gradient(100deg, #3a0a0a 0%, #1a1a2e 60%, #141414 100%)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      <div style={{ padding: "0 48px 60px", maxWidth: 560 }}>
        <h1 style={{ fontSize: 56, fontWeight: 800, margin: "0 0 16px" }}>{title}</h1>
        <p style={{ fontSize: 17, lineHeight: 1.5, marginBottom: 24, color: "#e5e5e5" }}>{description}</p>
        <div style={{ display: "flex", gap: 12 }}>
          <button style={playButton}>
            <Play size={20} fill="#000" /> Play
          </button>
          <button style={infoButton}>
            <Info size={20} /> More info
          </button>
        </div>
      </div>
    </div>
  );
}
