import Link from "next/link";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-2xl border border-white/15 bg-black shadow-blue">
              <Image
                src={siteConfig.logoPath}
                alt={`${siteConfig.brandName} logo`}
                width={48}
                height={48}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="font-[var(--font-space)] text-lg font-bold">{siteConfig.brandName}</span>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400">
            Projektuje i wdrazam strony, sklepy oraz aplikacje webowe, ktore wygladaja swiezo,
            dzialaja szybko i pomagaja zamieniac odwiedzajacych w klientow.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Menu</h3>
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-400 hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Kontakt</h3>
          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <a className="flex items-center gap-2 hover:text-white" href={`mailto:${siteConfig.email}`}>
              <Mail className="h-4 w-4" /> {siteConfig.email}
            </a>
            <a className="flex items-center gap-2 hover:text-white" href={`tel:${siteConfig.phone.replaceAll(" ", "")}`}>
              <Phone className="h-4 w-4" /> {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-slate-500">
        © 2026 {siteConfig.brandName}. Wszystkie prawa zastrzezone.
      </div>
    </footer>
  );
}
