import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

export default function ParallaxHero() {
  const profile = useSelector((s: RootState) => s.profile);
  const [offset, setOffset] = useState(0);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          setOffset(window.scrollY);
          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const bgStyle = { transform: `translateY(${offset * 0.2}px)` };
  const midStyle = { transform: `translateY(${offset * 0.45}px)` };
  const fgStyle = { transform: `translateY(${offset * 0.75}px)` };

  return (
    <section className="relative h-screen overflow-hidden" id="about">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1600&q=60')",
          ...bgStyle
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(2,6,23,0.35), rgba(2,6,23,0.6))",
          ...midStyle
        }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6 flex items-center h-full">
        <div className="text-white max-w-2xl" style={fgStyle as any}>
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
            {profile.name}
          </h1>
          <p className="mt-4 text-lg md:text-xl opacity-90">{profile.title}</p>
          <p className="mt-6 text-sm md:text-base leading-relaxed max-w-xl">
            {profile.summary}
          </p>
          <div className="mt-6">
            <a
              href="#experience"
              className="inline-block bg-white text-slate-900 px-5 py-3 rounded-lg font-medium shadow hover:scale-105 transition"
            >
              Lihat Pengalaman
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
