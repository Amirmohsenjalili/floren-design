import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { useDocumentMeta } from '@/hooks';

interface PageWrapperProps {
  children: ReactNode;
  title?: string;
  description?: string;
  /** Optional landmark label for accessibility */
  ariaLabel?: string;
}

/**
 * Page shell: applies SEO meta and provides a semantic main landmark.
 */
export function PageWrapper({ children, title, description, ariaLabel }: PageWrapperProps) {
  useDocumentMeta({
    ...(title !== undefined ? { title } : {}),
    ...(description !== undefined ? { description } : {}),
  });

  return (
    <Box
      component="main"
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
