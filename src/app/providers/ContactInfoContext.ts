import { createContext } from 'react';

export interface ContactInfoContextValue {
  open: () => void;
  close: () => void;
}

export const ContactInfoContext = createContext<ContactInfoContextValue | null>(null);
