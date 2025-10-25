import React from "react";
import "./Hero.css";
import Typical from "react-typical";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Welcome to CampusConnect</h1>
        <p>
          <Typical
            steps={['Rent & Lend Easily', 2000, 'Connect with Students', 2000, 'Safe Payments', 2000]}
            loop={Infinity}
            wrapper="span"
          />
        </p>
        <div className="hero-buttons">
          <button>Get Started</button>
          <button className="secondary">Learn More</button>
        </div>
      </div>
    </section>
  );
}
