"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <section id="contact" className="border-t border-slate-800/60 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left column: Direct info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              Kontakt
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Lassen Sie uns ins Gespräch kommen
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              Ich freue mich sehr über die Möglichkeit, mich Ihnen in einem persönlichen Gespräch
              vorzustellen und Sie von meiner Motivation für eine Ausbildung als Fachinformatiker für
              Anwendungsentwicklung zu überzeugen.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${portfolioData.email}`}
                className="flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-[#0C1222] p-4 transition-colors hover:border-violet-500/40"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/15 text-violet-400">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-slate-400">E-Mail</p>
                  <p className="text-sm font-semibold text-white">{portfolioData.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-[#0C1222] p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-slate-400">Telefon</p>
                  <p className="text-sm font-semibold text-white">{portfolioData.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-[#0C1222] p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-600/15 text-cyan-400">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-slate-400">Standort</p>
                  <p className="text-sm font-semibold text-white">{portfolioData.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                Profile &amp; Netzwerke
              </p>
              <div className="flex gap-3">
                <a
                  href={portfolioData.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0C1222] text-slate-400 transition-colors hover:border-violet-500/50 hover:text-white"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={portfolioData.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0C1222] text-slate-400 transition-colors hover:border-blue-500/50 hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href={portfolioData.socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0C1222] text-slate-400 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
                >
                  <WhatsappIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="rounded-3xl border border-slate-800/80 bg-[#0C1222] p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-xl font-bold text-white">Nachricht senden</h3>
            <p className="mt-1 text-sm text-slate-400">
              Schreiben Sie mir gerne direkt – ich antworte in der Regel innerhalb von 24 Stunden.
            </p>

            {submitted ? (
              <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
                <CheckCircle2 className="h-10 w-10 text-emerald-400" />
                <p className="mt-3 text-base font-semibold text-white">
                  Nachricht vorbereitet!
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Sie können mich auch jederzeit direkt per E-Mail unter{" "}
                  <span className="font-semibold text-white">{portfolioData.email}</span> erreichen.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Weitere Nachricht schreiben
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium text-slate-300">
                      Ihr Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Max Mustermann"
                      className="mt-2 w-full rounded-xl border border-slate-800 bg-[#060913] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-slate-300">
                      E-Mail-Adresse
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@unternehmen.de"
                      className="mt-2 w-full rounded-xl border border-slate-800 bg-[#060913] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-500"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-slate-300">
                    Ihre Nachricht
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Erzählen Sie mir gerne mehr über die Ausbildungsstelle oder Ihr Projekt..."
                    className="mt-2 w-full resize-none rounded-xl border border-slate-800 bg-[#060913] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-500"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  Nachricht senden
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
