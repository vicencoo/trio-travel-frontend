import { Link } from 'react-router-dom';
import { ArrowRight } from '@/icons';
import type { SectionHeaderProps } from './types';

export const SectionHeader = ({
  title,
  text,
  eyebrow,
  align = 'left',
  action,
  as: Tag = 'h2',
}: SectionHeaderProps) => {
  const centered = align === 'center';

  return (
    <div
      className={`public-reveal flex w-full flex-col gap-5 ${
        centered
          ? 'items-center text-center'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div
        className={`flex flex-col gap-3 ${centered ? 'items-center' : ''} max-w-2xl`}
      >
        {eyebrow && <span className='eyebrow'>{eyebrow}</span>}
        <Tag className='display-md text-balance text-ink first-letter:uppercase'>
          {title}
        </Tag>
        {text && (
          <p className='text-[15px] leading-7 text-ink-500 md:text-base'>
            {text}
          </p>
        )}
      </div>
      {action && (
        <Link to={action.path} className='link-arrow group shrink-0'>
          {action.text}
          <span className='flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-brand'>
            <ArrowRight size={15} />
          </span>
        </Link>
      )}
    </div>
  );
};
