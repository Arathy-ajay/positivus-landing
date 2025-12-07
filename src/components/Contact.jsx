import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e) => {
    e.preventDefault();
    alert("Message sent (demo). Replace with API call.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 md:px-10 py-16">
      <div className="mb-4"><span className="section-label">Contact Us</span></div>

      <div className="grid md:grid-cols-2 gap-8">
        <form onSubmit={submit} className="bg-positivusLight p-6 rounded-[28px] card-border">
          <div className="flex gap-4 mb-4">
            <label className="flex items-center gap-2"><input type="radio" name="type" defaultChecked /> <span className="text-sm">Say Hi</span></label>
            <label className="flex items-center gap-2"><input type="radio" name="type" /> <span className="text-sm">Get a Quote</span></label>
          </div>

          <input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} placeholder="Name" className="w-full p-3 border rounded-md mb-3" />
          <input value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} placeholder="Email" className="w-full p-3 border rounded-md mb-3" />
          <textarea value={form.message} onChange={(e)=>setForm({...form,message:e.target.value})} placeholder="Message" className="w-full p-3 border rounded-md h-32 mb-4"></textarea>

          <button type="submit" className="btn-dark">Send Message</button>
        </form>

        <div className="p-6">
          <div className="bg-white rounded-[28px] card-border p-6">
            <h4 className="font-semibold mb-2">Let's make things happen</h4>
            <p className="text-neutral-700 mb-4">Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>
            <button className="px-4 py-2 bg-positivusDark text-white rounded">Get your free proposal</button>
          </div>
        </div>
      </div>
    </section>
  );
}
