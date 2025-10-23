import React, { useState } from "react";

const foodOptions = [
  "Fruits (apple, banana)",
  "Vegetables (carrot, salad)",
  "Nuts & seeds",
  "Soda / Sugary drinks",
  "Fast food / Fried food"
];

const suggestionsPool = [
  "Try swapping sugary drinks with water or herbal tea.",
  "Great choices — keep including fruits and nuts as snacks.",
  "Try a small fruit or a handful of nuts next time you feel a craving.",
  "Add more veggies to your meals today!",
  "Balance your plate: half veggies, quarter protein, quarter carbs."
];

const FoodsSection = ({ user, onBack }) => {
  const [picked, setPicked] = useState([]);
  const [adviceIndex, setAdviceIndex] = useState(0);
  const [advice, setAdvice] = useState([]);

  const toggle = (item) => {
    setPicked((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const generateAdvice = () => {
    // Rotate suggestions
    const newAdvice = suggestionsPool[adviceIndex % suggestionsPool.length];
    setAdvice([newAdvice]);
    setAdviceIndex(adviceIndex + 1);
  };

  return (
    <section className="panel">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <h2>🍎 What did you eat today?</h2>

      <div className="choices">
        {foodOptions.map((opt) => (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            className={`choice-btn ${picked.includes(opt) ? "active" : ""}`}
          >
            {opt}
          </button>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 12 }}>
        <button className="primary-btn" onClick={generateAdvice}>
          Get Suggestion
        </button>
      </div>

      {advice && (
        <div className="advice-box">
          <h3>Suggestion</h3>
          <p>{advice[0]}</p>
        </div>
      )}
    </section>
  );
};

export default FoodsSection;
