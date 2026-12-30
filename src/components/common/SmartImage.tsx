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
 * Drop-in img with responsive WebP. Priority images stay eager for LCP;
 * everything else waits until it is near the viewport.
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
  const img =
    responsive && src.endsWith('.webp')
      ? responsiveWebp(src)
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
      fetchPriority={priority ? 'high' : 'auto'}
      {...props}
      sx={[
        {
          display: 'block',
          objectFit,
          bgcolor: 'action.hover',
          transform: 'scale(1)',
          transition: 'transform 560ms ease',
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    />
  );
}
