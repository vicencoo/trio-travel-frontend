import { Link } from "react-router-dom";
import { SEO } from "@/components/seo";
import { NOT_FOUND_SEO } from "@/seo/pages";
import { ArrowRight } from "@/icons";

const SUGGESTIONS = [
  { label: "Pronat", path: "/pronat" },
  { label: "Paketa turistike", path: "/paketa-turistike" },
  { label: "Bileta avioni", path: "/bileta-avioni" },
  { label: "Shërbime", path: "/sherbime" },
  { label: "Kontakt", path: "/contact" },
];

export const NotFound = () => {
  return (
    <>
      <SEO {...NOT_FOUND_SEO} />

      <div className="container flex flex-col items-center gap-8 py-20 text-center md:py-32">
        <span className="font-display text-[7rem] font-medium leading-none text-brand md:text-[11rem]">
          404
        </span>
        <h1 className="display-md text-ink">Faqja nuk u gjet</h1>
        <p className="max-w-md text-[15px] leading-7 text-ink-500">
          Faqja që kërkoni mund të jetë zhvendosur ose nuk ekziston më. Provoni
          një nga seksionet më poshtë.
        </p>
        <Link to="/" className="btn btn-dark group">
          Kthehu në faqen kryesore
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
        <nav aria-label="Seksionet kryesore" className="flex flex-wrap justify-center gap-2">
          {SUGGESTIONS.map((item) => (
            <Link key={item.path} to={item.path} className="btn btn-outline btn-sm">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
};
