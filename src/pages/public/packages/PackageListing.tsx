import { Link } from "react-router-dom";
import type { ChangeEvent } from "react";
import { PackageCard } from "@/components/packageCard";
import { Pagination } from "@/components/pagination";
import { PackageCardSkeleton } from "@/components/skeletons";
import { ContactBand, PageHero, SearchBar } from "@/components/site";
import { homePageBanners } from "@/constants/homePageBanners";
import { ArrowUpRight, Package } from "@/icons";
import { useScrollOnChange } from "@/hooks/useScrollOnChange";
import type { PackageResponse } from "@/types/responseTypes";

type PackageListingProps = {
  // Path of this page, so it is left out of the "other collections" row
  path: string;
  hero: {
    eyebrow: string;
    title: string;
    intro: string;
    image: string;
    mobileImage?: string;
    searchPlaceholder: string;
  };
  breadcrumb: string;
  emptyText: string;
  cta: { title: string; text: string; buttonText: string; message: string };
  data: PackageResponse | null;
  isLoading: boolean;
  pageNumber: number;
  handlePageChange: (event: ChangeEvent<unknown>, page: number) => void;
  handleSearchChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSearchClick: () => void;
};

const COLLECTIONS = [
  {
    title: "Të gjitha paketat",
    badge: "Koleksioni i plotë",
    path: "/paketa-turistike",
    image: "/images/packages.webp",
  },
  ...homePageBanners.map((banner) => ({
    title: banner.title ?? "",
    badge: banner.badge ?? "",
    path: banner.buttonUrl,
    image: banner.mobileImage ?? banner.image,
  })),
];

// Shared layout of /paketa-turistike and the seasonal package pages
export const PackageListing = ({
  path,
  hero,
  breadcrumb,
  emptyText,
  cta,
  data,
  isLoading,
  pageNumber,
  handlePageChange,
  handleSearchChange,
  handleSearchClick,
}: PackageListingProps) => {
  const { scrollRef } = useScrollOnChange(pageNumber);
  const total = data?.pagination?.totalPackages;
  const others = COLLECTIONS.filter((collection) => collection.path !== path);

  return (
    <div className="flex flex-col gap-20 md:gap-28">
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        intro={hero.intro}
        image={hero.image}
        mobileImage={hero.mobileImage}
        breadcrumbs={[
          { label: "Kryefaqja", to: "/" },
          ...(path === "/paketa-turistike"
            ? []
            : [{ label: "Paketa turistike", to: "/paketa-turistike" }]),
          { label: breadcrumb },
        ]}
      >
        <SearchBar
          placeholder={hero.searchPlaceholder}
          buttonText="Kërko paketë"
          onChange={handleSearchChange}
          onSearch={handleSearchClick}
        />
      </PageHero>

      <section className="container flex scroll-mt-28 flex-col gap-10" ref={scrollRef}>
        <div className="flex flex-col gap-2 border-b border-ink/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="display-md text-ink">Ofertat aktuale</h2>
          {!isLoading && typeof total === "number" && (
            <span className="text-sm font-medium text-ink-500">
              <span className="font-display text-xl text-ink">{total}</span>{" "}
              {total === 1 ? "paketë" : "paketa"}
            </span>
          )}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <PackageCardSkeleton key={index} />
            ))}
          </div>
        ) : Array.isArray(data?.packages) && data.packages.length > 0 ? (
          <div className="flex flex-col items-center gap-12">
            <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
              {data.packages.map((item, idx) => (
                <PackageCard data={item} index={idx} key={item.id} />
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
              <Package size={24} />
            </span>
            <p className="font-display text-2xl text-ink">{emptyText}</p>
            <p className="max-w-md text-sm text-ink-500">
              Provoni një kërkim tjetër ose na shkruani dhe ju përgatisim një
              ofertë sipas dëshirës suaj.
            </p>
          </div>
        )}
      </section>

      <section className="container flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <span className="eyebrow">Koleksione</span>
          <h2 className="display-md text-ink">Zbuloni edhe këto oferta</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {others.map((collection) => (
            <Link
              key={collection.path}
              to={collection.path}
              className="group relative flex aspect-[16/10] flex-col justify-end overflow-hidden rounded-[1.5rem] bg-ink p-5 text-white sm:aspect-[4/5] lg:aspect-[16/11]"
            >
              <img
                src={collection.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="img-zoom absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
              <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <ArrowUpRight size={18} />
              </span>
              <span className="relative text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
                {collection.badge}
              </span>
              <span className="relative mt-1 font-display text-2xl font-medium leading-tight">
                {collection.title}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="container">
        <ContactBand
          eyebrow="Paketë e personalizuar"
          title={cta.title}
          text={cta.text}
          buttonText={cta.buttonText}
          whatsappMessage={cta.message}
          image={hero.image}
        />
      </div>
    </div>
  );
};
