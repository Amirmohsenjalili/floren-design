import { useState } from 'react';
import { Box, type BoxProps } from '@mui/material';
import { responsiveWebp } from '@/utils/images';

type SmartImageProps = Omit<BoxProps, 'component'> & {
  src: string;
  alt: string;
  priority?: boolean;
  responsive?: boolean;
  sizes?: string;
  objectFit?: 'cover' | 'contain';
};

/**
 * Drop-in img with responsive WebP + lazy fade-in for raw layout images
 * (Hero / SelectedWork / Process / etc.).
 */
export function SmartImage({
  src,
  alt,
  priority = false,
  responsive = true,
  sizes,
  objectFit = 'cover',
  sx,
  ...props
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const img =
    responsive && src.endsWith('.webp')
      ? responsiveWebp(src, { preferSmall: !priority })
      : { src, srcSet: undefined, sizes: undefined };

  return (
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
      {...props}
      sx={[
        {
          display: 'block',
          objectFit,
          opacity: loaded || priority ? 1 : 0,
          transition: 'opacity 420ms ease, transform 560ms ease',
          bgcolor: 'action.hover',
          contentVisibility: priority ? 'visible' : 'auto',
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    />
  );
}
