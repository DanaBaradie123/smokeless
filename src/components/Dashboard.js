import React, { useMemo } from "react";

const Dashboard = ({ user, onShowMoney }) => {
  const days = useMemo(() => Math.floor((new Date() - new Date(user.startDate)) / (1000*60*60*24)), [user.startDate]);
  const cigarettesAvoided = days * (Number(user.cigsPerDay) || 0);

  return (
    <section className="dashboard">
      <h1 style={{ textAlign: "center", color: "#2e7d32", fontWeight: 600 }}>Welcome {user.name} 👋</h1>
      <div className="stats-row">
        <div className="stat-card"><div className="stat-number">{days}</div><div className="stat-label">Days Smoke-Free</div></div>
        <div className="stat-card"><div className="stat-number">{cigarettesAvoided}</div><div className="stat-label">Cigarettes Avoided</div></div>
      </div>
    </section>
  );
};

export default Dashboard;
