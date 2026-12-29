import type { PropertyFiltersTypes } from './types';
import type { ListingType } from '@/constants/propertyListing';

const OPTIONS: { value: ListingType; label: string }[] = [
  { value: 'all', label: 'Të gjitha' },
  { value: 'rent', label: 'Me qira' },
  { value: 'sale', label: 'Në shitje' },
];

// Listing type tabs + result count above the property grid
export const PropertyFilters = ({
  hadleListingFilterChange,
  listingType,
  count,
}: Omit<PropertyFiltersTypes, 'handleSearchChange' | 'handleSearchClick'>) => {
  return (
    <div className='flex flex-col gap-4 border-b border-ink/[0.08] pb-6 sm:flex-row sm:items-center sm:justify-between'>
      <div
        role='tablist'
        aria-label='Lloji i njoftimit'
        className='inline-flex w-full rounded-full bg-white p-1 ring-1 ring-ink/10 sm:w-auto'
      >
        {OPTIONS.map((option) => {
          const active = listingType === option.value;
          return (
            <button
              key={option.value}
              type='button'
              role='tab'
              aria-selected={active}
              onClick={() => hadleListingFilterChange(option.value)}
              className={`h-10 flex-1 rounded-full px-5 text-sm font-semibold transition-colors duration-300 sm:flex-none ${
                active
                  ? 'bg-ink text-white shadow-sm'
                  : 'text-ink-600 hover:text-ink'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      {typeof count === 'number' && (
        <span className='text-sm font-medium text-ink-500'>
          <span className='font-display text-xl text-ink'>{count}</span>{' '}
          prona të gjetura
        </span>
      )}
    </div>
  );
};
