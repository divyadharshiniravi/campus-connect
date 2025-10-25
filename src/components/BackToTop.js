import React, { useState, useEffect } from "react";
import "./BackToTop.css";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => setVisible(window.scrollY > 300));
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return visible && <button className="back-to-top" onClick={scrollToTop}>↑</button>;
}
