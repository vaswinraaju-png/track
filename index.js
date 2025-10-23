import { useState } from "react";
import axios from "axios";

export default function BotToggle() {
  const [isRunning, setIsRunning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const toggleBot = async () => {
    setLoading(true);
    setMessage("");

    try {
      const newState = !isRunning;
      const res = await axios.post("/api/bot", { active: newState });
      setIsRunning(newState);
      setMessage(res.data.message || (newState ? "Bot Started" : "Bot Stopped"));
    } catch (err) {
      setMessage("Error: " + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
        backgroundColor: "#f9fafb",
      }}
    >
      <h1 style={{ marginBottom: 20 }}>Algo Trading Bot Controller</h1>

      <button
        onClick={toggleBot}
        disabled={loading}
        style={{
          background: isRunning ? "#ef4444" : "#22c55e",
          color: "white",
          fontSize: 18,
          padding: "12px 24px",
          border: "none",
          borderRadius: 10,
          cursor: "pointer",
          transition: "0.3s",
        }}
      >
        {loading
          ? "Processing..."
          : isRunning
          ? "Stop Bot ❌"
          : "Start Bot ▶️"}
      </button>

      <div style={{ marginTop: 20, fontSize: 16 }}>
        Status:{" "}
        <strong style={{ color: isRunning ? "#16a34a" : "#dc2626" }}>
          {isRunning ? "Running" : "Stopped"}
        </strong>
      </div>

      {message && (
        <p style={{ marginTop: 10, color: "#555", fontSize: 14 }}>{message}</p>
      )}
    </div>
  );
}
