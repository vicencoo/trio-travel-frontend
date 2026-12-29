import { Clock3 } from '@/icons';

// Opening hours block shown next to the map
export const InfoCard = () => {
  return (
    <div className='flex flex-col gap-5 rounded-4xl bg-ink p-6 text-white sm:p-8'>
      <span className='flex items-center gap-3'>
        <span className='flex h-11 w-11 items-center justify-center rounded-full bg-brand'>
          <Clock3 size={19} />
        </span>
        <span className='font-display text-2xl font-medium'>Orari i Punës</span>
      </span>
      <dl className='flex flex-col divide-y divide-white/10 text-sm'>
        <div className='flex items-center justify-between gap-4 py-3'>
          <dt className='text-white/65'>E Hënë - E Shtunë</dt>
          <dd className='font-semibold'>9:00 AM - 8:00 PM</dd>
        </div>
        <div className='flex items-center justify-between gap-4 py-3'>
          <dt className='text-white/65'>E Diel</dt>
          <dd className='font-semibold text-brand-light'>Mbyllur</dd>
        </div>
      </dl>
      <p className='text-sm leading-6 text-white/60'>
        Plotësoni formularin dhe ne do t'ju kontaktojmë sa më shpejt që të jetë
        e mundur. Cdo pyetje apo kërkesë juaja është e rëndësishme për ne.
      </p>
    </div>
  );
};
