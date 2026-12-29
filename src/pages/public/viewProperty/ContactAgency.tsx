import { useLocation } from "react-router-dom";
import { Instagram, MessageCircleMore, Phone } from "@/icons";

const rowClass =
  "group flex w-full items-center gap-4 rounded-2xl bg-ivory px-4 py-3.5 ring-1 ring-ink/[0.06] transition-colors duration-300 hover:bg-white hover:ring-ink/20";

export const ContactAgency = () => {
  const location = useLocation();
  const currentUrl = window.location.origin + location.pathname;

  const contactMessage = encodeURIComponent(
    `Përshendetje, interesohem për këtë pronën e publikuar në Trio Travel Agency:
${currentUrl}
    `,
  );

  return (
    <div className="flex flex-col gap-5 rounded-4xl bg-white p-6 ring-1 ring-ink/[0.07] shadow-soft md:p-7">
      <div className="flex flex-col gap-1.5">
        <span className="eyebrow">Trio Travel & Immo</span>
        <h2 className="font-display text-2xl font-medium text-ink">
          Të interesuar për këtë pronë?
        </h2>
        <p className="text-sm leading-6 text-ink-500">
          Kontaktoni agjencinë tonë për më shumë informacion
        </p>
      </div>

      <a
        href={`https://wa.me/355696900916?text=${contactMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary w-full"
      >
        <MessageCircleMore size={18} />
        Kontakto agjencinë
      </a>

      <div className="flex flex-col gap-2">
        <a href="tel:+355696900916" className={rowClass}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white">
            <Phone size={17} />
          </span>
          <span className="flex flex-col">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
              Telefono tani
            </span>
            <span className="font-semibold text-ink">+355 69 690 0916</span>
          </span>
        </a>
        <a
          href="https://instagram.com/trio_travel_immo_/"
          target="_blank"
          rel="noopener noreferrer"
          className={rowClass}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white">
            <Instagram size={17} />
          </span>
          <span className="flex flex-col">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
              Shiko Instagramin
            </span>
            <span className="font-semibold text-ink">trio_travel_immo_</span>
          </span>
        </a>
      </div>

      <span className="flex items-center justify-center gap-2 border-t border-ink/[0.08] pt-4 text-[13px] font-medium text-ink-500">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
        Në dispozicion cdo ditë , 9:00 - 21:00
      </span>
    </div>
  );
};
