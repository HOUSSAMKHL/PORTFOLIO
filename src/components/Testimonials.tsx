import { Award, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Testimonials() {
  return (
    <section className="border-t border-slate-800/60 bg-[#080C18] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Studium, Ausbildung &amp; Zertifikate
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Qualifikationen &amp; Abschlüsse
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {portfolioData.qualifications.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0C1222] p-6 transition-colors hover:border-violet-500/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold text-violet-300">
                    {item.badge === "Zertifikat" ? (
                      <Award className="h-3.5 w-3.5" />
                    ) : (
                      <GraduationCap className="h-3.5 w-3.5" />
                    )}
                    {item.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{item.period}</span>
                </div>

                <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-blue-400">{item.institution}</p>
              </div>

              <p className="mt-5 border-t border-slate-800/80 pt-4 text-xs leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
