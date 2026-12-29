export const PropertyCardSkeleton = () => (
  <div className='flex w-full flex-col gap-4' aria-hidden='true'>
    <div className='aspect-[4/3] w-full animate-pulse rounded-[1.5rem] bg-ink-100' />
    <div className='flex flex-col gap-3 px-1'>
      <div className='h-3 w-1/3 animate-pulse rounded-full bg-ink-100' />
      <div className='h-6 w-4/5 animate-pulse rounded-full bg-ink-100' />
      <div className='h-4 w-1/2 animate-pulse rounded-full bg-ink-100' />
      <div className='mt-2 h-8 w-2/5 animate-pulse rounded-full bg-ink-100' />
    </div>
  </div>
);
