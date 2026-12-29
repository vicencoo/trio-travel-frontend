export const PackageCardSkeleton = () => (
  <div
    className='relative flex aspect-[4/5] w-full animate-pulse flex-col justify-end gap-3 overflow-hidden rounded-[1.75rem] bg-ink-100 p-6 sm:aspect-[3/4]'
    aria-hidden='true'
  >
    <div className='h-3 w-1/3 rounded-full bg-white/70' />
    <div className='h-7 w-4/5 rounded-full bg-white/70' />
    <div className='mt-3 h-8 w-full rounded-full bg-white/50' />
  </div>
);
