import React from "react";
import Navbar from "./components/Navbar";
import ParallaxHero from "./components/ParallaxHero";
import ExperienceSection from "./components/ExperienceSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-white text-slate-800 antialiased">
      <Navbar />
      <main>
        <ParallaxHero />
        <ExperienceSection />
      </main>
      <Footer />
    </div>
  );
}
