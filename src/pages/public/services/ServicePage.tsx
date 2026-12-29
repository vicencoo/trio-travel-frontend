import { SEO } from "@/components/seo";
import { ViewAllButton } from "@/components/viewAllButton";
import { Check, FileText } from "@/icons";
import { SERVICE_SEO } from "@/seo/pages";
import { SERVICE_PAGES, getServicePage } from "@/constants/services";
import { FAQ } from "../home/FAQ";
import { SectionHeader } from "../home/SectionHeader";
import { ServiceHero } from "./ServiceHero";
import { ServiceCard } from "./ServiceCard";
import { ServiceContactBand } from "./ServiceContactBand";
import { SERVICE_ICONS } from "./serviceIcons";
import type { ServicePageProps } from "./types";

export const ServicePage = ({ service }: ServicePageProps) => {
  const children = (service.children?.keys ?? [])
    .map(getServicePage)
    .filter((child) => child !== undefined);

  // Same-group services first, so an insurance page links to the other
  // insurance pages before the payment ones
  const related = SERVICE_PAGES.filter(
    (other) => other.key !== service.key && !children.includes(other),
  )
    .sort(
      (a, b) =>
        Number(b.group === service.group) - Number(a.group === service.group),
    )
    .slice(0, 6);

  const parent = SERVICE_PAGES.find((other) =>
    other.children?.keys.includes(service.key),
  );

  return (
    <>
      <SEO {...SERVICE_SEO[service.key]} />

      <div className="flex w-full flex-col gap-20 md:gap-28">
        <ServiceHero
          heading={service.heading}
          intro={service.intro}
          image={service.image}
          imageAlt={service.imageAlt}
          whatsappMessage={service.whatsappMessage}
          eyebrow={parent?.name ?? "Shërbime në Vlorë"}
          breadcrumbs={[
            { label: "Kryefaqja", to: "/" },
            { label: "Shërbime", to: "/sherbime" },
            ...(parent ? [{ label: parent.name, to: parent.path }] : []),
            { label: service.name },
          ]}
        />

        <div className="container flex flex-col gap-20 md:gap-28">
          <section className="flex flex-col gap-10">
            <SectionHeader
              eyebrow={service.name}
              title="Çfarë ofrojmë"
              text={`${service.name} te Trio Travel & Immo në Vlorë`}
            />
            <ol className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {service.highlights.map((highlight, index) => (
                <li
                  key={highlight.title}
                  className="site-card flex flex-col gap-3 border-t-2 border-ink pt-6"
                >
                  <span className="font-display text-sm text-brand">
                    0{index + 1}
                  </span>
                  <h3 className="font-display text-xl font-medium text-ink">
                    {highlight.title}
                  </h3>
                  <p className="text-[15px] leading-7 text-ink-500">
                    {highlight.text}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {service.children && children.length > 0 && (
            <section className="flex flex-col gap-10">
              <SectionHeader
                eyebrow="Llojet"
                title={service.children.heading}
                text={service.children.text}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {children.map((child) => (
                  <ServiceCard
                    key={child.key}
                    name={child.name}
                    summary={child.summary}
                    path={child.path}
                    Icon={SERVICE_ICONS[child.icon]}
                  />
                ))}
              </div>
            </section>
          )}

          <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="site-card flex flex-col gap-7 rounded-4xl bg-white p-7 ring-1 ring-ink/[0.07] md:p-10">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand">
                  <FileText size={20} />
                </span>
                <h2 className="font-display text-2xl font-medium text-ink md:text-3xl">
                  Çfarë dokumentesh duhen
                </h2>
              </div>
              <ul className="flex flex-col divide-y divide-ink/[0.07]">
                {service.documents.map((document) => (
                  <li
                    key={document}
                    className="flex items-start gap-3 py-3.5 text-[15px] leading-7 text-ink-700"
                  >
                    <Check
                      size={18}
                      className="mt-1 shrink-0 text-brand"
                      strokeWidth={2.5}
                    />
                    {document}
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-card flex flex-col gap-7 rounded-4xl bg-ink p-7 text-white md:p-10">
              <h2 className="font-display text-2xl font-medium md:text-3xl">
                Si funksionon
              </h2>
              <ol className="relative flex flex-col gap-7 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-px before:bg-white/15">
                {service.steps.map((step, index) => (
                  <li key={step} className="relative flex items-start gap-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-display text-base text-white ring-4 ring-ink">
                      {index + 1}
                    </span>
                    <span className="pt-2 text-[15px] leading-7 text-white/80">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeader
                eyebrow="Pyetje"
                title="Pyetje të shpeshta"
                text={`Përgjigje për pyetjet më të zakonshme rreth shërbimit ${service.name}`}
              />
            </div>
            <FAQ items={service.faqs} />
          </section>

          <ServiceContactBand
            title={`Keni nevojë për ${service.name}?`}
            text="Ejani në zyrë ose na shkruani dhe ju përgjigjemi sa më shpejt."
            whatsappMessage={service.whatsappMessage}
            image={service.image}
          />

          <section className="flex flex-col gap-10">
            <SectionHeader
              eyebrow="Më shumë"
              title="Shërbime të tjera"
              text="Gjithçka që ju duhet, në një vend në Vlorë"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((other) => (
                <ServiceCard
                  key={other.key}
                  name={other.name}
                  summary={other.summary}
                  path={other.path}
                  Icon={SERVICE_ICONS[other.icon]}
                />
              ))}
            </div>
            <div className="flex justify-center">
              <ViewAllButton text="Të gjitha shërbimet" path="/sherbime" />
            </div>
          </section>
        </div>
      </div>
    </>
  );
};
