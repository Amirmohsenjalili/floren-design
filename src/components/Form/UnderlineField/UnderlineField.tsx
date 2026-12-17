import { Box } from '@mui/material';
import { useLanguage } from '@/hooks';
import { FieldLabel } from '../FormLabel';

export function UnderlineField({
  id,
  name,
  label,
  placeholder,
  multiline = false,
  required = false,
  type = 'text',
  disabled = false,
}: {
  id: string;
  /** Form field name for FormData (defaults to `id`). */
  name?: string;
  label: string;
  placeholder: string;
  multiline?: boolean;
  required?: boolean;
  type?: string;
  disabled?: boolean;
}) {
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box component="label" htmlFor={id} sx={{ display: 'block', width: '100%' }}>
      <FieldLabel>{label}</FieldLabel>
      <Box
        component={multiline ? 'textarea' : 'input'}
        id={id}
        name={name ?? id}
        type={multiline ? undefined : type}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        {...(multiline ? { rows: 3 } : {})}
        sx={{
          display: 'block',
          width: '100%',
          m: 0,
          p: 0,
          pb: 1.5,
          border: 'none',
          borderBottom: '1px solid',
          borderColor: 'divider',
          borderRadius: 0,
          bgcolor: 'transparent',
          fontFamily: 'inherit',
          fontSize: { xs: '0.875rem', md: '0.9375rem' },
          lineHeight: 1.5,
          color: 'text.primary',
          resize: 'none',
          outline: 'none',
          textAlign: isFa ? 'right' : 'left',
          '&:focus': {
            borderColor: 'text.primary',
          },
          '&:disabled': {
            opacity: 0.55,
            cursor: 'not-allowed',
          },
        }}
      />
    </Box>
  );
}
