import { FAQ_INFO } from '@/constants/faq';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const HEADER_OFFSET = 80;

type FAQProps = {
  items?: typeof FAQ_INFO;
};

export const FAQ = ({ items = FAQ_INFO }: FAQProps) => {
  const { hash } = useLocation();
  const [openQuestions, setOpenQuestions] = useState<number[]>([]);

  // A link like /pyetje-te-shpeshta#moneygram opens and scrolls to that
  // question. Runs after ScrollToTop has reset the page.
  useEffect(() => {
    const target = items.find((faq) => `#${faq.slug}` === hash);
    if (!target) return;

    const timeout = setTimeout(() => {
      setOpenQuestions((prev) =>
        prev.includes(target.id) ? prev : [...prev, target.id],
      );

      const el = document.getElementById(target.slug);
      if (!el) return;
      const top =
        el.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;
      window.scrollTo({ top, behavior: 'smooth' });
    }, 150);

    return () => clearTimeout(timeout);
  }, [hash, items]);

  const toggleQuestions = (id: number) =>
    setOpenQuestions((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  return (
    <div className='public-reveal flex flex-col divide-y divide-ink/[0.08] border-y border-ink/[0.08]'>
      {items.map((faq, index) => {
        const questionNumber =
          index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;
        const isOpen = openQuestions.includes(faq.id);
        const panelId = `${faq.slug}-answer`;
        return (
          <div id={faq.slug} key={faq.id} className='scroll-mt-28'>
            <h3>
              <button
                type='button'
                onClick={() => toggleQuestions(faq.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className='group flex w-full items-start gap-4 py-6 text-left md:gap-8 md:py-7'
              >
                <span
                  className={`pt-1 font-display text-sm tabular-nums transition-colors duration-300 md:text-base ${
                    isOpen ? 'text-brand' : 'text-ink-400'
                  }`}
                >
                  {questionNumber}
                </span>
                <span
                  className={`flex-1 text-[17px] font-semibold leading-snug transition-colors duration-300 md:text-xl md:font-display md:font-medium ${
                    isOpen ? 'text-ink' : 'text-ink-800 group-hover:text-ink'
                  }`}
                >
                  {faq.question}
                </span>
                <span
                  aria-hidden='true'
                  className={`relative mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                    isOpen
                      ? 'bg-brand text-white'
                      : 'bg-white text-ink ring-1 ring-ink/10 group-hover:ring-ink/30'
                  }`}
                >
                  <span className='absolute h-[1.5px] w-3.5 rounded bg-current' />
                  <span
                    className={`absolute h-3.5 w-[1.5px] rounded bg-current transition-transform duration-300 ${
                      isOpen ? 'scale-y-0' : 'scale-y-100'
                    }`}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role='region'
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                isOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className='overflow-hidden'>
                <p className='max-w-3xl pb-7 pl-10 pr-12 text-[15px] leading-7 text-ink-600 md:pl-[4.5rem]'>
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
