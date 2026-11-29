import { Container as MuiContainer, type ContainerProps } from '@mui/material';

/**
 * Site-wide content container with brand-aware default max width.
 */
export function Container({ maxWidth = 'xl', ...props }: ContainerProps) {
  return <MuiContainer maxWidth={maxWidth} {...props} />;
}
