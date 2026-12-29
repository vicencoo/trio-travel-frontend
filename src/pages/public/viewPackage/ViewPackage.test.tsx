import { describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { renderWithProviders } from '@/test/render';
import { makePackage, ok } from '@/test/fixtures/data';
import { packageServices } from '@/services/packageServices';
import { createSlug } from '@/utils/createSlug';
import type { TouristPackage } from '@/types/types';
import { ViewPackage } from './ViewPackage';

vi.mock('@/services/packageServices', () => ({
  packageServices: { getOne: vi.fn() },
}));
const getOne = vi.mocked(packageServices.getOne);

const openPage = (pkg: TouristPackage) => {
  const path = `/paketa-turistike/${createSlug(pkg.title, pkg.id)}`;
  window.history.pushState({}, '', path);
  getOne.mockResolvedValue(ok(pkg) as never);
  return renderWithProviders(
    <Routes>
      <Route path='/paketa-turistike/:slug' element={<ViewPackage />} />
    </Routes>,
    path,
  );
};

describe('Package detail page', () => {
  it('shows the package facts and price', async () => {
    openPage(makePackage());
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Udhëtim në Maltë' }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('4 ditë / 3 netë').length).toBeGreaterThan(0);
    expect(screen.getByText(/351/)).toBeInTheDocument();
  });

  it('keeps both WhatsApp messages: reserve and ask for help', async () => {
    openPage(makePackage());
    const reserve = await screen.findByRole('link', { name: 'Rezervo tani' });
    const help = screen.getByRole('link', { name: /Na kontaktoni/ });
    expect(decodeURIComponent(reserve.getAttribute('href') ?? '')).toMatch(
      /Jam i interesuar të rezervoj/,
    );
    expect(decodeURIComponent(help.getAttribute('href') ?? '')).toMatch(
      /Jam i interesuar për paketën/,
    );
  });

  it('still renders a package with no photos or meal plan', async () => {
    openPage(makePackage({ package_images: [], meal_included: '', accomodation: '' }));
    expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
  });
});

// The header menu links from one detail page straight to another
describe('Switching from one paketa-turistike page to another', () => {
  it('waits for the new one instead of redirecting back to the old one', async () => {
    const first = makePackage({ id: 1, title: 'E para' });
    const second = makePackage({ id: 2, title: 'E dyta' });
    const path = (item: typeof first) =>
      `/paketa-turistike/${createSlug(item.title, item.id)}`;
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
            <Route path='/paketa-turistike/:slug' element={<ViewPackage />} />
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
      <Route path='/paketa-turistike/:slug' element={<ViewPackage />} />
    </Routes>,
    '/paketa-turistike/dicka-5',
  );
  expect(await screen.findByText('Faqja nuk u gjet')).toBeInTheDocument();
});
