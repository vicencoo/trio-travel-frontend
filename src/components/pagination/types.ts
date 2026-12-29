import type { ChangeEvent } from 'react';

export type PaginationProps = {
  pages: number;
  page: number;
  onChange: (event: ChangeEvent<unknown>, page: number) => void;
  // 'public' uses the website's brand style; the admin keeps its own
  variant?: 'admin' | 'public';
};
