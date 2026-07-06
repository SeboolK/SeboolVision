import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/site";

type ContactPayload = {
  name?: string;
  email?: string;
  service?: string;
  budget?: string;
  message?: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  const payload = (await request.json()) as ContactPayload;
  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const service = payload.service?.trim() ?? "";
  const budget = payload.budget?.trim() ?? "";
  const message = payload.message?.trim() ?? "";

  if (!name || !email || !service || !budget || !message) {
    return NextResponse.json({ error: "Uzupelnij wszystkie pola formularza." }, { status: 400 });
  }

  if (!emailRegex.test(email)) {
    return NextResponse.json({ error: "Podaj poprawny adres e-mail." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? "Sebool Vision <onboarding@resend.dev>";

  if (!apiKey) {
    return NextResponse.json(
      { error: "Brakuje konfiguracji wysylki. Ustaw RESEND_API_KEY w Vercel." },
      { status: 500 },
    );
  }

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111827">
      <h2>Nowe zapytanie ze strony Sebool Vision</h2>
      <p><strong>Imie:</strong> ${escapeHtml(name)}</p>
      <p><strong>E-mail:</strong> ${escapeHtml(email)}</p>
      <p><strong>Usluga:</strong> ${escapeHtml(service)}</p>
      <p><strong>Budzet:</strong> ${escapeHtml(budget)}</p>
      <p><strong>Wiadomosc:</strong></p>
      <p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `Nowe zapytanie: ${service} - ${name}`,
      html,
    }),
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: "Nie udalo sie wyslac wiadomosci. Sprobuj ponownie albo napisz maila bezposrednio." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
