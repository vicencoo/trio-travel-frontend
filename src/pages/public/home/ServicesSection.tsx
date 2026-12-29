import { Link } from 'react-router-dom';
import { getServicePage } from '@/constants/services';
import { SERVICE_ICONS } from '@/pages/public/services';
import { ArrowRight, ArrowUpRight, ShieldCheck } from '@/icons';
import { SectionHeader } from './SectionHeader';

// The other insurance pages are one click away, on /siguracione
const HOME_SERVICES = [
  'carInsurance',
  'billPayments',
  'finePayments',
  'moneygram',
]
  .map(getServicePage)
  .filter((service) => service !== undefined);

const insurance = getServicePage('insurance');

export const ServicesSection = () => (
  <section className='flex flex-col gap-10'>
    <SectionHeader
      eyebrow='Shërbime'
      title='Shërbime të tjera në agjencinë tonë'
      text='Siguracione, pagesa faturash e gjobash dhe MoneyGram në një vend'
      action={{ text: 'Shiko të gjitha shërbimet', path: '/sherbime' }}
    />

    <div className='grid gap-4 lg:grid-cols-[1fr_1.35fr]'>
      {insurance && (
        <Link
          to={insurance.path}
          className='public-reveal group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden rounded-4xl bg-ink p-7 text-white md:p-10'
        >
          <img
            src={insurance.image}
            alt={insurance.imageAlt}
            loading='lazy'
            decoding='async'
            className='img-zoom absolute inset-0 -z-10 h-full w-full object-cover opacity-60'
          />
          <div className='absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/10' />
          <span className='mb-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white'>
            <ShieldCheck size={22} />
          </span>
          <div className='flex flex-col gap-3'>
            <h3 className='font-display text-3xl font-medium md:text-4xl'>
              {insurance.name}
            </h3>
            <p className='max-w-md text-[15px] leading-7 text-white/75'>
              {insurance.summary}
            </p>
            <span className='mt-2 inline-flex items-center gap-2 text-sm font-semibold'>
              Shiko siguracionet
              <ArrowRight
                size={16}
                className='transition-transform duration-300 group-hover:translate-x-1'
              />
            </span>
          </div>
        </Link>
      )}

      <div className='grid gap-4 sm:grid-cols-2'>
        {HOME_SERVICES.map((service) => {
          const Icon = SERVICE_ICONS[service.icon];
          return (
            <Link
              key={service.key}
              to={service.path}
              className='public-reveal group flex flex-col justify-between gap-10 rounded-[1.75rem] bg-white p-6 ring-1 ring-ink/[0.07] transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift md:p-7'
            >
              <div className='flex items-start justify-between'>
                <span className='flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white'>
                  <Icon size={20} />
                </span>
                <ArrowUpRight
                  size={20}
                  className='text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand'
                />
              </div>
              <div className='flex flex-col gap-2'>
                <h3 className='font-display text-xl font-medium text-ink md:text-2xl'>
                  {service.name}
                </h3>
                <p className='text-sm leading-6 text-ink-500'>
                  {service.summary}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);
