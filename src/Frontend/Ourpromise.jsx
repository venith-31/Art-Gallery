import React from "react";
import "../css/OurPromise.css";

const steps = [
  {
    id: 1,
    title: "1. Browse the range",
    text: "Explore the collection and find items that catch your eye.",
    image: "/images/a.jpeg",
  },
  {
    id: 2,
    title: "2. Share your preferences",
    text: "Tell us your style, budget or occasion and we'll narrow it down.",
    image: "/images/b.jpeg",
  },
  {
    id: 3,
    title: "3. We'll guide you",
    text: "Get a personalised recommendation before you order.",
    image: "/images/c.jpeg",
  },
];

export default function OurPromise() {
  return (
    <section className="op-section">
      {/* Top block: promise text + layered images */}
      <div className="op-grid">
        <div className="op-left">
          <span className="op-badge">OUR PROMISE</span>
          <h2 className="op-heading">
            The Exact Piece You See Is the Piece You Receive
          </h2>
          <p className="op-text">
            Every item is photographed clearly and listed with key details like
            origin, materials and condition, so you can shop with confidence.
          </p>
          <button className="op-btn">
            Learn More <span className="op-arrow">›</span>
          </button>
        </div>

        <div className="op-right">
          <svg
            className="op-circles"
            viewBox="0 0 500 500"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="250" cy="250" r="60" />
            <circle cx="250" cy="250" r="90" />
            <circle cx="250" cy="250" r="120" />
            <circle cx="250" cy="250" r="150" />
          </svg>

          <div className="op-image-back">
            <img src="/images/n.jpeg" alt="Ceramic bowl" />
          </div>

          <div className="op-image-front">
            <img src="/images/q.jpeg" alt="Bowl with stone" />
          </div>
        </div>
      </div>

      {/* Continuation: "Not sure which one fits?" help card */}
      <div className="op-help-card">
        <div className="op-help-left">
          <div className="op-help-icon">
            <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="22" r="18" />
              <path d="M24 30 L18 38 L22 30" fill="currentColor" stroke="none" />
              <path d="M14 18 C16 14, 20 22, 22 17 C24 12, 28 22, 32 16" />
            </svg>
          </div>
          <h3 className="op-help-heading">
            Not sure which
            <br />
            one fits?
          </h3>
          <p className="op-help-text">
            Send us a message with what you're looking for and we'll help you
            find the perfect match.
          </p>
          <button className="op-help-btn">
            Get in Touch <span className="op-arrow">›</span>
          </button>
        </div>

        <div className="op-help-right">
          {steps.map((step) => (
            <div key={step.id} className="op-step-row">
              <img src={step.image} alt={step.title} className="op-step-image" />
              <div className="op-step-text">
                <p className="op-step-title">{step.title}</p>
                <p className="op-step-desc">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}