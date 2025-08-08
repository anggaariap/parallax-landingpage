import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import type { Experience } from "../store/slices/profileSlice";

function ExperienceCard({ exp }: { exp: Experience }) {
  return (
    <article className="bg-white/90 rounded-xl shadow-md p-6 border">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-lg bg-slate-100 flex items-center justify-center text-sm font-semibold">
          {exp.company.split(" ").slice(0, 2).map(w => w[0]).join("")}
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">{exp.role}</h3>
          <div className="text-sm text-slate-500">
            {exp.company} • {exp.period}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-700">{exp.description}</p>
      {exp.bullets?.length ? (
        <ul className="mt-3 list-disc list-inside text-sm text-slate-600 space-y-1">
          {exp.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

export default function ExperienceSection() {
  const experiences = useSelector(
    (state: RootState) => state.profile.experiences
  );

  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8">Pengalaman Kerja</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map(exp => (
            <ExperienceCard key={exp.id} exp={exp} />
          ))}
        </div>
      </div>
    </section>
  );
}