import React, { useState } from "react";

const CravingLogger = () => {
  const [cravings, setCravings] = useState(0);
  return (
    <div className="panel">
      <h3>Cravings Resisted 💪</h3>
      <p>You resisted <strong>{cravings}</strong> cravings today!</p>
      <button onClick={() => setCravings(cravings+1)} className="primary-btn">Log a Resisted Craving</button>
    </div>
  );
};

export default CravingLogger;
