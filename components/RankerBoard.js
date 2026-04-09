"use client";

import { useState } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

export default function RankerBoard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const [items, setItems] = useState([
    { id: "1", content: "Masters Sunday" },
    { id: "2", content: "Super Bowl Sunday" },
    { id: "3", content: "NCAA Final Four" },
    { id: "4", content: "NBA Finals Game 7" },
    { id: "5", content: "Stanley Cup Game 7" },
    { id: "6", content: "World Series Game 7" },
    { id: "7", content: "Ryder Cup Sunday" },
    { id: "8", content: "College Football National Championship" },
    { id: "9", content: "US Open Tennis Final" },
    { id: "10", content: "Indy 500" },
  ]);

  // 🔄 Drag reorder
  const onDragEnd = (result) => {
    if (!result.destination) return;

    const reordered = Array.from(items);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);

    setItems(reordered);
  };

  // 📧 Email validation
  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

  // 🚀 Submit
  const submitRanking = async () => {
    if (!name.trim()) {
      setError("Name is required");
      return;
    }

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Enter a valid email");
      return;
    }

    setError("");

    try {
      const res = await fetch("http://10.87.3.255:3001/submit-ranking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          rankings: items.map((i) => i.content),
        }),
      });

      if (res.ok) {
        window.location.href = "/confirmation";
      } else {
        setError("Submission failed");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h1 style={{ textAlign: "center", color: "white" }}>
        🏆 Play It Down Ranker
      </h1>

      {/* SCORING */}
      <div
        style={{
          background: "#1e293b",
          color: "white",
          padding: 10,
          borderRadius: 6,
          textAlign: "center",
          marginBottom: 15,
        }}
      >
        <strong style={{ color: "#f97316" }}>Scoring:</strong>{" "}
        1st = 10 pts • 10th = 1 pt
      </div>

      {/* LEADERBOARD BUTTON */}
      <div style={{ textAlign: "center", marginBottom: 15, color: "white" }}>
      <button
        onClick={() => (window.location.href = "/leaderboard")}
        style={{
          marginTop: 20,
          width: "100%",
          padding: 12,
          background: "#f97316",
          color: "white",
          border: "none",
          borderRadius: 6,
        }}
      >
        View Leaderboard
      </button>        
      </div>

      {/* NAME + EMAIL */}
<input
  placeholder="Name (required)"
  value={name}
  onChange={(e) => setName(e.target.value)}
  style={{
    width: "100%",
    padding: 10,
    marginBottom: 10,
    color: "white",
    background: "#1e293b",
    border: "2px solid #f97316", // 🔥 orange border
    borderRadius: 6,
    outline: "none",
  }}
/>

<input
  placeholder="Email (required)"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  style={{
    width: "100%",
    padding: 10,
    marginBottom: 10,
    color: "white",
    background: "#1e293b",
    border: "2px solid #f97316",
    borderRadius: 6,
    outline: "none",
  }}
/>

      {error && (
        <div style={{ color: "red", marginBottom: 10 }}>
          {error}
        </div>
      )}

      {/* DRAG + DROP */}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="list">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef}>
              {items.map((item, index) => (
                <Draggable
                  key={item.id}
                  draggableId={item.id}
                  index={index}
                >
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{
                        padding: 10,
                        marginBottom: 8,
                        background: "#1e293b",
                        color: "white",
                        borderRadius: 6,
                        ...provided.draggableProps.style,
                      }}
                    >
                      #{index + 1} — {item.content} ({10 - index} pts)
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

{/* SUBMIT */}
<div style={{ textAlign: "center", marginTop: 20 }}>
  <button
    onClick={submitRanking}
    style={{
      width: "100%",
      padding: "12px",
      background: "#f97316",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "bold",
    }}
  >
    Submit Rankings
  </button>
</div>
</div>
  );
}