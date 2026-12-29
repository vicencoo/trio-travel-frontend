import { Link } from "react-router-dom";
import { Image } from "../image";
import type { PackageCardProps } from "./types";
import { formattedPrice } from "@/utils/formattedPrice";
import { createSlug } from "@/utils/createSlug";
import { ArrowUpRight, CalendarDays, Hotel, MapPin } from "@/icons";
import { formatAccommodation } from "@/utils/packageLabels";


export const PackageCard = ({ data, index }: PackageCardProps) => {
  const firstImage = data?.package_images?.[0];
  const image =
    typeof firstImage === "object" && "image" in firstImage
      ? firstImage.image
      : "";

  const slug = createSlug(data.title, data.id);

  return (
    <Link
      to={`/paketa-turistike/${slug}`}
      className="public-reveal group relative flex aspect-[4/5] w-full flex-col justify-end overflow-hidden rounded-[1.75rem] bg-ink text-white select-none sm:aspect-[3/4]"
    >
      <Image
        src={image}
        alt={data.title}
        loading={index < 3 ? "eager" : "lazy"}
        priority={index < 3 ? "high" : "auto"}
        className="img-zoom absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />

      <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-2">
        {data.accomodation && (
          <span className="chip bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md">
            <Hotel size={13} />
            {formatAccommodation(data.accomodation)}
          </span>
        )}
        <span className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="relative flex flex-col gap-4 p-5 md:p-6">
        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
            <MapPin size={13} className="text-brand-light" />
            {data.destination}
          </span>
          <h3 className="line-clamp-2 font-display text-2xl font-medium leading-tight first-letter:uppercase md:text-[1.7rem]">
            {data.title}
          </h3>
        </div>

        <div className="flex items-end justify-between gap-3 border-t border-white/15 pt-4">
          <span className="flex items-center gap-1.5 text-sm text-white/75">
            <CalendarDays size={15} />
            {data?.duration} netë
          </span>
          <span className="flex flex-col items-end leading-none">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
              Fillon nga
            </span>
            <span className="mt-1 font-display text-[1.7rem] font-medium">
              {formattedPrice(Number(data.price))}€
              <span className="ml-1 font-body text-xs font-medium text-white/60">
                / person
              </span>
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
};
