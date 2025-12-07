import React, { useState } from "react";

const steps = [
  { id:1, title:"Consultation", body:"During the initial consultation, we will discuss your business goals, target audience and current marketing efforts." },
  { id:2, title:"Research and Strategy Development", body:"We research competitors, keywords and create a tailored strategy." },
  { id:3, title:"Implementation", body:"Implementation of campaigns and content creation." },
  { id:4, title:"Monitoring and Optimization", body:"We monitor performance and optimize." },
  { id:5, title:"Reporting and Communication", body:"Regular progress reports and communication." },
  { id:6, title:"Continual Improvement", body:"Iterate and improve based on data." }
];

export default function Process() {
  const [open, setOpen] = useState(1);

  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 py-16">
      <div className="mb-4"><span className="section-label">Our Working Process</span></div>

      <div className="flex flex-col gap-4">
        {steps.map(s => {
          const isOpen = open === s.id;
          return (
            <div key={s.id} className={`p-5 rounded-[28px] card-border ${isOpen ? "bg-positivusGreen" : "bg-white"}`}>
              <div onClick={() => setOpen(isOpen ? null : s.id)} className="flex justify-between items-center cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="text-xl font-semibold">{String(s.id).padStart(2,"0")}</div>
                  <div className="font-medium">{s.title}</div>
                </div>
                <div className="text-xl">{isOpen ? "−" : "+"}</div>
              </div>
              {isOpen && <p className="mt-3 text-neutral-800">{s.body}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
