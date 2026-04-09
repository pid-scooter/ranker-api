"use client";

import dynamic from "next/dynamic";

// 👇 This disables SSR (the KEY fix)
const RankerBoard = dynamic(() => import("../components/RankerBoard"), {
  ssr: false,
});

export default function Home() {
 return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #020617 0%, #0f172a 100%)",
        padding: 20,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <RankerBoard />
    </div>
  );
}
