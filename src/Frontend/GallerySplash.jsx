import React, { useEffect, useState } from "react";
import "../css/GallerySplash.css";

// Wrap your whole app/page with this. Shows the intro once per session,
// then reveals the page content underneath.
export default function GallerySplash({ children }) {
  const [phase, setPhase] = useState("intro"); // intro -> leaving -> done

  useEffect(() => {
    const leaveTimer = setTimeout(() => setPhase("leaving"), 2400);
    const doneTimer = setTimeout(() => setPhase("done"), 3300);
    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  return (
    <>
      {phase !== "done" && (
        <div className={`gs-overlay ${phase === "leaving" ? "gs-leaving" : ""}`}>
          <div className="gs-stage">
            <span className="gs-rule gs-rule-left" />
            <div className="gs-wordmark">
              <span className="gs-the">THE</span>
              <h1 className="gs-name">Old Gallery</h1>
              <span className="gs-est">EST. IN THE FORGOTTEN</span>
            </div>
            <span className="gs-rule gs-rule-right" />
          </div>
        </div>
      )}

      <div className={`gs-content ${phase === "intro" ? "gs-content-hidden" : ""}`}>
        {children}
      </div>
    </>
  );
}