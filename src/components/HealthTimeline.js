import React from "react";

const timeline = [
  { day: 0, effect: "Blood pressure and pulse normalize" },
  { day: 1, effect: "Carbon monoxide leaves your body" },
  { day: 7, effect: "Lung function improves" },
  { day: 30, effect: "Coughing decreases" },
  { day: 90, effect: "Lung capacity improves" },
  { day: 365, effect: "Risk of heart disease drops" }
];

const HealthTimeline = ({ user }) => {
  const daysSmokeFree = Math.floor((new Date() - new Date(user.startDate)) / (1000*60*60*24));
  const daysLeft = Math.max(365 - daysSmokeFree, 0);

  return (
    <div className="panel">
      <h3>Health Timeline</h3>
      <ul>
        {timeline.map(item => <li key={item.day} style={{ color: daysSmokeFree >= item.day ? "#6BCB77" : "#555" }}>Day {item.day}: {item.effect}</li>)}
      </ul>
      <p>{daysLeft > 0 ? `Days left to full recovery: ${daysLeft}` : "🎉 Congratulations! You reached full recovery!"}</p>
    </div>
  );
};

export default HealthTimeline;
