import React from "react";

export default function Navbar() {
  return (
    <nav style={{
      padding: 20,
      borderBottom: "1px solid #ccc",
      marginBottom: 20,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}>
      <div style={{ fontWeight: 700, fontSize: 18 }}>MyApp</div>
      <div style={{ display: "flex", gap: 16 }}>
        <a href="#home" style={{ textDecoration: "none", color: "inherit" }}>
          Home
        </a>
        <a href="#contact" style={{ textDecoration: "none", color: "inherit" }}>
          Contact
        </a>
      </div>
    </nav>
  );
}
