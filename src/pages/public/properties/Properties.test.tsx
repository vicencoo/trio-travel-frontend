import { describe, expect, it, vi, beforeEach } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Routes, Route, useLocation } from 'react-router-dom';
import { renderWithProviders } from '@/test/render';
import { makeProperty, ok } from '@/test/fixtures/data';
import { propertyService } from '@/services/propertyServices';
import { Properties } from './Properties';

vi.mock('@/services/propertyServices', () => ({
  propertyService: { getAll: vi.fn() },
}));
const getAll = vi.mocked(propertyService.getAll);

const LocationProbe = () => {
  const { search } = useLocation();
  return <output data-testid='search'>{search}</output>;
};

const renderPage = (route = '/pronat') =>
  renderWithProviders(
    <Routes>
      <Route
        path='/pronat'
        element={
          <>
            <Properties />
            <LocationProbe />
          </>
        }
      />
    </Routes>,
    route,
  );

describe('Properties page', () => {
  beforeEach(() => {
    getAll.mockResolvedValue(
      ok({
        properties: [
          makeProperty({ id: 1, title: 'Apartament 2+1 në Vlorë' }),
          makeProperty({ id: 2, title: 'Vilë me qira', listing_type: 'rent' }),
        ],
        pagination: { totalProducts: 2, totalPages: 1 },
      }) as never,
    );
  });

  it('lists the properties and the result count', async () => {
    renderPage();
    expect(await screen.findByText('Apartament 2+1 në Vlorë')).toBeInTheDocument();
    expect(screen.getByText('Vilë me qira')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Zbuloni Pronën Tuaj Të Ëndrrave',
    );
  });

  it('does not crash when the API answers without pagination', async () => {
    // e.g. the API URL is not set and the dev server answers with index.html
    getAll.mockResolvedValue(ok('<!doctype html><html></html>') as never);
    renderPage();
    expect(await screen.findByText('Nuk u gjet asnjë pronë')).toBeInTheDocument();
  });

  it('does not crash when the request fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    getAll.mockRejectedValue(new Error('Network Error'));
    renderPage();
    expect(await screen.findByText('Nuk u gjet asnjë pronë')).toBeInTheDocument();
  });

  it('switches the listing type through the URL, like the header menu', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText('Apartament 2+1 në Vlorë');

    await user.click(screen.getByRole('tab', { name: 'Me qira' }));
    expect(screen.getByTestId('search')).toHaveTextContent('?lloji=qira');
    expect(screen.getByRole('tab', { name: 'Me qira' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await waitFor(() =>
      expect(getAll).toHaveBeenLastCalledWith(
        expect.objectContaining({ listingType: 'rent', page: 1 }),
      ),
    );
  });

  it('reads the listing type from the URL on first load', async () => {
    renderPage('/pronat?lloji=shitje');
    await waitFor(() =>
      expect(getAll).toHaveBeenCalledWith(
        expect.objectContaining({ listingType: 'sale' }),
      ),
    );
  });

  it('searches with the button and with Enter', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText('Apartament 2+1 në Vlorë');
    const search = screen.getByRole('search');

    await user.type(within(search).getByRole('searchbox'), 'Lungomare');
    await user.click(within(search).getByRole('button', { name: /Kërko pronë/ }));
    await waitFor(() =>
      expect(getAll).toHaveBeenLastCalledWith(
        expect.objectContaining({ searchQuery: 'Lungomare' }),
      ),
    );

    await user.clear(within(search).getByRole('searchbox'));
    await user.type(within(search).getByRole('searchbox'), 'Uji i Ftohtë{Enter}');
    await waitFor(() =>
      expect(getAll).toHaveBeenLastCalledWith(
        expect.objectContaining({ searchQuery: 'Uji i Ftohtë' }),
      ),
    );
  });

  it('shows pagination only when there is more than one page', async () => {
    getAll.mockResolvedValue(
      ok({
        properties: [makeProperty()],
        pagination: { totalProducts: 30, totalPages: 3 },
      }) as never,
    );
    renderPage();
    expect(await screen.findByRole('button', { name: /page 2/i })).toBeInTheDocument();
  });
});
