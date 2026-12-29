import { Link } from 'react-router-dom';
import { Image } from '@/components/image';
import {
  Clock3,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircleMore,
  Phone,
} from '@/icons';

const FOOTER_INFO = [
  {
    id: 1,
    icon: MapPin,
    text: 'Kryqëzimi Rinia, Vlorë, Shqipëri',
    href: undefined,
  },
  {
    id: 2,
    icon: Clock3,
    text: 'Orari: 08:00-13:00, 15:00-20:00, e hënë - e shtunë',
    href: undefined,
  },
  {
    id: 3,
    icon: Mail,
    text: 'triotravel.imobiliare@gmail.com',
    href: 'mailto:triotravel.imobiliare@gmail.com',
  },
  {
    id: 4,
    icon: Phone,
    text: '+355 69 690 0916',
    href: 'tel:+355696900916',
  },
];

const CONTACT = [
  {
    id: 1,
    icon: Instagram,
    label: 'Instagram',
    url: 'https://instagram.com/trio_travel_immo_/',
  },
  {
    id: 2,
    icon: Facebook,
    label: 'Facebook',
    url: 'https://facebook.com/agjensi.trio',
  },
  {
    id: 3,
    icon: Mail,
    label: 'Email',
    url: 'mailto:triotravel.imobiliare@gmail.com',
  },
  {
    id: 4,
    icon: MessageCircleMore,
    label: 'WhatsApp',
    url: 'https://wa.me/355696900916',
  },
];

export const FooterInfo = () => {
  return (
    <div className='flex flex-col gap-7'>
      <Link
        to='/'
        aria-label='Trio Travel & Immo, kryefaqja'
        className='w-fit rounded-2xl bg-white px-4 py-3 transition-opacity duration-300 hover:opacity-90'
      >
        <Image
          img='/images/TrioTravel.webp'
          alt='Logo e Trio Travel & Immo'
          className='w-[150px]'
        />
      </Link>
      <p className='max-w-sm text-sm leading-7 text-white/60'>
        Agjenci udhëtimesh dhe imobiliare në Vlorë: paketa turistike, bileta
        avioni, prona, siguracione, pagesa dhe MoneyGram në një vend.
      </p>
      <ul className='flex flex-col gap-3'>
        {FOOTER_INFO.map(
          ({ id, icon: Icon, text, href }) => {
            const content = (
              <>
                <Icon size={16} className='mt-0.5 shrink-0 text-brand-light' />
                <span>{text}</span>
              </>
            );
            return (
              <li key={id}>
                {href ? (
                  <a
                    href={href}
                    className='flex items-start gap-3 text-sm text-white/75 transition-colors hover:text-white'
                  >
                    {content}
                  </a>
                ) : (
                  <span className='flex items-start gap-3 text-sm text-white/75'>
                    {content}
                  </span>
                )}
              </li>
            );
          },
        )}
      </ul>
      <div className='flex flex-col gap-3'>
        <span className='text-[11px] font-bold uppercase tracking-[0.22em] text-white/45'>
          Na ndiqni
        </span>
        <div className='flex gap-2'>
          {CONTACT.map(({ id, icon: Icon, label, url }) => (
            <a
              key={id}
              href={url}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={label}
              className='flex h-11 w-11 items-center justify-center rounded-full text-white ring-1 ring-white/15 transition-colors duration-300 hover:bg-brand hover:ring-brand'
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
