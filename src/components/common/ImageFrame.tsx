import { useState } from 'react';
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

/** Aspect-ratio frame with lazy fade-in — no backend required. */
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
  const [loaded, setLoaded] = useState(false);
  const img =
    responsive && src.endsWith('.webp')
      ? responsiveWebp(src, { preferSmall: !priority })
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
          contentVisibility: priority ? 'visible' : 'auto',
          '& img': {
            transition: 'opacity 420ms ease, transform 560ms ease',
          },
          '&:hover img': {
            transform: 'scale(1.045)',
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
        fetchPriority={priority ? 'high' : 'low'}
        onLoad={() => setLoaded(true)}
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit,
          display: 'block',
          opacity: loaded || priority ? 1 : 0,
          transition: 'opacity 420ms ease, transform 560ms ease',
          willChange: 'opacity, transform',
        }}
      />
    </Box>
  );
}
