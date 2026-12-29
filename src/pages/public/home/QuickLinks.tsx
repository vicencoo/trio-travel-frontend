import { Link } from 'react-router-dom';
import { ArrowUpRight, House, Layers, Package, Plane } from '@/icons';

const LINKS = [
  {
    title: 'Pronat',
    text: 'Në shitje dhe me qira',
    path: '/pronat',
    icon: House,
  },
  {
    title: 'Paketa turistike',
    text: 'Pushime të organizuara',
    path: '/paketa-turistike',
    icon: Package,
  },
  {
    title: 'Bileta avioni',
    text: 'Oferta fluturimesh',
    path: '/bileta-avioni',
    icon: Plane,
  },
  {
    title: 'Shërbime',
    text: 'Siguracione, pagesa, MoneyGram',
    path: '/sherbime',
    icon: Layers,
  },
];

// Shortcuts to the four main sections, right under the hero
export const QuickLinks = () => (
  <nav
    aria-label='Seksionet kryesore'
    className='relative z-10 -mt-10 px-3 md:-mt-14 md:px-10'
  >
    <ul className='grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] bg-ink-100 shadow-lift ring-1 ring-ink/[0.06] lg:grid-cols-4'>
      {LINKS.map(({ title, text, path, icon: Icon }) => (
        <li key={path} className='bg-white'>
          <Link
            to={path}
            className='group flex h-full items-center gap-3 p-4 transition-colors duration-300 hover:bg-ivory md:gap-4 md:p-6'
          >
            <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white md:h-12 md:w-12'>
              <Icon size={19} />
            </span>
            <span className='flex min-w-0 flex-1 flex-col'>
              <span className='text-[15px] font-bold text-ink'>{title}</span>
              <span className='hidden truncate text-[13px] text-ink-500 sm:block'>
                {text}
              </span>
            </span>
            <ArrowUpRight
              size={18}
              className='hidden shrink-0 text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand md:block'
            />
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);
