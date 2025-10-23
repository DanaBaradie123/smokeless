import React, { useState } from "react";

const SettingsPanel = ({ user, onSave, onBack }) => {
  const [age, setAge] = useState(user.age);
  const [cigsPerDay, setCigsPerDay] = useState(user.cigsPerDay);
  const [moneyPerPack, setMoneyPerPack] = useState(user.moneyPerPack);

  const handleSave = () => {
    const updatedUser = { ...user, age, cigsPerDay, moneyPerPack };
    localStorage.setItem("userData", JSON.stringify(updatedUser));
    if (onSave) onSave(updatedUser);
  };

  return (
    <section className="panel">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <h2>⚙️ Settings</h2>
      <div className="field">
        <label>Age</label>
        <input type="number" value={age} onChange={e => setAge(e.target.value)} />
      </div>
      <div className="field">
        <label>Cigarettes per Day</label>
        <input type="number" value={cigsPerDay} onChange={e => setCigsPerDay(e.target.value)} />
      </div>
      <div className="field">
        <label>Money per Pack ($)</label>
        <input type="number" value={moneyPerPack} onChange={e => setMoneyPerPack(e.target.value)} />
      </div>
      <button className="primary-btn" onClick={handleSave}>💾 Save Changes</button>
    </section>
  );
};

export default SettingsPanel;
