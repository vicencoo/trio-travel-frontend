import { describe, expect, it } from 'vitest';
import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { matchPath, Route, Routes, useLocation } from 'react-router-dom';
import { renderWithProviders } from '@/test/render';
import { SERVICE_PAGES } from '@/constants/services';
import { ZOI_UNITS, ZOI_VILLA_PATH, getZoiUnit } from '@/constants/zoiVilla';
import { Header } from '@/layout/header/Header';
import { Footer } from '@/layout/footer/Footer';
import { Services, ServicePage } from '@/pages/public/services';
import { ZoiVilla } from '@/pages/public/zoiVilla/ZoiVilla';
import { ViewZoiUnit } from '@/pages/public/zoiVilla/ViewZoiUnit';
import { Contact } from '@/pages/public/contact/Contact';
import { Faq } from '@/pages/public/faq/Faq';
import { NotFound } from '@/pages/public/notFound/NotFound';

// The public routes from AppRoutes.tsx
const STATIC_ROUTES = [
  '/',
  '/paketa-turistike',
  '/destinacionet',
  '/bileta-avioni',
  '/pronat',
  '/contact',
  '/pyetje-te-shpeshta',
  ZOI_VILLA_PATH,
  '/paketa-turistike-turqi',
  '/paketa-turistike-krishtlindje',
  '/paketa-turistike-festat-e-nentorit',
  '/sherbime',
  ...SERVICE_PAGES.map((s) => s.path),
];

const isRealRoute = (href: string) => {
  const path = href.split(/[?#]/)[0];
  if (STATIC_ROUTES.includes(path)) return true;
  if (matchPath('/pronat/:slug', path) || matchPath('/paketa-turistike/:slug', path))
    return true;
  const zoi = matchPath(`${ZOI_VILLA_PATH}/:slug`, path);
  return !!zoi && !!getZoiUnit(zoi.params.slug);
};

const internalLinks = (root: HTMLElement) =>
  [...root.querySelectorAll('a[href]')]
    .map((a) => a.getAttribute('href')!)
    .filter((href) => href.startsWith('/'));

const expectAllLinksValid = (root: HTMLElement) => {
  const broken = internalLinks(root).filter((href) => !isRealRoute(href));
  expect(broken).toEqual([]);
};

describe('every internal link points to a real page', () => {
  it.each([
    ['header', <Header />],
    ['footer', <Footer />],
    ['services hub', <Services />],
    ['Zoi Villa', <ZoiVilla />],
    ['contact', <Contact />],
    ['FAQ', <Faq />],
    ['404', <NotFound />],
  ])('%s', (_, ui) => {
    const { container } = renderWithProviders(ui);
    expect(internalLinks(container).length).toBeGreaterThan(0);
    expectAllLinksValid(container);
  });

  it.each(SERVICE_PAGES.map((s) => [s.path, s] as const))('service page %s', (_, service) => {
    const { container } = renderWithProviders(<ServicePage service={service} />);
    expectAllLinksValid(container);
  });
});

describe('service pages', () => {
  it.each(SERVICE_PAGES.map((s) => [s.path, s] as const))(
    '%s has one h1, breadcrumbs, its FAQ and contact links',
    (_, service) => {
      renderWithProviders(<ServicePage service={service} />);
      const h1s = screen.getAllByRole('heading', { level: 1 });
      expect(h1s).toHaveLength(1);
      expect(h1s[0]).toHaveTextContent(service.heading);
      const crumbs = screen.getByRole('navigation', { name: /breadcrumb|rruga|navigim/i });
      expect(within(crumbs).getByRole('link', { name: 'Shërbime' })).toHaveAttribute(
        'href',
        '/sherbime',
      );
      expect(screen.getAllByRole('button', { expanded: false }).length).toBeGreaterThanOrEqual(
        service.faqs.length,
      );
      const wa = screen.getAllByRole('link', { name: /WhatsApp/ })[0];
      expect(decodeURIComponent(wa.getAttribute('href')!)).toContain(service.whatsappMessage);
      expect(document.body.textContent).not.toMatch(/Western Union/i);
    },
  );
});

describe('Zoi Villa', () => {
  const Probe = () => <output data-testid='q'>{useLocation().search}</output>;

  it('filters apartments by stair through the URL', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <ZoiVilla />
        <Probe />
      </>,
      ZOI_VILLA_PATH,
    );
    const all = screen.getAllByRole('link').filter((a) =>
      a.getAttribute('href')?.startsWith(`${ZOI_VILLA_PATH}/`),
    );
    expect(all).toHaveLength(ZOI_UNITS.length);

    await user.click(screen.getByRole('button', { name: /Shkalla 2/ }));
    expect(screen.getByTestId('q')).toHaveTextContent('shkalla=2');
    const filtered = screen.getAllByRole('link').filter((a) =>
      a.getAttribute('href')?.startsWith(`${ZOI_VILLA_PATH}/`),
    );
    expect(filtered).toHaveLength(ZOI_UNITS.filter((u) => u.stair === 2).length);
  });

  it('renders every apartment page', () => {
    for (const unit of ZOI_UNITS) {
      const { unmount } = renderWithProviders(
        <Routes>
          <Route path={`${ZOI_VILLA_PATH}/:slug`} element={<ViewZoiUnit />} />
        </Routes>,
        `${ZOI_VILLA_PATH}/${unit.slug}`,
      );
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(`Nr. ${unit.number}`);
      unmount();
    }
  });
});

describe('Header', () => {
  it('opens the mobile menu, locks page scroll and unlocks it after navigating', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Header />, '/');
    const toggle = screen.getByRole('button', { name: 'Hap menunë' });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(document.body.style.overflow).toBe('hidden');

    const mobileNav = screen.getAllByRole('navigation', { name: 'Navigimi kryesor' }).at(-1)!;
    await user.click(within(mobileNav).getAllByRole('link', { name: /bileta avioni/i })[0]);
    expect(screen.getByRole('button', { name: 'Hap menunë' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(document.body.style.overflow).toBe('');
  });

  it('marks the current section as active on its detail pages', () => {
    renderWithProviders(<Header />, '/pronat/vile-ne-vlore-4');
    const desktopNav = screen.getAllByRole('navigation', { name: 'Navigimi kryesor' })[0];
    const current = within(desktopNav)
      .getAllByRole('link')
      .find((a) => a.getAttribute('aria-current') === 'page');
    expect(current).toHaveAttribute('href', '/pronat');
  });

  it('closes an open mega menu with Escape', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Header />, '/');
    const trigger = screen
      .getAllByRole('link')
      .concat(screen.getAllByRole('button'))
      .find((el) => el.getAttribute('aria-expanded') === 'false' && /pronat/i.test(el.textContent ?? ''));
    expect(trigger).toBeDefined();
    await user.hover(trigger!);
    await act(() => new Promise((r) => setTimeout(r, 300)));
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('static pages', () => {
  it.each([
    ['contact', <Contact />, 'Na Kontaktoni'],
    ['FAQ', <Faq />, 'Pyetjet më të Shpeshta'],
    ['404', <NotFound />, 'Faqja nuk u gjet'],
    ['services hub', <Services />, 'Të gjitha shërbimet në një vend, në Vlorë'],
  ])('%s has exactly one h1', (_, ui, title) => {
    renderWithProviders(ui);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(title);
  });

  it('contact page links phone, WhatsApp and email', () => {
    renderWithProviders(<Contact />);
    expect(screen.getByRole('link', { name: /\+355 69 690 0916/ })).toHaveAttribute(
      'href',
      'tel:+355696900916',
    );
    expect(screen.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
      'href',
      'https://wa.me/355696900916',
    );
    expect(screen.getByRole('link', { name: /@gmail\.com/ }).getAttribute('href')).toMatch(
      /^mailto:/,
    );
  });
});
