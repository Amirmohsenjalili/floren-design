import { Box, type BoxProps } from '@mui/material';
import { layout } from '@/app/theme/layout';

export type ContainerProps = BoxProps;

/**
 * Site content container — 80px gutters on desktop, 24px on mobile (Pencil).
 */
export function Container({ sx, ...props }: ContainerProps) {
  return (
    <Box
      {...props}
      sx={[
        {
          width: '100%',
          maxWidth: layout.pageMaxWidth,
          marginInline: 'auto',
          paddingInline: {
            xs: `${layout.gutter.xs}px`,
            sm: `${layout.gutter.sm}px`,
            md: `${layout.gutter.md}px`,
            lg: `${layout.gutter.lg}px`,
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    />
  );
}
