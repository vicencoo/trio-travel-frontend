import { useViewPackage } from "./useViewPackage";
import { Navigate } from "react-router-dom";
import { Spinner } from "@/components/spinner";
import { formattedPrice } from "@/utils/formattedPrice";

import { CalendarDays, Hotel, MapPin, Utensils, WhatsAppIcon } from "@/icons";
import { DetailTopBar, FactList, type Fact } from "@/components/site";
import { formatAccommodation, formatMealPlan } from "@/utils/packageLabels";
import { ViewImages } from "@/components/viewImages/ViewImages";
import { useDisclosure } from "@/hooks/useDisclosure";
import { ShareModal } from "@/components/shareModal/ShareModal";
import { SEO } from "@/components/seo";
import { NotFound } from "@/pages/public/notFound";
import { getPackageSeo } from "@/seo/detail";

export const ViewPackage = () => {
  const { packageData, isLoading } = useViewPackage();
  const { close, isOpen, open } = useDisclosure();

  if (isLoading)
    return (
      <div className="flex w-full min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );

  if (!packageData) return <NotFound />;

  const currentUrl = window.location.href;
  const slug = window.location.pathname.split("/").pop();
  const seo = getPackageSeo(packageData);

  // Old or mistyped slugs point to the one real URL for this package
  if (seo && slug !== seo.slug)
    return <Navigate to={`/paketa-turistike/${seo.slug}`} replace />;

  // The page's own URL: the server puts its title, description and image in
  // the HTML, so social apps show the preview without a backend share link
  const shareUrl = seo?.canonical ?? currentUrl;

  const reserveMessage = encodeURIComponent(`
Përshëndetje! 

Jam i interesuar të rezervoj paketën turistike: "${packageData?.title}".
Ju lutem më dërgoni detajet për rezervimin dhe disponueshmërinë.

${currentUrl}

Faleminderit! 
`);

  const contactMessage = encodeURIComponent(`
Përshëndetje! 

Jam i interesuar për paketën turistike: "${packageData?.title}".
Ju lutem më dërgoni më shumë detaje për këtë ofertë.

${currentUrl}

Faleminderit! 
`);

  const whatsapp = (text: string) => `https://wa.me/355696900916?text=${text}`;

  const facts: Fact[] = [
    {
      icon: <CalendarDays size={17} />,
      label: "Kohëzgjatja",
      value: `${packageData?.duration && packageData?.duration + 1} ditë / ${packageData?.duration} netë`,
    },
    {
      icon: <Hotel size={17} />,
      label: "Akomodimi",
      value: formatAccommodation(packageData?.accomodation || ""),
    },
    {
      icon: <Utensils size={17} />,
      label: "Vaktet e Përfshira",
      value: formatMealPlan(packageData?.meal_included || ""),
    },
  ];

  return (
    <>
      {seo && <SEO {...seo} />}

      <div className="container flex flex-col gap-10 pt-5 md:gap-14 md:pt-8">
        <div className="flex flex-col gap-6">
          <DetailTopBar
            backTo="/paketa-turistike"
            backLabel="Kthehu Tek Paketat Turistike"
            onShare={open}
          />
          <div className="flex max-w-4xl flex-col gap-4">
            <span className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] text-ink-500">
              <MapPin size={15} className="text-brand" />
              {packageData?.destination}
            </span>
            <h1 className="display-lg text-balance text-ink first-letter:uppercase">
              {packageData?.title}
            </h1>
          </div>
        </div>

        <ViewImages
          images={packageData.package_images}
          title={packageData.title}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
          <div className="flex flex-col gap-10">
            <FactList facts={facts} columns={3} />
            <section className="flex flex-col gap-4">
              <h2 className="font-display text-3xl font-medium text-ink">
                Përshkrimi
              </h2>
              <p className="whitespace-pre-line text-base leading-7 text-ink-700">
                {packageData?.description}
              </p>
            </section>
          </div>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-col gap-6 rounded-4xl bg-ink p-6 text-white md:p-7">
              <div className="flex flex-col gap-1 border-b border-white/10 pb-6">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
                  Duke filluar nga
                </span>
                <span className="font-display text-5xl font-medium">
                  €{formattedPrice(Number(packageData?.price))}
                  <span className="ml-2 font-body text-base font-medium text-white/55">
                    /personi
                  </span>
                </span>
              </div>
              <ul className="flex flex-col gap-3 text-sm text-white/75">
                {facts.map((fact) => (
                  <li
                    key={fact.label}
                    className="flex items-center justify-between gap-3"
                  >
                    <span>{fact.label}</span>
                    <span className="text-right font-semibold text-white">
                      {fact.value}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={whatsapp(reserveMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full"
              >
                Rezervo tani
              </a>
            </div>

            <div className="flex flex-col gap-4 rounded-4xl bg-white p-6 ring-1 ring-ink/[0.07]">
              <span className="font-display text-xl font-medium text-ink">
                Keni nevojë për ndihmë?
              </span>
              <p className="text-sm leading-6 text-ink-500">
                Ne jemi këtu gjithmonë për tju ndihmuar. Mos nguroni të na
                kontaktoni.
              </p>
              <a
                href={whatsapp(contactMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-full"
              >
                <WhatsAppIcon fontSize="small" />
                Na kontaktoni
              </a>
            </div>
          </aside>
        </div>
        {slug && <ShareModal isOpen={isOpen} close={close} path={shareUrl} />}
      </div>
    </>
  );
};
