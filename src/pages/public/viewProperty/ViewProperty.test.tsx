import { describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { renderWithProviders } from '@/test/render';
import { makeProperty, ok } from '@/test/fixtures/data';
import { propertyService } from '@/services/propertyServices';
import { createSlug } from '@/utils/createSlug';
import type { Property } from '@/types/types';
import { ViewProperty } from './ViewProperty';

vi.mock('@/services/propertyServices', () => ({
  propertyService: { getOne: vi.fn() },
}));
const getOne = vi.mocked(propertyService.getOne);

// The page compares the slug in window.location with the property's own one
const openPage = (property: Property) => {
  const path = `/pronat/${createSlug(property.title, property.id)}`;
  window.history.pushState({}, '', path);
  getOne.mockResolvedValue(ok(property) as never);
  return renderWithProviders(
    <Routes>
      <Route path='/pronat/:slug' element={<ViewProperty />} />
      <Route path='*' element={<p>redirected</p>} />
    </Routes>,
    path,
  );
};

describe('Property detail page', () => {
  it('shows the title, price, facts and contact options', async () => {
    openPage(makeProperty());
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Apartament 2+1 në Vlorë' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Në Shitje')).toBeInTheDocument();
    expect(screen.getByText(/120\.000/)).toBeInTheDocument();
    expect(screen.getByText('dhomat e gjumit')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Kontakto agjencinë/ })).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/355696900916?text='),
    );
    expect(screen.getByRole('link', { name: /Kthehu Tek Pronat/ })).toHaveAttribute(
      'href',
      '/pronat',
    );
  });

  it('labels a rental with a monthly price', async () => {
    openPage(makeProperty({ listing_type: 'rent' }));
    expect(await screen.findByText('Me Qira')).toBeInTheDocument();
    expect(screen.getByText('Çmimi / muaj')).toBeInTheDocument();
  });

  it('leaves out facts the property does not have', async () => {
    openPage(makeProperty({ bedrooms: null, toilets: 0, build_year: null }));
    await screen.findByRole('heading', { level: 1 });
    expect(screen.queryByText('dhomat e gjumit')).not.toBeInTheDocument();
    expect(screen.queryByText('tualetet')).not.toBeInTheDocument();
    expect(screen.getByText('meter katror')).toBeInTheDocument();
  });

  it('still renders a property with no photos', async () => {
    openPage(makeProperty({ property_images: [] }));
    expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('shows the 404 page when the property does not exist', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    window.history.pushState({}, '', '/pronat/nuk-ekziston-999');
    getOne.mockRejectedValue(new Error('404'));
    renderWithProviders(
      <Routes>
        <Route path='/pronat/:slug' element={<ViewProperty />} />
      </Routes>,
      '/pronat/nuk-ekziston-999',
    );
    expect(await screen.findByText('Faqja nuk u gjet')).toBeInTheDocument();
  });
});

// The header menu links from one detail page straight to another
describe('Switching from one pronat page to another', () => {
  it('waits for the new one instead of redirecting back to the old one', async () => {
    const first = makeProperty({ id: 1, title: 'E para' });
    const second = makeProperty({ id: 2, title: 'E dyta' });
    const path = (item: typeof first) =>
      `/pronat/${createSlug(item.title, item.id)}`;
    let finishSecond = () => {};
    getOne.mockReset();
    getOne.mockImplementation(((id: number) =>
      id === 1
        ? Promise.resolve(ok(first))
        : new Promise((resolve) => {
            finishSecond = () => resolve(ok(second));
          })) as never);

    window.history.pushState({}, '', path(first));
    render(
      <HelmetProvider>
        <BrowserRouter>
          <Link to={path(second)}>menu</Link>
          <Routes>
            <Route path='/pronat/:slug' element={<ViewProperty />} />
          </Routes>
        </BrowserRouter>
      </HelmetProvider>,
    );
    await screen.findByRole('heading', { level: 1, name: 'E para' });

    await userEvent.click(screen.getByRole('link', { name: 'menu' }));
    expect(window.location.pathname).toBe(path(second));
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();

    await act(async () => finishSecond());
    expect(
      await screen.findByRole('heading', { level: 1, name: 'E dyta' }),
    ).toBeInTheDocument();
    expect(window.location.pathname).toBe(path(second));
    expect(getOne).toHaveBeenCalledTimes(2);
  });
});

it('shows the 404 page instead of crashing on an unexpected response', async () => {
  getOne.mockReset();
  getOne.mockResolvedValue(ok('<!doctype html>') as never);
  renderWithProviders(
    <Routes>
      <Route path='/pronat/:slug' element={<ViewProperty />} />
    </Routes>,
    '/pronat/dicka-5',
  );
  expect(await screen.findByText('Faqja nuk u gjet')).toBeInTheDocument();
});
