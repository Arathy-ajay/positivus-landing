import React from "react";

export default function Navbar() {
  return (
    <header className="fixed w-full bg-white z-50 top-0 left-0 border-b border-transparent">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-sm bg-positivusDark text-white flex items-center justify-center font-bold">✦</div>
          <div className="text-lg font-semibold">Positivus</div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-600">
          <a className="hover:text-positivusDark" href="#about">About us</a>
          <a className="hover:text-positivusDark" href="#services">Services</a>
          <a className="hover:text-positivusDark" href="#cases">Use Cases</a>
          <a className="hover:text-positivusDark" href="#pricing">Pricing</a>
          <a className="hover:text-positivusDark" href="#blog">Blog</a>
        </nav>

        <div>
          <button className="px-4 py-2 border rounded-md text-sm border-neutral-800">Request a quote</button>
        </div>
      </div>
    </header>
  );
}
