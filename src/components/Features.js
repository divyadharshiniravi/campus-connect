import React from "react";
import "./Features.css";
import { FaBox, FaUsers, FaCreditCard, FaHeadset } from "react-icons/fa";

export default function Features() {
  const features = [
    { title: "Easy Rentals", desc: "Rent and lend products easily.", icon: <FaBox /> },
    { title: "Student Community", desc: "Connect with students on campus.", icon: <FaUsers /> },
    { title: "Secure Payments", desc: "Safe and quick transactions.", icon: <FaCreditCard /> },
    { title: "24/7 Support", desc: "We’re always here to help.", icon: <FaHeadset /> },
  ];

  return (
    <section className="features" id="features">
      {features.map((f, idx) => (
        <div key={idx} className="feature-card">
          <div className="icon">{f.icon}</div>
          <h2>{f.title}</h2>
          <p>{f.desc}</p>
        </div>
      ))}
    </section>
  );
}
