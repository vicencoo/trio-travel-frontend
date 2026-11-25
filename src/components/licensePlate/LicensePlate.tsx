import type { LicensePlateProps } from './types';
import { EAGLE_HALF_PATH } from './eaglePath';

// Albanian format: AA 123 BB
const formatPlate = (plate: string) => {
  const clean = plate.replace(/[\s-]/g, '').toUpperCase();
  const match = clean.match(/^([A-Z]{2})(\d{3})([A-Z]{2})$/);
  return match ? `${match[1]} ${match[2]} ${match[3]}` : plate.toUpperCase();
};

const SIZES = {
  sm: {
    wrapper: 'h-7 rounded-[4px] border-[1.5px]',
    strip: 'w-[18px] gap-[1px] text-[7px]',
    eagle: 'w-3 h-3',
    rightStrip: 'w-2',
    text: 'px-2 text-xs',
  },
  md: {
    wrapper: 'h-9 rounded-md border-2',
    strip: 'w-6 gap-[2px] text-[9px]',
    eagle: 'w-4 h-4',
    rightStrip: 'w-3',
    text: 'px-3 text-sm',
  },
};

// Double-headed eagle from the Albanian flag
const Eagle = ({ className }: { className: string }) => (
  <svg viewBox='204 94 292 312' fill='currentColor' className={className}>
    <path d={EAGLE_HALF_PATH} />
    <path d={EAGLE_HALF_PATH} transform='matrix(-1 0 0 1 700 0)' />
  </svg>
);

export const LicensePlate = ({
  plate,
  size = 'sm',
  className = '',
}: LicensePlateProps) => {
  if (!plate) return null;
  const s = SIZES[size];

  return (
    <span
      className={`inline-flex w-max items-stretch overflow-hidden bg-white border-slate-900 shadow-sm select-none ${s.wrapper} ${className}`}
    >
      <span
        className={`flex flex-col items-center justify-center bg-blue-700 text-white font-bold leading-none ${s.strip}`}
      >
        <Eagle className={s.eagle} />
        AL
      </span>
      <span
        className={`flex items-center font-mono font-bold tracking-wider text-slate-900 whitespace-nowrap ${s.text}`}
      >
        {formatPlate(plate)}
      </span>
      <span className={`bg-blue-700 ${s.rightStrip}`} />
    </span>
  );
};
