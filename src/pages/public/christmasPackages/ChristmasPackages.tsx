import { SEO } from "@/components/seo";
import { PAGE_SEO } from "@/seo/pages";
import { useChristmasPackages } from "./useChristmasPackages";
import { PackageListing } from "../packages/PackageListing";

export const ChristmasPackages = () => {
  const state = useChristmasPackages();

  return (
    <>
      <SEO {...PAGE_SEO.christmasPackages} />
      <PackageListing
        {...state}
        path="/paketa-turistike-krishtlindje"
        breadcrumb="Krishtlindje"
        hero={{
          eyebrow: "Oferta për festat",
          title: "Paketa Turistike për Krishtlindje",
          intro:
            "Zbuloni oferta festive për tregjet e Krishtlindjeve, qytetet më magjike të Evropës dhe pushime dimërore",
          image: "/images/christmas-banner.webp",
          mobileImage: "/images/christmas-banner-mobile.webp",
          searchPlaceholder: "Kërkoni Vjenë, Pragë, Budapest...",
        }}
        emptyText="Nuk u gjetën paketa për Krishtlindje"
        cta={{
          title: "Nuk po gjeni paketën e duhur për Krishtlindje?",
          text: "Na shkruani dhe ne ju sugjerojmë ofertën më të përshtatshme për festat e Krishtlindjeve dhe të Vitit të Ri.",
          buttonText: "Kërko Ofertë për Krishtlindje",
          message: `Përshëndetje!
Jam i/e interesuar për paketa turistike për Krishtlindje.
A mund të më ndihmoni me oferta për festat e fundvitit?`,
        }}
      />
    </>
  );
};
