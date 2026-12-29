import { useScrollOnChange } from "@/hooks/useScrollOnChange";
import { DestinationHero } from "./DestinationHero";
import { useDestinations } from "./useDestinations";
import { DestinationCard } from "@/components/destinationCard";
import { Pagination } from "@/components/pagination";
import { SEO } from "@/components/seo";
import { PAGE_SEO } from "@/seo/pages";
import { ContactBand } from "@/components/site";

const message = `
Përshëndetje
Jam i interesuar për një udhëtim të personalizuar.

Do të doja një ofertë sipas këtyre preferencave:
📍 Destinacioni:
📅 Data e nisjes:
⏳ Kohëzgjatja:
💰 Buxheti:
🧭 Stili i udhëtimit:

Faleminderit!
`;

export const Destinations = () => {
  const { data, handlePageChange, page, isLoading } = useDestinations();
  const destinations = Array.isArray(data?.destinations)
    ? data.destinations
    : [];
  const { scrollRef } = useScrollOnChange(page);

  return (
    <>
      <SEO {...PAGE_SEO.destinations} />

      <div className="flex flex-col gap-20 md:gap-28">
        <DestinationHero />

        <section className="container">
          <p className="public-reveal mx-auto max-w-4xl text-center font-display text-2xl font-normal leading-snug text-ink-700 md:text-[2rem] md:leading-[1.35]">
            Nëse ëndërron për plazhe të virgjëra, qytete ikonike apo aventura
            kulturore, destinacionet tona janë përzgjedhur me kujdes për t’u
            përshtatur me çdo stil udhëtimi dhe buxhet.
          </p>
        </section>

        <section
          className="container flex scroll-mt-28 flex-col gap-10"
          ref={scrollRef}
        >
          <div className="flex flex-col gap-3 border-b border-ink/[0.08] pb-6">
            <span className="eyebrow">Destinacione</span>
            <h2 className="display-md text-ink">Destinacionet më të Pëlqyera</h2>
          </div>

          {destinations.length > 0 ? (
            <div className="flex flex-col items-center gap-12">
              <div className="grid w-full grid-cols-1 gap-5 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                {destinations.map((destination, idx) => (
                  <DestinationCard
                    index={idx}
                    key={destination.id}
                    destination={destination}
                  />
                ))}
              </div>
              <Pagination
                variant="public"
                onChange={handlePageChange}
                page={page}
                pages={data?.pagination?.allPages ?? 1}
              />
            </div>
          ) : !isLoading ? (
            <div className="flex flex-col items-center gap-3 rounded-4xl border border-dashed border-ink/15 bg-white px-6 py-16 text-center">
              <p className="font-display text-2xl text-ink">
                Nuk u gjet asnjë destinacion
              </p>
              <p className="max-w-md text-sm text-ink-500">
                Na kontaktoni dhe ju ndihmojmë të zgjidhni udhëtimin tuaj të
                radhës.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="aspect-[3/4] animate-pulse rounded-[1.5rem] bg-ink-100"
                />
              ))}
            </div>
          )}
        </section>

        <div className="container">
          <ContactBand
            eyebrow="Ndihmë për zgjedhjen"
            title="Nuk Je i Sigurt se Ku të Shkosh?"
            text="Ekspertët tanë të udhëtimeve do të të ndihmojnë të zgjedhësh destinacionin e përsosur bazuar në interesat, buxhetin dhe datat e udhëtimit."
            buttonText="Na Kontakto"
            whatsappMessage={message}
          />
        </div>
      </div>
    </>
  );
};
