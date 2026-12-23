import type { ReactNode } from "react";
import { portfolioData } from "@/data/portfolio";

type TechId = (typeof portfolioData.techMarquee)[number]["id"];

const techIcons: Record<TechId, ReactNode> = {
  html5: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#E34F26" />
      <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12Z" fill="#EF652A" />
      <path d="M7.5 8h9l-.3 2.5H9.9l.2 2.2h5.9l-.5 5.1-3.5 1-3.5-1-.2-2.6h2.3l.1 1.1 1.3.4 1.3-.4.2-1.8H8L7.5 8Z" fill="#fff" />
    </svg>
  ),
  css3: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#1572B6" />
      <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12Z" fill="#33A9DC" />
      <path d="M7.5 8h9l-.3 2.5H12l-.1 1.2h4l-.4 5.1-3.5 1-3.5-1-.2-2.4h2.3l.1 1 1.3.4 1.3-.4.2-1.7H8.1l.2-2.2h4.1l.2-1.2H7.7L7.5 8Z" fill="#fff" />
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2.5" fill="#F7DF1E" />
      <path
        d="M11 16.8c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.5.6.8.6.4 0 .6-.2.6-.8v-4.3H11v4.3Zm6.5-.2c0 1.4-1 2.3-2.6 2.3-1.2 0-2.1-.5-2.6-1.4l1.2-.8c.3.5.8.8 1.4.8.6 0 1-.3 1-.7 0-.5-.4-.7-1.2-1l-.4-.2c-1.2-.5-1.9-1.1-1.9-2.3 0-1.2 1-2.1 2.4-2.1 1.1 0 1.9.4 2.4 1.2l-1.2.8c-.3-.4-.6-.6-1.2-.6-.5 0-.8.3-.8.6 0 .4.3.6 1 .9l.4.2c1.4.6 2.1 1.2 2.1 2.3Z"
        fill="#111827"
      />
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2.5" fill="#3178C6" />
      <path
        d="M10.8 12.2H8.9V18H7.1v-5.8H5.2v-1.5h5.6v1.5Zm6.9 3.7c0 1.4-1.1 2.2-2.7 2.2-1.2 0-2.2-.4-2.8-1.1l1-1.1c.5.5 1.1.8 1.8.8.6 0 1-.2 1-.7 0-.4-.3-.6-1.2-.9l-.5-.2c-1.2-.4-2-1-2-2.2 0-1.3 1.1-2.2 2.6-2.2 1.1 0 2 .3 2.6 1l-1 1.1c-.4-.4-.9-.6-1.6-.6-.5 0-.9.2-.9.6 0 .4.3.6 1.1.9l.5.2c1.3.4 2.1 1 2.1 2.2Z"
        fill="#fff"
      />
    </svg>
  ),
  react: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <circle cx="12" cy="12" r="2" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
    </svg>
  ),
  nextjs: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <circle cx="12" cy="12" r="9" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.4" />
      <path d="M9 15.5V8.5l7.2 9.2" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 8.5v4.5" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <path
        d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4.9.9 2 2 4.3 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-.9-.9-2-2-4.3-2Zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4.9.9 2 2 4.3 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-.9-.9-2-2-4.3-2Z"
        fill="#38BDF8"
      />
    </svg>
  ),
  git: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <path d="M12 2.5 21.5 12 12 21.5 2.5 12 12 2.5Z" fill="#F05032" />
      <circle cx="12" cy="9" r="1.4" fill="#fff" />
      <circle cx="12" cy="15.5" r="1.4" fill="#fff" />
      <circle cx="15.5" cy="12" r="1.4" fill="#fff" />
      <path d="M12 10.4v3.7M12.9 9.8l1.8 1.6" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  firebase: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <path d="M6.2 17.6 8.6 3.5c.1-.6.9-.7 1.2-.2l2.5 4.7-6.1 9.6Z" fill="#FFA000" />
      <path d="m6.2 17.6 9.5-9.5c.4-.4 1.1-.2 1.2.4l1.5 9.1-6.2 3.5-6-3.5Z" fill="#FFCA28" />
      <path d="m6.2 17.6 6.1-9.6 2.6 4.8-8.7 4.8Z" fill="#F57C00" />
    </svg>
  ),
  laravel: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <path
        d="m4 6.5 4-2.2 4 2.2v4.6l4-2.2 4 2.2v4.6l-4 2.2-4-2.2-4 2.2-4-2.2V6.5Z"
        stroke="#FF2D20"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M8 4.3v11.4M12 6.5v9.2M16 8.9v9" stroke="#FF2D20" strokeWidth="1.4" />
    </svg>
  ),
  php: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <ellipse cx="12" cy="12" rx="9.5" ry="5.5" fill="#777BB4" />
      <text x="12" y="14.5" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="800" fontFamily="sans-serif">
        PHP
      </text>
    </svg>
  ),
  mysql: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <ellipse cx="12" cy="6.5" rx="6.5" ry="2.5" stroke="#00758F" strokeWidth="1.6" />
      <path d="M5.5 6.5v11c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-11" stroke="#00758F" strokeWidth="1.6" />
      <path d="M5.5 12c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5" stroke="#F29111" strokeWidth="1.6" />
    </svg>
  ),
  redux: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <path
        d="M15.2 16.8c2.2-.2 3.8-1.7 3.8-3.7 0-1.6-1-3-2.5-3.4M8.5 17.5c-2.1-.6-3.5-2.4-3.5-4.4 0-2.5 2-4.5 4.5-4.5 1.3 0 2.5.6 3.3 1.5"
        stroke="#764ABC"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="15.5" cy="9.5" r="1.4" fill="#764ABC" />
      <circle cx="8.5" cy="17.5" r="1.4" fill="#764ABC" />
      <circle cx="12" cy="6" r="1.4" fill="#764ABC" />
    </svg>
  ),
  netlify: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <path d="M12 2.5 21.5 12 12 21.5 2.5 12 12 2.5Z" fill="#00C7B7" fillOpacity="0.18" stroke="#00C7B7" strokeWidth="1.5" />
      <path d="M7.5 12h9M12 7.5v9" stroke="#00C7B7" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  genkit: (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
      <path
        d="M12 3.5 14.3 9.7 20.5 12l-6.2 2.3L12 20.5l-2.3-6.2L3.5 12l6.2-2.3L12 3.5Z"
        fill="#A78BFA"
        fillOpacity="0.25"
        stroke="#A78BFA"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export function Skills() {
  const marqueeItems = [...portfolioData.techMarquee, ...portfolioData.techMarquee];

  return (
    <section id="skills" className="border-t border-slate-800/60 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            EDV-Kenntnisse
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tech Stack &amp; Tools
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Praxiserprobte Technologien in Frontend-Entwicklung, Backend-APIs, Datenbanken und modernen DevOps-Workflows.
          </p>
        </div>

        {/* Infinite moving tech stack marquee bar */}
        <div className="relative mt-10 overflow-hidden py-2">
          {/* Left & right fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#060913] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#060913] to-transparent sm:w-28"
          />

          <div className="animate-marquee flex gap-4">
            {marqueeItems.map((tech, index) => (
              <div
                key={`${tech.id}-${index}`}
                className="flex h-24 w-24 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-slate-800/80 bg-[#0C1222]/90 px-3 transition-colors hover:border-violet-500/50 hover:bg-[#10182E]"
              >
                {techIcons[tech.id]}
                <span className="text-[11px] font-medium text-slate-300">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed skill proficiency bars */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skills.map((skill) => (
            <div
              key={skill.name}
              className="rounded-2xl border border-slate-800/80 bg-[#0C1222]/80 p-5 transition-all hover:border-slate-700 hover:bg-[#10182E]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 font-mono text-xs font-bold text-slate-200">
                    {skill.badge}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{skill.name}</h3>
                    <p className="text-xs text-slate-500">{skill.category}</p>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-slate-300">
                  {skill.level}%
                </span>
              </div>

              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
