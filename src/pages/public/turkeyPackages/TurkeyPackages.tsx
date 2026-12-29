import { SEO } from "@/components/seo";
import { PAGE_SEO } from "@/seo/pages";
import { useTurkeyPackages } from "./useTurkeyPackages";
import { PackageListing } from "../packages/PackageListing";

export const TurkeyPackages = () => {
  const state = useTurkeyPackages();

  return (
    <>
      <SEO {...PAGE_SEO.turkeyPackages} />
      <PackageListing
        {...state}
        path="/paketa-turistike-turqi"
        breadcrumb="Turqi"
        hero={{
          eyebrow: "Destinacion i kërkuar",
          title: "Paketa Turistike në Turqi",
          intro:
            "Zbuloni oferta për Stamboll, Antalya, Bodrum dhe destinacione të tjera të Turqisë",
          image: "/images/turkey-banner.webp",
          mobileImage: "/images/turkey-banner-mobile.webp",
          searchPlaceholder: "Kërkoni Stamboll, Antalya, Bodrum...",
        }}
        emptyText="Nuk u gjetën paketa për Turqi"
        cta={{
          title: "Nuk po gjeni paketën e duhur për Turqi?",
          text: "Na shkruani dhe ne ju sugjerojmë ofertën më të përshtatshme për Stamboll, Antalya, Bodrum ose qytete të tjera të Turqisë.",
          buttonText: "Kërko Ofertë për Turqi",
          message: `Përshëndetje!
Jam i/e interesuar për paketa turistike në Turqi.
A mund të më ndihmoni me oferta për Stamboll, Antalya, Bodrum ose destinacione të tjera?`,
        }}
      />
    </>
  );
};
