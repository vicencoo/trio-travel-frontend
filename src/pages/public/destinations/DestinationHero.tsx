import { PageHero } from "@/components/site";
import { MessageCircleMore } from "@/icons";
import { whatsappLink } from "@/pages/public/services/contact";

const message = `
Përshëndetje
Jam i interesuar për një udhëtim të personalizuar.

Do të doja një ofertë sipas këtyre preferencave:
📍 Destinacioni:
📅 Data e nisjes:
⏳ Kohëzgjatja:
💰 Buxheti:
🧭 Stili i udhëtimit:

Faleminderit!
`;

export const DestinationHero = () => (
  <PageHero
    eyebrow="Agjencia Juaj e Udhëtimeve"
    title={
      <>
        Zbulo Botën <span className="italic">Ashtu Si Ti Dëshiron</span>
      </>
    }
    intro="Destinacione të përzgjedhura me kujdes për udhëtime të paharrueshme dhe përvoja që kanë kuptim."
    image="/images/packages.webp"
    breadcrumbs={[{ label: "Kryefaqja", to: "/" }, { label: "Destinacione" }]}
  >
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-primary w-full sm:w-max"
    >
      <MessageCircleMore size={18} />
      Na Kontakto
    </a>
  </PageHero>
);
