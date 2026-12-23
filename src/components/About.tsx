import { Calendar, Code2, MapPin, Mail, Trophy, Users } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const statIcons = {
  calendar: Calendar,
  code: Code2,
  users: Users,
  trophy: Trophy,
};

export function About() {
  return (
    <section id="about" className="border-t border-slate-800/60 bg-[#080C18] py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Über mich
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {portfolioData.about.title}
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            {portfolioData.about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {portfolioData.about.languages.map((lang) => (
              <span
                key={lang.name}
                className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-300"
              >
                <strong className="text-white">{lang.name}:</strong> {lang.level}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2">
              <MapPin className="h-4 w-4 text-violet-400" />
              {portfolioData.location}
            </span>
            <a
              href={`mailto:${portfolioData.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 transition-colors hover:border-violet-500/40 hover:text-white"
            >
              <Mail className="h-4 w-4 text-blue-400" />
              {portfolioData.email}
            </a>
          </div>
        </div>

        {/* 2x2 Stats grid inspired by Image 1 */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          {portfolioData.about.stats.map((stat) => {
            const Icon = statIcons[stat.icon];
            return (
              <div
                key={stat.label}
                className="group rounded-2xl border border-slate-800/80 bg-[#0C1222]/90 p-6 transition-all hover:border-violet-500/40 hover:bg-[#10182E]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 text-violet-400 ring-1 ring-violet-500/30 transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-3xl font-extrabold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
