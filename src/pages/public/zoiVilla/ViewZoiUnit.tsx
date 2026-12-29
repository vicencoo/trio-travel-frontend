import { Link, useParams } from "react-router-dom";
import { SEO } from "@/components/seo";
import { ViewImages } from "@/components/viewImages/ViewImages";
import { ShareModal } from "@/components/shareModal/ShareModal";
import { useDisclosure } from "@/hooks/useDisclosure";
import { NotFound } from "@/pages/public/notFound";
import { getZoiUnitSeo } from "@/seo/zoiVilla";
import {
  Bath,
  BedDouble,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Ruler,
  Utensils,
} from "@/icons";
import { DetailTopBar, FactList, type Fact } from "@/components/site";
import {
  ZOI_UNITS,
  ZOI_VILLA,
  ZOI_VILLA_PATH,
  formatArea,
  getZoiUnit,
  zoiFloorLabel,
  zoiStatusLabel,
  zoiUnitName,
  zoiUnitPath,
} from "@/constants/zoiVilla";
import { ZoiContactCard } from "./ZoiContactCard";
import { ZoiUnitCard } from "./ZoiUnitCard";
import { FloorPlan } from "./FloorPlan";

export const ViewZoiUnit = () => {
  const { slug } = useParams();
  const { close, isOpen, open } = useDisclosure();
  const unit = getZoiUnit(slug);

  if (!unit) return <NotFound />;

  const seo = getZoiUnitSeo(unit);
  const name = zoiUnitName(unit);
  const isSold = unit.status === "sold";

  const index = ZOI_UNITS.indexOf(unit);
  const prevUnit = ZOI_UNITS[(index - 1 + ZOI_UNITS.length) % ZOI_UNITS.length];
  const nextUnit = ZOI_UNITS[(index + 1) % ZOI_UNITS.length];

  // Same staircase first; for a sold unit, show what is still for sale
  const related = ZOI_UNITS.filter(
    (u) =>
      u !== unit &&
      (isSold
        ? u.status === "available" && u.type === unit.type
        : u.stair === unit.stair),
  ).slice(0, 3);

  const facts: Fact[] = [
    {
      icon: <Ruler size={17} />,
      value: formatArea(unit.area),
      label: "Sipërfaqja bruto",
    },
    {
      icon: <Ruler size={17} />,
      value: formatArea(unit.netArea),
      label: "Sipërfaqja neto",
    },
    {
      icon: <BedDouble size={17} />,
      value: unit.bedrooms,
      label: "Dhoma gjumi",
    },
    {
      icon: <Bath size={17} />,
      value: unit.bathrooms,
      label: unit.bathrooms === 1 ? "Tualet" : "Tualete",
    },
    {
      icon: <Layers size={17} />,
      value: zoiFloorLabel(unit.floor),
      label: `Shkalla ${unit.stair}`,
    },
    {
      icon: <Compass size={17} />,
      value: unit.orientation,
      label: "Orientimi",
    },
    {
      icon: <Utensils size={17} />,
      value: ZOI_VILLA.kitchen,
      label: "Kuzhina",
    },
    { icon: <Car size={17} />, value: ZOI_VILLA.parking, label: "Parkimi" },
  ];

  return (
    <>
      <SEO {...seo} />

      <div className="container flex flex-col gap-10 pt-5 md:gap-14 md:pt-8">
        <div className="flex flex-col gap-6">
          <DetailTopBar
            backTo={`${ZOI_VILLA_PATH}?shkalla=${unit.stair}#apartamentet`}
            backLabel="Kthehu te Zoi Villa"
            onShare={open}
          />

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="flex max-w-3xl flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`chip ${
                    isSold ? "bg-brand text-white" : "bg-emerald-600 text-white"
                  }`}
                >
                  {zoiStatusLabel(unit.status)}
                </span>
                <span className="chip bg-ink text-white">{ZOI_VILLA.name}</span>
              </div>
              <h1 className="display-md text-balance text-ink">{name}</h1>
              <p className="text-[15px] font-medium text-ink-600">
                {ZOI_VILLA.city}, {ZOI_VILLA.country} ·{" "}
                {zoiFloorLabel(unit.floor)} · Orientimi {unit.orientation}
              </p>
            </div>
            <div className="flex flex-col md:items-end">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-500">
                Çmimi
              </span>
              <span className="font-display text-4xl font-medium text-brand">
                {isSold ? "I shitur" : ZOI_VILLA.price}
              </span>
            </div>
          </div>
        </div>

        <ViewImages key={unit.slug} images={unit.gallery} title={name} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
          <div className="flex flex-col gap-12">
            <FactList facts={facts} columns={4} />

            <section className="flex flex-col gap-5">
              <h2 className="font-display text-3xl font-medium text-ink">
                Përshkrimi
              </h2>
              <p className="text-base leading-8 text-ink-700">
                {unit.shortDescription} {unit.description}
              </p>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ZOI_VILLA.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-ink-700 ring-1 ring-ink/[0.06]"
                  >
                    <Check
                      size={16}
                      strokeWidth={2.5}
                      className="shrink-0 text-brand"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <FloorPlan src={unit.floorPlan} alt={`Planimetria – ${name}`} />

            <nav
              aria-label="Apartamentet e tjera"
              className="grid grid-cols-2 gap-3"
            >
              <Link
                to={zoiUnitPath(prevUnit)}
                className="group flex min-w-0 items-center gap-3 rounded-[1.5rem] bg-white px-4 py-4 ring-1 ring-ink/[0.07] transition-shadow hover:shadow-soft"
              >
                <ChevronLeft
                  size={18}
                  className="shrink-0 text-ink-400 transition-transform group-hover:-translate-x-1 group-hover:text-brand"
                />
                <span className="flex min-w-0 flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
                    I mëparshmi
                  </span>
                  <span className="truncate text-sm font-semibold text-ink">
                    Shkalla {prevUnit.stair}, Nr. {prevUnit.number}
                  </span>
                </span>
              </Link>
              <Link
                to={zoiUnitPath(nextUnit)}
                className="group flex min-w-0 items-center justify-end gap-3 rounded-[1.5rem] bg-white px-4 py-4 text-right ring-1 ring-ink/[0.07] transition-shadow hover:shadow-soft"
              >
                <span className="flex min-w-0 flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
                    Tjetri
                  </span>
                  <span className="truncate text-sm font-semibold text-ink">
                    Shkalla {nextUnit.stair}, Nr. {nextUnit.number}
                  </span>
                </span>
                <ChevronRight
                  size={18}
                  className="shrink-0 text-ink-400 transition-transform group-hover:translate-x-1 group-hover:text-brand"
                />
              </Link>
            </nav>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <ZoiContactCard
              subject={`Apartamentin ${unit.type}, Shkalla ${unit.stair}, Nr. ${unit.number}`}
              {...(isSold && {
                title: "Ky apartament është shitur",
                text: "Ju ndihmojmë të gjeni një apartament të ngjashëm në këtë rezidencë",
              })}
            />
          </aside>
        </div>

        {related.length > 0 && (
          <section className="flex flex-col gap-8 border-t border-ink/[0.08] pt-14">
            <h2 className="display-md text-ink">
              {isSold
                ? `Apartamente ${unit.type} ende në shitje`
                : `Apartamente të tjera në Shkallën ${unit.stair}`}
            </h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
              {related.map((u, i) => (
                <ZoiUnitCard key={u.slug} unit={u} index={i + 3} />
              ))}
            </div>
          </section>
        )}

        <ShareModal isOpen={isOpen} close={close} path={seo.canonical} />
      </div>
    </>
  );
};
