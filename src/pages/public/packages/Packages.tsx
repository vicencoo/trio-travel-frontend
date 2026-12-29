import { usePackages } from "./usePackages";
import { SEO } from "@/components/seo";
import { PAGE_SEO } from "@/seo/pages";
import { PackageListing } from "./PackageListing";

export const Packages = () => {
  const state = usePackages();

  return (
    <>
      <SEO {...PAGE_SEO.packages} />
      <PackageListing
        {...state}
        path="/paketa-turistike"
        breadcrumb="Paketa turistike"
        hero={{
          eyebrow: "Paketa turistike",
          title: "Eksploroni Paketat Tona Turistike",
          intro:
            "Zbuloni udhëtime të paharrueshme, të krijuara posaçërisht për ju",
          image: "/images/packages.webp",
          searchPlaceholder: "Kërkoni destinacione ose paketa udhëtimesh",
        }}
        emptyText="Nuk u gjetën paketa"
        cta={{
          title: "Nuk po gjeni atë që po kërkoni?",
          text: "Le të krijojmë paketën perfekte të udhëtimit, të përshtatur sipas ëndrrave tuaja",
          buttonText: "Kërko Paketë të Personalizuar",
          message: `Përshëndetje!
Do të doja të krijoja një paketë udhëtimi të personalizuar sipas dëshirave të mia.
A mund të më ndihmoni me sugjerime dhe organizimin?`,
        }}
      />
    </>
  );
};
