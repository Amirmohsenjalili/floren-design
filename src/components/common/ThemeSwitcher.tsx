import { IconButton, Tooltip } from '@mui/material';
import { Moon, Sun } from 'lucide-react';
import { useLanguage, useThemeMode } from '@/hooks';

/**
 * Foundation theme switcher — no visual chrome yet.
 * Ready to embed in future Header.
 */
export function ThemeSwitcher() {
  const { t } = useLanguage();
  const { isDark, toggleTheme } = useThemeMode();

  return (
    <Tooltip title={t('actions.switchTheme')}>
      <IconButton onClick={toggleTheme} aria-label={t('actions.switchTheme')} size="small" color="inherit">
        {isDark ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
      </IconButton>
    </Tooltip>
  );
}
