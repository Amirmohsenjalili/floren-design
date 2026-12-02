/** Scaffolding only — visual about will be implemented from Pencil. */

import { Box, Stack, Typography, Button } from '@mui/material';
import { Container, PageWrapper, Section, SectionHeading } from '@/components/common';

export function AboutPage() {
  return (
    <PageWrapper
      title="درباره ما | Floren Design"
      description="با داستان، فلسفه و رویکرد طراحی Floren Design آشنا شوید."
      ariaLabel="درباره ما"
    >
      {/* Hero */}
      <Section>
        <Container>
          <Stack spacing={4} sx={{ maxWidth: 850, mx: 'auto' }}>
            <Typography variant="overline" color="secondary" textAlign="center">
              ABOUT FLOREN
            </Typography>

            <Typography component="h1" variant="h1" textAlign="center">
              زیبایی در جزئیات شکل می‌گیرد.
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              textAlign="center"
              sx={{ lineHeight: 2.2, maxWidth: 650, mx: 'auto' }}
            >
              Floren Design استودیویی در زمینه طراحی گل و اجرای دکوراسیون رویدادهاست. ما با الهام از
              طبیعت، هنر و زیبایی، برای هر رویداد فضایی متفاوت خلق می‌کنیم.
            </Typography>
          </Stack>
        </Container>
      </Section>

      {/* About */}
      <Section sx={{ bgcolor: 'background.default' }}>
        <Container>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                md: '1fr 1fr',
              },
              gap: { xs: 4, md: 8 },
              alignItems: 'center',
            }}
          >
            <Stack spacing={3}>
              <SectionHeading eyebrow="OUR STORY" title="داستان ما" />

              <Typography color="text.secondary" sx={{ lineHeight: 2.2 }}>
                ما باور داریم گل‌ها فقط عناصر تزئینی نیستند؛ آن‌ها می‌توانند احساسات را منتقل کنند و
                لحظه‌ها را به خاطره تبدیل کنند.
              </Typography>

              <Typography color="text.secondary" sx={{ lineHeight: 2.2 }}>
                در Floren Design هر پروژه با توجه به فضا، سلیقه و هویت رویداد طراحی می‌شود. فعالیت
                مجموعه در تهران و میلان انجام می‌شود.
              </Typography>
            </Stack>

            <Box
              component="img"
              src="/bg-footer-photo.jpg"
              alt="فضای طراحی گل Floren Design"
              sx={{
                width: '100%',
                height: { xs: 300, md: 500 },
                objectFit: 'cover',
              }}
            />
          </Box>
        </Container>
      </Section>

      {/* Philosophy */}
      <Section>
        <Container>
          <Stack spacing={3} sx={{ maxWidth: 750, mx: 'auto' }}>
            <SectionHeading eyebrow="OUR PHILOSOPHY" title="فلسفه طراحی ما" />

            <Typography color="text.secondary" sx={{ lineHeight: 2.2 }}>
              فلسفه ما بر پایه سادگی، زیبایی طبیعی و توجه به جزئیات شکل گرفته است. تلاش می‌کنیم هر
              طراحی با شخصیت و فضای همان رویداد هماهنگ باشد.
            </Typography>
          </Stack>
        </Container>
      </Section>

      {/* Contact */}
      <Section sx={{ bgcolor: 'background.default' }}>
        <Container>
          <Stack spacing={3} alignItems="center" textAlign="center">
            <Typography component="h2" variant="h3">
              ایده خود را با ما به اشتراک بگذارید.
            </Typography>

            <Typography color="text.secondary">
              برای شروع یک همکاری با ما در ارتباط باشید.
            </Typography>

            <Button variant="contained" href="/contact">
              ارتباط با ما
            </Button>
          </Stack>
        </Container>
      </Section>
    </PageWrapper>
  );
}

export default AboutPage;
