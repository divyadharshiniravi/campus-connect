import React from "react";
import "./Testimonials.css";

export default function Testimonials() {
  const testimonials = [
    { name: "Alice", text: "CampusConnect made renting books so easy!" },
    { name: "Bob", text: "I connected with my campus community quickly." },
    { name: "Charlie", text: "Payments are safe and super quick!" },
  ];

  return (
    <section className="testimonials">
      <h2>What Students Say</h2>
      <div className="testimonial-cards">
        {testimonials.map((t, idx) => (
          <div key={idx} className="testimonial-card">
            <p>"{t.text}"</p>
            <h4>- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
