import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { useDocumentMeta } from '@/hooks';

interface PageWrapperProps {
  children: ReactNode;
  title?: string;
  description?: string;
  /** Route path for canonical, e.g. `/about` */
  path?: string;
  image?: string;
  noIndex?: boolean;
  ariaLabel?: string;
}

/** Page shell: SEO meta + semantic main landmark. */
export function PageWrapper({
  children,
  title,
  description,
  path = '/',
  image,
  noIndex,
  ariaLabel,
}: PageWrapperProps) {
  useDocumentMeta({
    ...(title !== undefined ? { title } : {}),
    ...(description !== undefined ? { description } : {}),
    path,
    ...(image !== undefined ? { image } : {}),
    ...(noIndex !== undefined ? { noIndex } : {}),
  });

  return (
    <Box
      component="main"
      id="main-content"
      tabIndex={-1}
      aria-label={ariaLabel}
      sx={{
        flex: 1,
        width: '100%',
        minWidth: 0,
      }}
    >
      {children}
    </Box>
  );
}
