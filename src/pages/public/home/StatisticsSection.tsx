import { Link } from 'react-router-dom';
import { STATISTIC_INFO } from '@/constants/statistics';
import { ArrowRight } from '@/icons';

// Editorial introduction of the agency with its key figures
export const StatisticsSection = () => {
  return (
    <section className='grid gap-12 md:grid-cols-[1.15fr_1fr] md:items-center lg:gap-20'>
      <div className='public-reveal flex flex-col gap-6'>
        <span className='eyebrow'>Trio Travel & Immo · Vlorë</span>
        <h2 className='display-lg text-balance text-ink'>
          Udhëtime, prona dhe shërbime të përditshme,{' '}
          <span className='italic text-brand'>nën një çati.</span>
        </h2>
        <p className='lead max-w-xl text-ink-600'>
          Nga paketat turistike dhe biletat e avionit te pronat në shitje e me
          qira, siguracionet, pagesat e faturave dhe MoneyGram, i kryeni të
          gjitha me një ekip të vetëm në Kryqëzimin Rinia.
        </p>
        <div className='flex flex-wrap gap-3'>
          <Link to='/sherbime' className='btn btn-dark group'>
            Zbuloni shërbimet
            <ArrowRight
              size={16}
              className='transition-transform duration-300 group-hover:translate-x-1'
            />
          </Link>
          <Link to='/contact' className='btn btn-outline'>
            Na kontaktoni
          </Link>
        </div>
      </div>

      <dl className='public-reveal grid grid-cols-2 gap-px overflow-hidden rounded-4xl bg-ink/[0.08] ring-1 ring-ink/[0.08]'>
        {STATISTIC_INFO.map((item, index) => (
          <div
            key={item.id}
            className={`flex flex-col justify-between gap-8 p-6 md:p-8 ${
              index === 0 ? 'bg-ink text-white' : 'bg-ivory'
            }`}
          >
            <dt
              className={`text-[13px] font-semibold leading-5 ${
                index === 0 ? 'text-white/65' : 'text-ink-500'
              }`}
            >
              {item.text}
            </dt>
            <dd
              className={`font-display text-4xl font-medium tracking-tight md:text-5xl ${
                index === 0 ? 'text-white' : 'text-ink'
              }`}
            >
              {item.number}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
