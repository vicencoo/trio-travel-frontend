import { Link } from "react-router-dom";
import { SEO } from "@/components/seo";
import { PAGE_SEO } from "@/seo/pages";
import { PageHero } from "@/components/site";
import { FAQ } from "../home/FAQ";
import { FAQ_INFO } from "@/constants/faq";
import { ArrowRight, MessageCircleMore } from "@/icons";

export const Faq = () => {
  return (
    <>
      <SEO {...PAGE_SEO.faq} />

      <PageHero
        eyebrow="Qendra e ndihmës"
        title="Pyetjet më të Shpeshta"
        intro="Përgjigje për pyetjet që na bëni më shpesh rreth biletave të avionit, paketave turistike, vizave, sigurimeve dhe shërbimeve të tjera të Trio Travel & Immo në Vlorë."
        image="/images/plane-ticket-cover.webp"
        breadcrumbs={[
          { label: "Kryefaqja", to: "/" },
          { label: "Pyetje të shpeshta" },
        ]}
      />

      <div className="container flex flex-col gap-14 pt-14 md:gap-20 md:pt-20">
        <section className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <aside className="order-2 flex flex-col gap-5 lg:order-1 lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-col gap-5 rounded-4xl bg-ink p-7 text-white md:p-8">
              <span className="font-display text-4xl font-medium">
                {FAQ_INFO.length}
                <span className="ml-2 font-body text-sm font-semibold text-white/60">
                  pyetje
                </span>
              </span>
              <h2 className="font-display text-2xl font-medium">
                Nuk e gjetët përgjigjen?
              </h2>
              <p className="text-sm leading-6 text-white/70">
                Na kontaktoni dhe ekipi ynë do t'ju përgjigjet sa më shpejt.
              </p>
              <div className="flex flex-col gap-2">
                <Link to="/contact" className="btn btn-primary group">
                  Na Kontaktoni
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
                <a
                  href="https://wa.me/355696900916"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-glass"
                >
                  <MessageCircleMore size={17} />
                  WhatsApp
                </a>
              </div>
            </div>
          </aside>
          <div className="order-1 lg:order-2">
            <FAQ />
          </div>
        </section>
      </div>
    </>
  );
};
