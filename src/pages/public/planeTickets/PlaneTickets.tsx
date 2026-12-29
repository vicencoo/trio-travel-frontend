import { usePlaneTickets } from "./usePlaneTickets";
import { PlaneTicketSkeleton } from "@/components/skeletons";
import { FlightOfferCard } from "@/components/flightOfferCard";
import { ViewAllButton } from "@/components/viewAllButton";
import { MessageCircleMore, Plane, Search, Ticket } from "@/icons";
import { SEO } from "@/components/seo";
import { PAGE_SEO } from "@/seo/pages";
import { ContactBand, PageHero, SearchBar } from "@/components/site";

const STEPS = [
  {
    icon: Search,
    title: "Zgjidhni ofertën",
    text: "Kërkoni sipas destinacionit ose aeroportit dhe gjeni fluturimin që ju përshtatet.",
  },
  {
    icon: MessageCircleMore,
    title: "Na kontaktoni",
    text: "Na shkruani në WhatsApp me datat tuaja dhe ne kontrollojmë disponueshmërinë.",
  },
  {
    icon: Ticket,
    title: "Merrni biletën",
    text: "Ju konfirmojmë çmimin dhe detajet e fluturimit para se të rezervoni.",
  },
];

export const PlaneTickets = () => {
  const {
    planeTickets,
    handleLoadMore,
    ticketsToAppear,
    handleSearchChange,
    handleSearchClick,
    isLoading,
  } = usePlaneTickets();

  return (
    <>
      <SEO {...PAGE_SEO.planeTickets} />

      <div className="flex flex-col gap-20 md:gap-28">
        <PageHero
          eyebrow="Bileta avioni"
          title="Eksploroni Botën"
          intro="Zbuloni oferta të mrekullueshme fluturimesh drejt destinacioneve në mbarë botën. Rezervoni aventurën tuaj të radhës sot!"
          image="/images/plane-ticket-cover.webp"
          imageAlt="Plane Tickets Hero Image"
          breadcrumbs={[
            { label: "Kryefaqja", to: "/" },
            { label: "Bileta avioni" },
          ]}
        >
          <SearchBar
            placeholder="Kërkoni destinacion ose aeroport (p.sh. Paris, BUD, Romë, AMS)"
            buttonText="Kërko biletë"
            onChange={handleSearchChange}
            onSearch={handleSearchClick}
          />
        </PageHero>

        <section className="container flex flex-col gap-10">
          <div className="flex flex-col gap-2 border-b border-ink/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="display-md text-ink">Ofertat e fluturimeve</h2>
            {!isLoading && planeTickets?.totalTickets ? (
              <span className="text-sm font-medium text-ink-500">
                <span className="font-display text-xl text-ink">
                  {planeTickets.totalTickets}
                </span>{" "}
                oferta
              </span>
            ) : null}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <PlaneTicketSkeleton key={index} />
              ))}
            </div>
          ) : Array.isArray(planeTickets?.tickets) && planeTickets.tickets.length > 0 ? (
            <div className="flex flex-col items-center gap-12">
              <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
                {planeTickets.tickets.map((ticket, idx) => (
                  <FlightOfferCard ticket={ticket} index={idx} key={ticket.id} />
                ))}
              </div>

              {!!planeTickets.totalTickets &&
                ticketsToAppear < planeTickets.totalTickets && (
                  <ViewAllButton
                    text="Shiko më shumë bileta"
                    onClick={handleLoadMore}
                  />
                )}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-4xl border border-dashed border-ink/15 bg-white px-6 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand">
                <Plane size={24} />
              </span>
              <p className="font-display text-2xl text-ink">
                Nuk u gjet asnjë biletë
              </p>
              <p className="max-w-md text-sm text-ink-500">
                Provoni një destinacion tjetër ose na shkruani dhe ne e gjejmë
                fluturimin për ju.
              </p>
            </div>
          )}
        </section>

        <section className="container">
          <div className="grid gap-px overflow-hidden rounded-4xl bg-ink-100 ring-1 ring-ink/[0.06] md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <div
                key={title}
                className="public-reveal flex flex-col gap-5 bg-white p-7 md:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand">
                    <Icon size={20} />
                  </span>
                  <span className="font-display text-4xl text-ink-200">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-medium text-ink">
                  {title}
                </h3>
                <p className="text-[15px] leading-7 text-ink-500">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="container">
          <ContactBand
            eyebrow="Asistencë udhëtimi"
            title="Keni nevojë për ndihmë në planifikimin e udhëtimit tuaj?"
            text="Jemi këtu për t’ju ndihmuar të gjeni fluturimin ideal dhe të krijoni kujtime të paharrueshme. Na kontaktoni për asistencë të personalizuar."
            buttonText="Kontaktoni Ekspertët e Udhëtimit"
            whatsappMessage={`Përshëndetje!
Do të doja disa sugjerime për udhëtimin tim. Mund të më ndihmoni, ju lutem?`}
            image="/images/plane-ticket-cover.webp"
          />
        </div>
      </div>
    </>
  );
};
