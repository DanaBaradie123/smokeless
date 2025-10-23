import React from "react";

const MoneySaved = ({ user, onClose }) => {
  const days = Math.max(0, Math.floor((new Date() - new Date(user.startDate)) / (1000 * 60 * 60 * 24)));
  const moneySaved = Math.max(0, days * (Number(user.moneyPerPack) || 0));

  return (
    <section
      className="panel money-saved-panel"
      style={{
        position: "fixed",
        top: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 2000,
        width: "90%",
        maxWidth: "400px",
        background: "#e8f5e9",
        borderRadius: "20px",
        padding: "1.5rem",
        boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
        textAlign: "center",
        animation: "slideDown 0.5s ease-out",
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: "absolute",
          top: 10,
          right: 12,
          background: "#4caf50",
          border: "none",
          borderRadius: "50%",
          width: 28,
          height: 28,
          color: "#fff",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        ×
      </button>

      <h2 style={{ color: "#2e7d32" }}>💸 Money Saved</h2>
      <div style={{ background: "#ffffff", padding: "12px", borderRadius: "12px", marginTop: "10px" }}>
        <div style={{ fontSize: "28px", fontWeight: "700", color: "#2e7d32" }}>${moneySaved}</div>
        <div style={{ color: "#555" }}>So far</div>
      </div>

      <p style={{ marginTop: 12, fontWeight: "500", color: "#333" }}>
        Keep saving! Every little victory counts! 🌟
      </p>

      <style>{`
        @keyframes slideDown {
          from { transform: translateX(-50%) translateY(-100px); opacity: 0; }
          to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default MoneySaved;
