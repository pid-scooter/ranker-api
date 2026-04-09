"use client";

export default function Confirmation() {

  return (

    <div

      style={{

        height: "100vh",

        background: "#0f172a",

        color: "white",

        display: "flex",

        flexDirection: "column",

        alignItems: "center",

        justifyContent: "center",

        textAlign: "center",

        padding: 20,

      }}

    >

      <h1 style={{ fontSize: 32, marginBottom: 10 }}>

        🏆 Rankings Submitted!

      </h1>


      <p style={{ fontSize: 18, marginBottom: 20 }}>

        Thanks for submitting your Play It Down Top 10.

      </p>


      <p style={{ fontSize: 16, color: "#f97316" }}>

        📩 Check your email for your results!

      </p>


      <button

        onClick={() => (window.location.href = "/")}

        style={{

          marginTop: 30,

          padding: "12px 24px",

          background: "#f97316",

          border: "none",

          color: "white",

          borderRadius: 6,

          cursor: "pointer",

          fontWeight: "bold",

        }}

      >

        🔁 Create Another Ranking

      </button>

    </div>

  );

}
