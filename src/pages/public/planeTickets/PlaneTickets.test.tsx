import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/test/render';
import { makeTicket, ok } from '@/test/fixtures/data';
import { ticketServices } from '@/services/ticketServices';
import { PlaneTickets } from './PlaneTickets';

vi.mock('@/services/ticketServices', () => ({
  ticketServices: { getAll: vi.fn() },
}));
const getAll = vi.mocked(ticketServices.getAll);

const tickets = (n: number) =>
  Array.from({ length: n }, (_, i) => makeTicket({ id: i + 1, to: `Qyteti ${i + 1}` }));

describe('Plane tickets page', () => {
  beforeEach(() => {
    getAll.mockResolvedValue(ok({ tickets: tickets(6), totalTickets: 10 }) as never);
  });

  it('renders the offers with a WhatsApp link each', async () => {
    renderWithProviders(<PlaneTickets />);
    expect(await screen.findByText('Qyteti 1')).toBeInTheDocument();
    const links = screen.getAllByRole('link', { name: /Kontakto agjencinë/ });
    expect(links).toHaveLength(6);
    expect(links[0].getAttribute('href')).toMatch(/^https:\/\/wa\.me\/355696900916/);
  });

  it('loads more tickets', async () => {
    const user = userEvent.setup();
    renderWithProviders(<PlaneTickets />);
    await user.click(await screen.findByRole('button', { name: /Shiko më shumë bileta/ }));
    await waitFor(() =>
      expect(getAll).toHaveBeenLastCalledWith(expect.objectContaining({ limit: 12 })),
    );
  });

  it('hides "load more" when every ticket is shown', async () => {
    getAll.mockResolvedValue(ok({ tickets: tickets(2), totalTickets: 2 }) as never);
    renderWithProviders(<PlaneTickets />);
    await screen.findByText('Qyteti 1');
    expect(screen.queryByRole('button', { name: /Shiko më shumë/ })).not.toBeInTheDocument();
  });

  it('never prints a stray 0 when there is no total', async () => {
    getAll.mockResolvedValue(ok({ tickets: tickets(2), totalTickets: 0 }) as never);
    const { container } = renderWithProviders(<PlaneTickets />);
    await screen.findByText('Qyteti 1');
    const strayZero = [...container.querySelectorAll('div')].some(
      (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent === '0'),
    );
    expect(strayZero).toBe(false);
  });

  it('shows the empty state for an unexpected response', async () => {
    getAll.mockResolvedValue(ok('<!doctype html>') as never);
    renderWithProviders(<PlaneTickets />);
    expect(await screen.findByText('Nuk u gjet asnjë biletë')).toBeInTheDocument();
  });

  it('searches in lower case, as before', async () => {
    const user = userEvent.setup();
    renderWithProviders(<PlaneTickets />);
    await user.type(await screen.findByRole('searchbox'), 'PARIS{Enter}');
    await waitFor(() =>
      expect(getAll).toHaveBeenLastCalledWith(
        expect.objectContaining({ searchQuery: 'paris' }),
      ),
    );
  });
});
