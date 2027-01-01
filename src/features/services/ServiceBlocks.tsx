import { useEffect, useRef } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container, ImageFrame } from '@/components/common';
import { useLanguage } from '@/hooks';

const ITEMS = ['01', '02', '03', '04', '05', '06'] as const;
const INCLUDE_KEYS = ['0', '1', '2', '3'] as const;
const SPACE_KEYS = ['entrance', 'aisle', 'stage', 'tables', 'details', 'backdrop'] as const;

export function ServiceBlocks() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const jumpRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const nav = jumpRef.current;
    const first = nav?.querySelector('a');
    if (!nav || !first) {
      return;
    }
    const navBox = nav.getBoundingClientRect();
    const linkBox = first.getBoundingClientRect();
    nav.scrollLeft += isFa ? linkBox.right - navBox.right : linkBox.left - navBox.left;
  }, [isFa]);

  return (
    <Box
      component="section"
      aria-label={t('pageHeader.services.label')}
      sx={{ bgcolor: 'background.default', pt: { xs: 5, md: 8 }, pb: { xs: 2, md: 4 } }}
    >
      <Container>
        <Box sx={{ mb: { xs: 3.5, md: 5 } }}>
          <Typography variant="caption" color="secondary" sx={{ display: 'block', mb: 1.5 }}>
            {t('services.spacesLabel')}
          </Typography>
          <Box
            component="ul"
            sx={{
              m: 0,
              p: 0,
              listStyle: 'none',
              display: 'flex',
              flexWrap: 'wrap',
              gap: 1,
            }}
          >
            {SPACE_KEYS.map((space) => (
              <Typography
                key={space}
                component="li"
                sx={{
                  m: 0,
                  px: 1.5,
                  py: 0.85,
                  border: '1px solid',
                  borderColor: 'divider',
                  fontSize: '0.875rem',
                  lineHeight: 1.4,
                  color: 'text.primary',
                }}
              >
                {t(`portfolio.spaces.${space}`)}
              </Typography>
            ))}
          </Box>
        </Box>

        <Box
          component="nav"
          ref={jumpRef}
          aria-label={t('services.jumpLabel')}
          sx={{
            position: 'sticky',
            top: { xs: 72, md: 88 },
            zIndex: 2,
            display: 'flex',
            gap: 1,
            overflowX: 'auto',
            py: 1.25,
            mb: { xs: 2, md: 3 },
            bgcolor: 'background.default',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {ITEMS.map((id) => (
            <Box
              key={id}
              component="a"
              href={`#service-${id}`}
              sx={{
                flex: '0 0 auto',
                px: 1.75,
                py: 1,
                minHeight: 40,
                display: 'inline-flex',
                alignItems: 'center',
                border: '1px solid',
                borderColor: 'divider',
                color: 'text.primary',
                textDecoration: 'none',
                fontSize: '0.875rem',
                whiteSpace: 'nowrap',
                '&:hover': { borderColor: 'primary.main', color: 'primary.main' },
                '&:focus-visible': {
                  outline: '1px solid',
                  outlineColor: 'primary.main',
                  outlineOffset: 3,
                },
              }}
            >
              {t(`services.items.${id}.title`)}
            </Box>
          ))}
        </Box>

        {ITEMS.map((id, index) => {
          const imageFirst = index % 2 === 0;

          return (
            <Box
              component="article"
              key={id}
              id={`service-${id}`}
              sx={{
                scrollMarginTop: { xs: 148, md: 168 },
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.05fr) minmax(0, 0.95fr)' },
                columnGap: { md: 8 },
                rowGap: { xs: 3, md: 0 },
                alignItems: 'center',
                py: { xs: 4.5, md: 6 },
                borderTop: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Box sx={{ order: { xs: 1, md: imageFirst ? 1 : 2 } }}>
                <ImageFrame src={`/service-blocks/${id}.webp`} alt={t(`services.items.${id}.title`)} ratio={540 / 380} />
              </Box>

              <Box sx={{ order: { xs: 2, md: imageFirst ? 2 : 1 } }}>
                <Typography variant="caption" color="secondary" sx={{ display: 'block', mb: 1 }}>
                  {t(`services.items.${id}.index`)}
                </Typography>
                <Typography
                  component="h2"
                  sx={{
                    m: 0,
                    mb: { xs: 1.5, md: 2 },
                    fontFamily: (theme) => theme.typography.h1.fontFamily,
                    fontWeight: isFa ? 500 : 400,
                    fontSize: { xs: isFa ? '1.75rem' : '1.85rem', md: isFa ? '2.25rem' : '2.5rem' },
                    lineHeight: 1.2,
                    color: 'text.primary',
                  }}
                >
                  {t(`services.items.${id}.title`)}
                </Typography>
                <Typography
                  sx={{
                    m: 0,
                    mb: { xs: 3, md: 3.5 },
                    maxWidth: 520,
                    fontSize: { xs: '1rem', md: '1.0625rem' },
                    lineHeight: isFa ? 1.95 : 1.8,
                    color: 'text.secondary',
                  }}
                >
                  {t(`services.items.${id}.body`)}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
                  {t('services.includesLabel')}
                </Typography>
                <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {INCLUDE_KEYS.map((key) => (
                    <Typography
                      key={key}
                      component="li"
                      sx={{
                        m: 0,
                        px: 1.5,
                        py: 0.85,
                        border: '1px solid',
                        borderColor: 'divider',
                        fontSize: '0.875rem',
                        lineHeight: 1.4,
                        color: 'text.primary',
                      }}
                    >
                      {t(`services.items.${id}.includes.${key}`)}
                    </Typography>
                  ))}
                </Box>
              </Box>
            </Box>
          );
        })}
      </Container>
    </Box>
  );
}
