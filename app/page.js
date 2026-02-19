"use client";
import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");

  const testBackend = async () => {
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_URL);
      const text = await res.text();
      setMessage(text);
    } catch (err) {
      setMessage("Error connecting to backend");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Pulse Frontend</h1>

      <button
        onClick={testBackend}
        style={{
          padding: "10px 20px",
          background: "black",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Test Backend Connection
      </button>

      <p style={{ marginTop: "20px" }}>{message}</p>
    </div>
  );
}
