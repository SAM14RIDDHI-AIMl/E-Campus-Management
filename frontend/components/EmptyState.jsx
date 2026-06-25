import React from "react";

export default function EmptyState({ title = "Nothing here yet", message = "Pull to refresh or check back later." }) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p className="muted">{message}</p>
    </div>
  );
}
