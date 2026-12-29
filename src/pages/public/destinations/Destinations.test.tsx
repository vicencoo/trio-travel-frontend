import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/render';
import { makeDestination, ok } from '@/test/fixtures/data';
import { destinationServices } from '@/services/destinationServices';
import { Destinations } from './Destinations';

vi.mock('@/services/destinationServices', () => ({
  destinationServices: { getAll: vi.fn() },
}));
const getAll = vi.mocked(destinationServices.getAll);

describe('Destinations page', () => {
  it('renders the destinations', async () => {
    getAll.mockResolvedValue(
      ok({
        destinations: [makeDestination(), makeDestination({ id: 6, city: 'Milano' })],
        pagination: { allDestinations: 2, allPages: 1 },
      }) as never,
    );
    renderWithProviders(<Destinations />);
    expect(await screen.findByText('Paris')).toBeInTheDocument();
    expect(screen.getByText('Milano')).toBeInTheDocument();
  });

  it('shows an empty state instead of loading forever when the list is empty', async () => {
    getAll.mockResolvedValue(
      ok({ destinations: [], pagination: { allDestinations: 0, allPages: 0 } }) as never,
    );
    renderWithProviders(<Destinations />);
    expect(await screen.findByText('Nuk u gjet asnjë destinacion')).toBeInTheDocument();
  });

  it('shows the empty state when the request fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    getAll.mockRejectedValue(new Error('Network Error'));
    renderWithProviders(<Destinations />);
    expect(await screen.findByText('Nuk u gjet asnjë destinacion')).toBeInTheDocument();
  });

  it('does not crash on an unexpected response', async () => {
    getAll.mockResolvedValue(ok('<!doctype html>') as never);
    renderWithProviders(<Destinations />);
    expect(await screen.findByText('Nuk u gjet asnjë destinacion')).toBeInTheDocument();
  });
});
