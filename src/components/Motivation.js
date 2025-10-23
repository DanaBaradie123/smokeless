import React, { useState, useEffect } from "react";

const quotes = [
  "Every cigarette avoided is a victory! 🎉",
  "Your lungs will thank you! 🫁",
  "Small steps every day lead to big changes! 🚀",
  "You are stronger than the craving. Keep going! 💪",
];

export default function Motivation({ onBack }) {
  const [quote,setQuote] = useState("");
  useEffect(()=>setQuote(quotes[Math.floor(Math.random()*quotes.length)]),[]);
  return (
    <section className="panel">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <h2>💬 Motivation</h2>
      <div className="quote-box">{quote}</div>
    </section>
  );
}
