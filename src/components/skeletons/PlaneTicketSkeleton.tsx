export const PlaneTicketSkeleton = () => (
  <div
    className='flex w-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-ink/[0.07] sm:h-[250px] sm:flex-row'
    aria-hidden='true'
  >
    <div className='h-48 animate-pulse bg-ink-100 sm:h-auto sm:w-[38%]' />
    <div className='flex flex-1 flex-col justify-between gap-6 p-7'>
      <div className='flex flex-col gap-3'>
        <div className='h-3 w-full animate-pulse rounded-full bg-ink-100' />
        <div className='h-8 w-3/4 animate-pulse rounded-full bg-ink-100' />
      </div>
      <div className='flex items-end justify-between'>
        <div className='h-9 w-1/3 animate-pulse rounded-full bg-ink-100' />
        <div className='h-10 w-40 animate-pulse rounded-full bg-ink-100' />
      </div>
    </div>
  </div>
);
