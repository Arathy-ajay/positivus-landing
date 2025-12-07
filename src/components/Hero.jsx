import React from "react";
import illustration from "../assets/hero.svg"; // <- make sure this file exists
 // <- make sure this file exists
export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 py-20 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h1 className="text-h1 font-bold leading-tight mb-6">
          Navigating the digital landscape for success
        </h1>
        <p className="text-lead text-neutral-700 max-w-xl mb-8">
          Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
        </p>

        <div className="flex gap-4 items-center">
          <button className="btn-dark">Book a consultation</button>
          
        </div>
      </div>

      <div className="flex justify-center md:justify-end">
        <img src={illustration} alt="hero illustration" className="w-[460px]" />
        
      
      </div>
    </section>
  );
}
