import type { ReactNode } from 'react';
import { Box, Button, Link as MuiLink, Stack, Typography } from '@mui/material';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import { Container, Divider, ImageFrame } from '@/components/common';
import { CONTACT_INFO, FOOTER_FOLLOW, SOCIAL_LINKS } from '@/constants/navigation';
import { useLanguage } from '@/hooks';

function FieldLabel({ children }: { children: string }) {
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Typography
      component="span"
      sx={{
        display: 'block',
        m: 0,
        mb: 1.5,
        fontFamily: 'inherit',
        fontSize: isFa ? '0.5625rem' : '0.53125rem',
        letterSpacing: isFa ? 0 : '0.15em',
        textTransform: isFa ? 'none' : 'uppercase',
        color: 'text.secondary',
        lineHeight: 1.4,
      }}
    >
      {children}
    </Typography>
  );
}

function UnderlineField({
  id,
  label,
  placeholder,
  multiline = false,
}: {
  id: string;
  label: string;
  placeholder: string;
  multiline?: boolean;
}) {
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box component="label" htmlFor={id} sx={{ display: 'block', width: '100%' }}>
      <FieldLabel>{label}</FieldLabel>
      <Box
        component={multiline ? 'textarea' : 'input'}
        id={id}
        name={id}
        placeholder={placeholder}
        {...(multiline ? { rows: 3 } : {})}
        sx={{
          display: 'block',
          width: '100%',
          m: 0,
          p: 0,
          pb: 1.5,
          border: 'none',
          borderBottom: '1px solid',
          borderColor: 'divider',
          borderRadius: 0,
          bgcolor: 'transparent',
          fontFamily: 'inherit',
          fontSize: { xs: '0.875rem', md: '0.9375rem' },
          lineHeight: 1.5,
          color: 'text.primary',
          resize: 'none',
          outline: 'none',
          textAlign: isFa ? 'right' : 'left',
          '&:focus': {
            borderColor: 'text.primary',
          },
        }}
      />
    </Box>
  );
}

function DetailBlock({ label, lines }: { label: string; lines: ReactNode[] }) {
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Stack spacing={0.75}>
      <FieldLabel>{label}</FieldLabel>
      {lines.map((line, i) => (
        <Typography
          key={i}
          component="div"
          sx={{
            m: 0,
            fontFamily: 'inherit',
            fontSize: { xs: '0.8125rem', md: '0.84375rem' },
            lineHeight: 1.55,
            color: 'text.primary',
            letterSpacing: isFa ? 0 : '0.01em',
          }}
        >
          {line}
        </Typography>
      ))}
    </Stack>
  );
}

/**
 * Pencil Contact Body — details + inquiry form. UI only; submit stays disabled.
 */
export function ContactBody() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowLeft : ArrowRight;

  const linkSx = {
    display: 'block',
    fontFamily: 'inherit',
    fontSize: { xs: '0.8125rem', md: '0.84375rem' },
    lineHeight: 1.55,
    color: 'text.primary',
    textDecoration: 'none',
    transition: 'color 160ms ease',
    '&:hover': { color: 'primary.light' },
  };

  return (
    <Box
      component="section"
      aria-label={t('contactBody.formLabel')}
      sx={{ bgcolor: 'background.default', pb: { xs: 8, md: 12 } }}
    >
      <Container>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 7, md: 10 }}
          alignItems="flex-start"
        >
          <Stack
            spacing={{ xs: 3.5, md: 4 }}
            sx={{
              flex: 1,
              width: '100%',
              maxWidth: { md: 600 },
              order: { xs: 2, md: 1 },
            }}
          >
            <DetailBlock
              label={t('footer.atelier')}
              lines={[t('footer.addressLine1'), t('footer.addressLine2')]}
            />

            <DetailBlock
              label={t('footer.enquiries')}
              lines={[
                <MuiLink key="a" href={`mailto:${CONTACT_INFO.emailAtelier}`} sx={linkSx}>
                  {t('footer.emailAtelier')}
                </MuiLink>,
                <MuiLink key="p" href={`mailto:${CONTACT_INFO.emailPress}`} sx={linkSx}>
                  {t('footer.emailPress')}
                </MuiLink>,
              ]}
            />

            <DetailBlock
              label={t('contactBody.telephone')}
              lines={[
                <MuiLink key="tel" href={CONTACT_INFO.phoneHref} sx={linkSx}>
                  {t('footer.phone')}
                </MuiLink>,
              ]}
            />

            <DetailBlock
              label={t('contactBody.hours')}
              lines={[t('contactBody.hoursLine1'), t('contactBody.hoursLine2')]}
            />

            <Divider />

            <Stack spacing={1.5}>
              <FieldLabel>{t('footer.follow')}</FieldLabel>
              <Stack direction="row" spacing={3.75} flexWrap="wrap" useFlexGap>
                {FOOTER_FOLLOW.map((item) => {
                  const label = t(item.labelKey);
                  const sx = { ...linkSx, fontSize: { xs: '0.75rem', md: '0.78125rem' } };
                  if (item.path) {
                    return (
                      <Typography key={item.labelKey} component={RouterLink} to={item.path} sx={sx}>
                        {label}
                      </Typography>
                    );
                  }
                  return (
                    <Typography
                      key={item.labelKey}
                      component={MuiLink}
                      href={item.href ?? SOCIAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={sx}
                    >
                      {label}
                    </Typography>
                  );
                })}
              </Stack>
            </Stack>

            <ImageFrame
              src="/contact-atelier.png"
              alt={t('contactBody.imageAlt')}
              ratio={1.3636}
              sx={{ mt: { xs: 1, md: 2 } }}
            />
          </Stack>

          <Box sx={{ flex: 1, width: '100%', order: { xs: 1, md: 2 } }}>
            <FieldLabel>{t('contactBody.formLabel')}</FieldLabel>
            <Divider sx={{ mt: 0.5, mb: { xs: 3.5, md: 4.5 } }} />

            <Box component="form" noValidate onSubmit={(e) => e.preventDefault()}>
              <Stack spacing={{ xs: 3.5, md: 4 }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3.5}>
                  <Box sx={{ flex: 1 }}>
                    <UnderlineField
                      id="name"
                      label={t('contactBody.fields.name')}
                      placeholder={t('contactBody.placeholders.name')}
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <UnderlineField
                      id="email"
                      label={t('contactBody.fields.email')}
                      placeholder={t('contactBody.placeholders.email')}
                    />
                  </Box>
                </Stack>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3.5}>
                  <Box sx={{ flex: 1 }}>
                    <UnderlineField
                      id="date"
                      label={t('contactBody.fields.date')}
                      placeholder={t('contactBody.placeholders.date')}
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <UnderlineField
                      id="location"
                      label={t('contactBody.fields.location')}
                      placeholder={t('contactBody.placeholders.location')}
                    />
                  </Box>
                </Stack>

                <UnderlineField
                  id="occasion"
                  label={t('contactBody.fields.occasion')}
                  placeholder={t('contactBody.placeholders.occasion')}
                />

                <UnderlineField
                  id="story"
                  label={t('contactBody.fields.story')}
                  placeholder={t('contactBody.placeholders.story')}
                  multiline
                />

                <Stack
                  direction="row"
                  flexWrap="wrap"
                  useFlexGap
                  spacing={{ xs: 2, md: 3 }}
                  alignItems="center"
                  sx={{ pt: { xs: 1, md: 2 } }}
                >
                  <Button
                    type="submit"
                    disabled
                    endIcon={<Arrow size={15} strokeWidth={1.5} aria-hidden />}
                    sx={{
                      px: 3.5,
                      py: 1.75,
                      minHeight: 56,
                      borderRadius: 0,
                      bgcolor: 'primary.main',
                      color: 'primary.contrastText',
                      fontFamily: 'inherit',
                      fontSize: isFa ? '0.6875rem' : '0.625rem',
                      letterSpacing: isFa ? 0 : '0.175em',
                      textTransform: isFa ? 'none' : 'uppercase',
                      '&.Mui-disabled': {
                        bgcolor: 'primary.main',
                        color: 'primary.contrastText',
                        opacity: 0.45,
                      },
                    }}
                  >
                    {t('contactBody.submit')}
                  </Button>

                  <Typography
                    sx={{
                      m: 0,
                      fontFamily: 'inherit',
                      fontSize: { xs: '0.6875rem', md: '0.75rem' },
                      color: 'text.secondary',
                    }}
                  >
                    {t('contactBody.submitNote')}
                  </Typography>
                </Stack>
              </Stack>
            </Box>

            <Typography
              sx={{
                m: 0,
                mt: { xs: 5, md: 7 },
                fontFamily: (theme) => theme.typography.h1.fontFamily,
                fontSize: { xs: '1.375rem', md: '1.625rem' },
                fontStyle: 'italic',
                fontWeight: 400,
                color: 'text.secondary',
              }}
            >
              {t('contactBody.signoff')}
            </Typography>

            <Box
              component="img"
              src="/floren-logo-lockup.png"
              alt={t('brand.name')}
              sx={{
                display: 'block',
                mt: { xs: 3, md: 4 },
                width: { xs: 220, md: 300 },
                height: 'auto',
                aspectRatio: '1.5',
                objectFit: 'contain',
                objectPosition: isFa ? 'right center' : 'left center',
              }}
            />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
