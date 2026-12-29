import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  House,
  MapPin,
  MessageCircleMore,
} from "@/icons";
import { ZOI_VILLA, ZOI_VILLA_PATH } from "@/constants/zoiVilla";
import { PROPERTY_LISTING_LINKS } from "@/constants/propertyListing";
import { createSlug } from "@/utils/createSlug";
import { formatPropertyPrice } from "@/utils/currency";
import { inertProps } from "@/utils/inertProps";
import type { Property } from "@/types/types";
import { useRecentProperties } from "./useRecentProperties";
import type { MegaMenuProps } from "./types";

const OWNER_MESSAGE = encodeURIComponent(
  "Përshëndetje! Kam një pronë që dua ta shes ose ta jap me qira. A mund të më ndihmoni?",
);

const getImage = (property: Property) => {
  const first = property.property_images?.[0];
  return typeof first === "object" && "property_image" in first
    ? first.property_image
    : "";
};

const RecentPropertyCard = ({
  property,
  index,
  isOpen,
  onNavigate,
}: {
  property: Property;
  index: number;
  isOpen: boolean;
  onNavigate: () => void;
}) => (
  <Link
    to={`/pronat/${createSlug(property.title, property.id)}`}
    onClick={onNavigate}
    style={{ transitionDelay: isOpen ? `${80 + index * 60}ms` : "0ms" }}
    className={`group flex flex-col overflow-hidden rounded-[1.5rem] border border-ink/[0.06] bg-white transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-xl ${
      index === 2 ? "md:max-lg:hidden" : ""
    } ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}
  >
    <div className="relative aspect-[4/3] overflow-hidden bg-sand">
      <img
        src={getImage(property)}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand shadow-sm backdrop-blur-sm">
        {property.listing_type === "rent" ? "Me Qira" : "Në Shitje"}
      </span>
    </div>

    <div className="flex flex-1 flex-col gap-1.5 p-4">
      <h3 className="line-clamp-1 text-sm font-semibold capitalize text-ink">
        {property.title}
      </h3>
      <span className="flex items-center gap-1 text-xs capitalize text-ink-500">
        <MapPin size={12} className="shrink-0" />
        {property.city}, Shqipëri
      </span>
      {property.price != null && (
        <span className="mt-auto pt-1 text-base font-semibold text-brand">
          {formatPropertyPrice(property.price, property.currency)}
          {property.listing_type === "rent" && (
            <span className="text-xs font-medium text-ink-500"> / muaj</span>
          )}
        </span>
      )}
    </div>
  </Link>
);

const RecentPropertySkeleton = ({ index }: { index: number }) => (
  <div
    className={`flex flex-col overflow-hidden rounded-[1.5rem] border border-ink/[0.06] ${
      index === 2 ? "md:max-lg:hidden" : ""
    }`}
  >
    <div className="aspect-[4/3] animate-pulse bg-sand" />
    <div className="flex flex-col gap-2 p-4">
      <div className="h-4 w-3/4 animate-pulse rounded bg-sand" />
      <div className="h-3 w-1/2 animate-pulse rounded bg-sand" />
      <div className="h-5 w-1/3 animate-pulse rounded bg-sand" />
    </div>
  </div>
);

export const PropertiesMegaMenu = ({
  isOpen,
  whatsappUrl,
  onMouseEnter,
  onMouseLeave,
  onNavigate,
}: MegaMenuProps) => {
  const { properties, isLoading } = useRecentProperties(isOpen);

  return (
    <div
      id="properties-mega-menu"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onMouseEnter}
      onBlur={onMouseLeave}
      className={`hidden md:block absolute inset-x-0 top-full origin-top border-b border-ink/[0.07] bg-ivory shadow-[0_30px_60px_-20px_rgba(23,19,15,0.3)] transition-all duration-300 ease-out ${
        isOpen
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-3 pointer-events-none"
      }`}
      {...inertProps(!isOpen)}
    >
      <div className="container grid gap-5 py-6 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr]">
        {/* Intro panel */}
        <div className="relative flex flex-col justify-between gap-5 overflow-hidden rounded-[1.5rem] bg-ink p-5 text-white">
          <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-brand/35 blur-3xl" />
          <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-white/5 blur-3xl" />

          <div className="relative flex flex-col gap-2">
            <h3 className="font-display text-2xl font-medium">Pronat</h3>
            <p className="text-sm leading-6 text-white/70">
              Prona në shitje dhe me qira në Vlorë dhe në të gjithë Shqipërinë.
            </p>
          </div>

          <div className="relative flex flex-col gap-2">
            {PROPERTY_LISTING_LINKS.map((link) => (
              <Link
                key={link.id}
                to={link.path}
                onClick={onNavigate}
                className="group flex items-center gap-3 rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 transition-colors duration-200 hover:bg-white hover:text-ink"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 transition-colors duration-200 group-hover:bg-brand-50 group-hover:text-brand">
                  <link.icon size={18} />
                </span>
                <span className="flex flex-1 flex-col">
                  <span className="text-sm font-semibold">{link.title}</span>
                  <span className="text-xs text-white/60 transition-colors duration-200 group-hover:text-ink-500">
                    {link.text}
                  </span>
                </span>
                <ArrowRight
                  size={16}
                  className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            ))}

            <Link
              to={ZOI_VILLA_PATH}
              onClick={onNavigate}
              className="group flex items-center gap-3 rounded-2xl bg-brand/15 p-3 ring-1 ring-brand/40 transition-colors duration-200 hover:bg-brand hover:text-white"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/25 text-brand-light transition-colors duration-200 group-hover:bg-white/20 group-hover:text-white">
                <Building2 size={18} />
              </span>
              <span className="flex flex-1 flex-col">
                <span className="flex items-center gap-1.5 text-sm font-semibold">
                  {ZOI_VILLA.name}
                  <BadgeCheck size={14} className="text-brand-light group-hover:text-white" />
                </span>
                <span className="text-xs text-white/60 transition-colors duration-200 group-hover:text-white/80">
                  Apartamente 2+1 & 3+1 në {ZOI_VILLA.city}
                </span>
              </span>
              <ArrowRight
                size={16}
                className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <a
            href={`${whatsappUrl}?text=${OWNER_MESSAGE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 ring-1 ring-white/15 transition-colors duration-200 hover:bg-white/10 hover:text-white"
          >
            <MessageCircleMore size={16} className="shrink-0" />
            Keni një pronë? Na kontaktoni
          </a>
        </div>

        {/* Newest properties */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-ink">
              Pronat më të fundit
            </span>
            <Link
              to="/pronat"
              onClick={onNavigate}
              className="group inline-flex items-center gap-1 text-sm font-medium text-brand hover:text-brand-dark"
            >
              Të gjitha pronat
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, idx) => (
                <RecentPropertySkeleton key={idx} index={idx} />
              ))}
            </div>
          ) : properties && properties.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {properties.map((property, idx) => (
                <RecentPropertyCard
                  key={property.id}
                  property={property}
                  index={idx}
                  isOpen={isOpen}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          ) : (
            <Link
              to="/pronat"
              onClick={onNavigate}
              className="flex flex-1 flex-col items-center justify-center gap-2 rounded-[1.5rem] border border-dashed border-ink/15 bg-sand p-8 text-center transition-colors duration-200 hover:bg-ink-100"
            >
              <House size={24} className="text-brand" />
              <span className="text-sm font-semibold text-ink">
                Shikoni të gjitha pronat tona
              </span>
              <span className="text-xs text-ink-500">
                Apartamente, vila dhe ambiente në shitje ose me qira
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export const PropertiesMobileLinks = () => (
  <div className="flex flex-col gap-0.5 pb-3">
    {PROPERTY_LISTING_LINKS.map((link) => (
      <Link
        key={link.id}
        to={link.path}
        className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors duration-200 hover:bg-sand"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand">
          <link.icon size={18} />
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-medium text-ink-800">
            {link.title}
          </span>
          <span className="text-xs text-ink-500">{link.text}</span>
        </span>
      </Link>
    ))}
    <Link
      to={ZOI_VILLA_PATH}
      className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors duration-200 hover:bg-sand"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ink text-white">
        <Building2 size={18} />
      </span>
      <span className="flex flex-col">
        <span className="text-sm font-medium text-ink-800">
          {ZOI_VILLA.name}
        </span>
        <span className="text-xs text-ink-500">
          Apartamente 2+1 & 3+1 në {ZOI_VILLA.city}
        </span>
      </span>
    </Link>
  </div>
);
