import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/render';
import { makePackage, ok } from '@/test/fixtures/data';
import { packageServices } from '@/services/packageServices';
import { Packages } from './Packages';
import { TurkeyPackages } from '../turkeyPackages';
import { ChristmasPackages } from '../christmasPackages';
import { NovemberPackages } from '../novemberPackages';

vi.mock('@/services/packageServices', () => {
  const fn = vi.fn();
  // Every seasonal page goes through one of these, whatever its name
  return {
    packageServices: new Proxy({} as Record<string, unknown>, {
      get: () => fn,
    }),
  };
});
// Any getter returns the same mock
const anyCall = vi.mocked(
  (packageServices as unknown as { getAll: () => unknown }).getAll,
);

const PAGES = [
  { name: 'all packages', Page: Packages, h1: 'Eksploroni Paketat Tona Turistike' },
  { name: 'Turkey', Page: TurkeyPackages, h1: 'Paketa Turistike në Turqi' },
  { name: 'Christmas', Page: ChristmasPackages, h1: /Krishtlindje/ },
  { name: 'November', Page: NovemberPackages, h1: /Nëntorit|Nentorit/ },
];

describe.each(PAGES)('$name listing', ({ Page, h1 }) => {
  beforeEach(() => {
    anyCall.mockResolvedValue(
      ok({
        packages: [makePackage({ id: 1, title: 'Udhëtim në Maltë' })],
        pagination: { totalPackages: 1, totalPages: 1 },
      }) as never,
    );
  });

  it('renders its heading and the packages', async () => {
    renderWithProviders(<Page />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(h1);
    expect(await screen.findByText('Udhëtim në Maltë')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Udhëtim në Maltë/ })).toHaveAttribute(
      'href',
      '/paketa-turistike/udhetim-ne-malte-1',
    );
  });

  it('shows the empty state for an unexpected response', async () => {
    anyCall.mockResolvedValue(ok('<!doctype html>') as never);
    renderWithProviders(<Page />);
    expect(await screen.findByText(/Nuk u gjetën paketa/)).toBeInTheDocument();
  });

  it('shows the empty state when the request fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    anyCall.mockRejectedValue(new Error('Network Error'));
    renderWithProviders(<Page />);
    expect(await screen.findByText(/Nuk u gjetën paketa/)).toBeInTheDocument();
  });
});
