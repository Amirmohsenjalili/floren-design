import { Button, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Container, PageWrapper } from '@/components/common';
import { ROUTES } from '@/constants/routes';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <PageWrapper
      title={t('seo.notFound.title')}
      description={t('seo.notFound.description')}
      path="/"
      noIndex
      ariaLabel={t('scaffold.notFound')}
    >
      <Container>
        <Stack
          spacing={3}
          sx={{
            py: { xs: 10, md: 16 },
            maxWidth: 520,
          }}
        >
          <Typography variant="overline" color="secondary">
            404
          </Typography>
          <Typography variant="h2" component="h1">
            {t('scaffold.notFound')}
          </Typography>
          <Typography variant="body1" color="textSecondary">
            {t('scaffold.notFoundHint')}
          </Typography>
          <Button
            component={RouterLink}
            to={ROUTES.home}
            variant="contained"
            color="primary"
            sx={{ alignSelf: 'flex-start' }}
          >
            {t('scaffold.backHome')}
          </Button>
        </Stack>
      </Container>
    </PageWrapper>
  );
}
