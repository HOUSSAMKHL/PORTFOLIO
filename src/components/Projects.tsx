"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Lock, Maximize2, X } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { portfolioData, type ProjectCategory, type ProjectItem } from "@/data/portfolio";

const categories: ProjectCategory[] = ["Alle", "ERP & CRM", "Full-Stack", "REST-API", "Frontend"];

const accentStyles: Record<ProjectItem["accent"], { gradient: string; pill: string; bar: string }> = {
  violet: {
    gradient: "from-violet-600/30 via-indigo-600/20 to-slate-900",
    pill: "border-violet-500/30 bg-violet-500/10 text-violet-300",
    bar: "bg-violet-500",
  },
  blue: {
    gradient: "from-blue-600/30 via-sky-600/20 to-slate-900",
    pill: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    bar: "bg-blue-500",
  },
  cyan: {
    gradient: "from-cyan-600/30 via-teal-600/20 to-slate-900",
    pill: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
    bar: "bg-cyan-400",
  },
  emerald: {
    gradient: "from-emerald-600/30 via-teal-600/20 to-slate-900",
    pill: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    bar: "bg-emerald-400",
  },
};

function ProjectPreview({
  project,
  onOpenLightbox,
}: {
  project: ProjectItem;
  onOpenLightbox: (project: ProjectItem, index: number) => void;
}) {
  const [imgIndex, setImgIndex] = useState(0);
  const style = accentStyles[project.accent];
  const images = project.images ?? [];

  if (images.length > 0) {
    const currentSrc = images[imgIndex] ?? images[0];
    const hasMultiple = images.length > 1;

    return (
      <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-slate-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={currentSrc}
          alt={`${project.title} (${imgIndex + 1}/${images.length})`}
          onClick={() => onOpenLightbox(project, imgIndex)}
          className="h-full w-full cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C1222]/85 via-transparent to-black/35"
        />

        <span className="absolute left-3.5 top-3 rounded-md bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-200 backdrop-blur">
          {project.number}
        </span>

        <div className="absolute right-3.5 top-3 flex items-center gap-1.5">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium backdrop-blur ${style.pill}`}
          >
            {project.category}
          </span>
          <button
            type="button"
            onClick={() => onOpenLightbox(project, imgIndex)}
            aria-label={`${project.title} vergrößern`}
            className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-slate-950/75 text-slate-200 backdrop-blur transition-colors hover:bg-slate-900 hover:text-white"
          >
            <Maximize2 className="h-3 w-3" />
          </button>
        </div>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setImgIndex((prev) => (prev - 1 + images.length) % images.length);
              }}
              aria-label="Vorheriges Bild"
              className="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-slate-950/75 text-white backdrop-blur transition-all hover:bg-violet-600"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setImgIndex((prev) => (prev + 1) % images.length);
              }}
              aria-label="Nächstes Bild"
              className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-slate-950/75 text-white backdrop-blur transition-all hover:bg-violet-600"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slate-950/75 px-2.5 py-1 backdrop-blur">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setImgIndex(idx);
                  }}
                  aria-label={`Bild ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === imgIndex ? "w-4 bg-violet-400" : "w-1.5 bg-slate-500 hover:bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br ${style.gradient} p-4`}
    >
      <span className="absolute left-3.5 top-3 rounded-md bg-slate-950/70 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-300 backdrop-blur">
        {project.number}
      </span>
      <span
        className={`absolute right-3.5 top-3 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${style.pill}`}
      >
        {project.category}
      </span>

      <div className="mt-7 h-full rounded-xl border border-white/10 bg-[#070B16]/90 p-3 shadow-2xl">
        <div className="mb-2.5 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-600" />
          <span className="h-2 w-2 rounded-full bg-slate-600" />
          <span className="h-2 w-2 rounded-full bg-slate-600" />
          <div className="ml-2 h-2 w-24 rounded-full bg-slate-800" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2 space-y-2 rounded-lg bg-slate-900/90 p-2.5">
            <div className={`h-2 w-16 rounded-full ${style.bar}`} />
            <div className="h-2 w-full rounded-full bg-slate-800" />
            <div className="h-2 w-4/5 rounded-full bg-slate-800" />
          </div>
          <div className="space-y-2 rounded-lg bg-slate-900/90 p-2">
            <div className="h-8 rounded bg-slate-800/90" />
            <div className="h-8 rounded bg-slate-800/60" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("Alle");
  const [lightbox, setLightbox] = useState<{ project: ProjectItem; index: number } | null>(null);

  const filteredProjects =
    activeCategory === "Alle"
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.category === activeCategory);

  const lightboxImages = lightbox?.project.images ?? [];

  return (
    <section id="projects" className="border-t border-slate-800/60 bg-[#080C18] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              Ausgewählte Projekte
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Aktuelle Projekte &amp; Praxis
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-md shadow-violet-600/25"
                      : "border border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0C1222] transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-950/30"
            >
              <ProjectPreview
                project={project}
                onOpenLightbox={(p, idx) => setLightbox({ project: p, index: idx })}
              />

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-violet-400">{project.subtitle}</p>
                <h3 className="mt-1 text-lg font-bold text-white transition-colors group-hover:text-violet-300">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4">
                  <a
                    href={project.liveUrl}
                    target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                    rel={project.liveUrl.startsWith("http") ? "noreferrer" : undefined}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-violet-400 transition-colors hover:text-violet-300"
                  >
                    {project.liveUrl.startsWith("http") ? "Live-Demo" : "Demo auf Anfrage"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  {project.isPrivate ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Lock className="h-3.5 w-3.5" />
                      Intern (Privat)
                    </span>
                  ) : (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} Quellcode`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition-colors hover:text-white"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox modal for inspecting project screenshots */}
      {lightbox && lightboxImages.length > 0 && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B101E] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <div>
                <h4 className="text-sm font-bold text-white">{lightbox.project.title}</h4>
                <p className="text-xs text-slate-400">
                  Bild {lightbox.index + 1} von {lightboxImages.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Schließen"
                className="rounded-lg border border-slate-800 p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex max-h-[75vh] items-center justify-center bg-black/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxImages[lightbox.index]}
                alt={`${lightbox.project.title} Ansicht ${lightbox.index + 1}`}
                className="max-h-[75vh] w-auto object-contain"
              />

              {lightboxImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + lightboxImages.length) % lightboxImages.length,
                            }
                          : null
                      )
                    }
                    aria-label="Vorheriges Bild"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-slate-950/80 text-white hover:bg-violet-600"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % lightboxImages.length,
                            }
                          : null
                      )
                    }
                    aria-label="Nächstes Bild"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-slate-950/80 text-white hover:bg-violet-600"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
