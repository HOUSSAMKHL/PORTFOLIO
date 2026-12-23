import { Code2, Palette, Smartphone, Zap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const serviceIcons = {
  code: Code2,
  palette: Palette,
  smartphone: Smartphone,
  zap: Zap,
};

export function Experience() {
  return (
    <section id="experience" className="border-t border-slate-800/60 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Services row inspired by Image 2 */}
        <div>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              Schwerpunkte
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Was ich entwickle
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {portfolioData.services.map((service) => {
              const Icon = serviceIcons[service.icon];
              return (
                <div
                  key={service.title}
                  className="rounded-2xl border border-slate-800/80 bg-[#0C1222]/80 p-6 transition-all hover:border-blue-500/40 hover:bg-[#10182E]"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-blue-400 ring-1 ring-blue-500/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Career timeline inspired by Image 3 */}
        <div className="mt-20">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Berufserfahrung
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Mein beruflicher Werdegang
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {portfolioData.experience.map((item) => (
              <div
                key={item.period}
                className="relative rounded-2xl border border-slate-800/80 bg-[#0C1222]/90 p-6 transition-colors hover:border-slate-700"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-violet-400">
                    {item.period}
                  </span>
                  {item.current && (
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                      Aktuell
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">{item.role}</h3>
                <p className="text-xs font-medium text-blue-400">{item.company}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
