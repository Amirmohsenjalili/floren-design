import { Box, type BoxProps } from '@mui/material';

interface ImageFrameProps extends Omit<BoxProps, 'component'> {
  src: string;
  alt: string;
  ratio?: `${number}/${number}` | number;
  objectFit?: 'cover' | 'contain';
  priority?: boolean;
}

export function ImageFrame({
  src,
  alt,
  ratio = '4/5',
  objectFit = 'cover',
  priority = false,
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
          // Avoid bare `n/m` strings — stylis/emotion crashes on `/` in values.
          aspectRatio:
            typeof ratio === 'number'
              ? String(ratio)
              : (() => {
                  const [w, h] = ratio.split('/').map(Number);
                  return w && h ? String(w / h) : '1';
                })(),
          bgcolor: 'background.paper',
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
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
