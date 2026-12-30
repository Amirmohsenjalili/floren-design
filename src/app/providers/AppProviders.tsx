import type { ReactNode } from 'react';
import { ContactInfoProvider } from './ContactInfoProvider';
import { LanguageProvider } from './LanguageProvider';
import { ThemeProvider } from './ThemeProvider';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <ContactInfoProvider>{children}</ContactInfoProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
