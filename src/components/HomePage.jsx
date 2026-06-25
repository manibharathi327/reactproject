import React, { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Row from "./Row";
import { ROWS } from "../data";

export default function HomePage({ onLogout }) {
  const [scrolled, setScrolled] = useState(false);

  return (
    <div
      onScroll={(e) => setScrolled(e.target.scrollTop > 10)}
      style={{
        height: "100vh",
        overflowY: "auto",
        background: "#141414",
        color: "#fff",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif",
      }}
    >
      <Navbar scrolled={scrolled} onLogout={onLogout} />

      <Hero
        title="Crimson Tide City"
        description="A detective chases one last case through a city that never lets go of its secrets. Season 1 now streaming."
        image="https://picsum.photos/seed/crimsontidehero/1600/900"
      />

      <div style={{ marginTop: 24, paddingBottom: 60 }}>
        {ROWS.map((row) => (
          <Row key={row.title} title={row.title} items={row.items} linkToImdb={row.linkToImdb} />
        ))}
      </div>
    </div>
  );
}
