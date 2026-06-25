import React from "react";

export default function Row({ title, items, linkToImdb }) {
  return (
    <div style={{ marginBottom: 40 }}>
      <h2 style={{ fontSize: 19, fontWeight: 600, margin: "0 0 10px 48px" }}>{title}</h2>
      <div
        style={{
          display: "flex",
          gap: 10,
          overflowX: "auto",
          padding: "0 48px 8px",
          scrollbarWidth: "none",
        }}
      >
        {items.map((item) => {
          const card = (
            <div
              style={{
                position: "relative",
                width: 160,
                height: 240,
                borderRadius: 6,
                overflow: "hidden",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                loading="lazy"
              />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)",
                }}
              />

              {item.type && (
                <span
                  style={{
                    position: "absolute",
                    top: 8,
                    left: 8,
                    fontSize: 10,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    color: "#fff",
                    background: item.type === "Series" ? "#5b21b6" : "#b91c1c",
                    padding: "3px 7px",
                    borderRadius: 3,
                  }}
                >
                  {item.type}
                </span>
              )}

              {linkToImdb && (
                <span
                  style={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    fontSize: 10,
                    fontWeight: 700,
                    color: "#000",
                    background: "#f5c518",
                    padding: "3px 6px",
                    borderRadius: 3,
                  }}
                >
                  IMDb
                </span>
              )}

              <div style={{ position: "absolute", left: 10, bottom: 10, right: 10 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#fff",
                    textShadow: "0 1px 3px rgba(0,0,0,0.8)",
                    lineHeight: 1.2,
                  }}
                >
                  {item.title}
                </div>
                {item.seasons && (
                  <div style={{ fontSize: 11, color: "#ccc", marginTop: 2 }}>
                    {item.seasons} season{item.seasons > 1 ? "s" : ""}
                  </div>
                )}
              </div>

              {item.progress != null && (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: 0,
                    height: 3,
                    width: "100%",
                    background: "rgba(255,255,255,0.3)",
                  }}
                >
                  <div style={{ height: "100%", width: `${item.progress}%`, background: "#e50914" }} />
                </div>
              )}
            </div>
          );

          return (
            <div key={item.id} style={{ flex: "0 0 auto", width: 160, cursor: "pointer" }}>
              {linkToImdb && item.imdbUrl ? (
                <a
                  href={item.imdbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "block", textDecoration: "none" }}
                  title={`View ${item.title} on IMDb`}
                >
                  {card}
                </a>
              ) : (
                card
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
