import React, { useRef, useState } from "react";
import "../css/Things.css";

const tabs = ["Moldavite", "Jewellery", "Collection 3"];

const products = [
  { id: 1, name: "old Tv", price: "$120.00", image: "/images/f.jpeg" },
  { id: 2, name: "old Device", price: "$85.00", image: "/images/g.jpeg" },
  { id: 3, name: "old toy", price: "$95.00", image: "/images/h.jpeg" },
  { id: 4, name: "old Coins", price: "$140.00", image: "/images/i.jpeg" },
  { id: 5, name: "old Ironbox", price: "$110.00", image: "/images/j.webp" },
  { id: 6, name: "old Key", price: "$99.00", image: "/images/k.jpg" },
  { id: 7, name: "old Lamp", price: "$130.00", image: "/images/a.jpeg" },
];

export default function Things() {
  const [activeTab, setActiveTab] = useState("Moldavite");
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.firstChild?.offsetWidth || 300;
    scrollRef.current.scrollBy({
      left: direction === "right" ? cardWidth + 24 : -(cardWidth + 24),
      behavior: "smooth",
    });
  };

  return (
    <section className="fc-section">
      <span className="fc-badge">FEATURED COLLECTIONS</span>

      <div className="fc-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`fc-tab ${activeTab === tab ? "fc-tab-active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="fc-scroll-row" ref={scrollRef}>
        {products.map((product) => (
          <div key={product.id} className="fc-product-card">
            <div className="fc-product-image-wrap">
              <img src={product.image} alt={product.name} className="fc-product-image" />
              <button className="fc-plus-btn" aria-label="Add to cart">
                +
              </button>
            </div>
            <div className="fc-product-info">
              <p className="fc-product-name">{product.name}</p>
              <span className="fc-product-price">{product.price}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="fc-footer">
        <div className="fc-divider" />
        <div className="fc-controls">
          <button className="fc-arrow-btn" onClick={() => scroll("left")} aria-label="Scroll left">
            ‹
          </button>
          <button className="fc-view-all-btn">
            View All Products <span className="fc-arrow-icon">↗</span>
          </button>
          <button className="fc-arrow-btn" onClick={() => scroll("right")} aria-label="Scroll right">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}