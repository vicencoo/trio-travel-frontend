import { MapPin, MessageCircleMore, Phone } from "@/icons";
import {
  CONTACT_ADDRESS,
  CONTACT_PHONE,
  CONTACT_PHONE_LABEL,
  whatsappLink,
} from "@/pages/public/services/contact";

type ContactBandProps = {
  title: string;
  text: string;
  whatsappMessage: string;
  eyebrow?: string;
  buttonText?: string;
  image?: string;
};

// Closing call to action shared by the listing, service and info pages
export const ContactBand = ({
  title,
  text,
  whatsappMessage,
  eyebrow = "Trio Travel & Immo",
  buttonText = "Na shkruani në WhatsApp",
  image = "/images/advertise.webp",
}: ContactBandProps) => (
  <section className="public-reveal relative isolate overflow-hidden rounded-[1.75rem] bg-ink text-white md:rounded-4xl">
    <img
      src={image}
      alt=""
      loading="lazy"
      decoding="async"
      className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/40" />
    <div className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand/40 blur-[100px]" />

    <div className="grid gap-8 px-6 py-12 sm:px-10 md:grid-cols-[1.4fr_1fr] md:items-end md:px-14 md:py-16">
      <div className="flex flex-col gap-4">
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h2 className="display-md max-w-2xl text-balance">{title}</h2>
        <p className="lead max-w-xl text-white/75">{text}</p>
        <span className="flex items-center gap-2 text-sm text-white/60">
          <MapPin size={15} className="shrink-0 text-brand-light" />
          {CONTACT_ADDRESS}
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-end">
        <a
          href={whatsappLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary w-full sm:w-auto"
        >
          <MessageCircleMore size={18} />
          {buttonText}
        </a>
        <a
          href={`tel:${CONTACT_PHONE}`}
          className="btn btn-glass w-full sm:w-auto"
        >
          <Phone size={17} />
          {CONTACT_PHONE_LABEL}
        </a>
      </div>
    </div>
  </section>
);
