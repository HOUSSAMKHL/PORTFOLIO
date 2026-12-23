import { ArrowUpRight, Download, Mail, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-grid-pattern pb-20 pt-16 sm:pt-24 lg:pb-28 lg:pt-28"
    >
      {/* Ambient radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left column */}
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-violet-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {portfolioData.availability}
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            {portfolioData.headlinePrefix}{" "}
            <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">
              {portfolioData.name}
            </span>
            <br />
            <span className="text-slate-100">{portfolioData.headlineSuffix}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {portfolioData.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:scale-[1.02] hover:brightness-110"
            >
              Projekte ansehen
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur transition-colors hover:border-slate-600 hover:bg-slate-800/80"
            >
              <Download className="h-4 w-4 text-violet-400" />
              Lebenslauf anfragen
            </a>
          </div>

          {/* Tech stack strip + social links */}
          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                Technologien &amp; Stack
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {portfolioData.techStackBadges.map((tech) => (
                  <span
                    key={tech.name}
                    title={tech.name}
                    className={`inline-flex h-9 items-center justify-center rounded-lg border px-2.5 font-mono text-xs font-bold ${tech.color}`}
                  >
                    {tech.short}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={portfolioData.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-violet-500/50 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={portfolioData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-blue-500/50 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${portfolioData.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-violet-500/50 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Glowing visual + floating code card */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            {/* Glowing backdrop circle */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-violet-600/40 via-indigo-500/30 to-blue-500/40 blur-2xl" />

            {/* Main glassmorphic profile/workspace card */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-700/60 bg-slate-900/70 p-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-lg font-bold text-white shadow-lg shadow-violet-600/30">
                    {portfolioData.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{portfolioData.fullName}</p>
                    <p className="text-xs text-slate-400">{portfolioData.role}</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                  Verfügbar
                </span>
              </div>

              {/* Code snippet block inspired by Image 1 */}
              <div className="mt-5 rounded-2xl border border-slate-800 bg-[#070B16] p-4 font-mono text-xs leading-relaxed shadow-inner">
                <div className="mb-3 flex items-center justify-between text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="flex items-center gap-1 text-[11px]">
                    <Terminal className="h-3 w-3 text-violet-400" />
                    developer.ts
                  </span>
                </div>
                <pre className="overflow-x-auto text-slate-300">
                  <code>
                    <span className="text-violet-400">const</span>{" "}
                    <span className="text-blue-300">entwickler</span>{" "}
                    <span className="text-slate-500">=</span> {"{"}
                    {"\n"}  name: <span className="text-emerald-300">&apos;{portfolioData.fullName}&apos;</span>,
                    {"\n"}  ziel: <span className="text-emerald-300">&apos;Ausbildung Fachinformatiker (DE)&apos;</span>,
                    {"\n"}  stack: [<span className="text-amber-300">&apos;Next.js&apos;</span>,{" "}
                    <span className="text-amber-300">&apos;TypeScript&apos;</span>,{" "}
                    <span className="text-amber-300">&apos;Laravel&apos;</span>],
                    {"\n"}  sprachen: [<span className="text-amber-300">&apos;AR&apos;</span>,{" "}
                    <span className="text-amber-300">&apos;FR&apos;</span>,{" "}
                    <span className="text-amber-300">&apos;EN&apos;</span>,{" "}
                    <span className="text-amber-300">&apos;DE (B1)&apos;</span>],
                    {"\n"}  umzugsbereit: <span className="text-violet-400">true</span>,
                    {"\n"}
                    {"}"};
                  </code>
                </pre>
              </div>

              {/* Mini metrics row */}
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                  <p className="text-lg font-bold text-white">16,42</p>
                  <p className="text-[11px] text-slate-400">Diplom / 20</p>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                  <p className="text-lg font-bold text-violet-400">19,50</p>
                  <p className="text-[11px] text-slate-400">Projekt / 20</p>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                  <p className="text-lg font-bold text-blue-400">B1</p>
                  <p className="text-[11px] text-slate-400">Deutsch</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
