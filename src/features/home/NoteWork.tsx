import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/common';

export function NoteWork() {
  const { t } = useTranslation();

  return (
    <Box component="section" aria-labelledby="home-note-heading">
    <Container>
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
        <Box sx={{ width: 40, height: 2, bgcolor: 'secondary.main' }} />
        <Typography component="span" variant="caption" color="text.secondary" sx={{ fontWeight: 100 }}>
          {t('home.noteWork.label')}
        </Typography>
      </Stack>
      <Stack
        direction="row"
        sx={{ justifyContent: 'space-between', alignItems: 'center', my: 4 }}
      >
        <Typography id="home-note-heading" component="h2" variant="h2" sx={{ fontStyle: 'italic' }}>
          {t('home.noteWork.title')}
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ width: 40, height: 2, bgcolor: 'divider' }} />
          <Typography variant="body1">{t('home.noteWork.description')}</Typography>
        </Box>
      </Stack>
    </Container>
    </Box>
  );
}
