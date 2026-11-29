import { Stack, Typography, type TypographyProps } from '@mui/material';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'start' | 'center';
  titleComponent?: TypographyProps['component'];
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'start',
  titleComponent = 'h2',
}: SectionHeadingProps) {
  return (
    <Stack
      spacing={1.5}
      sx={{
        textAlign: align,
        alignItems: align === 'center' ? 'center' : 'flex-start',
        maxWidth: align === 'center' ? 720 : undefined,
      }}
    >
      {eyebrow ? (
        <Typography
          variant="overline"
          color="textSecondary"
          sx={{ letterSpacing: (theme) => (theme.direction === 'rtl' ? '0.04em' : '0.16em') }}
        >
          {eyebrow}
        </Typography>
      ) : null}
      <Typography variant="h2" component={titleComponent}>
        {title}
      </Typography>
      {description ? (
        <Typography variant="body1" color="textSecondary">
          {description}
        </Typography>
      ) : null}
    </Stack>
  );
}
