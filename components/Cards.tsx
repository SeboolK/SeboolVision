import { Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function ServiceCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <article className="premium-border glass group rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-2">
      <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-white text-slate-950 shadow-blue transition group-hover:scale-105">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mb-3 font-[var(--font-space)] text-xl font-bold text-white">{title}</h3>
      <p className="leading-7 text-slate-300">{description}</p>
    </article>
  );
}

export function PriceCard({
  icon: Icon,
  name,
  price,
  description,
  features,
  highlighted,
}: {
  icon: LucideIcon;
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}) {
  return (
    <article
      className={`premium-border glass relative rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-2 ${
        highlighted ? "shadow-glow ring-1 ring-violet-300/45" : ""
      }`}
    >
      {highlighted ? (
        <span className="absolute right-5 top-5 rounded-full bg-sky-300 px-3 py-1 text-xs font-bold text-slate-950">
          Najczęściej wybierane
        </span>
      ) : null}
      <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-white text-slate-950">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="font-[var(--font-space)] text-2xl font-bold text-white">{name}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
      <p className="mt-6 font-[var(--font-space)] text-3xl font-bold text-gradient">{price}</p>
      <ul className="mt-6 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm text-slate-200">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-mintGlow" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}
