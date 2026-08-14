import React from "react";
import "../css/Home.css";

// Fonts used to match the screenshot:
// - Display serif (logo, headline): "Playfair Display" (Google Fonts)
// - Body / nav / UI: "Inter" (Google Fonts)
// See the top of Home.css for the <link> tags to add to your HTML head.

const products = [
  {
    id: 1,
    name: "Product Name",
    price: "$120.00",
    image: "/images/d.jpeg",
    alt: "Handmade ceramic bowl",
  },
  {
    id: 2,
    name: "Product Name",
    price: "$95.00",
    image: "/images/e.jpeg",
    alt: "Glazed ceramic vase",
  },
];

const navLinks = ["Home", "Shop All", "New In", "Collections", "Sale", "About", "Journal", "Contact"];

const features = [
  { label: "Quality Assured", icon: "/images/icon2.png" },
  { label: "Handpicked Items", icon: "/images/icon3.png" },
  { label: "Easy Returns", icon: "/images/icon1.jpg" },
  { label: "Fast Shipping", icon: "/images/icon4.png" },
  { label: "Secure Checkout", icon: "/images/icon5.jpg" },
];

export default function Home() {
  return (
    <div className="home-page">
      {/* Header */}
      <header className="home-header">
        <div className="home-logo">VARIOUS</div>

        <nav className="home-nav">
          {navLinks.map((link) => (
            <a key={link} href="#" className="home-nav-link">
              {link}
            </a>
          ))}
        </nav>

        <div className="home-icon-group">
         <img src="/images/o.png" alt="Search" className="home-icon" />
         <img src="/images/p.png" alt="Account" className="home-icon" />
         <img src="/images/m.png" alt="Cart" className="home-icon" />
         </div>
      </header>

      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero-left">
          <h1 className="home-headline">
            You Are a
            <br />
            <em className="home-headline-italic">Various Creator</em>
          </h1>
          <p className="home-hero-text">
            Thoughtfully sourced pieces chosen for their character, quality and story.
            Explore a collection built around care and craftsmanship.
          </p>
          <button className="home-shop-btn">
            Shop Now <span className="home-arrow">↗</span>
          </button>
        </div>

        {products.map((product) => (
          <div key={product.id} className="home-product-card">
            <div className="home-product-image-wrap">
              <img
                src={product.image}
                alt={product.alt}
                className="home-product-image"
              />
              <button className="home-plus-btn" aria-label="Add to cart">
                +
              </button>
            </div>
            <div className="home-product-info">
              <p className="home-product-name">{product.name}</p>
              <span className="home-product-price">{product.price}</span>
            </div>
          </div>
        ))}

        {/* Carousel dots */}
        <div className="home-dots">
          <span className="home-dot home-dot-active" />
          <span className="home-dot" />
          <span className="home-dot" />
        </div>
      </section>

      {/* Feature bar */}
      <footer className="home-feature-bar">
        {features.map((feature) => (
          <div key={feature.label} className="home-feature-item">
            <img
              src={feature.icon}
              alt={feature.label}
              className="home-feature-icon"
            />
            <span className="home-feature-text">{feature.label}</span>
          </div>
        ))}
      </footer>
    </div>
  );
}