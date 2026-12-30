import { IconButton, Tooltip } from '@mui/material';
import { Moon, Sun } from 'lucide-react';
import { useLanguage, useThemeMode } from '@/hooks';

/** Compact theme toggle for header utilities and mobile menu. */
export function ThemeSwitcher({ invert = false }: { invert?: boolean }) {
  const { t } = useLanguage();
  const { isDark, toggleTheme } = useThemeMode();

  return (
    <Tooltip title={t('actions.switchTheme')}>
      <IconButton
        onClick={toggleTheme}
        aria-label={t('actions.switchTheme')}
        size="small"
        color="inherit"
        sx={{
          borderRadius: 0,
          p: 0.5,
          color: invert ? '#F6F2EA' : 'text.primary',
          '&:hover': {
            bgcolor: 'transparent',
            color: 'secondary.main',
          },
          '&:focus-visible': {
            outline: '1px solid',
            outlineColor: 'primary.main',
            outlineOffset: 2,
          },
        }}
      >
        {isDark ? <Sun size={15} strokeWidth={1.5} /> : <Moon size={15} strokeWidth={1.5} />}
      </IconButton>
    </Tooltip>
  );
}
