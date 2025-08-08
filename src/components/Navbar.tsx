import React from "react";

export default function Navbar() {
  return (
    <header className="fixed w-full z-30">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="font-bold text-lg">Angga Aria</div>
        <div className="hidden md:flex gap-6 text-sm">
          <a href="#about" className="hover:underline">About</a>
          <a href="#experience" className="hover:underline">Experience</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>
      </nav>
    </header>
  );
}