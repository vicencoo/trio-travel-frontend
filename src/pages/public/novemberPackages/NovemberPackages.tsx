import { SEO } from "@/components/seo";
import { PAGE_SEO } from "@/seo/pages";
import { useNovemberPackages } from "./useNovemberPackages";
import { PackageListing } from "../packages/PackageListing";

export const NovemberPackages = () => {
  const state = useNovemberPackages();

  return (
    <>
      <SEO {...PAGE_SEO.novemberPackages} />
      <PackageListing
        {...state}
        path="/paketa-turistike-festat-e-nentorit"
        breadcrumb="Festat e Nëntorit"
        hero={{
          eyebrow: "28 & 29 Nëntori",
          title: "Paketa Turistike për Festat e Nëntorit",
          intro:
            "Përfitoni nga pushimet e 28 dhe 29 Nëntorit me oferta për qytete të Evropës, fundjava të shkurtra dhe udhëtime të organizuara",
          image: "/images/november-packages-desktop.webp",
          mobileImage: "/images/november-packages-mobile.webp",
          searchPlaceholder: "Kërkoni Romë, Vjenë, Stamboll...",
        }}
        emptyText="Nuk u gjetën paketa për festat e Nëntorit"
        cta={{
          title: "Nuk po gjeni paketën e duhur për festat e Nëntorit?",
          text: "Na shkruani dhe ne ju sugjerojmë ofertën më të përshtatshme për pushimet e 28 dhe 29 Nëntorit.",
          buttonText: "Kërko Ofertë për Festat e Nëntorit",
          message: `Përshëndetje!
Jam i/e interesuar për paketa turistike për festat e Nëntorit.
A mund të më ndihmoni me oferta për pushimet e 28-29 Nëntorit?`,
        }}
      />
    </>
  );
};
