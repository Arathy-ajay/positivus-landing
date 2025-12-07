// src/components/Services.jsx
import React from "react";
import ServicesCard from "./ServicesCard";

// import from src/assets (bundler resolves these)
import s1 from "../assets/services-1.svg";
import s2 from "../assets/services-2.svg";
import s3 from "../assets/services-3.svg";
import s4 from "../assets/services-4.svg";
import s5 from "../assets/services-5.svg";
import s6 from "../assets/services-6.svg";

export default function Services() {
  // Only one card will be green (variant: "green")
  const cards = [
    { id: 1, title: "Search engine optimization", variant: "light", illustration: s1 },
    { id: 2, title: "Pay-per-click advertising", variant: "green", illustration: s2 }, // GREEN
    { id: 3, title: "Social Media Marketing", variant: "dark", illustration: s3 },
    { id: 4, title: "Email Marketing", variant: "light", illustration: s4 },
    { id: 5, title: "Content Creation", variant: "green", illustration: s5 },
    { id: 6, title: "Analytics and Tracking", variant: "dark", illustration: s6 },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
      <div className="mb-6 flex items-start gap-8">
        <span className="section-label">Services</span>
        <p className="text-neutral-600 max-w-2xl">At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {cards.map((c) => (
          <ServicesCard
            key={c.id}
            variant={c.variant}
            title={c.title}
            illustration={c.illustration}
          />
        ))}
      </div>
    </section>
  );
}
