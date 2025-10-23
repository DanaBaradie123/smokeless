import React, { useState, useEffect } from "react";
import SidebarMenu from "./components/SidebarMenu";
import UserForm from "./components/UserForm";
import HomeDashboard from "./components/HomeDashboard";
import FoodsSection from "./components/FoodsSection";
import ActivitiesSection from "./components/ActivitiesSection";
import Motivation from "./components/Motivation";
import MoneySaved from "./components/MoneySaved";
import ProgressTracker from "./components/ProgressTracker";
import AchievementsPanel from "./components/AchievementsPanel";
import SettingsPanel from "./components/SettingsPanel";
import MilestoneCelebration from "./components/MilestoneCelebration";
import "./styles/global.css";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load user from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("userData");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const daysSmokeFree = user
    ? Math.max(
        0,
        Math.floor((new Date() - new Date(user.startDate)) / (1000 * 60 * 60 * 24))
      )
    : 0;

  const handleSubmit = (data) => {
    localStorage.setItem("userData", JSON.stringify(data));
    setUser(data);
    setPage("home");
  };

  const handleLogout = () => {
    localStorage.removeItem("userData");
    setUser(null);
    setPage("home");
    setSidebarOpen(false);
  };

  const handleMenuSelect = (selectedPage) => {
    setPage(selectedPage);
    setSidebarOpen(false);
  };

  return (
    <div
      className="app-root"
      style={{
        background: "#f1f8f1", // soft green-white
        minHeight: "100vh",
        fontFamily: "'Poppins', sans-serif",
        transition: "0.3s",
      }}
    >
      {!user ? (
        <UserForm onSubmit={handleSubmit} />
      ) : (
        <>
          {/* Hamburger button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hamburger"
            style={{
              fontSize: "1.8rem",
              position: "fixed",
              top: "16px",
              left: "16px",
              zIndex: 1000,
              background: "#c8e6c9",
              border: "none",
              borderRadius: "12px",
              padding: "10px 14px",
              cursor: "pointer",
              color: "#2e7d32",
            }}
          >
            ☰
          </button>

          {/* Sidebar */}
          {sidebarOpen && (
            <SidebarMenu onSelect={handleMenuSelect} onLogout={handleLogout} />
          )}

          {/* Main content */}
          <main
            className="main-card"
            style={{
              marginLeft: sidebarOpen ? "200px" : "0",
              transition: "margin-left 0.3s",
              padding: "20px",
            }}
          >
            {page === "home" && (
              <>
                <HomeDashboard user={user} />
                <ProgressTracker
                  daysSmokeFree={daysSmokeFree}
                  cigsPerDay={Number(user.cigsPerDay)}
                />
                <AchievementsPanel daysSmokeFree={daysSmokeFree} />
                <MilestoneCelebration daysSmokeFree={daysSmokeFree} />
              </>
            )}

            {page === "foods" && (
              <FoodsSection user={user} onBack={() => setPage("home")} />
            )}
            {page === "activities" && (
              <ActivitiesSection user={user} onBack={() => setPage("home")} />
            )}
            {page === "motivation" && (
              <Motivation onBack={() => setPage("home")} />
            )}
            {page === "settings" && (
              <SettingsPanel
                user={user}
                onSave={(updatedUser) => setUser(updatedUser)}
                onBack={() => setPage("home")}
              />
            )}

            {page === "moneySaved" && (
              <MoneySaved user={user} onClose={() => setPage("home")} />
            )}
          </main>
        </>
      )}
    </div>
  );
}

export default App;
