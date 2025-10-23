import React from "react";

const ProgressTracker = ({ daysSmokeFree = 0, cigsPerDay = 20 }) => {
  const cigarettesAvoided = daysSmokeFree * cigsPerDay;
  const progressPercent = Math.min((daysSmokeFree / 365) * 100, 100);

  return (
    <div className="panel progress-card">
      <h3>Your Progress</h3>
      <div className="bar-outer">
        <div className="bar-inner" style={{ width: `${progressPercent}%` }} />
      </div>
      <div className="progress-stats">
        <div>Days Smoke-Free: <strong>{daysSmokeFree}</strong></div>
        <div>Cigs Avoided: <strong>{cigarettesAvoided}</strong></div>
      </div>
      {daysSmokeFree >= 5 && <div className="milestone">🏅 You reached a milestone!</div>}
    </div>
  );
};

export default ProgressTracker;
