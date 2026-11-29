import { IconButton, Tooltip } from '@mui/material';
import { Languages } from 'lucide-react';
import { useLanguage } from '@/hooks';

/**
 * Foundation language switcher — no visual nav chrome yet.
 * Ready to embed in future Header.
 */
export function LanguageSwitcher() {
  const { language, toggleLanguage, t, meta } = useLanguage();
  const nextLabel = language === 'fa' ? 'EN' : 'FA';

  return (
    <Tooltip title={`${t('actions.switchLanguage')} (${meta.nativeLabel} → ${nextLabel})`}>
      <IconButton
        onClick={() => {
          void toggleLanguage();
        }}
        aria-label={t('actions.switchLanguage')}
        size="small"
        color="inherit"
      >
        <Languages size={18} strokeWidth={1.5} />
      </IconButton>
    </Tooltip>
  );
}
