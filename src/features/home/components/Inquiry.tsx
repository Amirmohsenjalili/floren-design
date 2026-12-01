import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Box, ButtonBase, Typography } from '@mui/material';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/hooks';
import { homeMedia } from '../data/homeMedia';
import { SectionLabel } from './SectionLabel';

interface InquiryFormState {
  name: string;
  email: string;
  date: string;
  location: string;
  story: string;
}

const initialState: InquiryFormState = {
  name: '',
  email: '',
  date: '',
  location: '',
  story: '',
};

export function Inquiry() {
  const { t, i18n } = useTranslation('home');
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const [form, setForm] = useState<InquiryFormState>(initialState);
  const title3 = i18n.exists('inquiry.title3', {
    lng: language,
    ns: 'home',
    fallbackLng: false,
  })
    ? t('inquiry.title3')
    : '';

  const update = (key: keyof InquiryFormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Floren inquiry — ${form.name || 'New request'}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Event date: ${form.date}`,
        `Location: ${form.location}`,
        '',
        form.story,
      ].join('\n'),
    );
    window.location.href = `mailto:amirmohsen.jalili2016@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <Box
      component="section"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.85fr) minmax(0, 1.15fr)' },
        bgcolor: 'background.default',
        minHeight: { md: 1080 },
      }}
    >
      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'relative',
          minHeight: 1080,
          overflow: 'hidden',
        }}
      >
        <Box
          component="img"
          src={homeMedia.inquiry}
          alt={t('inquiry.imageAlt')}
          loading="lazy"
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Box>

      <Box
        sx={{
          px: { xs: 3, md: 8 },
          py: { xs: 8, md: 10 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ mb: 3 }}>
          <SectionLabel number={t('inquiry.number')} label={t('inquiry.label')} />
        </Box>

        <Typography
          component="h2"
          sx={{
            m: 0,
            mb: 3,
            fontFamily: isFa
              ? '"Amiri", "Vazirmatn", serif'
              : '"Cormorant Garamond", "Times New Roman", serif',
            fontWeight: 300,
            fontSize: { xs: '2.5rem', md: '3.875rem' },
            lineHeight: 1.05,
            color: 'text.primary',
          }}
        >
          <Box component="span" sx={{ display: 'block' }}>
            {t('inquiry.title1')}
          </Box>
          <Box component="span" sx={{ display: 'block' }}>
            {t('inquiry.title2')}
          </Box>
          {title3 ? (
            <Box component="span" sx={{ display: 'block' }}>
              {title3}
            </Box>
          ) : null}
        </Typography>

        <Typography
          sx={{
            m: 0,
            mb: 5,
            maxWidth: 430,
            fontFamily: (theme) => theme.typography.fontFamily,
            fontSize: '0.875rem',
            lineHeight: 1.65,
            color: 'text.secondary',
          }}
        >
          {t('inquiry.body')}
        </Typography>

        <Box
          component="form"
          onSubmit={onSubmit}
          noValidate
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: { xs: 3.5, md: 4 },
            maxWidth: 720,
          }}
        >
          <Field
            label={t('inquiry.fields.name')}
            placeholder={t('inquiry.fields.namePlaceholder')}
            value={form.name}
            onChange={update('name')}
            autoComplete="name"
          />
          <Field
            label={t('inquiry.fields.email')}
            placeholder={t('inquiry.fields.emailPlaceholder')}
            value={form.email}
            onChange={update('email')}
            type="email"
            autoComplete="email"
          />
          <Field
            label={t('inquiry.fields.date')}
            placeholder={t('inquiry.fields.datePlaceholder')}
            value={form.date}
            onChange={update('date')}
          />
          <Field
            label={t('inquiry.fields.location')}
            placeholder={t('inquiry.fields.locationPlaceholder')}
            value={form.location}
            onChange={update('location')}
          />
          <Box sx={{ gridColumn: { sm: '1 / span 2' } }}>
            <Field
              label={t('inquiry.fields.story')}
              placeholder={t('inquiry.fields.storyPlaceholder')}
              value={form.story}
              onChange={update('story')}
            />
          </Box>

          <Box
            sx={{
              gridColumn: { sm: '1 / span 2' },
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 3,
              mt: 1,
            }}
          >
            <ButtonBase
              type="submit"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.5,
                px: 4,
                py: 2,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                borderRadius: 0,
                transition: 'background-color 0.2s ease',
                '&:hover': { bgcolor: 'primary.dark' },
                '&:focus-visible': {
                  outline: '1px solid',
                  outlineColor: 'secondary.main',
                  outlineOffset: 3,
                },
              }}
            >
              <Typography
                component="span"
                sx={{
                  fontFamily: (theme) => theme.typography.fontFamily,
                  fontSize: isFa ? '0.6875rem' : '0.625rem',
                  letterSpacing: isFa ? 0 : '0.12em',
                  textTransform: isFa ? 'none' : 'uppercase',
                }}
              >
                {t('inquiry.submit')}
              </Typography>
              <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden />
            </ButtonBase>

            <Typography
              component="a"
              href="mailto:amirmohsen.jalili2016@gmail.com"
              sx={{
                fontFamily: (theme) => theme.typography.fontFamily,
                fontSize: '0.75rem',
                color: 'text.secondary',
                textDecoration: 'none',
                '&:hover': { color: 'secondary.main' },
              }}
            >
              {t('inquiry.altContact')}
            </Typography>
          </Box>
        </Box>

        <Typography
          sx={{
            m: 0,
            mt: 4,
            fontFamily: (theme) => theme.typography.fontFamily,
            fontSize: '0.53125rem',
            letterSpacing: isFa ? 0 : '0.1em',
            textTransform: isFa ? 'none' : 'uppercase',
            color: 'text.secondary',
          }}
        >
          {t('inquiry.note')}
        </Typography>
        <Typography
          sx={{
            m: 0,
            mt: 3,
            fontFamily: isFa
              ? '"Amiri", "Vazirmatn", serif'
              : '"Cormorant Garamond", "Times New Roman", serif',
            fontSize: '1.625rem',
            color: 'primary.light',
          }}
        >
          {t('inquiry.signoff')}
        </Typography>
      </Box>
    </Box>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  autoComplete,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
}) {
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
      }}
    >
      <Typography
        component="label"
        sx={{
          fontFamily: (theme) => theme.typography.fontFamily,
          fontSize: '0.53125rem',
          letterSpacing: isFa ? 0 : '0.12em',
          textTransform: isFa ? 'none' : 'uppercase',
          color: 'text.secondary',
        }}
      >
        {label}
        <Box
          component="input"
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
          sx={{
            display: 'block',
            width: '100%',
            mt: 1.5,
            mb: 0,
            border: 'none',
            outline: 'none',
            bgcolor: 'transparent',
            fontFamily: (theme) => theme.typography.fontFamily,
            fontSize: '0.9375rem',
            lineHeight: 1.4,
            color: 'text.primary',
          }}
        />
      </Typography>
      <Box aria-hidden sx={{ height: 1, bgcolor: 'divider' }} />
    </Box>
  );
}
