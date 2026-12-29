import type { DestinationTypes } from '@/types/types';

export type SectionHeaderProps = {
  title: string;
  text?: string;
  eyebrow?: string;
  align?: 'left' | 'center';
  action?: { text: string; path: string };
  as?: 'h1' | 'h2';
};

export type DestinationsProps = {
  destinations: DestinationTypes[];
};
