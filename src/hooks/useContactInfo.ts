import { useContext } from 'react';
import { ContactInfoContext } from '@/app/providers/ContactInfoContext';

export function useContactInfo() {
  const ctx = useContext(ContactInfoContext);
  if (!ctx) {
    throw new Error('useContactInfo must be used within ContactInfoProvider');
  }
  return ctx;
}
