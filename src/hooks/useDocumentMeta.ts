import { useEffect } from 'react';
import { useLanguage } from './useLanguage';

export interface DocumentMetaOptions {
  title?: string;
  description?: string;
}

/**
 * Lightweight SEO helper — updates document title, description, lang and dir.
 * No heavy SEO packages; suitable for a marketing site foundation.
 */
export function useDocumentMeta({ title, description }: DocumentMetaOptions = {}) {
  const { language, direction, meta } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = meta.locale;
    document.documentElement.dir = direction;
  }, [direction, meta.locale]);

  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);

  useEffect(() => {
    if (!description) {
      return;
    }

    let element = document.querySelector('meta[name="description"]');
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute('name', 'description');
      document.head.appendChild(element);
    }
    element.setAttribute('content', description);
  }, [description]);

  useEffect(() => {
    document.documentElement.setAttribute('data-language', language);
  }, [language]);
}
