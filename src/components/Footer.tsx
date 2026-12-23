import { Code2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/70 bg-[#050811] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-semibold text-slate-200">
          <Code2 className="h-4 w-4 text-violet-400" />
          <span>{portfolioData.brand}</span>
        </div>
        <p>© 2026 {portfolioData.fullName}. Alle Rechte vorbehalten.</p>
        <p>Entwickelt mit Next.js &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
