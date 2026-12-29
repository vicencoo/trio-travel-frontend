import type {
  DestinationTypes,
  PlaneTicket,
  Property,
  TouristPackage,
} from '@/types/types';

export const makeProperty = (overrides: Partial<Property> = {}): Property => ({
  id: 1,
  listing_type: 'sale',
  property_type: 'apartament',
  title: 'Apartament 2+1 në Vlorë',
  description: 'Përshkrim i pronës',
  city: 'vlore',
  street: 'Rruga Sadik Zotaj',
  area: 'Lungomare',
  price: 120000,
  space: 95,
  bedrooms: 2,
  toilets: 1,
  build_year: 2020,
  property_images: ['/images/a.webp', '/images/b.webp'],
  status: 'active',
  availability: 'available',
  currency: 'EUR',
  ...overrides,
});

export const makePackage = (
  overrides: Partial<TouristPackage> = {},
): TouristPackage => ({
  id: 7,
  title: 'Udhëtim në Maltë',
  destination: 'Maltë',
  price: 351,
  duration: 3,
  description: 'Itinerari',
  accomodation: 'hotel_4_star',
  meal_included: 'breakfast',
  package_images: [{ id: '1', image: '/images/malta.webp' }],
  status: 'active',
  ...overrides,
});

export const makeTicket = (overrides: Partial<PlaneTicket> = {}): PlaneTicket => ({
  id: 3,
  from: 'Tirana',
  to: 'Billund',
  departure_airport: 'TIA',
  arrival_airport: 'BLL',
  price: 35,
  ticket_images: ['/images/billund.webp'],
  ...overrides,
});

export const makeDestination = (
  overrides: Partial<DestinationTypes> = {},
): DestinationTypes => ({
  id: 5,
  city: 'Paris',
  country: 'France',
  slogan: 'Ku dashuria ka adresë',
  destination_types: [],
  destination_images: [{ id: 1, destination_image: '/images/paris.webp' }],
  ...overrides,
});

// Shape of an axios response, which is all the hooks read
export const ok = <T,>(data: T) => ({ data });
