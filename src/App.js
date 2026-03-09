import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const vibes = ["😀", "😎", "😢", "😴", "🤩"];

  const [selectedVibe, setSelectedVibe] = useState(null);

  const today = new Date().toDateString();

  // Load saved vibe
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("dailyVibe"));

    if (savedData && savedData.date === today) {
      setSelectedVibe(savedData.vibe);
    }
  }, []);

  // Handle emoji click
  const handleVibeClick = (vibe) => {
    const data = {
      vibe: vibe,
      date: today
    };

    localStorage.setItem("dailyVibe", JSON.stringify(data));
    setSelectedVibe(vibe);
  };

  // Reset vibe
  const resetVibe = () => {
    localStorage.removeItem("dailyVibe");
    setSelectedVibe(null);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Select Your Vibe For Today</h1>

      <div>
        {vibes.map((vibe, index) => (
          <button
            key={index}
            onClick={() => handleVibeClick(vibe)}
            style={{
              fontSize: "40px",
              margin: "10px",
              padding: "10px",
              background: vibe === selectedVibe ? "yellow" : "white"
            }}
          >
            {vibe}
          </button>
        ))}
      </div>

      <div style={{ marginTop: "30px" }}>
        {selectedVibe ? (
          <p>Your vibe today: {selectedVibe} ({today})</p>
        ) : (
          <p>No vibe selected yet for today.</p>
        )}
      </div>

      <button onClick={resetVibe} style={{ marginTop: "20px", padding: "10px 20px" }}>
        Reset Vibe
      </button>
    </div>
  );
}

export default App;