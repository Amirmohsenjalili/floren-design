import { Box, type BoxProps } from '@mui/material';

interface ImageFrameProps extends Omit<BoxProps, 'component'> {
  src: string;
  alt: string;
  ratio?: `${number}/${number}` | number;
  objectFit?: 'cover' | 'contain';
}

export function ImageFrame({
  src,
  alt,
  ratio = '4/5',
  objectFit = 'cover',
  sx,
  ...props
}: ImageFrameProps) {
  return (
    <Box
      {...props}
      sx={[
        {
          position: 'relative',
          overflow: 'hidden',
          width: '100%',
          aspectRatio: typeof ratio === 'number' ? String(ratio) : ratio,
          bgcolor: 'background.paper',
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit,
          display: 'block',
        }}
      />
    </Box>
  );
}
