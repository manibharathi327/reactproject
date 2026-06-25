import React from "react";
import { Search, Bell, ChevronDown } from "lucide-react";

const navLink = { color: "#e5e5e5", cursor: "pointer" };

export default function Navbar({ scrolled, onLogout }) {
  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 48px",
        background: scrolled ? "#141414" : "transparent",
        transition: "background 0.3s",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
        <span style={{ color: "#e50914", fontWeight: 800, fontSize: 26, letterSpacing: "1px" }}>
          STREAMIX
        </span>
        <div style={{ display: "flex", gap: 18, fontSize: 14 }}>
          <a style={navLink}>Home</a>
          <a style={navLink}>TV shows</a>
          <a style={navLink}>Movies</a>
          <a style={navLink}>New & popular</a>
          <a style={navLink}>My list</a>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Search size={20} style={{ cursor: "pointer" }} />
        <Bell size={20} style={{ cursor: "pointer" }} />
        <div onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }} title="Sign out">
          <div style={{ width: 30, height: 30, borderRadius: 4, background: "#e50914" }} />
       
          <ChevronDown size={16} />
        </div>
      </div>
    </div>
  );
}
