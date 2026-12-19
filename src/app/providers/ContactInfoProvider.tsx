import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { ContactInfoDialog } from '@/components/common/ContactInfoDialog';
import { ContactInfoContext } from './ContactInfoContext';

export function ContactInfoProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openDialog = useCallback(() => setOpen(true), []);
  const closeDialog = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ open: openDialog, close: closeDialog }),
    [openDialog, closeDialog],
  );

  return (
    <ContactInfoContext.Provider value={value}>
      {children}
      <ContactInfoDialog open={open} onClose={closeDialog} />
    </ContactInfoContext.Provider>
  );
}
