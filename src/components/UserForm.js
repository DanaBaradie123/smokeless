import React, { useState, useEffect, useRef } from "react";

const UserForm = ({ onSubmit }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [cigsPerDay, setCigsPerDay] = useState("");
  const [moneyPerPack, setMoneyPerPack] = useState("");
  const [startDate, setStartDate] = useState("");

  const nameRef = useRef(null);

  useEffect(() => {
    nameRef.current.focus(); // Focus first input on load
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = { name, age, cigsPerDay, moneyPerPack, startDate };
    onSubmit(userData);
    localStorage.setItem("userData", JSON.stringify(userData));
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <h2>Welcome to <strong>SmokeLess</strong> 🚭</h2>
      <p>Start your journey to a healthier life 🌿</p>

      <div className="form-field">
        <label htmlFor="name">👤 Your Name</label>
        <input
          ref={nameRef}
          id="name"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="age"> Age</label>
        <input
          id="age"
          type="number"
          min="10"
          placeholder="Enter your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="cigs">🚬 Cigarettes per Day</label>
        <input
          id="cigs"
          type="number"
          min="0"
          step="1"
          placeholder="How many cigarettes daily?"
          value={cigsPerDay}
          onChange={(e) => setCigsPerDay(e.target.value)}
          required
        />
        <small>Example: 10 means 10 cigarettes daily</small>
      </div>

      <div className="form-field">
        <label htmlFor="money"> Money per Pack ($)</label>
        <input
          id="money"
          type="number"
          min="0"
          step="0.1"
          placeholder="Price of one pack"
          value={moneyPerPack}
          onChange={(e) => setMoneyPerPack(e.target.value)}
          required
        />
        <small>Used to calculate your savings</small>
      </div>

      <div className="form-field">
        <label htmlFor="date">📅 When did you stop smoking?</label>
        <input
          id="date"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
        />
      </div>

      <button type="submit">Start Tracking 🚀</button>

      <style>{`
        .user-form {
          background: #e8f5e9;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.1);
          max-width: 450px;
          margin: 3rem auto;
          text-align: center;
          color: #2e7d32;
          font-family: 'Poppins', sans-serif;
        }
        .user-form h2 {
          margin-bottom: 0.5rem;
        }
        .user-form p {
          margin-bottom: 1.5rem;
          color: #4f772d;
        }
        .form-field {
          margin-bottom: 1.5rem;
          text-align: left;
        }
        .form-field label {
          display: block;
          font-weight: 600;
          margin-bottom: 0.3rem;
        }
        .form-field input {
          width: 100%;
          padding: 0.8rem;
          border-radius: 10px;
          border: 1px solid #ccc;
          font-size: 1rem;
          outline: none;
        }
        .form-field small {
          color: #555;
          font-size: 0.85rem;
        }
        button {
          margin-top: 1.5rem;
          padding: 0.8rem 2rem;
          font-size: 1rem;
          background: #4caf50;
          color: #fff;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.3s;
        }
        button:hover {
          background: #388e3c;
        }
      `}</style>
    </form>
  );
};

export default UserForm;
