import React from "react";

export default function Screen({ title, eyebrow, action, children }) {
  return (
    <section className="screen">
      {(title || eyebrow || action) && (
        <header className="screen-header">
          <div>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            {title ? <h1 className="title">{title}</h1> : null}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
