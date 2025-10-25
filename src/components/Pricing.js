import React from "react";
import "./Pricing.css";

export default function Pricing() {
  const plans = [
    { title: "Basic", price: "$0", desc: "Access to community and basic rentals" },
    { title: "Pro", price: "$9.99", desc: "Advanced features and priority support" },
    { title: "Premium", price: "$19.99", desc: "All features with unlimited access" },
  ];

  return (
    <section className="pricing" id="pricing">
      <h2>Our Plans</h2>
      <div className="pricing-cards">
        {plans.map((p, idx) => (
          <div key={idx} className="pricing-card">
            <h3>{p.title}</h3>
            <h4>{p.price}</h4>
            <p>{p.desc}</p>
            <button>Select</button>
          </div>
        ))}
      </div>
    </section>
  );
}
