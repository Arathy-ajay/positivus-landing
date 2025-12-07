import React from "react";
import Logotype from "../assets/Logotypes.svg";
export default function Logos() {
  return (  
    <section className="py-10 bg-neutral-100">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-wrap justify-center items-center gap-8">
        <img src={Logotype} alt="Logotype" className="logo h-12 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition" />
        </div>
    </section>
  );
}