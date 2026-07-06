import Image from "next/image";
import { Play, Star } from "lucide-react";
import { Button } from "@/components/Button";
import { ServiceCard } from "@/components/Cards";
import { Section } from "@/components/Section";
import { process, projects, reasons, scrollingTestimonials, services, trustItems } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export default function Home() {
  return (
    <main className="overflow-hidden pt-20">
      <section className="noise relative px-5 pb-16 pt-20 sm:px-6 sm:pt-24 lg:px-8 lg:pb-24">
        <div className="absolute left-1/2 top-28 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/30 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10 animate-slide-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm text-slate-200 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-mintGlow shadow-[0_0_18px_rgba(52,211,153,0.9)]" />
              Strony, aplikacje i projekty IT dla marek z ambicją
            </div>
            <h1 className="max-w-4xl font-[var(--font-space)] text-5xl font-bold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              Tworzę cyfrowe projekty, które wyglądają <span className="text-gradient">premium</span> i pracują na wynik.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              {siteConfig.brandName} to studio freelancera od nowoczesnych stron, landing page,
              sklepów i aplikacji webowych. Dostajesz efekt wow, szybkie wdrożenie i proces bez chaosu.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href="/kontakt">Zamów stronę</Button>
              <Button href="/oferta" variant="secondary">
                Zobacz ofertę
              </Button>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              {trustItems.map(({ icon: Icon, label }) => (
                <div key={label} className="glass rounded-2xl p-3 text-sm text-slate-200">
                  <Icon className="mb-2 h-4 w-4 text-sky-300" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="glass animate-float-slow rounded-[2rem] p-4 shadow-glow">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-300" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="rounded-full bg-white/8 px-3 py-1 text-xs text-slate-300">live preview</span>
                </div>
                <div className="grid gap-4">
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/80 p-5">
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-transparent to-sky-400/20" />
                    <Image
                      src={siteConfig.logoPath}
                      alt={`${siteConfig.brandName} logo`}
                      width={900}
                      height={900}
                      className="relative mx-auto aspect-[16/9] w-full max-w-md object-contain drop-shadow-[0_0_36px_rgba(139,92,246,0.45)]"
                      priority
                    />
                  </div>
                  <div className="rounded-2xl bg-gradient-to-r from-violet-500/35 to-sky-400/25 p-6">
                    <p className="text-sm text-sky-100">Conversion-ready website</p>
                    <p className="mt-3 font-[var(--font-space)] text-3xl font-bold">+87% więcej zapytań</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-white/8 p-5">
                      <p className="text-3xl font-bold text-white">98</p>
                      <p className="mt-1 text-sm text-slate-400">Performance</p>
                    </div>
                    <div className="rounded-2xl bg-white/8 p-5">
                      <p className="text-3xl font-bold text-white">7 dni</p>
                      <p className="mt-1 text-sm text-slate-400">do pierwszego projektu</p>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/6 p-5">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-sky-300 text-slate-950">
                        <Play className="h-4 w-4 fill-current" />
                      </span>
                      <div>
                        <p className="font-semibold text-white">Projekt gotowy do skalowania</p>
                        <p className="text-sm text-slate-400">SEO, UX, animacje, integracje</p>
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-violet-400 to-sky-300" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Usługi"
        title="Od mocnej strony wizytówki po aplikację, która ogarnia procesy."
        description="Możemy zbudować mały, szybki projekt albo większy system. Zawsze z naciskiem na estetykę, wynik i wygodę użytkownika."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Dlaczego ja"
        title="Nie tylko ładny ekran. Cały projekt ma mieć sens."
        description="Dobre portfolio, landing page czy aplikacja webowa to połączenie designu, technologii i decyzji biznesowych."
        className="bg-white/[0.025]"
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

      <Section eyebrow="Proces" title="Jak wygląda współpraca?" description="Prosto, konkretnie i bez zgadywania. Na każdym etapie wiesz, co się dzieje i po co.">
        <div className="grid gap-5 lg:grid-cols-4">
          {process.map((item) => (
            <article key={item.step} className="group rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6 transition hover:-translate-y-2 hover:bg-white/[0.075]">
              <span className="font-[var(--font-space)] text-4xl font-bold text-gradient">{item.step}</span>
              <h3 className="mt-6 font-[var(--font-space)] text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Projekty" title="Galeria projektów w klimacie premium." description="Przykładowe realizacje pokazujące kierunek: czysty layout, mocny pierwszy ekran, animacje i dopracowany mobile.">
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project.title} className="premium-border glass overflow-hidden rounded-[1.75rem] transition hover:-translate-y-2">
              <div className={`h-56 bg-gradient-to-br ${index === 0 ? "from-violet-500/70 via-sky-400/40 to-emerald-300/40" : index === 1 ? "from-sky-400/60 via-violet-400/45 to-pink-300/35" : "from-emerald-300/45 via-sky-400/40 to-violet-500/60"} p-5`}>
                <div className="h-full rounded-2xl border border-white/20 bg-slate-950/35 p-4 backdrop-blur">
                  <div className="mb-4 h-3 w-24 rounded-full bg-white/50" />
                  <div className="mb-3 h-10 w-3/4 rounded-xl bg-white/25" />
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-20 rounded-xl bg-white/18" />
                    <div className="h-20 rounded-xl bg-white/28" />
                    <div className="h-20 rounded-xl bg-white/18" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="mb-2 text-sm font-semibold text-sky-300">{project.type}</p>
                <h3 className="font-[var(--font-space)] text-2xl font-bold">{project.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-white/8 px-3 py-1 text-xs text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Opinie" title="Klienci lubią, gdy projekt wygląda świetnie i działa bez dramatu." className="bg-white/[0.025]">
        <div className="testimonial-marquee -mx-5 px-5 py-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="testimonial-track">
            {[...scrollingTestimonials, ...scrollingTestimonials].map((testimonial, index) => (
              <article key={`${testimonial.name}-${index}`} className="glass w-[min(82vw,26rem)] shrink-0 rounded-[1.75rem] p-7">
                <div className="mb-5 flex gap-1 text-sky-300">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="leading-8 text-slate-200">“{testimonial.quote}”</p>
                <p className="mt-5 font-semibold text-white">{testimonial.name}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <section className="px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-violet-500/25 via-sky-400/20 to-emerald-300/15 p-8 shadow-glow md:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="font-[var(--font-space)] text-3xl font-bold sm:text-5xl">Masz pomysł? Zróbmy z niego stronę, która wygląda jak marka z przyszłości.</h2>
              <p className="mt-5 max-w-2xl leading-8 text-slate-200">
                Napisz, czego potrzebujesz. Odpowiem z propozycją kierunku, zakresem i realnym planem działania.
              </p>
            </div>
            <Button href="/kontakt" className="w-full sm:w-auto">
              Startujemy
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
