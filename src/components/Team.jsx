import React from "react";

const members = [
  { name: "John Smith", role: "CEO & Founder", desc: "10+ years experience in digital marketing." },
  { name: "Jane Doe", role: "Director of Operations", desc: "7+ years in project management." },
  { name: "Michael Brown", role: "Senior SEO Specialist", desc: "5+ years in SEO & content." },
  { name: "Emily Johnson", role: "PPC Manager", desc: "3+ years in paid search." },
  { name: "Brian Williams", role: "Social Media Specialist", desc: "4+ years in social media." },
  { name: "Sarah Kim", role: "Content Creator", desc: "2+ years writing & editing." }
];

export default function Team() {
  return (
    <section id="team" className="max-w-6xl mx-auto px-6 md:px-10 py-16">
      <div className="mb-4"><span className="section-label">Team</span></div>
      <p className="text-neutral-600 max-w-2xl mb-6">Meet the skilled and experienced team behind our successful digital marketing strategies</p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {members.map((m, i) => (
          <div key={i} className="p-4 bg-white rounded-[28px] card-border">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 rounded-full bg-positivusGreen flex items-center justify-center font-semibold">P</div>
              <div>
                <div className="font-semibold">{m.name}</div>
                <div className="text-sm text-neutral-600">{m.role}</div>
              </div>
            </div>
            <p className="text-sm text-neutral-700">{m.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <button className="px-4 py-2 border rounded">See all team</button>
      </div>
    </section>
  );
}
