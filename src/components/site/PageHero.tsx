import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

type PageHeroProps = {
  title: ReactNode;
  eyebrow?: string;
  intro?: ReactNode;
  image: string;
  mobileImage?: string;
  imageAlt?: string;
  breadcrumbs?: Crumb[];
  size?: "md" | "lg";
  // Actions, search bars or stats shown under the intro
  children?: ReactNode;
};

const HEIGHTS = {
  md: "min-h-[460px] md:min-h-[540px]",
  lg: "min-h-[560px] md:min-h-[600px]",
};

// Shared page introduction: an edge-to-edge photograph with the heading set on a
// soft ink gradient. Used by the listing pages so they read as one family.
export const PageHero = ({
  title,
  eyebrow,
  intro,
  image,
  mobileImage,
  imageAlt = "",
  breadcrumbs,
  size = "md",
  children,
}: PageHeroProps) => (
  <section
    className={`relative isolate flex overflow-hidden bg-ink text-white ${HEIGHTS[size]}`}
  >
    <picture>
      {mobileImage && (
        <source media="(max-width: 775px)" srcSet={mobileImage} />
      )}
      <img
        src={image}
        alt={imageAlt}
        loading="eager"
        {...{ fetchpriority: "high" }}
        decoding="async"
        className="hero-zoom absolute inset-0 -z-10 h-full w-full object-cover"
      />
    </picture>
    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/65 to-ink/35 md:bg-gradient-to-r md:from-ink/90 md:via-ink/55 md:to-ink/5" />

    {/* The text stays on the page grid, in line with the logo */}
    <div className="container flex flex-col justify-end pb-10 pt-24 md:pb-16">
      <div className="flex flex-col gap-7 md:max-w-3xl">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="light" />}
        <div className="hero-in flex flex-col gap-5">
          {eyebrow && <span className="eyebrow eyebrow-light">{eyebrow}</span>}
          <h1 className="display-xl text-balance">{title}</h1>
          {intro && (
            <p className="lead max-w-2xl text-white/80 text-pretty">{intro}</p>
          )}
        </div>
        {children && <div className="hero-in-delay">{children}</div>}
      </div>
    </div>
  </section>
);
