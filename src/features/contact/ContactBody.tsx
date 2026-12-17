import type { ReactNode } from 'react';
import { Box, Link as MuiLink, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import { Container, Divider, ImageFrame } from '@/components/common';
import { InquiryForm } from '@/components/Form/InquiryForm';
import { FieldLabel } from '@/components/Form/FormLabel';
import { CONTACT_INFO, FOOTER_FOLLOW, SOCIAL_LINKS } from '@/constants/navigation';
import { useLanguage } from '@/hooks';

function DetailBlock({
  label,
  lines,
  isFa,
}: {
  label: string;
  lines: ReactNode[];
  isFa: boolean;
}) {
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

/** Pencil Contact Body — details + inquiry form. UI only; submit stays disabled. */
export function ContactBody() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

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
          sx={{ alignItems: 'flex-start' }}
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
              lines={[t('footer.addressLine2')]}
              isFa={isFa}
            />

            <DetailBlock
              label={t('footer.enquiries')}
              isFa={isFa}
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
              isFa={isFa}
              lines={[
                <MuiLink key="tel" href={CONTACT_INFO.phoneHref} sx={linkSx}>
                  {t('footer.phone')}
                </MuiLink>,
              ]}
            />

            <DetailBlock
              label={t('contactBody.hours')}
              isFa={isFa}
              lines={[t('contactBody.hoursLine1'), t('contactBody.hoursLine2')]}
            />

            <Divider />

            <Stack spacing={1.5}>
              <FieldLabel>{t('footer.follow')}</FieldLabel>
              <Stack direction="row" spacing={3.75} sx={{ flexWrap: 'wrap' }} useFlexGap>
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
              src="/contact-atelier.webp"
              alt={t('contactBody.imageAlt')}
              ratio={1.3636}
              sx={{ mt: { xs: 1, md: 2 } }}
            />
          </Stack>

          <Box sx={{ flex: 1, width: '100%', order: { xs: 1, md: 2 } }}>
            <InquiryForm
              footer={
                <Box
                  component="img"
                  src="/floren-logo-lockup.webp"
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
              }
            />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
