import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/test/render';
import { SearchBar } from '@/components/site/SearchBar';
import { ContactBand } from '@/components/site/ContactBand';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { PageHero } from '@/components/site/PageHero';
import { Pagination } from '@/components/pagination';
import { ViewImages } from '@/components/viewImages/ViewImages';
import { PropertyCard } from '@/components/propertyCard';
import { ContactForm } from '@/pages/public/contact/ContactForm';
import { FAQ } from '@/pages/public/home/FAQ';
import { FAQ_INFO } from '@/constants/faq';
import { makeProperty } from '@/test/fixtures/data';
import { DEFAULT_CONTACT } from '@/defaults/contact';

describe('SearchBar', () => {
  it('runs the search once for a click and once for Enter', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    const onChange = vi.fn();
    render(
      <SearchBar placeholder='Kërko' buttonText='Kërko' onChange={onChange} onSearch={onSearch} />,
    );
    await user.type(screen.getByRole('searchbox'), 'Vlorë');
    expect(onChange).toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: /Kërko/ }));
    expect(onSearch).toHaveBeenCalledTimes(1);
    await user.type(screen.getByRole('searchbox'), '{Enter}');
    expect(onSearch).toHaveBeenCalledTimes(2);
  });

  it('labels the field for screen readers', () => {
    render(<SearchBar placeholder='Kërko pronë' buttonText='Go' onChange={vi.fn()} onSearch={vi.fn()} />);
    expect(screen.getByRole('searchbox', { name: 'Kërko pronë' })).toBeInTheDocument();
  });
});

describe('PageHero', () => {
  it('uses the lowercase fetchpriority attribute that React 18 accepts', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { container } = renderWithProviders(<PageHero title='Titulli' image='/a.webp' />);
    expect(container.querySelector('img')).toHaveAttribute('fetchpriority', 'high');
    expect(error).not.toHaveBeenCalledWith(
      expect.stringContaining('fetchPriority'),
      expect.anything(),
      expect.anything(),
    );
  });
});

describe('ContactBand', () => {
  it('encodes the WhatsApp message and links the phone', () => {
    renderWithProviders(
      <ContactBand title='T' text='x' whatsappMessage={'Përshëndetje!\nDua info & çmim'} />,
    );
    const wa = screen.getByRole('link', { name: /WhatsApp/ });
    const href = wa.getAttribute('href') ?? '';
    expect(href).toMatch(/^https:\/\/wa\.me\/355696900916\?text=/);
    expect(decodeURIComponent(href.split('text=')[1])).toBe('Përshëndetje!\nDua info & çmim');
    expect(screen.getByRole('link', { name: /\+355 69 690 0916/ })).toHaveAttribute(
      'href',
      'tel:+355696900916',
    );
  });
});

describe('Breadcrumbs', () => {
  it('links every crumb but the current page', () => {
    renderWithProviders(
      <Breadcrumbs items={[{ label: 'Kryefaqja', to: '/' }, { label: 'Pronat' }]} />,
    );
    expect(screen.getByRole('link', { name: 'Kryefaqja' })).toHaveAttribute('href', '/');
    expect(screen.getByText('Pronat')).toHaveAttribute('aria-current', 'page');
  });
});

describe('Pagination (public)', () => {
  it('hides itself when there is a single page', () => {
    const { container } = render(
      <Pagination variant='public' page={1} pages={1} onChange={vi.fn()} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('reports the chosen page', async () => {
    const onChange = vi.fn();
    render(<Pagination variant='public' page={1} pages={3} onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: /page 2/i }));
    expect(onChange).toHaveBeenCalledWith(expect.anything(), 2);
  });
});

describe('FAQ accordion', () => {
  it('opens and closes an answer', async () => {
    const user = userEvent.setup();
    renderWithProviders(<FAQ />);
    const first = screen.getAllByRole('button')[0];
    expect(first).toHaveAttribute('aria-expanded', 'false');
    await user.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    await user.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens the answer named in the URL hash', async () => {
    const target = FAQ_INFO[2];
    renderWithProviders(<FAQ />, `/pyetje-te-shpeshta#${target.slug}`);
    const button = screen.getByRole('button', { name: new RegExp(target.question.slice(0, 20)) });
    await waitFor(() => expect(button).toHaveAttribute('aria-expanded', 'true'));
  });
});

describe('ContactForm', () => {
  it('sends the form once and keeps every field wired', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();
    const handleChangeContact = vi.fn();
    render(
      <ContactForm
        contact={{ name: 'Ana', email: 'ana@example.com', phoneNumber: 691234567, message: 'Përshëndetje' }}
        handleChangeContact={handleChangeContact}
        handleSubmit={handleSubmit}
        isLoading={false}
      />,
    );
    await user.type(screen.getByLabelText(/Emri dhe Mbiemri/), 'x');
    expect(handleChangeContact).toHaveBeenLastCalledWith('name', 'Anax');
    await user.type(screen.getByLabelText(/Numri i Telefonit/), '1');
    expect(handleChangeContact).toHaveBeenLastCalledWith('phoneNumber', '6912345671');
    await user.click(screen.getByRole('button', { name: /Dërgo mesazhin/ }));
    expect(handleSubmit).toHaveBeenCalledTimes(1);
  });

  it('does not send an empty form', async () => {
    const handleSubmit = vi.fn();
    render(
      <ContactForm
        contact={DEFAULT_CONTACT}
        handleChangeContact={vi.fn()}
        handleSubmit={handleSubmit}
        isLoading={false}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /Dërgo mesazhin/ }));
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('blocks a second send while one is in progress', () => {
    render(
      <ContactForm contact={DEFAULT_CONTACT} handleChangeContact={vi.fn()} handleSubmit={vi.fn()} isLoading />,
    );
    expect(screen.getByRole('button', { name: /Duke dërguar/ })).toBeDisabled();
  });
});

describe('ViewImages gallery', () => {
  it('hides the arrows and thumbnails for a single photo', () => {
    render(<ViewImages images={['/a.webp']} title='Prona' />);
    expect(screen.queryByRole('button', { name: 'Imazhi tjetër' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Imazhi i mëparshëm' })).not.toBeInTheDocument();
  });

  it('renders nothing broken for no photos', () => {
    expect(() => render(<ViewImages images={[]} title='Prona' />)).not.toThrow();
  });

  it('moves between photos and wraps around', async () => {
    const user = userEvent.setup();
    render(<ViewImages images={['/a.webp', '/b.webp', '/c.webp']} title='Prona' />);
    const counter = () => screen.getByText(/\d\s*\/\s*3/).textContent?.replace(/\s/g, '');
    expect(counter()).toBe('1/3');
    await user.click(screen.getByRole('button', { name: 'Imazhi tjetër' }));
    expect(counter()).toBe('2/3');
    await user.click(screen.getByRole('button', { name: 'Imazhi i mëparshëm' }));
    await user.click(screen.getByRole('button', { name: 'Imazhi i mëparshëm' }));
    expect(counter()).toBe('3/3');
  });
});

describe('PropertyCard', () => {
  it('links to the property and shows its facts', () => {
    renderWithProviders(<PropertyCard property={makeProperty()} index={0} />);
    const link = screen.getAllByRole('link')[0];
    expect(link.getAttribute('href')).toMatch(/^\/pronat\/apartament-2-1-ne-vlore-1|^\/pronat\/.+-1$/);
    expect(screen.getByText('Në Shitje')).toBeInTheDocument();
    expect(screen.getByText(/2 dhoma/)).toBeInTheDocument();
  });

  it('marks sold and rented properties', () => {
    renderWithProviders(<PropertyCard property={makeProperty({ availability: 'sold' })} index={0} />);
    expect(screen.getByText(/shitur/i)).toBeInTheDocument();
  });

  it('skips empty facts instead of printing 0 or null', () => {
    const { container } = renderWithProviders(
      <PropertyCard property={makeProperty({ bedrooms: 0, toilets: null, space: null })} index={0} />,
    );
    expect(within(container).queryByText(/dhoma/)).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/null|undefined|NaN/);
  });
});
