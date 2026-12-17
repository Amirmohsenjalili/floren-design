import { CONTACT_INFO } from '@/constants/navigation';

export interface InquiryPayload {
  name: string;
  email: string;
  phone: string;
  date: string;
  location: string;
  occasion: string;
  story: string;
}

export type InquirySubmitResult =
  | { ok: true }
  | { ok: false; reason: 'validation' | 'network' | 'service' };

function readField(form: FormData, key: string) {
  return String(form.get(key) ?? '').trim();
}

export function inquiryFromFormData(form: FormData): InquiryPayload {
  return {
    name: readField(form, 'name'),
    email: readField(form, 'email'),
    phone: readField(form, 'phone'),
    date: readField(form, 'date'),
    location: readField(form, 'location'),
    occasion: readField(form, 'occasion'),
    story: readField(form, 'story'),
  };
}

export function isInquiryValid(payload: InquiryPayload) {
  if (!payload.name || !payload.email || !payload.phone) {
    return false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    return false;
  }
  const digits = payload.phone.replace(/\D/g, '');
  return digits.length >= 8;
}

/**
 * Sends the inquiry to the atelier inbox via FormSubmit (AJAX).
 * First use: check Gmail for FormSubmit’s activation email and confirm once.
 */
export async function submitInquiry(payload: InquiryPayload): Promise<InquirySubmitResult> {
  if (!isInquiryValid(payload)) {
    return { ok: false, reason: 'validation' };
  }

  const endpoint = `https://formsubmit.co/ajax/${CONTACT_INFO.emailAtelier}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        date: payload.date || '—',
        location: payload.location || '—',
        occasion: payload.occasion || '—',
        story: payload.story || '—',
        _subject: `Floren Design — Inquiry from ${payload.name}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: payload.email,
      }),
    });

    if (!response.ok) {
      return { ok: false, reason: 'service' };
    }

    const data = (await response.json().catch(() => null)) as { success?: string | boolean } | null;
    if (data && data.success === false) {
      return { ok: false, reason: 'service' };
    }

    return { ok: true };
  } catch {
    return { ok: false, reason: 'network' };
  }
}
