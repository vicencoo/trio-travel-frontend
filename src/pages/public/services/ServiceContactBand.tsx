import { ContactBand } from "@/components/site";

type ServiceContactBandProps = {
  title: string;
  text: string;
  whatsappMessage: string;
  image?: string;
};

export const ServiceContactBand = (props: ServiceContactBandProps) => (
  <ContactBand eyebrow="Na vizitoni në Vlorë" {...props} />
);
