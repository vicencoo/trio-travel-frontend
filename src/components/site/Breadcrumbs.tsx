import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "@/icons";

export type Crumb = { label: string; to?: string };

type BreadcrumbsProps = {
  items: Crumb[];
  tone?: "light" | "dark";
};

export const Breadcrumbs = ({ items, tone = "dark" }: BreadcrumbsProps) => {
  const base = tone === "light" ? "text-white/65" : "text-ink-500";
  const hover = tone === "light" ? "hover:text-white" : "hover:text-ink";
  const current = tone === "light" ? "text-white" : "text-ink";

  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-[13px] font-medium ${base}`}
      >
        {items.map((item, index) => (
          <Fragment key={`${item.label}-${index}`}>
            {index > 0 && (
              <li aria-hidden="true">
                <ChevronRight size={13} className="opacity-60" />
              </li>
            )}
            <li>
              {item.to ? (
                <Link
                  to={item.to}
                  className={`transition-colors duration-200 ${hover}`}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className={current}>
                  {item.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
};
