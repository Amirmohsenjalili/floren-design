import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Link as MuiLink,
  Stack,
  Typography,
} from '@mui/material';
import { Mail, Phone, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CONTACT_INFO, SOCIAL_LINKS } from '@/constants/navigation';
import { useLanguage } from '@/hooks';

interface ContactInfoDialogProps {
  open: boolean;
  onClose: () => void;
}

/** Desktop contact panel — shown instead of a dead `tel:` tap. */
export function ContactInfoDialog({ open, onClose }: ContactInfoDialogProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  const rowSx = {
    display: 'flex',
    alignItems: 'center',
    gap: 1.5,
    py: 1.5,
    borderBlockEnd: '1px solid',
    borderColor: 'divider',
    textDecoration: 'none',
    color: 'text.primary',
    '&:hover': { color: 'secondary.main' },
  } as const;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      aria-labelledby="contact-info-title"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 0,
            bgcolor: 'background.paper',
            backgroundImage: 'none',
            maxHeight: 'min(92vh, 640px)',
            px: { xs: 0.5, sm: 1 },
            py: 0.5,
          },
        },
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: 1, px: 1 }}>
        <IconButton onClick={onClose} aria-label={t('contactDialog.close')} size="small">
          <X size={18} strokeWidth={1.5} />
        </IconButton>
      </Box>
      <DialogContent sx={{ pt: 0, pb: 3, px: { xs: 2.5, sm: 3.5 }, overflowY: 'auto' }}>
        <Typography
          id="contact-info-title"
          component="h2"
          sx={{
            m: 0,
            mb: 1,
            fontFamily: (theme) => theme.typography.h3.fontFamily,
            fontSize: '1.5rem',
            fontWeight: 400,
            lineHeight: 1.3,
          }}
        >
          {t('contactDialog.title')}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {t('contactDialog.note')}
        </Typography>

        <Stack>
          <MuiLink href={CONTACT_INFO.phoneHref} sx={rowSx}>
            <Phone size={16} strokeWidth={1.5} aria-hidden />
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                {t('contactBody.telephone')}
              </Typography>
              <Typography sx={{ fontSize: '1rem', letterSpacing: isFa ? 0 : '0.02em' }}>
                {t('footer.phone')}
              </Typography>
            </Box>
          </MuiLink>

          <MuiLink href={`mailto:${CONTACT_INFO.emailAtelier}`} sx={rowSx}>
            <Mail size={16} strokeWidth={1.5} aria-hidden />
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                {t('footer.enquiries')}
              </Typography>
              <Typography sx={{ fontSize: '1rem' }}>{t('footer.emailAtelier')}</Typography>
            </Box>
          </MuiLink>

          <MuiLink
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ ...rowSx, borderBlockEnd: 'none' }}
          >
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                {t('footer.follow')}
              </Typography>
              <Typography sx={{ fontSize: '1rem' }}>{t('footer.instagram')}</Typography>
            </Box>
          </MuiLink>
        </Stack>

        <Button
          component="a"
          href={CONTACT_INFO.phoneHref}
          variant="contained"
          fullWidth
          sx={{ mt: 3, minHeight: 48 }}
        >
          {t('contactDialog.callNow')}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
