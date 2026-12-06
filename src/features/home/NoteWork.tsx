import { Box, Container, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

export function NoteWork() {
  const { t } = useTranslation();
  return (
    <Container>
      <Stack direction={'row'} spacing={2} sx={{ alignItems: 'center' }}>
        <Box sx={{ width: 40, height: 2, backgroundColor: 'secondary.main' }} />
        <Typography
          component="span"
          variant="caption"
          color="textSecondary"
          sx={{ fontWeight: 100 }}
        >
          {t('home.noteWork.label')}
        </Typography>
      </Stack>
      <Stack
        direction={'row'}
        sx={{ justifyContent: 'space-between', alignItems: 'center', my: 4 }}
      >
        <Typography variant="h2" sx={{ fontStyle: 'italic' }}>
          {t('home.noteWork.title')}
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ width: 40, height: 2, backgroundColor: 'divider' }} />
          <Typography variant="body1">{t('home.noteWork.description')}</Typography>
        </Box>
      </Stack>
    </Container>
  );
}
