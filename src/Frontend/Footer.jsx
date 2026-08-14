import React from "react";
import "../css/Footer.css";

const marqueeItems = [
  "FAST SHIPPING",
  "QUALITY ASSURED",
  "HANDPICKED ITEMS",
  "EASY RETURNS",
];

const footerColumns = [
  {
    title: "SHOP",
    links: [
      "All Products",
      "New In",
      "Bestsellers",
      "On Sale",
      "Gift Ideas",
      "Coming Soon",
      "Archive",
    ],
  },
  {
    title: "COLLECTIONS",
    links: [
      "Explore by Style",
      "Natural Materials",
      "Limited Editions",
      "Bundles & Sets",
      "Gift Sets",
    ],
  },
  {
    title: "COMPANY",
    links: [
      "Our Story",
      "How It Works",
      "Quality Promise",
      "Sustainability",
      "Journal",
    ],
  },
  {
    title: "HELP",
    links: [
      "FAQ",
      "Shipping & Returns",
      "Track My Order",
      "Contact Us",
      "Wholesale",
    ],
  },
];

const bottomLinks = ["Privacy Policy", "Terms of Service", "Refund Policy"];

export default function Footer() {
  const marqueeLoop = [...marqueeItems, ...marqueeItems];

  return (
    <footer className="footer">
      {/* Scrolling ticker */}
      <div className="footer-marquee">
        <div className="footer-marquee-track">
          {marqueeLoop.map((item, i) => (
            <span key={i} className="footer-marquee-item">
              <span className="footer-marquee-dot">•</span> {item}
            </span>
          ))}
        </div>
      </div>

      {/* CTA block */}
      <div className="footer-cta">
        <div className="footer-cta-left">
          <p className="footer-eyebrow">VARIOUS · CURATED WITH CARE</p>
          <h2 className="footer-heading">
            Shop
            <br />
            <em className="footer-heading-italic">Various Creators</em>
          </h2>
        </div>

        <div className="footer-cta-right">
          <p className="footer-cta-text">
            Various is a curated collection of thoughtfully sourced products,
            chosen for quality, character and craftsmanship. Each item is
            clearly photographed and described so you always know exactly
            what you're getting.
          </p>
          <button className="footer-shop-btn">
            SHOP NOW <span className="footer-arrow">→</span>
          </button>
        </div>
      </div>

      {/* Link columns */}
      <div className="footer-columns">
        {footerColumns.map((col) => (
          <div key={col.title} className="footer-column">
            <p className="footer-column-title">{col.title}</p>
            <ul className="footer-column-list">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="footer-column-link">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer-column footer-subscribe-column">
          <p className="footer-column-title">STAY IN TOUCH</p>
          <p className="footer-subscribe-text">
            New arrivals, behind-the-scenes stories and exclusive offers —
            delivered straight to your inbox.
          </p>
          <form className="footer-subscribe-form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="footer-subscribe-input"
            />
            <button type="submit" className="footer-subscribe-btn">
              SUBSCRIBE
            </button>
          </form>

          <div className="footer-contact-row">
            <span className="footer-contact-icon">✉</span>
            <span>hello@various.com</span>
          </div>
          <div className="footer-contact-row">
            <span className="footer-contact-icon">📍</span>
            <span>New Zealand</span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p className="footer-copyright">© 2025 Various. All rights reserved.</p>

        <div className="footer-bottom-links">
          {bottomLinks.map((link) => (
            <a key={link} href="#" className="footer-bottom-link">
              {link}
            </a>
          ))}
        </div>

        <div className="footer-socials">
          <a href="#" className="footer-social-icon" aria-label="Facebook">f</a>
          <a href="#" className="footer-social-icon" aria-label="Twitter">𝕏</a>
          <a href="#" className="footer-social-icon" aria-label="Instagram">◎</a>
        </div>
      </div>
    </footer>
  );
}