import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import { PriceCard, ServiceCard } from "@/components/Cards";
import { Section } from "@/components/Section";
import { faq, packages, reasons, services } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Oferta",
  description:
    "Oferta Sebool Vision: strony wizytowki, landing page, sklepy internetowe, aplikacje webowe oraz modernizacja stron dla firm i marek osobistych.",
  alternates: {
    canonical: "/oferta",
  },
  openGraph: {
    title: "Oferta Sebool Vision | Strony, sklepy i aplikacje webowe",
    description:
      "Sprawdz pakiety uslug: strona wizytowka, landing page, sklep internetowy, aplikacja webowa i modernizacja strony.",
    url: `${siteConfig.siteUrl}/oferta`,
    images: [{ url: "/logo_SV.png", width: 1254, height: 1254, alt: "Sebool Vision" }],
  },
};

export default function OfferPage() {
  return (
    <main className="overflow-hidden pt-20">
      <section className="relative px-5 py-20 sm:px-6 lg:px-8">
        <div className="absolute left-10 top-24 h-72 w-72 rounded-full bg-violet-500/25 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">Oferta</p>
            <h1 className="font-[var(--font-space)] text-5xl font-bold leading-tight text-white sm:text-6xl">
              Pakiety dla marek, które chcą wejść online z mocnym efektem.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Wybierz kierunek, który pasuje do Twojego celu. Każdy projekt dopasowuję do branży,
              budżetu i etapu rozwoju, więc cena startowa jest punktem wyjścia do rozmowy.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {packages.map((item) => (
            <PriceCard key={item.name} {...item} />
          ))}
        </div>
      </section>

      <Section
        eyebrow="Zakres"
        title="Co mogę dla Ciebie zrobić?"
        description="Od szybkiego landing page po rozbudowaną aplikację. Dobieram rozwiązanie do celu, a nie odwrotnie."
        className="bg-white/[0.025]"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="W pakiecie"
        title="Dostajesz więcej niż sam kod."
        description="Projekt ma wyglądać świetnie, ale też sprzedawać, ładować się szybko i być wygodny do dalszego rozwoju."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, description }) => (
            <article key={title} className="glass rounded-[1.75rem] p-7">
              <Icon className="mb-6 h-8 w-8 text-sky-300" />
              <h3 className="font-[var(--font-space)] text-2xl font-bold">{title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Najczęstsze pytania przed startem." className="bg-white/[0.025]">
        <div className="grid gap-4 lg:grid-cols-2">
          {faq.map((item) => (
            <article key={item.question} className="glass rounded-[1.5rem] p-6">
              <h3 className="flex items-start gap-3 font-[var(--font-space)] text-xl font-bold">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-mintGlow" />
                {item.question}
              </h3>
              <p className="mt-4 leading-7 text-slate-300">{item.answer}</p>
            </article>
          ))}
        </div>
      </Section>

      <section className="px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/[0.055] p-8 md:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-2 text-sm text-slate-200">
                <Sparkles className="h-4 w-4 text-sky-300" />
                Bezpłatna konsultacja przed wyceną
              </div>
              <h2 className="font-[var(--font-space)] text-3xl font-bold sm:text-5xl">
                Nie wiesz, który pakiet wybrać?
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-slate-300">
                Opisz mi projekt w kilku zdaniach. Podpowiem, co ma największy sens i jak ułożyć prace, żeby budżet robił robotę.
              </p>
            </div>
            <Link
              href="/kontakt"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-sky-100"
            >
              Poproś o wycenę
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
