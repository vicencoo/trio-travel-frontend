import { CalendarDays, MessageCircleMore, Phone } from "@/icons";
import {
  CONTACT_PHONE,
  CONTACT_PHONE_LABEL,
  whatsappLink,
} from "@/pages/public/services/contact";
import { ZOI_VILLA } from "@/constants/zoiVilla";

type ZoiContactCardProps = {
  // What the visitor is asking about, e.g. "Apartamentin 2+1, Shkalla 1, Nr. 1"
  subject?: string;
  title?: string;
  text?: string;
};

// Every enquiry about Zoi Villa comes to Trio Travel & Immo
export const ZoiContactCard = ({
  subject,
  title = "Të interesuar për këtë apartament?",
  text = "Na kontaktoni për çmimin, planimetrinë dhe një vizitë në rezidencë",
}: ZoiContactCardProps) => {
  const pageUrl = window.location.origin + window.location.pathname;
  const about = subject
    ? `${subject} në ${ZOI_VILLA.name}`
    : `apartamentet në ${ZOI_VILLA.name}`;

  const infoMessage = `Përshëndetje, interesohem për ${about}. A mund të më dërgoni çmimin dhe më shumë informacion?\n${pageUrl}`;
  const visitMessage = `Përshëndetje, dua të rezervoj një vizitë për ${about}.\n${pageUrl}`;

  const rowClass =
    "group flex w-full items-center gap-4 rounded-2xl bg-ivory px-4 py-3.5 ring-1 ring-ink/[0.06] transition-colors duration-300 hover:bg-white hover:ring-ink/20";

  return (
    <div className="flex flex-col gap-5 rounded-4xl bg-white p-6 ring-1 ring-ink/[0.07] shadow-soft md:p-7">
      <div className="flex flex-col gap-1.5">
        <span className="eyebrow">{ZOI_VILLA.name}</span>
        <h2 className="font-display text-2xl font-medium text-ink">{title}</h2>
        <p className="text-sm leading-6 text-ink-500">{text}</p>
      </div>

      <a
        href={whatsappLink(infoMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary w-full"
      >
        <MessageCircleMore size={18} />
        Kërko çmimin në WhatsApp
      </a>

      <div className="flex flex-col gap-2">
        <a href={`tel:${CONTACT_PHONE}`} className={rowClass}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white">
            <Phone size={17} />
          </span>
          <span className="flex flex-col">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
              Telefono tani
            </span>
            <span className="font-semibold text-ink">{CONTACT_PHONE_LABEL}</span>
          </span>
        </a>
        <a
          href={whatsappLink(visitMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={rowClass}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
            <CalendarDays size={17} />
          </span>
          <span className="flex flex-col">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
              Rezervo vizitë
            </span>
            <span className="font-semibold text-ink">
              Shikoni apartamentin nga afër
            </span>
          </span>
        </a>
      </div>

      <span className="flex items-center justify-center gap-2 border-t border-ink/[0.08] pt-4 text-[13px] font-medium text-ink-500">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
        Në dispozicion çdo ditë, 9:00 - 21:00
      </span>
    </div>
  );
};
