import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/render';
import { makeDestination, makePackage, makeProperty, makeTicket, ok } from '@/test/fixtures/data';
import { propertyService } from '@/services/propertyServices';
import { packageServices } from '@/services/packageServices';
import { ticketServices } from '@/services/ticketServices';
import { destinationServices } from '@/services/destinationServices';
import { Home } from './Home';

vi.mock('@/services/propertyServices', () => ({ propertyService: { getAll: vi.fn() } }));
vi.mock('@/services/packageServices', () => ({ packageServices: { getAll: vi.fn() } }));
vi.mock('@/services/ticketServices', () => ({ ticketServices: { getAll: vi.fn() } }));
vi.mock('@/services/destinationServices', () => ({
  destinationServices: { getAll: vi.fn() },
}));

const mocks = {
  properties: vi.mocked(propertyService.getAll),
  packages: vi.mocked(packageServices.getAll),
  tickets: vi.mocked(ticketServices.getAll),
  destinations: vi.mocked(destinationServices.getAll),
};

describe('Home page', () => {
  beforeEach(() => {
    mocks.properties.mockResolvedValue(
      ok({ properties: [makeProperty()], pagination: { totalProducts: 1, totalPages: 1 } }) as never,
    );
    mocks.packages.mockResolvedValue(
      ok({ packages: [makePackage()], pagination: { totalPackages: 1, totalPages: 1 } }) as never,
    );
    mocks.tickets.mockResolvedValue(ok({ tickets: [makeTicket()], totalTickets: 1 }) as never);
    mocks.destinations.mockResolvedValue(
      ok({ destinations: [makeDestination()], pagination: { allDestinations: 1, allPages: 1 } }) as never,
    );
  });

  it('renders every section with live data', async () => {
    renderWithProviders(<Home />);
    expect(await screen.findByText('Apartament 2+1 në Vlorë')).toBeInTheDocument();
    expect(await screen.findByText('Udhëtim në Maltë')).toBeInTheDocument();
    expect(await screen.findByText('Billund')).toBeInTheDocument();
    expect(await screen.findByText('Paris')).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('accepts destinations as a plain array too', async () => {
    mocks.destinations.mockResolvedValue(ok([makeDestination({ city: 'Roma' })]) as never);
    renderWithProviders(<Home />);
    expect(await screen.findByText('Roma')).toBeInTheDocument();
  });

  it('still renders when every request fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    Object.values(mocks).forEach((m) => m.mockRejectedValue(new Error('Network Error')));
    renderWithProviders(<Home />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(await screen.findByRole('link', { name: /Pronat/ , hidden: false })).toBeInTheDocument();
  });

  it('still renders when the API answers with HTML', async () => {
    Object.values(mocks).forEach((m) => m.mockResolvedValue(ok('<!doctype html>') as never));
    renderWithProviders(<Home />);
    expect(await screen.findAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});
