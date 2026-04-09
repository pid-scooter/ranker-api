"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://10.87.3.255:3001/submissions")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: 20,
      }}
    >
      <h1 style={{ marginBottom: 20 }}>
        📋 Play It Down Submissions
      </h1>

      {/* ✅ EXPORT BUTTON */}
      <div style={{ marginBottom: 20 }}>
        <button
          onClick={() =>
            window.open("http://10.87.3.255:3001/export-csv", "_blank")
          }
          style={{
            padding: "10px 20px",
            background: "#22c55e",
            border: "none",
            color: "white",
            borderRadius: 6,
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          📥 Export CSV
        </button>
      </div>

      {/* SUBMISSIONS LIST */}
      {data.map((item) => (
        <div
          key={item.id}
          style={{
            background: "#1e293b",
            padding: 15,
            marginBottom: 10,
            borderRadius: 8,
          }}
        >
          <div style={{ fontWeight: "bold", fontSize: 16 }}>
            {item.name} ({item.email})
          </div>

          <div style={{ marginTop: 8, fontSize: 14 }}>
            {item.rankings?.split(",").join(" | ")}
          </div>

          <div style={{ marginTop: 5, fontSize: 12, color: "#94a3b8" }}>
            {new Date(item.created_at).toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}
