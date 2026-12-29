import { ArrowUpRight } from '@/icons';
import { Image } from '../image';
import type { DestCardProps } from './types';

export const DestinationCard = ({ destination, index }: DestCardProps) => {
  const firstImage = destination.destination_images?.[0];
  const img =
    typeof firstImage === 'object' && 'destination_image' in firstImage
      ? firstImage.destination_image
      : '';

  const city = destination.city
    ? destination.city.charAt(0).toUpperCase() +
      destination.city.slice(1).toLowerCase()
    : '';
  const country = destination.country
    ? destination.country.charAt(0).toUpperCase() +
      destination.country.slice(1).toLowerCase()
    : '';
  const message = encodeURIComponent(
    `Përshëndetje,
Jam i interesuar për një udhëtim në ${city}, ${country}.
Ju lutem, a mund të më dërgoni informacion të detajuar mbi ofertat, çmimet dhe datat e disponueshme?
Faleminderit.`,
  );

  return (
    <article className='public-reveal group relative flex aspect-[3/4] w-full flex-col justify-end overflow-hidden rounded-[1.5rem] bg-ink text-white'>
      <Image
        src={img}
        alt={destination.country}
        loading={index < 4 ? 'eager' : 'lazy'}
        priority={index < 4 ? 'high' : 'auto'}
        className='img-zoom absolute inset-0 h-full w-full object-cover'
      />
      <div className='absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-transparent' />

      <div className='relative flex flex-col gap-3 p-5'>
        {destination.slogan && (
          <p className='line-clamp-2 text-[13px] font-medium leading-5 text-white/75'>
            {destination.slogan}
          </p>
        )}
        <h3 className='font-display text-2xl font-medium capitalize leading-tight'>
          {destination.city}
          <span className='block font-body text-[11px] font-bold uppercase tracking-[0.2em] text-white/60'>
            {destination.country}
          </span>
        </h3>
        <a
          href={`https://wa.me/355696900916?text=${message}`}
          target='_blank'
          rel='noopener noreferrer'
          className='mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-[13px] font-semibold ring-1 ring-white/25 backdrop-blur-md transition-colors duration-300 hover:bg-brand hover:ring-brand'
        >
          Kontakto Agjencinë
          <ArrowUpRight size={15} />
        </a>
      </div>
    </article>
  );
};
