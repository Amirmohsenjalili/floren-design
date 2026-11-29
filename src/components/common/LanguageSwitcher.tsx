import { Box, ButtonBase, Typography } from '@mui/material';
import { useLanguage } from '@/hooks';

interface LanguageSwitcherProps {
  invert?: boolean;
}

/**
 * Pencil language control: EN / FA (active language emphasized).
 */
export function LanguageSwitcher({ invert = false }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();

  const muted = invert ? 'rgba(246, 242, 234, 0.4)' : 'text.secondary';
  const active = invert ? 'common.white' : 'text.primary';
  const divider = invert ? 'rgba(246, 242, 234, 0.4)' : 'rgba(44, 51, 37, 0.4)';

  return (
    <Box
      role="group"
      aria-label={t('actions.switchLanguage')}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.875,
      }}
    >
      <ButtonBase
        onClick={() => {
          void setLanguage('en');
        }}
        aria-pressed={language === 'en'}
        aria-label="English"
        sx={{
          minWidth: 0,
          p: 0.25,
          borderRadius: 0,
          color: language === 'en' ? active : muted,
          '&:focus-visible': {
            outline: '1px solid',
            outlineColor: 'primary.main',
            outlineOffset: 2,
          },
        }}
      >
        <Typography
          component="span"
          sx={{
            fontFamily: (theme) => theme.typography.fontFamily,
            fontSize: '0.65625rem',
            letterSpacing: '0.08em',
            lineHeight: 1.2,
          }}
        >
          EN
        </Typography>
      </ButtonBase>
      <Typography
        component="span"
        aria-hidden
        sx={{
          fontFamily: (theme) => theme.typography.fontFamily,
          fontSize: '0.65625rem',
          color: divider,
          lineHeight: 1.2,
        }}
      >
        /
      </Typography>
      <ButtonBase
        onClick={() => {
          void setLanguage('fa');
        }}
        aria-pressed={language === 'fa'}
        aria-label="فارسی"
        sx={{
          minWidth: 0,
          p: 0.25,
          borderRadius: 0,
          color: language === 'fa' ? active : muted,
          '&:focus-visible': {
            outline: '1px solid',
            outlineColor: 'primary.main',
            outlineOffset: 2,
          },
        }}
      >
        <Typography
          component="span"
          sx={{
            fontFamily:
              language === 'fa'
                ? '"Vazirmatn", Tahoma, sans-serif'
                : (theme) => theme.typography.fontFamily,
            fontSize: language === 'fa' ? '0.6875rem' : '0.65625rem',
            letterSpacing: language === 'fa' ? 0 : '0.08em',
            lineHeight: 1.2,
          }}
        >
          {language === 'fa' ? 'فا' : 'FA'}
        </Typography>
      </ButtonBase>
    </Box>
  );
}
