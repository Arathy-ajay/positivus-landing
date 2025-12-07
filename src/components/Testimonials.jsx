import React from "react";

const items = [
  { quote: "We have seen a big boost in traffic.", author: "John Smith" },
  { quote: "Highly recommend Positivus for digital growth.", author: "Laura M." },
  { quote: "Their SEO expertise transformed our pipeline.", author: "Ben P." }
];

export default function Testimonials() {
  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 py-16">
      <div className="mb-4"><span className="section-label">Testimonials</span></div>

      <div className="grid md:grid-cols-3 gap-6">
        {items.map((t, i) => (
          <blockquote key={i} className="p-6 rounded-[28px] bg-positivusDark text-white">
            <p className="mb-4">“{t.quote}”</p>
            <footer className="text-sm font-semibold">{t.author}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
