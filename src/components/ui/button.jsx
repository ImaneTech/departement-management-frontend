import React from "react";

export function Button({ children, onClick }) {
  return (
    <button
      style={{
        backgroundColor: "#007bff",
        color: "white",
        padding: "8px 16px",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer"
      }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
