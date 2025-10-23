import React from "react";

const milestones = [
  { days: 7, label: "1 Week Smoke-Free" },
  { days: 30, label: "1 Month Smoke-Free" },
  { days: 100, label: "100 Days Smoke-Free" },
  { days: 365, label: "1 Year Smoke-Free" }
];

const AchievementsPanel = ({ daysSmokeFree }) => (
  <div className="panel">
    <h3>🏆 Achievements</h3>
    <ul>
      {milestones.map(m => (
        <li key={m.days} style={{ color: daysSmokeFree >= m.days ? "#4caf50" : "#999" }}>
          {daysSmokeFree >= m.days ? "🎉 " : "🔒 "} {m.label}
        </li>
      ))}
    </ul>
  </div>
);

export default AchievementsPanel;
