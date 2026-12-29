import type { FormEvent } from 'react';
import type { ContactFormProps } from './types';
import { ArrowRight } from '@/icons';

export const ContactForm = ({
  contact,
  handleChangeContact,
  handleSubmit,
  isLoading,
}: ContactFormProps) => {
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSubmit();
  };

  return (
    <form
      onSubmit={onSubmit}
      className='flex flex-col gap-6 rounded-4xl bg-white p-6 ring-1 ring-ink/[0.07] shadow-soft sm:p-8 md:p-10'
    >
      <div className='flex flex-col gap-2'>
        <span className='eyebrow'>Formulari</span>
        <h2 className='font-display text-3xl font-medium text-ink'>
          Dërgoni një Mesazh
        </h2>
        <p className='text-sm leading-6 text-ink-500'>
          Plotësoni të gjitha fushat dhe dërgoni mesazhin
        </p>
      </div>

      <div className='grid gap-5 sm:grid-cols-2'>
        <label className='flex flex-col gap-2 sm:col-span-2'>
          <span className='field-label'>Emri dhe Mbiemri *</span>
          <input
            className='field'
            placeholder='Emri juaj i plotë'
            autoComplete='name'
            required
            value={contact.name}
            onChange={(e) => handleChangeContact('name', e.target.value)}
          />
        </label>
        <label className='flex flex-col gap-2'>
          <span className='field-label'>Email *</span>
          <input
            className='field'
            placeholder='email@example.com'
            type='email'
            autoComplete='email'
            required
            value={contact.email}
            onChange={(e) => handleChangeContact('email', e.target.value)}
          />
        </label>
        <label className='flex flex-col gap-2'>
          <span className='field-label'>Numri i Telefonit *</span>
          <input
            className='field'
            placeholder='+355 XX XXX XXXX'
            type='tel'
            inputMode='tel'
            autoComplete='tel'
            required
            value={contact.phoneNumber || ''}
            onChange={(e) => handleChangeContact('phoneNumber', e.target.value)}
          />
        </label>
        <label className='flex flex-col gap-2 sm:col-span-2'>
          <span className='field-label'>Mesazhi *</span>
          <textarea
            className='field field-area resize-y'
            placeholder='Shkruani mesazhin që doni ti dërgoni agjencisë'
            rows={5}
            required
            value={contact.message}
            onChange={(e) => handleChangeContact('message', e.target.value)}
          />
        </label>
      </div>

      <button
        type='submit'
        disabled={isLoading}
        className='btn btn-primary group w-full sm:w-max'
      >
        {isLoading ? 'Duke dërguar…' : 'Dërgo mesazhin'}
        {!isLoading && (
          <ArrowRight
            size={16}
            className='transition-transform duration-300 group-hover:translate-x-1'
          />
        )}
      </button>
    </form>
  );
};
