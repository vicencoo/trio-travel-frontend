import { Navigate } from "react-router-dom";
import { useViewProperty } from "./useViewProperty";
import { ContactAgency } from "./ContactAgency";
import { formatPropertyPrice } from "@/utils/currency";
import { Spinner } from "@/components/spinner";
import { Bath, BedDouble, CalendarDays, MapPin, Ruler } from "@/icons";
import { DetailTopBar, FactList, type Fact } from "@/components/site";
import { ViewImages } from "@/components/viewImages/ViewImages";
import { useDisclosure } from "@/hooks/useDisclosure";
import { ShareModal } from "@/components/shareModal/ShareModal";
import { SEO } from "@/components/seo";
import { NotFound } from "@/pages/public/notFound";
import { getPropertySeo } from "@/seo/detail";

export const ViewProperty = () => {
  const { property, isLoading } = useViewProperty();
  const { close, isOpen, open } = useDisclosure();

  const slug = window.location.pathname.split("/").pop();

  if (isLoading)
    return (
      <div className="flex w-full min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );

  if (!property) return <NotFound />;

  const seo = getPropertySeo(property);

  // Old or mistyped slugs point to the one real URL for this property
  if (seo && slug !== seo.slug)
    return <Navigate to={`/pronat/${seo.slug}`} replace />;

  // The page's own URL: the server puts its title, description and image in
  // the HTML, so social apps show the preview without a backend share link
  const shareUrl = seo?.canonical ?? window.location.href;

  const isRent = property.listing_type === "rent";
  const facts: Fact[] = [
    property.bedrooms
      ? {
          icon: <BedDouble size={17} />,
          label: "dhomat e gjumit",
          value: property.bedrooms,
        }
      : null,
    property.toilets
      ? { icon: <Bath size={17} />, label: "tualetet", value: property.toilets }
      : null,
    property.space
      ? {
          icon: <Ruler size={17} />,
          label: "meter katror",
          value: <>{property.space} m²</>,
        }
      : null,
    property.build_year
      ? {
          icon: <CalendarDays size={17} />,
          label: "viti ndertimit",
          value: property.build_year,
        }
      : null,
  ].filter((fact) => fact !== null);

  return (
    <>
      {seo && <SEO {...seo} />}

      <div className="container flex flex-col gap-10 pt-5 md:gap-14 md:pt-8">
        <div className="flex flex-col gap-6">
          <DetailTopBar
            backTo="/pronat"
            backLabel="Kthehu Tek Pronat"
            onShare={open}
          />

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="flex max-w-3xl flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip bg-ink text-white">
                  {isRent ? "Me Qira" : "Në Shitje"}
                </span>
                {property.property_type && (
                  <span className="chip bg-white capitalize text-ink ring-1 ring-ink/10">
                    Tipi i prones: {property.property_type}
                  </span>
                )}
              </div>
              <h1 className="display-md text-balance text-ink first-letter:uppercase">
                {property.title}
              </h1>
              <p className="flex items-center gap-2 text-[15px] font-medium capitalize text-ink-600">
                <MapPin size={16} className="shrink-0 text-brand" />
                {`${property?.city}, ${property?.street}, ${property?.area}`}
              </p>
            </div>
            <div className="flex flex-col md:items-end">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-500">
                {isRent ? "Çmimi / muaj" : "Çmimi"}
              </span>
              <span className="font-display text-4xl font-medium text-brand md:text-5xl">
                {formatPropertyPrice(property?.price, property?.currency)}
              </span>
            </div>
          </div>
        </div>

        <ViewImages images={property.property_images} title={property.title} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
          <div className="flex flex-col gap-10">
            {facts.length > 0 && (
              <FactList facts={facts} columns={facts.length >= 4 ? 4 : 3} />
            )}

            <section className="flex flex-col gap-4">
              <h2 className="font-display text-3xl font-medium text-ink">
                Pershkrimi I Prones
              </h2>
              <p className="whitespace-pre-line text-base leading-7 text-ink-700">
                {property?.description}
              </p>
            </section>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <ContactAgency />
          </aside>
        </div>

        <ShareModal isOpen={isOpen} close={close} path={shareUrl} />
      </div>
    </>
  );
};
