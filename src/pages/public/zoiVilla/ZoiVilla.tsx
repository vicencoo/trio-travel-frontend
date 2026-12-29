import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SEO } from "@/components/seo";
import { PAGE_SEO } from "@/seo/pages";
import { Image } from "@/components/image";
import { Breadcrumbs } from "@/components/site";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Car,
  House,
  KeyRound,
  Layers,
  MapPin,
} from "@/icons";
import {
  ZOI_STAIRS,
  ZOI_UNITS,
  ZOI_VILLA,
  type ZoiUnitStatus,
  type ZoiUnitType,
} from "@/constants/zoiVilla";
import { whatsappLink } from "@/pages/public/services/contact";
import { ZoiUnitCard } from "./ZoiUnitCard";
import { ZoiContactCard } from "./ZoiContactCard";
import { useZoiFilters } from "./useZoiFilters";

const AVAILABLE = ZOI_UNITS.filter((u) => u.status === "available").length;

const STATS = [
  { icon: Building2, value: ZOI_VILLA.stairs, label: "Shkallë banimi" },
  { icon: House, value: ZOI_UNITS.length, label: "Apartamente" },
  { icon: KeyRound, value: AVAILABLE, label: "Në shitje tani" },
  { icon: Car, value: ZOI_VILLA.parkingSpots, label: "Vende parkimi" },
];

const STATUS_OPTIONS: { value: ZoiUnitStatus | null; label: string }[] = [
  { value: null, label: "Të gjitha" },
  { value: "available", label: "Në shitje" },
  { value: "sold", label: "E shitur" },
];

const TYPE_OPTIONS: { value: ZoiUnitType | null; label: string }[] = [
  { value: null, label: "Të gjitha" },
  { value: "2+1", label: "2+1" },
  { value: "3+1", label: "3+1" },
];

const pillClass = (active: boolean) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
    active
      ? "bg-ink text-white shadow-sm"
      : "bg-white text-ink-600 ring-1 ring-ink/10 hover:text-ink"
  }`;

const scrollToUnits = () =>
  document
    .getElementById("apartamentet")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

export const ZoiVilla = () => {
  const {
    units,
    stair,
    status,
    type,
    setStair,
    setStatus,
    setType,
    reset,
    hasFilters,
  } = useZoiFilters();

  // Coming back from an apartment (…#apartamentet) lands on the list
  const { hash } = useLocation();
  useEffect(() => {
    if (hash !== "#apartamentet") return;
    const timer = setTimeout(scrollToUnits, 50);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <SEO {...PAGE_SEO.zoiVilla} />

      <div className="flex flex-col gap-20 md:gap-28">
        {/* Hero */}
        <section className="relative isolate flex min-h-[560px] w-full overflow-hidden bg-ink md:min-h-[660px]">
          <Image
            img={ZOI_VILLA.coverImage}
            alt={`${ZOI_VILLA.name}, ${ZOI_VILLA.city}`}
            loading="eager"
            priority="high"
            className="hero-zoom absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/70 to-ink/45 md:bg-gradient-to-r md:from-ink/90 md:via-ink/60 md:to-ink/10" />

          <div className="container flex flex-col justify-end pb-32 pt-24 text-white md:pb-36">
            <div className="hero-in flex flex-col gap-6 md:max-w-3xl">
              <Breadcrumbs
                tone="light"
                items={[
                  { label: "Kryefaqja", to: "/" },
                  { label: "Pronat", to: "/pronat" },
                  { label: ZOI_VILLA.name },
                ]}
              />
              <span className="eyebrow eyebrow-light">
                <BadgeCheck size={14} />
                Projekt i rekomanduar
              </span>

              <div className="flex max-w-2xl flex-col gap-4">
                <h1 className="display-xl">{ZOI_VILLA.name}</h1>
                <p className="flex items-center gap-2 text-sm font-medium text-white/80 md:text-base">
                  <MapPin size={16} className="text-brand-light" />
                  {ZOI_VILLA.city}, {ZOI_VILLA.country} · Apartamente 2+1 &amp;
                  3+1
                </p>
                <p className="text-base leading-7 text-white/80 md:text-lg">
                  {ZOI_VILLA.intro}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={scrollToUnits}
                  className="btn btn-primary"
                >
                  Shiko apartamentet
                  <ArrowRight size={16} />
                </button>
                <a
                  href={whatsappLink(
                    `Përshëndetje, dua informacion për apartamentet në ${ZOI_VILLA.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-glass"
                >
                  Kërko informacion
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="container relative z-10 -mt-36 px-7 sm:px-9 md:-mt-40 md:px-[4.5rem]">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] bg-ink-100 shadow-lift ring-1 ring-ink/[0.06] md:grid-cols-4">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 bg-white px-3 py-6 sm:gap-4 sm:px-5 md:px-7"
              >
                <span className="flex h-10 w-10 shrink-0 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-brand-50 text-brand">
                  <Icon size={22} />
                </span>
                <div className="flex flex-col">
                  <span className="font-display text-3xl font-medium text-ink md:text-4xl">
                    {value}
                  </span>
                  <span className="text-[13px] font-medium text-ink-500 sm:text-sm">
                    {label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="container grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-center lg:gap-16">
          <div className="flex flex-col gap-3">
            <span className="eyebrow">Pse Zoi Villa</span>
            <h2 className="display-md text-ink">
              Jetesë e qetë, standard i lartë ndërtimi
            </h2>
            <p className="lead text-ink-600">
              Çdo apartament ka kuzhinë open space, ndriçim natyral dhe
              planimetri funksionale. Vendet e parkimit ofrohen opsionalisht për
              çdo apartament. Trio Travel & Immo ju shoqëron nga vizita e parë
              deri te firmosja.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ZOI_VILLA.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 text-sm font-semibold text-ink-700 ring-1 ring-ink/[0.06]"
              >
                <BadgeCheck size={18} className="shrink-0 text-brand" />
                {feature}
              </li>
            ))}
          </ul>
        </section>

        {/* Units explorer */}
        <section
          id="apartamentet"
          className="container flex scroll-mt-24 flex-col gap-8"
        >
          <div className="flex flex-col gap-3">
            <span className="eyebrow">Apartamentet</span>
            <h2 className="display-md text-ink">Apartamentet në shitje</h2>
            <p className="text-[15px] text-ink-500">
              Zgjidhni shkallën dhe klikoni një apartament për të parë fotot,
              planimetrinë dhe detajet
            </p>
          </div>

          {/* Staircase picker */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            <button
              type="button"
              onClick={() => setStair(null)}
              className={`flex flex-col items-start gap-1 rounded-[1.25rem] border px-4 py-4 text-left transition-all duration-200 ${
                stair === null
                  ? "border-ink bg-ink text-white shadow-lift"
                  : "border-ink/10 bg-white text-ink hover:border-ink/30"
              }`}
            >
              <span className="text-sm font-semibold">Të gjitha</span>
              <span
                className={`text-xs ${stair === null ? "text-brand-light" : "text-ink-500"}`}
              >
                {ZOI_UNITS.length} apartamente
              </span>
            </button>
            {ZOI_STAIRS.map((value) => {
              const inStair = ZOI_UNITS.filter((u) => u.stair === value);
              const free = inStair.filter(
                (u) => u.status === "available",
              ).length;
              const active = stair === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setStair(value)}
                  className={`flex flex-col items-start gap-1 rounded-[1.25rem] border px-4 py-4 text-left transition-all duration-200 ${
                    active
                      ? "border-ink bg-ink text-white shadow-lift"
                      : "border-ink/10 bg-white text-ink hover:border-ink/30"
                  }`}
                >
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Layers size={15} />
                    Shkalla {value}
                  </span>
                  <span
                    className={`text-xs ${active ? "text-brand-light" : "text-ink-500"}`}
                  >
                    {inStair.length} njësi · {free} në shitje
                  </span>
                </button>
              );
            })}
          </div>

          {/* Status + type filters */}
          <div className="flex flex-col gap-4 rounded-[1.5rem] bg-sand p-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-semibold text-ink-700">
                Statusi:
              </span>
              {STATUS_OPTIONS.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setStatus(option.value)}
                  className={pillClass(status === option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-semibold text-ink-700">
                Tipi:
              </span>
              {TYPE_OPTIONS.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setType(option.value)}
                  className={pillClass(type === option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-ink-500">
            <span>
              <span className="font-semibold text-ink">{units.length}</span>{" "}
              {units.length === 1 ? "apartament" : "apartamente"}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={reset}
                className="font-semibold text-brand hover:underline"
              >
                Pastro filtrat
              </button>
            )}
          </div>

          {units.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
              {units.map((unit, index) => (
                <ZoiUnitCard key={unit.slug} unit={unit} index={index} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-4xl border border-dashed border-ink/15 bg-white p-12 text-center">
              <House size={26} className="text-brand" />
              <p className="font-semibold text-ink">
                Asnjë apartament me këto filtra
              </p>
              <button
                type="button"
                onClick={reset}
                className="text-sm font-semibold text-brand hover:underline"
              >
                Shiko të gjitha apartamentet
              </button>
            </div>
          )}
        </section>

        {/* Contact */}
        <section className="container grid gap-8 rounded-none md:grid-cols-[1.4fr_1fr] md:items-center lg:gap-16">
          <div className="flex flex-col gap-4">
            <span className="eyebrow">Vizitë në rezidencë</span>
            <h2 className="display-lg text-ink">
              Doni të shihni apartamentet nga afër?
            </h2>
            <p className="lead max-w-xl text-ink-600">
              Na shkruani për çmimet aktuale, planimetritë e plota dhe
              disponueshmërinë e parkimeve. Organizojmë vizitën në rezidencë në
              kohën që ju përshtatet.
            </p>
          </div>
          <ZoiContactCard
            title="Kontaktoni Trio Travel & Immo"
            text="Agjenti juaj për Zoi Villa Residence"
          />
        </section>
      </div>
    </>
  );
};
