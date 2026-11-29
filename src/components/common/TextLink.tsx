import { Link as MuiLink, type SxProps, type Theme } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import type { ReactNode } from 'react';

interface BaseProps {
  children: ReactNode;
  sx?: SxProps<Theme>;
  className?: string;
  onClick?: () => void;
}

interface InternalProps extends BaseProps {
  to: string;
  href?: never;
}

interface ExternalProps extends BaseProps {
  href: string;
  to?: never;
}

export type TextLinkProps = InternalProps | ExternalProps;

export function TextLink(props: TextLinkProps) {
  const shared = {
    underline: 'none' as const,
    sx: props.sx,
    className: props.className,
    onClick: props.onClick,
    children: props.children,
  };

  if ('to' in props && props.to) {
    return <MuiLink component={RouterLink} to={props.to} {...shared} />;
  }

  return (
    <MuiLink
      href={props.href}
      rel="noopener noreferrer"
      target="_blank"
      {...shared}
    />
  );
}
