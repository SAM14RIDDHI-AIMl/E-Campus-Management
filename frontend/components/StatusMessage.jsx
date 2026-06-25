import React from "react";

export default function StatusMessage({ message, type = "error" }) {
  if (!message) return null;
  return <div className={`message ${type}`}>{message}</div>;
}
