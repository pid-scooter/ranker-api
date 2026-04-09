"use client";

import { useEffect, useState } from "react";

export default function Leaderboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        console.log("Fetching leaderboard...");

        const res = await fetch("http://10.87.3.255:3001/leaderboard");

        console.log("Status:", res.status);

        const json = await res.json();

        console.log("DATA:", json);

        setData(json);
      } catch (err) {
        console.error("FETCH FAILED:", err);
        setError(err);
      }
    }

    loadData();
  }, []);

  // 🔴 Error state
  if (error) {
    return (
      <div style={{ padding: 20 }}>
        ❌ Error loading leaderboard — check console
      </div>
    );
  }

  // ⏳ Loading state
  if (!data) {
    return <div style={{ padding: 20 }}>Loading leaderboard...</div>;
  }

  // 🚨 Safety fallback
  if (!data.leaderboard) {
    return (
      <div style={{ padding: 20 }}>
        ⚠️ No leaderboard data returned
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: 20,
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>
        🏆 Play It Down Leaderboard
      </h1>

      {/* MOST COMMON #1 */}
      {data.most_common_first && (
        <div
          style={{
            background: "#f97316",
            padding: 15,
            borderRadius: 8,
            marginBottom: 20,
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          🥇 Most Common #1 Pick: {data.most_common_first[0]} (
          {data.most_common_first[1]} votes)
        </div>
      )}

      {/* LEADERBOARD */}
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        {data.leaderboard.map((item) => (
          <div
            key={item.rank}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: 12,
              marginBottom: 10,
              background: "#1e293b",
              borderRadius: 6,
              fontWeight: "bold",
            }}
          >
            <div>
              #{item.rank} — {item.event}
            </div>

            <div style={{ color: "#f97316" }}>
              {item.score ?? 0} pts ({item.first_place_votes ?? 0} #1s)
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 30 }}>
        <button
          onClick={() => (window.location.href = "/")}
          style={{
            padding: "10px 20px",
            background: "#f97316",
            border: "none",
            color: "white",
            borderRadius: 6,
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🔁 Back to Ranking
        </button>
      </div>
    </div>
  );
}
