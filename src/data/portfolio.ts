export type ProjectCategory = "Alle" | "ERP & CRM" | "Full-Stack" | "REST-API" | "Frontend";

export interface SkillItem {
  name: string;
  level: number;
  category: "Frontend" | "Backend & Datenbanken" | "Tools & Konzepte";
  badge: string;
  color: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "Alle">;
  description: string;
  tags: string[];
  accent: "violet" | "blue" | "cyan" | "emerald";
  images?: string[];
  isPrivate?: boolean;
  liveUrl: string;
  repoUrl: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
  current?: boolean;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: "code" | "palette" | "smartphone" | "zap";
}

export interface QualificationItem {
  badge: string;
  period: string;
  title: string;
  institution: string;
  detail: string;
}

export const portfolioData = {
  brand: "Hossam.dev",
  name: "Hossam",
  fullName: "Hossam Khalil",
  role: "Full-Stack-Entwickler",
  availability: "Ausbildungsplatz gesucht · Fachinformatiker für Anwendungsentwicklung",
  headlinePrefix: "Hallo, ich bin",
  headlineSuffix: "Ich entwickle moderne Webanwendungen.",
  bio: "Full-Stack-Entwickler mit Praxiserfahrung in der Konzeption und Umsetzung professioneller ERP-, CRM- und Webanwendungen mit Next.js, React, TypeScript, Laravel und Firebase. Umzugsbereit für eine Ausbildung in Deutschland.",
  location: "Berrechid, Marokko (Umzugsbereit nach DE)",
  email: "houssamkhalil.011@gmail.com",
  phone: "+212 645 533 607",
  socials: {
    github: "https://github.com/HOUSSAMKHL",
    linkedin: "https://www.linkedin.com/in/hossam-khalil-70329427a/",
    whatsapp: "https://wa.me/212645533607",
  },
  about: {
    title: "Leidenschaft für saubere Software & skalierbare Systeme",
    paragraphs: [
      "Mein Fachtechniker-Diplom in Digitaler Entwicklung (Schwerpunkt Web Full Stack) habe ich im Juni 2025 am Fachinstitut OFPPT El Hank in Casablanca mit der Gesamtnote 16,42/20 (Abschlussprojekt: 19,50/20) abgeschlossen.",
      "Seit November 2025 arbeite ich als Full-Stack-Entwickler beim 3A Business Center und verantworte eigenständig die Architektur modularer ERP- und CRM-Systeme. Meine Deutschkenntnisse liegen auf Niveau B1 und werden kontinuierlich ausgebaut.",
    ],
    languages: [
      { name: "Arabisch", level: "Muttersprache" },
      { name: "Französisch", level: "Fließend" },
      { name: "Englisch", level: "Fließend" },
      { name: "Deutsch", level: "B1 (Mittelstufe)" },
    ],
    stats: [
      { label: "Abschlussprojekt (OFPPT)", value: "19,5/20", icon: "trophy" as const },
      { label: "Diplom-Gesamtnote", value: "16,42/20", icon: "code" as const },
      { label: "Praxiserfahrung & Praktika", value: "3+", icon: "calendar" as const },
      { label: "Deutschkenntnisse", value: "B1", icon: "users" as const },
    ],
  },
  techStackBadges: [
    { name: "Next.js", short: "NX", color: "text-white bg-slate-800 border-slate-700" },
    { name: "React", short: "RE", color: "text-cyan-300 bg-cyan-950/60 border-cyan-500/30" },
    { name: "TypeScript", short: "TS", color: "text-blue-300 bg-blue-950/60 border-blue-500/30" },
    { name: "Laravel", short: "LV", color: "text-rose-300 bg-rose-950/60 border-rose-500/30" },
    { name: "Firebase", short: "FB", color: "text-amber-300 bg-amber-950/60 border-amber-500/30" },
    { name: "Node.js", short: "ND", color: "text-emerald-300 bg-emerald-950/60 border-emerald-500/30" },
  ],
  techMarquee: [
    { name: "Next.js", id: "nextjs" },
    { name: "React", id: "react" },
    { name: "TypeScript", id: "typescript" },
    { name: "Tailwind CSS", id: "tailwind" },
    { name: "Firebase", id: "firebase" },
    { name: "Laravel", id: "laravel" },
    { name: "PHP", id: "php" },
    { name: "MySQL", id: "mysql" },
    { name: "Redux", id: "redux" },
    { name: "HTML5", id: "html5" },
    { name: "CSS3", id: "css3" },
    { name: "JavaScript", id: "javascript" },
    { name: "Git", id: "git" },
    { name: "Netlify", id: "netlify" },
    { name: "Genkit AI", id: "genkit" },
  ] as const,
  skills: [
    { name: "React.js & Next.js 15", level: 92, category: "Frontend", badge: "NX", color: "from-violet-500 to-blue-500" },
    { name: "TypeScript & JavaScript", level: 90, category: "Frontend", badge: "TS", color: "from-blue-500 to-cyan-400" },
    { name: "Tailwind CSS & ShadCN UI", level: 94, category: "Frontend", badge: "TW", color: "from-cyan-400 to-teal-400" },
    { name: "Laravel, PHP & REST-APIs", level: 88, category: "Backend & Datenbanken", badge: "LV", color: "from-rose-500 to-orange-400" },
    { name: "Firebase (Auth, Firestore)", level: 90, category: "Backend & Datenbanken", badge: "FB", color: "from-amber-500 to-orange-500" },
    { name: "Node.js & Python", level: 84, category: "Backend & Datenbanken", badge: "ND", color: "from-emerald-500 to-teal-400" },
    { name: "MySQL & MongoDB", level: 86, category: "Backend & Datenbanken", badge: "DB", color: "from-indigo-500 to-violet-500" },
    { name: "Git, GitHub, Docker & CI/CD", level: 82, category: "Tools & Konzepte", badge: "DK", color: "from-sky-500 to-blue-600" },
    { name: "RBAC, PDF-Gen & Genkit AI", level: 88, category: "Tools & Konzepte", badge: "AI", color: "from-violet-500 to-fuchsia-500" },
  ] satisfies SkillItem[],
  projects: [
    {
      id: "3a-web-erp",
      number: "01",
      title: "Modulares Web-ERP & CRM",
      subtitle: "3A Business Center",
      category: "ERP & CRM",
      description:
        "Vollständige Web-ERP-Architektur mit Modulen für Einkauf & Beschaffung, CRM sowie TMS & Flottenmanagement, Freigabe-Workflows, dynamischer PDF-Generierung, RBAC und Genkit AI.",
      tags: ["Next.js 15", "TypeScript", "Firebase", "Tailwind", "Genkit AI"],
      accent: "violet",
      images: [
        "/projects/web-erp.png",
        "/projects/web-erp-rh.jpg",
      ],
      isPrivate: true,
      liveUrl: "#contact",
      repoUrl: "https://github.com/HOUSSAMKHL",
    },
    {
      id: "ecpk-bildungs-crm",
      number: "02",
      title: "ECPK Bildungs-CRM",
      subtitle: "École Centrale Privée de Khouribga",
      category: "ERP & CRM",
      description:
        "Web-CRM zur Verwaltung von Schülern, Eltern, Angeboten, Verträgen, Rechnungen und Zahlungen inkl. automatisierter Workflows (Angebot → Vertrag → Rechnung) und Echtzeit-Dashboards.",
      tags: ["Next.js", "React", "Firebase", "DocsAutomator", "Genkit AI"],
      accent: "blue",
      images: [
        "/projects/ecpk-hero.jpg",
        "/projects/ecpk-blog.jpg",
        "/projects/ecpk-crm.png",
      ],
      isPrivate: true,
      liveUrl: "#contact",
      repoUrl: "https://github.com/HOUSSAMKHL",
    },
    {
      id: "equiptrack",
      number: "03",
      title: "ÉquipTrack",
      subtitle: "Ausrüstungs- & Störungsmanagement",
      category: "REST-API",
      description:
        "Standortübergreifende Webanwendung zur Verwaltung von Ausrüstung und Wartungsvorgängen mit Laravel REST-API, React/Redux-Frontend und vollständiger relationaler MySQL-Datenbank.",
      tags: ["React.js", "Redux", "Laravel", "PHP", "MySQL"],
      accent: "cyan",
      images: [
        "/projects/equiptrack-landing.jpg",
        "/projects/equiptrack.png",
      ],
      liveUrl: "#contact",
      repoUrl: "https://github.com/HOUSSAMKHL",
    },
    {
      id: "mealz-plattform",
      number: "04",
      title: "Mealz Abo-Plattform",
      subtitle: "Azoul Media, Casablanca",
      category: "Full-Stack",
      description:
        "Plattform zur Verwaltung von Essensabonnements mit dynamischen React.js-Oberflächen (Hooks, Redux/Context API), Laravel-REST-APIs, Benutzerauthentifizierung und MySQL.",
      tags: ["React.js", "Laravel", "MySQL", "REST-API", "Git"],
      accent: "emerald",
      images: [
        "/projects/mealz.jpg",
        "/projects/mealz-menu.jpg",
      ],
      liveUrl: "#contact",
      repoUrl: "https://github.com/HOUSSAMKHL",
    },
    {
      id: "subarashi-sushi",
      number: "05",
      title: "Subarashi Sushi",
      subtitle: "Restaurant-Website & Gourmet-Menü",
      category: "Frontend",
      description:
        "Moderne, responsive Restaurant-Website im dunklen Premium-Design mit interaktivem Gourmet-Menü, Standortübersicht und Kontaktbereich.",
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive UI", "Netlify"],
      accent: "violet",
      images: [
        "/projects/subarashi-sushi.jpg",
        "/projects/subarashi-about.jpg",
      ],
      liveUrl: "https://suchi-zen.netlify.app/",
      repoUrl: "https://github.com/HOUSSAMKHL",
    },
    {
      id: "apexapply-careeros",
      number: "06",
      title: "ApexApply (CareerOS AI)",
      subtitle: "KI-SaaS für Bewerbungsmanagement",
      category: "Full-Stack",
      description:
        "KI-gestütztes SaaS zur automatischen Erstellung vollständiger Bewerbungsdossiers inkl. Anschreiben, E-Mail-Entwurf, Unternehmensbewertung, Match-Rate-Analyse und direktem Versand.",
      tags: ["Next.js", "TypeScript", "KI-Integration", "PDF-Gen", "Netlify"],
      accent: "cyan",
      images: [
        "/projects/apexapply.jpg",
        "/projects/apexapply-dashboard.jpg",
        "/projects/apexapply-analyzer.jpg",
      ],
      liveUrl: "https://apexapply.netlify.app/",
      repoUrl: "https://github.com/HOUSSAMKHL",
    },
  ] satisfies ProjectItem[],
  services: [
    {
      title: "Frontend-Entwicklung",
      description:
        "Moderne, responsive Oberflächen mit React.js, Next.js 15, TypeScript, Tailwind CSS und ShadCN UI.",
      icon: "code",
    },
    {
      title: "Backend & APIs",
      description:
        "Saubere REST-APIs, Authentifizierung und Geschäftslogik mit Laravel, Node.js und Firebase.",
      icon: "zap",
    },
    {
      title: "ERP & CRM Systeme",
      description:
        "Modulare Geschäftsprozesse, Freigabe-Workflows, rollenbasierte Zugriffskontrolle (RBAC) und PDF-Automatisierung.",
      icon: "palette",
    },
    {
      title: "Datenbanken & DevOps",
      description:
        "Relationale & NoSQL-Datenbanken (MySQL, MongoDB, Firestore) sowie Git, Docker und CI/CD.",
      icon: "smartphone",
    },
  ] satisfies ServiceItem[],
  experience: [
    {
      period: "11/2025 – heute",
      role: "Full-Stack-Entwickler",
      company: "3A Business Center",
      description:
        "Eigenständige Entwicklung modularer ERP- und CRM-Webanwendungen (Next.js 15, TypeScript, Firebase, Genkit AI, RBAC, dynamische PDF-Generierung).",
      current: true,
    },
    {
      period: "07/2025 – 11/2025",
      role: "Full-Stack-Entwickler (Praktikum)",
      company: "MA Logistics SARL",
      description:
        "Konzeption und Entwicklung von Webschnittstellen, Integration von Anwendungsfunktionen, Datenbankverwaltung und Behebung technischer Störungen.",
    },
    {
      period: "02/2025",
      role: "Full-Stack-Entwickler (Praktikum)",
      company: "Azoul Media, Casablanca",
      description:
        "Mitarbeit an der Plattform „Mealz“: React.js-Komponenten (Hooks, Redux/Context API), Laravel-REST-APIs, Authentifizierung und MySQL.",
    },
  ] satisfies ExperienceItem[],
  qualifications: [
    {
      badge: "Diplom",
      period: "2023 – 06/2025",
      title: "Fachtechniker-Diplom – Digitale Entwicklung (Web Full Stack)",
      institution: "Fachinstitut für angewandte Technologie El Hank (OFPPT), Casablanca",
      detail: "Gesamtnote: 16,42 / 20 (bestanden) · Abschlussprojekt: 19,50 / 20",
    },
    {
      badge: "Zertifikat",
      period: "Cisco Networking Academy",
      title: "Python Essentials & Introduction to Data Analytics",
      institution: "Cisco Networking Academy",
      detail: "Objektorientierte Programmierung, Skripting, Datenvisualisierung & statistische Werkzeuge",
    },
    {
      badge: "Schulabschluss",
      period: "2021 – 06/2022",
      title: "Abitur (Baccalauréat) – Experimentelle Wissenschaften (Physik)",
      institution: "Fachgymnasium Ibn Rochd, Berrechid",
      detail: "Gesamtnote: 13,33 / 20 (befriedigend) · Beglaubigte deutsche Übersetzung vorhanden",
    },
  ] satisfies QualificationItem[],
};
