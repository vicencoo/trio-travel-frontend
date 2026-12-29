import { useRef } from 'react';
import { Link } from 'react-router-dom';
import type { DestinationsProps } from './types';
import { Image } from '@/components/image';
import { ChevronLeft, ChevronRight } from '@/icons';

// Horizontal, swipeable strip of destinations (native scroll snapping, no
// resize listeners)
export const Destinations = ({ destinations }: DestinationsProps) => {
  const trackRef = useRef<HTMLUListElement>(null);

  if (!destinations || destinations.length === 0) return null;

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <div className='flex flex-col gap-6'>
      <ul
        ref={trackRef}
        className='hide-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-5 sm:px-5 md:mx-0 md:px-0'
      >
        {destinations.map((destination, index) => {
          const firstImage = destination?.destination_images?.[0];
          const image =
            typeof firstImage === 'object' && 'destination_image' in firstImage
              ? firstImage.destination_image
              : '';

          return (
            <li
              key={destination.id}
              className='w-[62%] shrink-0 snap-start sm:w-[38%] md:w-[28%] xl:w-[19%]'
            >
              <Link
                to='/destinacionet'
                className='group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[1.5rem] bg-ink text-white'
              >
                <Image
                  src={image}
                  alt={`${destination.country} ${destination.city}`}
                  loading={index < 5 ? 'eager' : 'lazy'}
                  className='img-zoom absolute inset-0 h-full w-full object-cover'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent' />
                <div className='relative flex flex-col p-5'>
                  <span className='font-display text-2xl font-medium capitalize leading-tight'>
                    {destination.city}
                  </span>
                  {destination.country && (
                    <span className='text-[11px] font-bold uppercase tracking-[0.2em] text-white/65'>
                      {destination.country}
                    </span>
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className='flex items-center justify-end gap-2'>
        <button
          type='button'
          aria-label='Destinacionet e mëparshme'
          onClick={() => scroll(-1)}
          className='flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink ring-1 ring-ink/10 transition-colors duration-200 hover:bg-ink hover:text-white'
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type='button'
          aria-label='Destinacionet e radhës'
          onClick={() => scroll(1)}
          className='flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink ring-1 ring-ink/10 transition-colors duration-200 hover:bg-ink hover:text-white'
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};
