import { Link } from "react-router-dom";
import { Image } from "../image";
import type { PropertyCardProps } from "./types";
import { formatPropertyPrice } from "@/utils/currency";
import { ArrowUpRight, Bath, BedDouble, MapPin, Ruler } from "@/icons";
import { createSlug } from "@/utils/createSlug";

export const PropertyCard = ({ property, index }: PropertyCardProps) => {
  const firstImage = property?.property_images?.[0];
  const image =
    typeof firstImage === "object" && "property_image" in firstImage
      ? firstImage.property_image
      : "";

  const slug = createSlug(property.title, property.id);
  const propertyPath = `/pronat/${slug}`;
  const isAvailable = property.availability === "available";
  const isRent = property.listing_type === "rent";

  const cardClassName = `public-reveal group flex w-full flex-col gap-4 ${
    isAvailable ? "cursor-pointer" : "cursor-not-allowed"
  }`;

  const specs = [
    property.bedrooms
      ? { icon: BedDouble, label: `${property.bedrooms} dhoma` }
      : null,
    property.toilets
      ? { icon: Bath, label: `${property.toilets} banjo` }
      : null,
    property.space ? { icon: Ruler, label: `${property.space} m²` } : null,
  ].filter((spec) => spec !== null);

  const content = (
    <>
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-sand">
        <Image
          src={image}
          alt={property.title}
          loading={index < 3 ? "eager" : "lazy"}
          priority={index < 3 ? "high" : "auto"}
          className={`img-zoom h-full w-full object-cover ${
            isAvailable ? "" : "grayscale-[50%]"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />

        {isAvailable ? (
          <span className="chip absolute left-4 top-4 bg-white/95 text-ink shadow-sm backdrop-blur">
            <span
              className={`h-1.5 w-1.5 rounded-full ${isRent ? "bg-ink-500" : "bg-brand"}`}
            />
            {isRent ? "Me Qira" : "Në Shitje"}
          </span>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-ink/45">
            <span className="chip bg-brand px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white shadow-lg">
              {property.availability === "sold"
                ? "E Shitur"
                : "E Dhënë Me Qira"}
            </span>
          </div>
        )}

        {isAvailable && (
          <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-1">
        <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink-500">
          <MapPin size={13} className="text-brand" />
          <span className="capitalize">{`${property?.city}, Shqipëri`}</span>
        </span>

        <h3 className="line-clamp-2 font-display text-xl font-medium leading-snug text-ink first-letter:uppercase transition-colors duration-200 group-hover:text-brand md:text-[1.35rem]">
          {property?.title}
        </h3>

        {specs.length > 0 && (
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-medium text-ink-600">
            {specs.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-1.5">
                <Icon size={15} className="text-ink-400" />
                {label}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-ink/[0.08] pt-4">
          <div className="flex flex-col">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
              {isRent ? "Çmimi / muaj" : "Çmimi"}
            </span>
            <span className="font-display text-2xl font-medium text-ink">
              {formatPropertyPrice(property.price, property.currency)}
            </span>
          </div>
          <span className="text-sm font-semibold text-ink underline decoration-brand/40 decoration-2 underline-offset-[6px] transition-colors duration-200 group-hover:text-brand group-hover:decoration-brand">
            Shiko Pronën
          </span>
        </div>
      </div>
    </>
  );

  if (!isAvailable) {
    return <div className={cardClassName}>{content}</div>;
  }

  return (
    <Link to={propertyPath} className={cardClassName}>
      {content}
    </Link>
  );
};
