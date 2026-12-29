import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, MapPin } from "@/icons";
import { ZOI_UNITS, ZOI_VILLA, ZOI_VILLA_PATH } from "@/constants/zoiVilla";

const available = ZOI_UNITS.filter((u) => u.status === "available").length;

// Featured band that points visitors to the Zoi Villa Residence page
export const ZoiVillaPromo = () => (
  <section className="public-reveal grid grid-cols-1 overflow-hidden rounded-[1.75rem] bg-ink text-white md:rounded-4xl lg:grid-cols-[1fr_1.1fr]">
    <div className="flex flex-col justify-center gap-8 px-6 py-10 sm:px-10 md:py-14 lg:px-14">
      <span className="eyebrow eyebrow-light">
        <BadgeCheck size={14} className="text-brand-light" />
        Projekt i rekomanduar
      </span>

      <div className="flex flex-col gap-4">
        <h2 className="display-lg">{ZOI_VILLA.name}</h2>
        <p className="flex items-center gap-2 text-sm font-medium text-white/65">
          <MapPin size={15} className="text-brand-light" />
          {ZOI_VILLA.city}, {ZOI_VILLA.country}
        </p>
        <p className="lead max-w-xl text-white/75">
          {ZOI_VILLA.tagline}. Shikoni fotot, planimetritë dhe disponueshmërinë
          e çdo apartamenti.
        </p>
      </div>

      <dl className="grid grid-cols-3 divide-x divide-white/10 border-y border-white/10">
        {[
          { value: ZOI_UNITS.length, label: "Apartamente" },
          { value: available, label: "Në shitje" },
          { value: ZOI_VILLA.parkingSpots, label: "Parkime" },
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col gap-1 px-4 py-5 first:pl-0">
            <dd className="font-display text-3xl font-medium md:text-4xl">
              {stat.value}
            </dd>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
              {stat.label}
            </dt>
          </div>
        ))}
      </dl>

      <Link to={ZOI_VILLA_PATH} className="btn btn-primary group w-full sm:w-max">
        Shiko apartamentet
        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </div>

    <Link
      to={ZOI_VILLA_PATH}
      className="group relative block min-h-[280px] overflow-hidden lg:min-h-full"
      aria-label={`Apartamentet në ${ZOI_VILLA.name}`}
    >
      <img
        src={ZOI_VILLA.coverImage}
        alt={`${ZOI_VILLA.name}, ${ZOI_VILLA.city}`}
        loading="lazy"
        decoding="async"
        className="img-zoom absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-ink/40" />
    </Link>
  </section>
);
