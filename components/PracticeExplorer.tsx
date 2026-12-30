"use client";

import { useState } from "react";
import { practices } from "@/lib/brand-content";
import { PlaceholderVisual, visuals } from "./PlaceholderVisual";

export function PracticeExplorer() {
  const [active, setActive] = useState(0);
  const visualIndex = active % visuals.length;

  return (
    <div className="explorer">
      <div className="explorer-list">
        {practices.map((item, index) => {
          const open = active === index;
          const panelId = `practice-panel-${index}`;
          const buttonId = `practice-button-${index}`;
          return (
            <article key={item.title} className={open ? "explorer-item is-open" : "explorer-item"}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setActive(index)}
                >
                  {item.title}
                </button>
              </h3>
              <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
                <p>{item.body}</p>
              </div>
            </article>
          );
        })}
      </div>
      <div className="explorer-visual">
        <PlaceholderVisual key={active} visual={visuals[visualIndex]} />
      </div>
    </div>
  );
}
