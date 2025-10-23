import React, { useState } from "react";

const ActivitiesSection = ({ user, onBack }) => {
  const [minutes,setMinutes] = useState("");
  const [plan,setPlan] = useState(null);

  const makePlan = () => {
    const t = Number(minutes)||0;
    if(t<=0){ setPlan(["Enter how many minutes you have today."]); return; }
    const suggestions=[];
    if(t<10) suggestions.push("Do a 7-minute HIIT or a 10-minute brisk walk.");
    else if(t<30) suggestions.push("Try a 20-minute jog or a 20-minute yoga flow.");
    else suggestions.push("Great — consider a 45–60 minute hike or gym session.");
    suggestions.push("Start small and build: add 5 minutes every 3 days.");
    setPlan(suggestions);
  };

  return (
    <section className="panel">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <h2>🏃 Activities</h2>
      <input type="number" placeholder="Minutes today" value={minutes} onChange={e=>setMinutes(e.target.value)} />
      <button className="primary-btn" onClick={makePlan}>Get Suggestions</button>
      {plan && <div className="advice-box"><ul>{plan.map((p,i)=><li key={i}>{p}</li>)}</ul></div>}
    </section>
  );
};

export default ActivitiesSection;
