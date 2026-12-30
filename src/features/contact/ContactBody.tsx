import type { ReactNode } from 'react';
import { Box, Link as MuiLink, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container, Divider, PhoneAction } from '@/components/common';
import { ContactPrompt } from '@/components/common/ContactPrompt';
import { FieldLabel } from '@/components/Form/FormLabel';
import { CONTACT_INFO, SOCIAL_LINKS } from '@/constants/navigation';

function DetailBlock({ label, lines }: { label: string; lines: ReactNode[] }) {
  return (
    <Stack spacing={0.75}>
      <FieldLabel>{label}</FieldLabel>
      {lines.map((line, i) => (
        <Typography
          key={i}
          component="div"
          sx={{ m: 0, fontSize: '1.0625rem', lineHeight: 1.6, color: 'text.primary' }}
        >
          {line}
        </Typography>
      ))}
    </Stack>
  );
}

export function ContactBody() {
  const { t } = useTranslation();

  const linkSx = {
    display: 'block',
    fontSize: '1.0625rem',
    lineHeight: 1.6,
    color: 'text.primary',
    textDecoration: 'none',
    '&:hover': { color: 'primary.main' },
    '&:focus-visible': {
      outline: '1px solid',
      outlineColor: 'primary.main',
      outlineOffset: 3,
    },
  };

  return (
    <Box
      component="section"
      aria-label={t('contactBody.formLabel')}
      sx={{ bgcolor: 'background.default', py: { xs: 6.5, md: 10 } }}
    >
      <Container>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 6, md: 10 }}
          sx={{ alignItems: 'flex-start' }}
        >
          <Box sx={{ flex: 1, width: '100%', order: { xs: 1, md: 2 } }}>
            <ContactPrompt />
          </Box>

          <Box
            component="address"
            sx={{
              flex: 1,
              width: '100%',
              order: { xs: 2, md: 1 },
              display: 'flex',
              flexDirection: 'column',
              gap: { xs: 3.5, md: 4 },
            }}
          >
            <DetailBlock
              label={t('footer.atelier')}
              lines={[t('brand.name'), t('footer.addressLine2')]}
            />

            <DetailBlock
              label={t('footer.enquiries')}
              lines={[
                <MuiLink key="a" href={`mailto:${CONTACT_INFO.emailAtelier}`} sx={linkSx}>
                  {CONTACT_INFO.emailAtelier}
                </MuiLink>,
                <MuiLink key="p" href={`mailto:${CONTACT_INFO.emailPress}`} sx={linkSx}>
                  {CONTACT_INFO.emailPress}
                </MuiLink>,
              ]}
            />

            <DetailBlock
              label={t('contactBody.telephone')}
              lines={[
                <PhoneAction key="tel" sx={{ ...linkSx, textAlign: 'start' }}>
                  {t('footer.phone')}
                </PhoneAction>,
              ]}
            />

            <DetailBlock
              label={t('contactBody.hours')}
              lines={[t('contactBody.hoursLine1'), t('contactBody.hoursLine2')]}
            />

            <Divider />

            <Stack spacing={1.5}>
              <FieldLabel>{t('footer.follow')}</FieldLabel>
              <MuiLink
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                sx={linkSx}
              >
                {t('footer.instagram')}
              </MuiLink>
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
