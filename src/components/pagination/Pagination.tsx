import MuiPagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import type { PaginationProps } from './types';

const PUBLIC_SX = {
  '& .MuiPaginationItem-root': {
    fontFamily: 'Manrope, sans-serif',
    fontWeight: 600,
    color: '#17130f',
    minWidth: 40,
    height: 40,
    borderRadius: '999px',
  },
  '& .MuiPaginationItem-root:hover': {
    backgroundColor: '#f0ebe3',
  },
  '& .Mui-selected, & .Mui-selected:hover': {
    backgroundColor: '#17130f !important',
    color: '#ffffff !important',
  },
};

const ADMIN_SX = {
  '& .MuiPaginationItem-root': {
    color: '#0f172a !important',
  },
  '& .Mui-selected': {
    backgroundColor: '#334155 !important',
    color: '#ffffff !important',
    '&:hover': {
      backgroundColor: '#334155 !important',
    },
  },
  '.dark & .MuiPaginationItem-root': {
    color: '#cbd5e1 !important',
  },
  '.dark & .Mui-selected': {
    backgroundColor: '#cbd5e1 !important',
    color: '#0f172a !important',
  },
};

export const Pagination = ({
  pages,
  page,
  onChange,
  variant = 'admin',
}: PaginationProps) => {
  if (variant === 'public' && pages <= 1) return null;

  return (
    <Stack spacing={2}>
      <MuiPagination
        count={pages}
        page={page}
        siblingCount={0}
        onChange={onChange}
        sx={variant === 'public' ? PUBLIC_SX : ADMIN_SX}
      />
    </Stack>
  );
};
