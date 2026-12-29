import { Link } from "react-router-dom";
import { SEO } from "@/components/seo";
import { ArrowUpRight } from "@/icons";
import { PAGE_SEO } from "@/seo/pages";
import {
  CORE_SERVICES,
  SERVICE_GROUPS,
  SERVICE_PAGES,
  type ServiceGroup,
} from "@/constants/services";
import { ServiceHero } from "./ServiceHero";
import { ServiceCard } from "./ServiceCard";
import { ServiceContactBand } from "./ServiceContactBand";
import { SERVICE_ICONS } from "./serviceIcons";

const CORE_IMAGES = [
  "/images/packages.webp",
  "/images/plane-ticket-cover.webp",
  "/images/property-cover.webp",
];

const WHATSAPP_MESSAGE =
  "Përshëndetje! Dua informacion për shërbimet tuaja.";

export const Services = () => {
  return (
    <>
      <SEO {...PAGE_SEO.services} />

      <div className="flex w-full flex-col gap-20 md:gap-28">
        <ServiceHero
          heading="Të gjitha shërbimet në një vend, në Vlorë"
          intro="Nga pushimet dhe biletat e avionit te pronat, siguracionet Albsig, pagesat e faturave dhe gjobave dhe MoneyGram. Te Trio Travel & Immo i kryeni të gjitha shpejt, në Kryqëzimin Rinia."
          image="/images/services/sherbime.webp"
          imageAlt="Shërbimet e Trio Travel & Immo në Vlorë"
          whatsappMessage={WHATSAPP_MESSAGE}
          eyebrow="Shërbimet tona"
          breadcrumbs={[{ label: "Kryefaqja", to: "/" }, { label: "Shërbime" }]}
        />

        <div className="container flex flex-col gap-20 md:gap-28">
          <section className="flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <span className="eyebrow">01 · Udhëtime & Prona</span>
              <h2 className="display-md text-ink">Udhëtime & Prona</h2>
              <p className="text-ink-500">
                Pushime, fluturime dhe prona në shitje e me qera
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {CORE_SERVICES.map((service, index) => (
                <Link
                  key={service.path}
                  to={service.path}
                  className="public-reveal group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-ink p-6 text-white md:aspect-[4/5]"
                >
                  <img
                    src={CORE_IMAGES[index]}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="img-zoom absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/35 to-transparent" />
                  <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRight size={18} />
                  </span>
                  <span className="relative font-display text-3xl font-medium">
                    {service.name}
                  </span>
                  <span className="relative mt-2 max-w-xs text-sm leading-6 text-white/75">
                    {service.summary}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {(Object.keys(SERVICE_GROUPS) as ServiceGroup[]).map(
            (group, groupIndex) => (
              <section
                key={group}
                className="grid gap-10 border-t border-ink/[0.08] pt-14 lg:grid-cols-[1fr_2.2fr] lg:gap-16"
              >
                <div className="flex flex-col gap-3 lg:sticky lg:top-28 lg:self-start">
                  <span className="eyebrow">
                    0{groupIndex + 2} · Shërbime
                  </span>
                  <h2 className="display-md text-ink">
                    {SERVICE_GROUPS[group].name}
                  </h2>
                  <p className="text-[15px] leading-7 text-ink-500">
                    {SERVICE_GROUPS[group].text}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {SERVICE_PAGES.filter(
                    (service) => service.group === group,
                  ).map((service) => (
                    <ServiceCard
                      key={service.key}
                      name={service.name}
                      summary={service.summary}
                      path={service.path}
                      Icon={SERVICE_ICONS[service.icon]}
                    />
                  ))}
                </div>
              </section>
            ),
          )}

          <ServiceContactBand
            title="Nuk e gjetët shërbimin që kërkoni?"
            text="Na shkruani ose na telefononi. Me shumë mundësi ju ndihmojmë edhe me atë."
            whatsappMessage={WHATSAPP_MESSAGE}
            image="/images/services/sherbime.webp"
          />
        </div>
      </div>
    </>
  );
};
