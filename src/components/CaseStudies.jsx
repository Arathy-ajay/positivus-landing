import React from "react";

const data = [
  { id:1, title:"Local restaurant increase", desc:"Implemented targeted PPC & SEO, 50% increase." },
  { id:2, title:"B2B software growth", desc:"SEO strategy led to 200% organic traffic increase." },
  { id:3, title:"National retail chain", desc:"Social campaign improved conversions by 25%." }
];

export default function CaseStudies() {
  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 py-16">
      <div className="mb-4"><span className="section-label">Case Studies</span></div>
      <div className="bg-positivusDark text-white p-8 rounded-[28px] grid md:grid-cols-3 gap-6">
        {data.map(c => (
          <div key={c.id}>
            <h4 className="font-semibold mb-2">{c.title}</h4>
            <p className="text-sm text-neutral-300 mb-4">{c.desc}</p>
            <a className="inline-flex items-center gap-2 text-positivusGreen font-semibold" href="#">Learn more →</a>
          </div>
        ))}
      </div>
    </section>
  );
}
