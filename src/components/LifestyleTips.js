import React from "react";

const tips=[
  "Drink plenty of water 💧",
  "Go for a walk 🚶",
  "Chew gum or healthy snacks 🍎",
  "Practice deep breathing 🧘",
  "Reward yourself for milestones 🎁"
];

const LifestyleTips = ()=>(
  <div className="panel">
    <h3>Helpful Activities & Foods</h3>
    <ul>{tips.map((t,i)=><li key={i}>{t}</li>)}</ul>
  </div>
);

export default LifestyleTips;
