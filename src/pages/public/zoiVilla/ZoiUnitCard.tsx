import { Link } from "react-router-dom";
import { Image } from "@/components/image";
import { ArrowUpRight, Bath, BedDouble, Layers, Ruler } from "@/icons";
import {
  formatArea,
  zoiFloorLabel,
  zoiStatusLabel,
  zoiUnitPath,
  type ZoiUnit,
} from "@/constants/zoiVilla";

type ZoiUnitCardProps = {
  unit: ZoiUnit;
  index?: number;
};

export const ZoiUnitCard = ({ unit, index = 0 }: ZoiUnitCardProps) => {
  const isSold = unit.status === "sold";

  return (
    <Link
      to={zoiUnitPath(unit)}
      className="public-reveal group flex w-full flex-col gap-4"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-sand">
        <Image
          src={unit.gallery[1] ?? unit.gallery[0]}
          alt={`Apartament ${unit.type}, Shkalla ${unit.stair}, Nr. ${unit.number} – Zoi Villa Residence`}
          loading={index < 3 ? "eager" : "lazy"}
          className={`img-zoom h-full w-full object-cover ${
            isSold ? "grayscale-[60%]" : ""
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />

        <span className="chip absolute left-4 top-4 bg-white/95 text-ink">
          Shkalla {unit.stair}
        </span>
        <span
          className={`chip absolute right-4 top-4 ${
            isSold ? "bg-brand text-white" : "bg-emerald-600 text-white"
          }`}
        >
          {zoiStatusLabel(unit.status)}
        </span>
        <span className="absolute bottom-4 left-4 font-display text-3xl font-medium text-white">
          {unit.type}
        </span>
        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-1">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink-500">
          Apartamenti nr. {unit.number}
        </span>
        <h3 className="font-display text-xl font-medium text-ink transition-colors duration-200 group-hover:text-brand md:text-[1.35rem]">
          Apartament {unit.type} · {formatArea(unit.area)}
        </h3>
        <p className="line-clamp-2 text-sm leading-6 text-ink-500">
          {unit.shortDescription}
        </p>

        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-medium text-ink-600">
          <li className="flex items-center gap-1.5">
            <BedDouble size={15} className="text-ink-400" />
            {unit.bedrooms} dhoma
          </li>
          <li className="flex items-center gap-1.5">
            <Bath size={15} className="text-ink-400" />
            {unit.bathrooms} {unit.bathrooms === 1 ? "tualet" : "tualete"}
          </li>
          <li className="flex items-center gap-1.5">
            <Layers size={14} className="text-ink-400" />
            {zoiFloorLabel(unit.floor)}
          </li>
          <li className="flex items-center gap-1.5">
            <Ruler size={15} className="text-ink-400" />
            {formatArea(unit.netArea)} neto
          </li>
        </ul>

        <div className="mt-auto flex items-end justify-between border-t border-ink/[0.08] pt-4">
          <div className="flex flex-col">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
              Çmimi
            </span>
            <span className="font-display text-xl font-medium text-ink">
              {isSold ? "I shitur" : "Me kërkesë"}
            </span>
          </div>
          <span className="text-sm font-semibold text-ink underline decoration-brand/40 decoration-2 underline-offset-[6px] transition-colors duration-200 group-hover:text-brand group-hover:decoration-brand">
            Shiko detajet
          </span>
        </div>
      </div>
    </Link>
  );
};
