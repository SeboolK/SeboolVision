"use client";

import { FormEvent, useState } from "react";
import { MessageCircle, Send } from "lucide-react";

const services = [
  "Strona internetowa",
  "Landing page",
  "Sklep internetowy",
  "Aplikacja webowa",
  "Modernizacja strony",
];

const budgets = ["Do 3 000 zl", "3 000 - 6 000 zl", "6 000 - 10 000 zl", "10 000+ zl"];

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setStatusMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      service: String(formData.get("service") ?? ""),
      budget: String(formData.get("budget") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Nie udalo sie wyslac formularza.");
      }

      form.reset();
      setStatus("success");
      setStatusMessage("Wiadomosc wyslana. Odezwe sie do Ciebie najszybciej jak moge.");
    } catch (error) {
      setStatus("error");
      setStatusMessage(error instanceof Error ? error.message : "Cos poszlo nie tak. Sprobuj ponownie.");
    }
  }

  return (
    <form className="glass rounded-[2rem] p-6 md:p-8" onSubmit={handleSubmit}>
      <div className="mb-7 flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-300 text-slate-950">
          <MessageCircle className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-[var(--font-space)] text-2xl font-bold">Szybki brief</h2>
          <p className="text-sm text-slate-400">Wypelnij formularz, a odezwe sie z kolejnym krokiem.</p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Imie</span>
          <input
            name="name"
            required
            className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-sky-300"
            placeholder="Np. Kuba"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">E-mail</span>
          <input
            name="email"
            type="email"
            required
            className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-sky-300"
            placeholder="twoj@email.pl"
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-medium text-slate-300">Czego potrzebujesz?</span>
        <select
          name="service"
          required
          className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-sky-300"
        >
          {services.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </label>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-medium text-slate-300">Budzet orientacyjny</span>
        <select
          name="budget"
          required
          className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-sky-300"
        >
          {budgets.map((budget) => (
            <option key={budget}>{budget}</option>
          ))}
        </select>
      </label>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-medium text-slate-300">Opisz projekt</span>
        <textarea
          name="message"
          required
          minLength={20}
          className="min-h-36 w-full resize-y rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-sky-300"
          placeholder="Napisz, co sprzedajesz, jaki jest cel strony i jaki efekt chcesz osiagnac."
        />
      </label>

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? "Wysylanie..." : "Wyslij zapytanie"}
        <Send className="h-4 w-4" />
      </button>

      {statusMessage ? (
        <p
          className={`mt-4 rounded-2xl px-4 py-3 text-center text-sm leading-6 ${
            status === "success"
              ? "border border-emerald-300/25 bg-emerald-400/10 text-emerald-200"
              : "border border-red-300/25 bg-red-400/10 text-red-200"
          }`}
        >
          {statusMessage}
        </p>
      ) : (
        <p className="mt-4 text-center text-xs leading-6 text-slate-500">
          Dane trafia bezposrednio na e-mail, a odpowiedz dostaniesz na podany adres.
        </p>
      )}
    </form>
  );
}
