import { useProperty } from "./useProperty";
import { PropertyFilters } from "./PropertyFilters";
import { useScrollOnChange } from "@/hooks/useScrollOnChange";
import { PropertyCardSkeleton } from "@/components/skeletons";
import { PropertyCard } from "@/components/propertyCard";
import { Pagination } from "@/components/pagination";
import { House } from "@/icons";
import { SEO } from "@/components/seo";
import { PAGE_SEO } from "@/seo/pages";
import { ZoiVillaPromo } from "@/components/zoiVillaPromo";
import { ContactBand, PageHero, SearchBar } from "@/components/site";

export const Properties = () => {
  const {
    data,
    handlePageChange,
    pageNumber,
    handleSearchChange,
    handleSearchClick,
    hadleListingFilterChange,
    listingType,
    isLoading,
  } = useProperty();
  const { scrollRef } = useScrollOnChange(pageNumber);

  return (
    <>
      <SEO {...PAGE_SEO.properties} />

      <div className="flex flex-col gap-20 md:gap-28">
        <PageHero
          eyebrow="Pasuri të paluajtshme · Vlorë"
          title="Zbuloni Pronën Tuaj Të Ëndrrave"
          intro="Eksploroni pronat premium të kuruara nga ekipi ynë i ekspertëve"
          image="/images/property-cover.webp"
          imageAlt="Property Page Hero Image"
          breadcrumbs={[{ label: "Kryefaqja", to: "/" }, { label: "Pronat" }]}
        >
          <SearchBar
            placeholder="Kërko sipas qytetit, lagjes, rrugës ose emrit të pronës"
            buttonText="Kërko pronë"
            onChange={handleSearchChange}
            onSearch={handleSearchClick}
          />
        </PageHero>

        <section
          className="container flex scroll-mt-28 flex-col gap-10"
          ref={scrollRef}
        >
          <PropertyFilters
            hadleListingFilterChange={hadleListingFilterChange}
            listingType={listingType}
            count={data?.pagination?.totalProducts}
          />

          {isLoading ? (
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <PropertyCardSkeleton key={index} />
              ))}
            </div>
          ) : Array.isArray(data?.properties) && data.properties.length > 0 ? (
            <div className="flex flex-col items-center gap-14">
              <div className="grid w-full grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
                {data.properties.map((property, idx) => (
                  <PropertyCard
                    key={property.id}
                    index={idx}
                    property={property}
                  />
                ))}
              </div>
              <Pagination
                variant="public"
                onChange={handlePageChange}
                page={pageNumber}
                pages={data.pagination?.totalPages ?? 1}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-4xl border border-dashed border-ink/15 bg-white px-6 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand">
                <House size={24} />
              </span>
              <p className="font-display text-2xl text-ink">
                Nuk u gjet asnjë pronë
              </p>
              <p className="max-w-md text-sm text-ink-500">
                Provoni një kërkim tjetër ose ndryshoni filtrin e njoftimeve.
              </p>
            </div>
          )}
        </section>

        <div className="container flex flex-col gap-20 md:gap-28">
          <ZoiVillaPromo />
          <ContactBand
            eyebrow="Për pronarët"
            title="Keni një pronë që doni ta shisni ose ta jepni me qira?"
            text="Na tregoni për pronën tuaj dhe ne kujdesemi për fotot, publikimin dhe klientët e interesuar."
            whatsappMessage="Përshëndetje! Kam një pronë që dua ta shes ose ta jap me qira. A mund të më ndihmoni?"
            image="/images/property-cover.webp"
          />
        </div>
      </div>
    </>
  );
};
