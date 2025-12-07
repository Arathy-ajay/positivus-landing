import React from "react";

export default function Footer() {
  return (
    <footer className="bg-positivusDark text-white mt-12">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-12 grid md:grid-cols-3 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded bg-white text-positivusDark flex items-center justify-center font-bold">✦</div>
            <div className="font-semibold">Positivus</div>
          </div>
          <p className="text-sm text-neutral-300">Email: info@positivus.com<br/>Phone: 555-567-8901</p>
        </div>

        <div className="hidden md:block">
          <ul className="space-y-2 text-sm">
            <li>About us</li>
            <li>Services</li>
            <li>Use Cases</li>
            <li>Pricing</li>
            <li>Blog</li>
          </ul>
        </div>

        <div className="bg-[#22232A] p-4 rounded-lg">
          <form onSubmit={(e)=>e.preventDefault()} className="flex gap-2">
            <input placeholder="Email" className="px-3 py-2 rounded-md w-full bg-transparent border border-neutral-600 text-sm" />
            <button className="bg-positivusGreen text-black px-4 py-2 rounded-md text-sm">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="border-t border-neutral-700 text-center py-4 text-xs text-neutral-400">
        © {new Date().getFullYear()} Positivus. All rights reserved.
      </div>
    </footer>
  );
}
