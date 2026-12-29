import { ArrowRight } from "@/icons";
import { Link } from "react-router-dom";
import type { HomeBannerTypes } from "./types";

export const HomeBanner = ({
  title,
  text,
  badge,
  info,
  image,
  mobileImage,
  buttonText,
  buttonUrl,
  isFirst = false,
}: HomeBannerTypes) => {
  const TitleTag = isFirst ? "h1" : "h2";

  return (
    <div className="relative h-full w-full shrink-0 overflow-hidden text-white">
      <picture>
        {mobileImage && (
          <source media="(max-width: 767px)" srcSet={mobileImage} />
        )}
        <img
          src={image}
          alt={title?.trim() ?? ""}
          loading={isFirst ? "eager" : "lazy"}
          {...{ fetchpriority: isFirst ? "high" : "auto" }}
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>

      {/* Mobile: dark at the top (text) and bottom (actions).
          Desktop: dark on the right, where the content sits. */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/10 to-ink/85 md:bg-gradient-to-l md:from-ink/85 md:via-ink/65 md:to-transparent" />

      {/* The photo runs edge to edge; the text stays on the page grid */}
      <div className="container relative h-full">
        <div className="flex h-full flex-col justify-between pb-24 pt-8 md:ml-auto md:w-1/2 md:justify-center md:gap-10 md:pb-14">
          <div className="flex flex-col items-start gap-4 md:gap-5">
            {badge && (
              <span className="chip bg-brand text-[11px] uppercase tracking-[0.16em] text-white">
                {badge}
              </span>
            )}
            {title && (
              <TitleTag className="font-display text-[2.1rem] font-medium leading-[1.05] tracking-[-0.015em] text-balance sm:text-5xl lg:text-[3.6rem]">
                {title}
              </TitleTag>
            )}
            {text && (
              <p className="max-w-lg text-[15px] leading-7 text-white/80 line-clamp-3 md:line-clamp-none md:text-base md:leading-8">
                {text}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-5 md:gap-7">
            {info && info.length > 0 && (
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {info.map(({ id, icon: Icon, text }) => (
                  <li
                    key={id}
                    className="flex items-center gap-2 text-[13px] font-medium text-white/85 md:text-sm"
                  >
                    <Icon size={15} className="shrink-0 text-brand-light" />
                    {text}
                  </li>
                ))}
              </ul>
            )}

            <Link
              to={buttonUrl}
              className="btn btn-light group w-full md:w-max"
              aria-label={buttonText}
            >
              {buttonText}
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
