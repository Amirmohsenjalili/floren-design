import type { ReactNode } from 'react';
import { Box, type SxProps, type Theme, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { CONTACT_INFO } from '@/constants/navigation';
import { useContactInfo } from '@/hooks/useContactInfo';

interface PhoneActionProps {
  children: ReactNode;
  sx?: SxProps<Theme>;
}

/**
 * Phone tap: on desktop opens contact info; on mobile starts a call.
 */
export function PhoneAction({ children, sx }: PhoneActionProps) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const { open } = useContactInfo();

  if (isDesktop) {
    return (
      <Box
        component="button"
        type="button"
        onClick={open}
        sx={[
          {
            appearance: 'none',
            border: 0,
            background: 'none',
            p: 0,
            m: 0,
            cursor: 'pointer',
            font: 'inherit',
            color: 'inherit',
            textAlign: 'inherit',
          },
          ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
        ]}
      >
        {children}
      </Box>
    );
  }

  return (
    <Box
      component="a"
      href={CONTACT_INFO.phoneHref}
      sx={[
        { textDecoration: 'none', color: 'inherit' },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </Box>
  );
}
