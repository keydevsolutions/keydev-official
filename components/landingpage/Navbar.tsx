"use client";

import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
        <a href="#home" className="text-white">
          <span className="text-base sm:text-lg font-semibold">KeyDev Solutions</span>
        </a>
        <nav className="hidden items-center gap-6 lg:gap-8 md:flex">
          <a href="#home" className="text-sm font-medium text-white/80 hover:text-white">Home</a>
          <a href="#about" className="text-sm font-medium text-white/80 hover:text-white">About</a>
          <a href="#services" className="text-sm font-medium text-white/80 hover:text-white">Services</a>
          <a href="#contact" className="text-sm font-medium text-white/80 hover:text-white">Contact Us</a>
        </nav>
        <div className="md:hidden">
          <button
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-md p-2 text-white hover:bg-white/10"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="border-t border-white/10 bg-black/70 px-4 sm:px-6 py-3 sm:py-4 md:hidden">
          <div className="flex flex-col gap-3 sm:gap-4">
            <a onClick={() => setMobileOpen(false)} href="#home" className="text-sm font-medium text-white/90">Home</a>
            <a onClick={() => setMobileOpen(false)} href="#about" className="text-sm font-medium text-white/90">About</a>
            <a onClick={() => setMobileOpen(false)} href="#services" className="text-sm font-medium text-white/90">Services</a>
            <a onClick={() => { setMobileOpen(false); scrollToContact(); }} className="text-sm font-medium text-white/90">Contact Us</a>
          </div>
        </div>
      )}
    </header>
  );
}


