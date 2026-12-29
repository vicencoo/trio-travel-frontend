import { ContactForm } from "./ContactForm";
import { InfoCard } from "./InfoCard";
import { useContact } from "./useContact";
import { SEO } from "@/components/seo";
import { PAGE_SEO } from "@/seo/pages";
import { PageHero } from "@/components/site";
import { Map } from "@/components/map";
import { ArrowUpRight, Mail, MapPin, MessageCircleMore, Phone } from "@/icons";

const METHODS = [
  {
    icon: Phone,
    label: "Kontakt",
    value: "+355 69 690 0916",
    href: "tel:+355696900916",
  },
  {
    icon: MessageCircleMore,
    label: "WhatsApp",
    value: "Na shkruani tani",
    href: "https://wa.me/355696900916",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: "triotravel.imobiliare@gmail.com",
    href: "mailto:triotravel.imobiliare@gmail.com",
  },
  {
    icon: MapPin,
    label: "Vendëndodhja",
    value: "Kryqëzimi Rinia, Vlorë, Albania",
  },
];

export const Contact = () => {
  const { contact, handleChangeContact, handleSubmit, isLoading } =
    useContact();

  return (
    <>
      <SEO {...PAGE_SEO.contact} />

      <PageHero
        eyebrow="Kontakt"
        title="Na Kontaktoni"
        intro="Jemi këtu për t'ju ndihmuar të gjeni shërbimin më cilësor për atë çka ju nevojitet"
        image="/images/advertise.webp"
        breadcrumbs={[{ label: "Kryefaqja", to: "/" }, { label: "Kontakt" }]}
      >
        <p className="text-[15px] leading-7 text-white/70">
          Ekipi ynë profesional është gati t'ju shërbejë me pasion dhe
          përkushtim
        </p>
      </PageHero>

      <div className="container flex flex-col gap-14 pt-14 md:gap-20 md:pt-20">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METHODS.map(({ icon: Icon, label, value, href, external }) => {
            const content = (
              <>
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <Icon size={20} />
                  </span>
                  {href && (
                    <ArrowUpRight
                      size={18}
                      className="text-ink-300 transition-colors duration-300 group-hover:text-brand"
                    />
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="field-label capitalize">{label}</span>
                  <span className="break-words font-display text-lg font-medium text-ink">
                    {value}
                  </span>
                </div>
              </>
            );
            const className =
              "public-reveal group flex h-full flex-col justify-between gap-8 rounded-[1.75rem] bg-white p-6 ring-1 ring-ink/[0.07] transition-shadow duration-300 hover:shadow-lift";
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    className={className}
                    {...(external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={className}>{content}</div>
                )}
              </li>
            );
          })}
        </ul>

        <section className="grid gap-6 lg:grid-cols-[1fr_1.25fr]">
          <div className="flex flex-col gap-6">
            <InfoCard />
            <div className="h-[300px] overflow-hidden rounded-4xl ring-1 ring-ink/[0.07] lg:h-auto lg:flex-1">
              <Map />
            </div>
          </div>
          <ContactForm
            contact={contact}
            handleChangeContact={handleChangeContact}
            handleSubmit={handleSubmit}
            isLoading={isLoading}
          />
        </section>
      </div>
    </>
  );
};
