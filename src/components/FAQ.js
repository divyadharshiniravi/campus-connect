import React, { useState } from "react";
import "./FAQ.css";

export default function FAQ() {
  const faqs = [
    { question: "How do I rent products?", answer: "Sign up and browse available items to rent." },
    { question: "Is payment secure?", answer: "Yes! We use secure payment gateways." },
    { question: "Can I connect with other students?", answer: "Absolutely, join our student community." },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => setOpenIndex(openIndex === index ? null : index);

  return (
    <section className="faq" id="faq">
      <h2>FAQ</h2>
      {faqs.map((f, idx) => (
        <div key={idx} className="faq-item">
          <h3 onClick={() => toggle(idx)}>{f.question}</h3>
          {openIndex === idx && <p>{f.answer}</p>}
        </div>
      ))}
    </section>
  );
}
