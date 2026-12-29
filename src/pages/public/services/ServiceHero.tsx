import { MessageCircleMore, Phone } from "@/icons";
import { Breadcrumbs, type Crumb } from "@/components/site";
import { CONTACT_PHONE, CONTACT_PHONE_LABEL, whatsappLink } from "./contact";
import type { ServiceHeroProps } from "./types";

// Banner introduction for the services hub and every service page
export const ServiceHero = ({
  heading,
  intro,
  image,
  imageAlt,
  whatsappMessage,
  eyebrow,
  breadcrumbs,
}: ServiceHeroProps & { breadcrumbs?: Crumb[] }) => (
  <section className="relative isolate overflow-hidden bg-ink text-white md:flex md:min-h-[540px] md:items-center">
    {/* The service artwork is a wide banner drawn on the right, with dark
        space on the left, so the copy sits on that space from md up */}
    <div className="relative aspect-[16/9] md:absolute md:inset-0 md:-z-10 md:aspect-auto">
      <img
        src={image}
        alt={imageAlt}
        loading="eager"
        {...{ fetchpriority: "high" }}
        decoding="async"
        className="hero-zoom absolute inset-0 h-full w-full object-cover object-right"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent md:bg-gradient-to-r md:from-ink md:via-ink/70 md:to-transparent" />
    </div>

    <div className="container pb-10 pt-2 md:py-14">
      <div className="hero-in flex flex-col gap-5 md:max-w-[30rem] lg:max-w-[36rem]">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="light" />}
        {eyebrow && <span className="eyebrow eyebrow-light">{eyebrow}</span>}
        <h1 className="display-lg text-balance">{heading}</h1>
        <p className="lead text-white/75">{intro}</p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <a
            href={whatsappLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <MessageCircleMore size={18} />
            Na shkruani në WhatsApp
          </a>
          <a href={`tel:${CONTACT_PHONE}`} className="btn btn-glass">
            <Phone size={17} />
            {CONTACT_PHONE_LABEL}
          </a>
        </div>
      </div>
    </div>
  </section>
);
