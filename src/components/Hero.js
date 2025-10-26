import React from "react";
import { TypeAnimation } from "react-type-animation";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Welcome to CampusConnect</h1>
        <p>
          <TypeAnimation
            sequence={[
              'Rent & Lend Easily', 2000,
              'Connect with Students', 2000,
              'Safe Payments', 2000
            ]}
            speed={50}
            repeat={Infinity}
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
