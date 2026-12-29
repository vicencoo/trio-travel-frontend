import { useHome } from "./useHome";
import { SectionHeader } from "./SectionHeader";
import { PropertyCard } from "@/components/propertyCard";
import { PackageCard } from "@/components/packageCard";
import { FlightOfferCard } from "@/components/flightOfferCard";
import { StatisticsSection } from "./StatisticsSection";
import { ServicesSection } from "./ServicesSection";
import { Destinations } from "./Destinations";
import { QuickLinks } from "./QuickLinks";
import { FAQ } from "./FAQ";
import { FAQ_INFO } from "@/constants/faq";
import { ViewAllButton } from "@/components/viewAllButton";
import { PropertyCardSkeleton } from "@/components/skeletons";
import { SEO } from "@/components/seo";
import { PAGE_SEO } from "@/seo/pages";
import { homePageBanners } from "@/constants/homePageBanners";
import { HomeBannerSlider } from "@/components/homeBanners";
import { ZoiVillaPromo } from "@/components/zoiVillaPromo";
import { ContactBand } from "@/components/site";

export const Home = () => {
  const {
    properties,
    planeTickets,
    packages,
    destinations,
    propertiesLoading,
  } = useHome();

  return (
    <>
      <SEO {...PAGE_SEO.home} />

      <HomeBannerSlider banners={homePageBanners} />

      <div className="container flex flex-col gap-24 md:gap-32">
        <QuickLinks />

        <StatisticsSection />

        {propertiesLoading ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <PropertyCardSkeleton key={index} />
            ))}
          </div>
        ) : (
          properties?.properties &&
          properties.properties.length > 0 && (
            <section className="flex flex-col gap-10 md:gap-12">
              <SectionHeader
                eyebrow="Pasuri të paluajtshme"
                title="Ofertat më të fundit për prona"
                text="Shfleto pronat më të mira në treg"
                action={{ text: "Shiko të gjitha pronat", path: "/pronat" }}
              />
              <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
                {properties.properties.map((property, index) => (
                  <PropertyCard
                    property={property}
                    index={index}
                    key={property.id}
                  />
                ))}
              </div>
            </section>
          )
        )}

        <ZoiVillaPromo />

        {packages?.packages && packages.packages.length > 0 && (
          <section className="flex flex-col gap-10 md:gap-12">
            <SectionHeader
              eyebrow="Udhëtime"
              title="Paketat tona turistike"
              text="Zbuloni eksperienca unike udhëtimi ose na kontaktoni për të krijuar paketën tuaj të personalizuar"
              action={{
                text: "Shiko të gjitha paketat",
                path: "/paketa-turistike",
              }}
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
              {packages.packages.map((packageItem, index) => (
                <PackageCard
                  key={packageItem.id}
                  index={index}
                  data={packageItem}
                />
              ))}
            </div>
          </section>
        )}

        {planeTickets &&
          planeTickets?.totalTickets &&
          planeTickets?.totalTickets > 0 && (
            <section className="flex flex-col gap-10 md:gap-12">
              <SectionHeader
                eyebrow="Fluturime"
                title="Ofertat e fluturimeve"
                text="Gjeni ofertat më të mira të fluturimeve sipas destinacionit dhe datave tuaja të udhëtimit"
                action={{
                  text: "Shiko të gjitha ofertat",
                  path: "/bileta-avioni",
                }}
              />
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {planeTickets.tickets &&
                  planeTickets.tickets.map((ticket, index) => (
                    <FlightOfferCard
                      ticket={ticket}
                      index={index}
                      key={ticket.id}
                    />
                  ))}
              </div>
            </section>
          )}

        <ServicesSection />

        {destinations.length > 0 && (
          <section className="flex flex-col gap-10 md:gap-12">
            <SectionHeader
              eyebrow="Frymëzim"
              title="Destinacionet më të pëlqyera"
              text="Udhëtoni botën me konfidencë te plotë"
              action={{
                text: "Të gjitha destinacionet",
                path: "/destinacionet",
              }}
            />
            <Destinations destinations={destinations} />
          </section>
        )}

        <section className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="flex flex-col items-start gap-6 lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              eyebrow="Pyetje"
              title="Pyetjet më të shpeshta"
              text="Përgjigje të shpejta për biletat, paketat, siguracionet dhe pagesat."
            />
            <ViewAllButton
              text="Shiko të gjitha pyetjet"
              path="/pyetje-te-shpeshta"
            />
          </div>
          <FAQ items={FAQ_INFO.slice(0, 6)} />
        </section>

        <ContactBand
          eyebrow="Planifikoni me ne"
          title="Na tregoni ku doni të shkoni, ne kujdesemi për pjesën tjetër."
          text="Fluturime, hotele, paketa të personalizuara ose një pronë e re: na shkruani dhe ju përgjigjemi sa më shpejt."
          whatsappMessage="Përshëndetje! Dua të planifikoj një udhëtim dhe kam nevojë për ndihmë."
        />
      </div>
    </>
  );
};
