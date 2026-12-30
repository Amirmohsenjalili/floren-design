import { Box, type BoxProps } from '@mui/material';

interface DividerProps extends BoxProps {
  tone?: 'default' | 'inverse';
}

export function Divider({ tone = 'default', sx, ...props }: DividerProps) {
  return (
    <Box
      component="hr"
      aria-hidden
      {...props}
      sx={[
        {
          border: 0,
          margin: 0,
          height: '1px',
          width: '100%',
          bgcolor: tone === 'inverse' ? 'rgba(246, 242, 234, 0.14)' : 'divider',
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    />
  );
}
