import { Box, type BoxProps } from '@mui/material';
import { responsiveWebp } from '@/utils/images';

interface ImageFrameProps extends Omit<BoxProps, 'component'> {
  src: string;
  alt: string;
  ratio?: `${number}/${number}` | number;
  objectFit?: 'cover' | 'contain';
  priority?: boolean;
  /** Use generated -800/-1200 WebP variants when available. */
  responsive?: boolean;
  sizes?: string;
}

/** Aspect-ratio frame with responsive WebP and native lazy loading. */
export function ImageFrame({
  src,
  alt,
  ratio = '4/5',
  objectFit = 'cover',
  priority = false,
  responsive = true,
  sizes,
  sx,
  ...props
}: ImageFrameProps) {
  const img =
    responsive && src.endsWith('.webp')
      ? responsiveWebp(src)
      : { src, srcSet: undefined, sizes: undefined };

  return (
    <Box
      {...props}
      sx={[
        {
          position: 'relative',
          overflow: 'hidden',
          width: '100%',
          aspectRatio:
            typeof ratio === 'number'
              ? String(ratio)
              : (() => {
                  const [w, h] = ratio.split('/').map(Number);
                  return w && h ? String(w / h) : '1';
                })(),
          bgcolor: 'action.hover',
          '&:hover img': {
            transform: 'scale(1.04)',
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Box
        component="img"
        src={img.src}
        srcSet={img.srcSet}
        sizes={sizes ?? img.sizes}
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
          transform: 'scale(1)',
          transition: 'transform 560ms ease',
        }}
      />
    </Box>
  );
}
