import { Image } from '../image';
import { formattedPrice } from '@/utils/formattedPrice';
import { MessageCircleMore, Plane } from '@/icons';
import type { FlightOfferCardProps } from './types';

const capitalize = (value?: string) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : '';

export const FlightOfferCard = ({ ticket, index }: FlightOfferCardProps) => {
  const firstImage = ticket?.ticket_images?.[0];
  const image =
    typeof firstImage === 'object' && 'image' in firstImage
      ? firstImage.image
      : '';

  const from = capitalize(ticket.from);
  const to = capitalize(ticket.to);

  const message = encodeURIComponent(
    `Përshëndetje!
Jam i interesuar për bileta nga ${from} për në ${to}.
A mund të më dërgoni më shumë informacion ju lutem?`,
  );

  return (
    <article className='public-reveal group flex w-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-ink/[0.07] shadow-soft transition-shadow duration-300 hover:shadow-lift sm:flex-row'>
      <div className='relative h-48 shrink-0 overflow-hidden sm:h-auto sm:w-[38%]'>
        <Image
          src={image}
          alt={`Ticket from ${ticket.from} to ${ticket.to}`}
          loading={index < 3 ? 'eager' : 'lazy'}
          priority={index < 3 ? 'high' : 'auto'}
          className='img-zoom absolute inset-0 h-full w-full object-cover'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-ink/10' />
        <span className='chip absolute left-4 top-4 bg-white/95 text-ink'>
          <Plane size={13} className='text-brand' />
          Ofertë fluturimi
        </span>
      </div>

      {/* Perforated edge, like a boarding pass */}
      <div className='relative hidden w-0 sm:block'>
        <span className='absolute -top-3 left-0 h-6 w-6 -translate-x-1/2 rounded-full bg-ivory' />
        <span className='absolute -bottom-3 left-0 h-6 w-6 -translate-x-1/2 rounded-full bg-ivory' />
      </div>

      <div className='flex flex-1 flex-col justify-between gap-6 p-6 md:p-7'>
        <div className='flex flex-col gap-3'>
          <div className='flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-ink-400'>
            <span>{ticket?.departure_airport}</span>
            <span className='relative flex-1 border-t border-dashed border-ink/20'>
              <Plane
                size={14}
                className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-white text-brand'
              />
            </span>
            <span>{ticket?.arrival_airport}</span>
          </div>
          <div className='flex items-center justify-between gap-3'>
            <h3 className='font-display text-2xl font-medium capitalize leading-tight text-ink md:text-[1.75rem]'>
              {ticket?.from}
            </h3>
            <span className='text-ink-300'>→</span>
            <h3 className='text-right font-display text-2xl font-medium capitalize leading-tight text-ink md:text-[1.75rem]'>
              {ticket?.to}
            </h3>
          </div>
        </div>

        <div className='flex flex-col gap-4 border-t border-dashed border-ink/15 pt-5 sm:flex-row sm:items-end sm:justify-between'>
          <div className='flex flex-col'>
            <span className='text-[11px] font-bold uppercase tracking-[0.16em] text-ink-400'>
              Duke filluar nga
            </span>
            <span className='font-display text-3xl font-medium text-ink'>
              {formattedPrice(Number(ticket.price))}€
              <span className='ml-1 font-body text-sm font-medium text-ink-500'>
                /personi
              </span>
            </span>
          </div>
          <a
            href={`https://wa.me/355696900916?text=${message}`}
            target='_blank'
            rel='noopener noreferrer'
            className='btn btn-dark btn-sm'
          >
            <MessageCircleMore size={16} />
            Kontakto agjencinë
          </a>
        </div>
      </div>
    </article>
  );
};
