import type { Metadata } from "next";
import { Clock3, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Section } from "@/components/Section";
import { faq } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Skontaktuj sie z Sebool Vision i zamow wycene strony internetowej, landing page, sklepu online, aplikacji webowej lub modernizacji strony.",
  alternates: {
    canonical: "/kontakt",
  },
  openGraph: {
    title: "Kontakt | Sebool Vision",
    description:
      "Opisz projekt i otrzymaj wycene strony internetowej, sklepu, landing page albo aplikacji webowej.",
    url: `${siteConfig.siteUrl}/kontakt`,
    images: [{ url: "/logo_SV.png", width: 1254, height: 1254, alt: "Sebool Vision" }],
  },
};

export default function ContactPage() {
  return (
    <main className="overflow-hidden pt-20">
      <section className="relative px-5 py-20 sm:px-6 lg:px-8">
        <div className="absolute left-0 top-32 h-80 w-80 rounded-full bg-violet-500/25 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">Kontakt</p>
            <h1 className="font-[var(--font-space)] text-5xl font-bold leading-tight text-white sm:text-6xl">
              Opowiedz mi o projekcie. Ja ogarnę resztę krok po kroku.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Napisz, czy potrzebujesz strony, landing page, sklepu, aplikacji czy modernizacji.
              Wrócę z konkretnymi pytaniami, kierunkiem i propozycją wyceny.
            </p>

            <div className="mt-10 grid gap-4">
              <a href={`mailto:${siteConfig.email}`} className="glass flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-1">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-slate-950">
                  <Mail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-slate-400">E-mail</span>
                  <span className="font-semibold text-white">{siteConfig.email}</span>
                </span>
              </a>
              <a href={`tel:${siteConfig.phone.replaceAll(" ", "")}`} className="glass flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-1">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-slate-950">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-slate-400">Telefon</span>
                  <span className="font-semibold text-white">{siteConfig.phone}</span>
                </span>
              </a>
              <div className="glass flex items-center gap-4 rounded-2xl p-5">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-slate-950">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-slate-400">Lokalizacja</span>
                  <span className="font-semibold text-white">{siteConfig.location}</span>
                </span>
              </div>
            </div>
          </div>

          <ContactForm />
          <div className="hidden">
            <div className="mb-7 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-300 text-slate-950">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-[var(--font-space)] text-2xl font-bold">Szybki brief</h2>
                <p className="text-sm text-slate-400">Wypełnij formularz, a odezwę się z kolejnym krokiem.</p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">Imię</span>
                <input className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-sky-300" placeholder="Np. Kuba" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">E-mail</span>
                <input type="email" className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-sky-300" placeholder="twoj@email.pl" />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Czego potrzebujesz?</span>
              <select className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-sky-300">
                <option>Strona internetowa</option>
                <option>Landing page</option>
                <option>Sklep internetowy</option>
                <option>Aplikacja webowa</option>
                <option>Modernizacja strony</option>
              </select>
            </label>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Budżet orientacyjny</span>
              <select className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-sky-300">
                <option>Do 3 000 zł</option>
                <option>3 000 - 6 000 zł</option>
                <option>6 000 - 10 000 zł</option>
                <option>10 000+ zł</option>
              </select>
            </label>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Opisz projekt</span>
              <textarea className="min-h-36 w-full resize-y rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-sky-300" placeholder="Napisz, co sprzedajesz, jaki jest cel strony i jaki efekt chcesz osiągnąć." />
            </label>

            <button
              type="button"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-sky-100"
            >
              Wyślij zapytanie
              <Send className="h-4 w-4" />
            </button>
            <p className="mt-4 text-center text-xs leading-6 text-slate-500">
              Formularz jest gotowy wizualnie. Podpięcie wysyłki można dodać przez e-mail, CRM albo automatyzację.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            ["Odpowiedź", "Zwykle wracam z odpowiedzią w 24h.", Clock3],
            ["Start", "Możemy zacząć od krótkiego calla albo mailowego briefu.", MessageCircle],
            ["Współpraca", "Pracuję transparentnie, etapami i z jasnymi decyzjami.", Send],
          ].map(([title, description, Icon]) => (
            <article key={title as string} className="glass rounded-[1.5rem] p-6">
              <Icon className="mb-5 h-6 w-6 text-sky-300" />
              <h3 className="font-[var(--font-space)] text-xl font-bold">{title as string}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{description as string}</p>
            </article>
          ))}
        </div>
      </section>

      <Section eyebrow="FAQ" title="Najczęstsze pytania" description="Kilka szybkich odpowiedzi, zanim klikniesz wyślij.">
        <div className="grid gap-4 lg:grid-cols-2">
          {faq.map((item) => (
            <article key={item.question} className="glass rounded-[1.5rem] p-6">
              <h3 className="font-[var(--font-space)] text-xl font-bold">{item.question}</h3>
              <p className="mt-4 leading-7 text-slate-300">{item.answer}</p>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}
