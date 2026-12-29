import { Link } from 'react-router-dom';
import { FooterInfo } from './FooterInfo';
import { Map } from '@/components/map';
import { CORE_SERVICES, getServicePage } from '@/constants/services';
import { HEADER_ITEMS } from '@/constants/navigation';
import { ArrowUpRight, MessageCircleMore } from '@/icons';

const FOOTER_SERVICES = [
  ...CORE_SERVICES,
  ...[
    'insurance',
    'carInsurance',
    'billPayments',
    'finePayments',
    'moneygram',
  ]
    .map(getServicePage)
    .filter((service) => service !== undefined),
];

const linkClass =
  'w-fit text-sm text-white/70 transition-colors duration-200 hover:text-white first-letter:uppercase';

const headingClass =
  'text-[11px] font-bold uppercase tracking-[0.22em] text-white/45';

export const Footer = () => {
  return (
    <footer className='bg-ivory pt-16 md:pt-24'>
      <div className='bg-ink text-white'>
        <div className='container'>
          {/* Closing statement */}
          <div className='flex flex-col gap-6 border-b border-white/10 py-14 md:flex-row md:items-end md:justify-between md:py-20'>
            <p className='display-lg max-w-3xl text-balance'>
              Udhëtimi, shtëpia ose shërbimi i radhës{' '}
              <span className='italic text-brand-light'>fillon këtu.</span>
            </p>
            <a
              href='https://wa.me/355696900916'
              target='_blank'
              rel='noopener noreferrer'
              className='btn btn-primary w-full sm:w-auto'
            >
              <MessageCircleMore size={18} />
              Na shkruani në WhatsApp
            </a>
          </div>

          <div className='grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_1.3fr] lg:gap-10'>
            <FooterInfo />

            <div className='flex flex-col gap-5'>
              <span className={headingClass}>Navigimi</span>
              <nav aria-label='Navigimi në fund të faqes'>
                <ul className='flex flex-col gap-3'>
                  {HEADER_ITEMS.map((item) => (
                    <li key={item.id}>
                      <Link to={item.path} className={linkClass}>
                        <span className='block first-letter:uppercase'>
                          {item.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link to='/pyetje-te-shpeshta' className={linkClass}>
                      Pyetje të shpeshta
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            <div className='flex flex-col gap-5'>
              <span className={headingClass}>Shërbimet</span>
              <nav aria-label='Shërbimet'>
                <ul className='flex flex-col gap-3'>
                  {FOOTER_SERVICES.map((service) => (
                    <li key={service.path}>
                      <Link to={service.path} className={linkClass}>
                        {service.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      to='/sherbime'
                      className='inline-flex items-center gap-1 text-sm font-semibold text-brand-light transition-colors hover:text-white'
                    >
                      Të gjitha shërbimet
                      <ArrowUpRight size={15} />
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            <div className='flex flex-col gap-5'>
              <span className={headingClass}>Na gjeni në Vlorë</span>
              <div className='h-[260px] overflow-hidden rounded-3xl ring-1 ring-white/10 lg:h-full lg:min-h-[280px]'>
                <Map />
              </div>
            </div>
          </div>

          <div className='flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between'>
            <span>
              &copy; Trio Travel & Immo. Të gjitha të drejtat e rezervuara.
            </span>
            <span>Kryqëzimi Rinia, Vlorë · Shqipëri</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
