import { Link } from 'react-router-dom';
import { ArrowRight } from '@/icons';
import type { ViewAllButtonProps } from './types';

export const ViewAllButton = ({
  text,
  path,
  onClick,
  disabled,
}: ViewAllButtonProps) => {
  const className = 'public-reveal btn btn-dark group first-letter:uppercase';
  const content = (
    <>
      <span className='first-letter:uppercase'>{text}</span>
      <ArrowRight
        size={16}
        className='transition-transform duration-300 group-hover:translate-x-1'
      />
    </>
  );

  if (path && !onClick && !disabled) {
    return (
      <Link to={path} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type='button'
      className={className}
      disabled={disabled}
      onClick={onClick}
    >
      {content}
    </button>
  );
};
