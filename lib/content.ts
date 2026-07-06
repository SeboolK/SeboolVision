import {
  BadgeCheck,
  Blocks,
  Bot,
  Brush,
  ChartNoAxesCombined,
  CheckCircle2,
  Code2,
  Gauge,
  Layers3,
  Rocket,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";

export const services = [
  {
    icon: Brush,
    title: "Strony internetowe",
    description:
      "Wizerunkowe strony premium, które od pierwszego ekranu pokazują, że Twoja marka gra w wyższej lidze.",
  },
  {
    icon: Rocket,
    title: "Landing page",
    description:
      "Szybkie, konkretne strony sprzedażowe pod kampanie, zapisy, konsultacje i nowe oferty.",
  },
  {
    icon: Blocks,
    title: "Aplikacje webowe",
    description:
      "Panele, dashboardy, systemy rezerwacji, narzędzia SaaS i MVP gotowe do rozwoju.",
  },
  {
    icon: ShoppingBag,
    title: "Sklepy internetowe",
    description:
      "Nowoczesny e-commerce z wygodną ścieżką zakupową, płatnościami i miejscem na skalowanie.",
  },
  {
    icon: Wrench,
    title: "Modernizacja stron",
    description:
      "Odświeżenie wyglądu, poprawa szybkości, UX, SEO i technologii bez budowania wszystkiego od zera.",
  },
  {
    icon: Bot,
    title: "Automatyzacje IT",
    description:
      "Integracje, formularze, procesy, narzędzia wewnętrzne i sprytne rozwiązania oszczędzające czas.",
  },
];

export const reasons = [
  {
    icon: Sparkles,
    title: "Design, który robi efekt wow",
    description:
      "Nie składam przypadkowych sekcji. Projektuję doświadczenie, które wygląda drogo, jest czytelne i prowadzi do akcji.",
  },
  {
    icon: Gauge,
    title: "Szybkość i jakość techniczna",
    description:
      "Dbam o wydajność, responsywność, SEO, dostępność i czysty kod, żeby strona nie tylko błyszczała, ale też dowoziła.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Myślenie biznesowe",
    description:
      "Pomagam dopracować komunikat, strukturę oferty i ścieżkę użytkownika, bo dobra strona ma sprzedawać, nie tylko istnieć.",
  },
];

export const process = [
  {
    step: "01",
    title: "Brief i strategia",
    description:
      "Rozmawiamy o celu, grupie odbiorców, ofercie i stylu. Na tej bazie układam kierunek projektu.",
  },
  {
    step: "02",
    title: "Projekt UX/UI",
    description:
      "Powstaje nowoczesny layout, sekcje, teksty i wizualny klimat. Wiesz, co dostajesz, zanim ruszy kod.",
  },
  {
    step: "03",
    title: "Development",
    description:
      "Koduję stronę lub aplikację w nowoczesnym stacku, z animacjami, optymalizacją i responsywnością.",
  },
  {
    step: "04",
    title: "Start i rozwój",
    description:
      "Publikujemy projekt, testujemy detale i planujemy kolejne usprawnienia, jeśli chcesz rosnąć dalej.",
  },
];

export const projects = [
  {
    title: "NovaFit Coaching",
    type: "Landing page",
    description: "Strona sprzedażowa dla trenera online z formularzem leadowym i mocnym mobile-first UX.",
    tags: ["Next.js", "Branding", "Lead gen"],
  },
  {
    title: "Aurum Clinic",
    type: "Strona premium",
    description: "Elegancki serwis dla gabinetu beauty z ofertą zabiegów, opiniami i szybką rezerwacją.",
    tags: ["UI/UX", "SEO", "CMS"],
  },
  {
    title: "FlowDesk SaaS",
    type: "Aplikacja webowa",
    description: "Dashboard do obsługi zleceń, statusów i automatycznych powiadomień dla zespołu usługowego.",
    tags: ["Dashboard", "App", "Automation"],
  },
];

export const testimonials = [
  {
    name: "Marta, właścicielka marki beauty",
    quote:
      "Strona wygląda dokładnie tak, jak chciałam: nowocześnie, elegancko i z efektem premium. Klienci od razu to zauważyli.",
  },
  {
    name: "Kamil, trener online",
    quote:
      "Po wdrożeniu landing page zacząłem dostawać dużo lepsze zapytania. Wszystko jest szybkie, czytelne i bardzo dopracowane.",
  },
  {
    name: "Ola, founderka startupu",
    quote:
      "Najbardziej doceniam to, że dostałam nie tylko kod, ale też konkretne wsparcie w poukładaniu produktu i komunikacji.",
  },
];

export const scrollingTestimonials = [
  ...testimonials,
  {
    name: "Bartek, fotograf",
    quote:
      "Portfolio w koncu wyglada profesjonalnie. Strona jest szybka, czytelna i od razu robi dobre pierwsze wrazenie.",
  },
  {
    name: "Natalia, dietetyczka online",
    quote:
      "Dostalam landing page, ktory wyglada nowoczesnie i jasno prowadzi klienta do kontaktu. Dokladnie o to mi chodzilo.",
  },
  {
    name: "Michal, wlasciciel sklepu",
    quote:
      "Sklep jest prosty w obsludze, dobrze wyglada na telefonie i laduje sie duzo szybciej niz poprzednia wersja.",
  },
  {
    name: "Karolina, trenerka personalna",
    quote:
      "Caly proces byl konkretny i bez stresu. Od razu wiedzialam, co bedzie zrobione i kiedy zobacze kolejny etap.",
  },
  {
    name: "Adam, lokalna firma uslugowa",
    quote:
      "Nowa strona wyglada o poziom wyzej niz konkurencja. Klienci czesciej pytaja przez formularz i telefon.",
  },
  {
    name: "Julia, marka handmade",
    quote:
      "Najbardziej podoba mi sie klimat strony. Jest elegancko, nowoczesnie i bez przesady, a produkty wygladaja premium.",
  },
  {
    name: "Dawid, startup SaaS",
    quote:
      "MVP zostalo poukladane sensownie od strony UX. Nie byl to tylko ladny ekran, ale realnie przemyslany produkt.",
  },
  {
    name: "Patrycja, salon kosmetyczny",
    quote:
      "Po odswiezeniu strony wszystko jest bardziej przejrzyste. Klientki szybciej znajduja oferte i rezerwuja termin.",
  },
];

export const packages = [
  {
    icon: Code2,
    name: "Strona wizytówka",
    price: "od 899 zł",
    description: "Dla freelancerów, specjalistów i małych firm, które chcą wyglądać profesjonalnie online.",
    features: ["Do 5 sekcji", "Responsywny design", "Podstawowe SEO", "Formularz kontaktowy"],
  },
  {
    icon: Zap,
    name: "Landing page",
    price: "od 1 499 zł",
    description: "Dla kampanii, webinarów, usług premium, konsultacji i sprzedaży konkretnej oferty.",
    features: ["Strategia sekcji", "Copy pod konwersję", "Animacje i CTA", "Integracja z analityką"],
    highlighted: true,
  },
  {
    icon: ShoppingBag,
    name: "Sklep internetowy",
    price: "od 2 099 zł",
    description: "Dla marek, które chcą sprzedawać produkty w estetycznym i wygodnym sklepie.",
    features: ["Katalog produktów", "Koszyk i płatności", "Panel zamówień", "Optymalizacja mobile"],
  },
  {
    icon: Layers3,
    name: "Aplikacja webowa",
    price: "od 4 099 zł",
    description: "Dla firm i startupów, które potrzebują narzędzia, panelu klienta, MVP lub dashboardu.",
    features: ["Architektura funkcji", "Logowanie użytkowników", "Panel administracyjny", "Rozwój etapami"],
  },
  {
    icon: Wrench,
    name: "Modernizacja strony",
    price: "od  699 zł",
    description: "Dla stron, które mają potencjał, ale potrzebują lepszego wyglądu, szybkości i UX.",
    features: ["Audyt UX", "Poprawa wydajności", "Nowy wygląd sekcji", "Porządek w treściach"],
  },
];

export const faq = [
  {
    question: "Ile trwa stworzenie strony?",
    answer:
      "Prosta strona zwykle zajmuje do tygodnia. Oczywiśćie zależy od wytycznych i pewnych wymagań.",
  },
  {
    question: "Czy pomagasz z tekstami i strukturą oferty?",
    answer:
      "Tak. Pomagam ułożyć komunikaty, nagłówki, sekcje i CTA, żeby strona była nie tylko ładna, ale też skuteczna.",
  },
  {
    question: "Czy strona będzie responsywna?",
    answer:
      "Tak, projektuję pod telefon, tablet i komputer. Mobile traktuję bardzo poważnie, bo tam często trafia większość ruchu.",
  },
  {
    question: "Czy mogę później rozwijać projekt?",
    answer:
      "Jasne. Możemy zacząć od wersji MVP, a później dodawać nowe sekcje, integracje, panel CMS albo funkcje aplikacji.",
  },
];

export const trustItems = [
  { icon: ShieldCheck, label: "Bezpieczne wdrożenie" },
  { icon: SearchCheck, label: "SEO-ready" },
  { icon: BadgeCheck, label: "Czytelny proces" },
  { icon: CheckCircle2, label: "Wsparcie po starcie" },
];
