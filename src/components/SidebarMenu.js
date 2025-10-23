import React from "react";

const SidebarMenu = ({ onSelect, onLogout }) => (
  <aside
    className="sidebar"
    style={{
      width: "200px",
      background: "#e8f5e9", // soft green
      color: "#2e7d32",
      padding: "20px",
      borderRadius: "16px",
      boxShadow: "2px 0 12px rgba(0,0,0,0.1)",
      position: "fixed",
      top: "16px",
      left: "16px",
      height: "calc(100vh - 32px)",
    }}
  >
    <h2 style={{ textAlign: "center", marginBottom: "20px" }}>🌿 SmokeLess</h2>
    
    <button
      onClick={() => onSelect("home")}
      className="side-btn"
      style={buttonStyle}
    >
      Home
    </button>

    <button
      onClick={() => onSelect("foods")}
      className="side-btn"
      style={buttonStyle}
    >
      Foods
    </button>

    <button
      onClick={() => onSelect("activities")}
      className="side-btn"
      style={buttonStyle}
    >
      Activities
    </button>

    <button
      onClick={() => onSelect("motivation")}
      className="side-btn"
      style={buttonStyle}
    >
      Motivation
    </button>

    <button
      onClick={() => onSelect("moneySaved")}
      className="side-btn"
      style={buttonStyle}
    >
      💰 Money Saved
    </button>

    <button
      onClick={onLogout}
      className="side-btn"
      style={{ ...buttonStyle, background: "#a5d6a7", color: "#2e7d32" }}
    >
      Logout
    </button>
  </aside>
);

const buttonStyle = {
  display: "block",
  width: "100%",
  margin: "8px 0",
  padding: "12px",
  borderRadius: "12px",
  border: "none",
  background: "#c8e6c9",
  color: "#2e7d32",
  fontWeight: "500",
  cursor: "pointer",
  transition: "0.3s",
};

export default SidebarMenu;
