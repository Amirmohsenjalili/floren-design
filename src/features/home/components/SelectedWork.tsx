import { Box, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/common';
import { ROUTES, portfolioDetailPath } from '@/constants/routes';
import { useLanguage } from '@/hooks';
import { homeProjects } from '../data/homeMedia';
import { ArrowLink } from './ArrowLink';

type ProjectId = '01' | '02' | '03' | '04';

export function SelectedWork() {
  const { t } = useTranslation('home');
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box component="section" sx={{ bgcolor: 'background.default', py: { xs: 7, md: 13 } }}>
      <Container>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: 2,
            mb: 2.5,
          }}
        >
          <Typography
            sx={{
              m: 0,
              fontFamily: (theme) => theme.typography.fontFamily,
              fontSize: { xs: '0.5625rem', md: '0.625rem' },
              letterSpacing: isFa ? 0 : '0.14em',
              textTransform: isFa ? 'none' : 'uppercase',
              color: 'text.secondary',
            }}
          >
            {t('work.label')}
          </Typography>
          <Typography
            sx={{
              m: 0,
              fontFamily: (theme) => theme.typography.fontFamily,
              fontSize: { xs: '0.5rem', md: '0.59375rem' },
              letterSpacing: isFa ? 0 : '0.1em',
              color: 'text.secondary',
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
              {t('work.indexRange')}
            </Box>
            <Box component="span" sx={{ display: { xs: 'inline', md: 'none' } }}>
              {t('work.indexRangeMobile')}
            </Box>
          </Typography>
        </Box>
        <Box sx={{ height: 1, bgcolor: 'divider', mb: { xs: 4, md: 8 } }} />

        <Box sx={{ display: { xs: 'flex', md: 'none' }, flexDirection: 'column', gap: 5 }}>
          {homeProjects.slice(0, 3).map((project) => (
            <ProjectBlock
              key={project.id}
              id={project.id}
              image={project.image}
              slug={project.slug}
              mobile
            />
          ))}
          <ArrowLink to={ROUTES.portfolio}>{t('work.allProjectsMobile')}</ArrowLink>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'block' }, position: 'relative' }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 4,
              mb: 10,
              alignItems: 'start',
            }}
          >
            <ProjectBlock id="01" image={homeProjects[0].image} slug={homeProjects[0].slug} />
            <Box sx={{ pt: 12 }}>
              <ProjectBlock id="02" image={homeProjects[1].image} slug={homeProjects[1].slug} />
            </Box>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '0.85fr 1.15fr',
              gap: 5,
              mb: 10,
              alignItems: 'start',
            }}
          >
            <Box sx={{ pt: 4 }}>
              <ProjectCopy id="03" withDescription withLink />
            </Box>
            <Box
              component="img"
              src={homeProjects[2].image}
              alt={t('work.items.03.title')}
              loading="lazy"
              sx={{
                width: '100%',
                aspectRatio: homeProjects[2].aspect,
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '0.85fr 1.15fr',
              gap: 5,
              mb: 8,
              alignItems: 'start',
            }}
          >
            <Box sx={{ pt: 4 }}>
              <ProjectCopy id="04" withDescription withLink />
            </Box>
            <Box
              component="img"
              src={homeProjects[3].image}
              alt={t('work.items.04.title')}
              loading="lazy"
              sx={{
                width: '100%',
                aspectRatio: homeProjects[3].aspect,
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </Box>

          <Box sx={{ height: 1, bgcolor: 'divider', mb: 3.5 }} />
          <ArrowLink to={ROUTES.portfolio}>{t('work.allProjects')}</ArrowLink>
        </Box>
      </Container>
    </Box>
  );
}

function ProjectBlock({
  id,
  image,
  slug,
  mobile = false,
}: {
  id: ProjectId;
  image: string;
  slug: string;
  mobile?: boolean;
}) {
  const { t } = useTranslation('home');

  return (
    <Box>
      <Box
        component="img"
        src={image}
        alt={t(`work.items.${id}.title`)}
        loading="lazy"
        sx={{
          width: mobile && id === '02' ? '88%' : '100%',
          aspectRatio: mobile
            ? id === '01'
              ? '342 / 400'
              : id === '02'
                ? '300 / 330'
                : '342 / 380'
            : id === '01'
              ? '620 / 800'
              : '544 / 680',
          objectFit: 'cover',
          display: 'block',
          mb: 2.5,
        }}
      />
      <ProjectCopy
        id={id}
        mobile={mobile}
        {...(mobile ? { linkTo: portfolioDetailPath(slug) } : {})}
      />
    </Box>
  );
}

function ProjectCopy({
  id,
  withDescription = false,
  withLink = false,
  mobile = false,
  linkTo,
}: {
  id: ProjectId;
  withDescription?: boolean;
  withLink?: boolean;
  mobile?: boolean;
  linkTo?: string;
}) {
  const { t } = useTranslation('home');
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const project = homeProjects.find((item) => item.id === id);
  const description =
    id === '03' || id === '04' ? t(`work.items.${id}.description`) : null;

  return (
    <Box>
      <Typography
        sx={{
          m: 0,
          mb: 1,
          fontFamily: (theme) => theme.typography.fontFamily,
          fontSize: '0.5625rem',
          color: 'secondary.main',
          letterSpacing: isFa ? 0 : '0.08em',
        }}
      >
        {t(`work.items.${id}.index`)}
      </Typography>
      {linkTo ? (
        <Typography
          component={RouterLink}
          to={linkTo}
          sx={{
            m: 0,
            mb: 1,
            textDecoration: 'none',
            fontFamily: isFa
              ? '"Amiri", "Vazirmatn", serif'
              : '"Cormorant Garamond", "Times New Roman", serif',
            fontWeight: 300,
            fontSize: '1.5rem',
            lineHeight: 1.15,
            color: 'text.primary',
            display: 'block',
          }}
        >
          {t(`work.items.${id}.title`)}
        </Typography>
      ) : (
        <Typography
          component="h3"
          sx={{
            m: 0,
            mb: 1,
            fontFamily: isFa
              ? '"Amiri", "Vazirmatn", serif'
              : '"Cormorant Garamond", "Times New Roman", serif',
            fontWeight: 300,
            fontSize: { xs: '1.5rem', md: '2.25rem' },
            lineHeight: 1.15,
            color: 'text.primary',
          }}
        >
          {t(`work.items.${id}.title`)}
        </Typography>
      )}
      {withDescription && description ? (
        <Typography
          sx={{
            m: 0,
            mb: 2,
            maxWidth: 400,
            fontFamily: (theme) => theme.typography.fontFamily,
            fontSize: '0.875rem',
            lineHeight: 1.65,
            color: 'text.secondary',
          }}
        >
          {description}
        </Typography>
      ) : null}
      <Typography
        sx={{
          m: 0,
          mb: withLink ? 2 : 0,
          fontFamily: (theme) => theme.typography.fontFamily,
          fontSize: '0.5625rem',
          letterSpacing: isFa ? 0 : '0.1em',
          textTransform: isFa ? 'none' : 'uppercase',
          color: 'text.secondary',
        }}
      >
        {mobile ? t(`work.items.${id}.metaMobile`) : t(`work.items.${id}.meta`)}
      </Typography>
      {withLink && project ? (
        <ArrowLink to={portfolioDetailPath(project.slug)}>{t('work.viewProject')}</ArrowLink>
      ) : null}
    </Box>
  );
}
