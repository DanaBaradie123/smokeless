import React from "react";
import Dashboard from "./Dashboard";
import HealthTimeline from "./HealthTimeline";
import CravingLogger from "./CravingLogger";
import Quote from "./Quote";
import LifestyleTips from "./LifestyleTips";
import MilestoneCelebration from "./MilestoneCelebration";

const HomeDashboard = ({ user, onShowMoney }) => {
  const daysSmokeFree = Math.floor(
    (new Date() - new Date(user.startDate)) / (1000 * 60 * 60 * 24)
  );

  return (
    <div>
      <MilestoneCelebration daysSmokeFree={daysSmokeFree} />
      <Dashboard user={user} onShowMoney={onShowMoney} />
      <HealthTimeline user={user} />
      <CravingLogger />
      <Quote />
      <LifestyleTips />
      {/* Removed MoneySaved from here */}
    </div>
  );
};

export default HomeDashboard;
