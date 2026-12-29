import { Link } from "react-router-dom";
import { ArrowUpRight } from "@/icons";
import type { ServiceCardProps } from "./types";

export const ServiceCard = ({
  name,
  summary,
  path,
  Icon,
  onClick,
}: ServiceCardProps) => (
  <Link
    to={path}
    onClick={onClick}
    className="site-card group flex h-full flex-col justify-between gap-8 rounded-[1.75rem] bg-white p-6 ring-1 ring-ink/[0.07] transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift md:p-7"
  >
    <span className="flex items-start justify-between">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
        <Icon size={20} />
      </span>
      <ArrowUpRight
        size={20}
        className="text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
      />
    </span>
    <span className="flex flex-col gap-2">
      <span className="font-display text-xl font-medium text-ink md:text-[1.4rem]">
        {name}
      </span>
      <span className="text-sm leading-6 text-ink-500">{summary}</span>
    </span>
  </Link>
);
