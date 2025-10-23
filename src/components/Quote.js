import React, { useEffect, useState } from "react";

const quotes = [
  "Celebrate every milestone! 🎊",
  "One less cigarette, one more smile! 😄",
  "Breathe fresh, live fresh! 🌿",
  "Cravings are temporary, pride is forever! 🏆",
];

export default function Quote() {
  const [quote,setQuote]=useState("");
  useEffect(()=>setQuote(quotes[Math.floor(Math.random()*quotes.length)]),[]);
  return <div className="quote-box">{quote}</div>;
}
