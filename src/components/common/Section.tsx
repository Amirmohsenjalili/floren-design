import { Box, type BoxProps } from '@mui/material';
import { spacing } from '@/app/theme/tokens';

export type SectionProps = BoxProps & {
  /** Disable default vertical section padding */
  disablePadding?: boolean;
};

export function Section({ disablePadding = false, sx, ...props }: SectionProps) {
  return (
    <Box
      component="section"
      {...props}
      sx={[
        {
          width: '100%',
          ...(!disablePadding
            ? {
                py: {
                  xs: `${spacing.section.xs}px`,
                  sm: `${spacing.section.sm}px`,
                  md: `${spacing.section.md}px`,
                },
              }
            : null),
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    />
  );
}
