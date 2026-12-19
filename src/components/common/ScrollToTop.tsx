import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

function scrollPageToTop() {
  const html = document.documentElement;
  const body = document.body;
  const previousHtml = html.style.scrollBehavior;
  const previousBody = body.style.scrollBehavior;

  html.style.scrollBehavior = 'auto';
  body.style.scrollBehavior = 'auto';
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  html.scrollTop = 0;
  body.scrollTop = 0;
  html.style.scrollBehavior = previousHtml;
  body.style.scrollBehavior = previousBody;
}

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) {
    return false;
  }

  const target = document.getElementById(id);
  if (!target) {
    return false;
  }

  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  target.scrollIntoView({ block: 'start' });
  html.style.scrollBehavior = previous;
  return true;
}

/** Open every in-app navigation at the top, unless the link points at a section. */
export function ScrollToTop() {
  const { key, pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useLayoutEffect(() => {
    if (!hash) {
      scrollPageToTop();
      const frame = window.requestAnimationFrame(scrollPageToTop);
      const timeout = window.setTimeout(scrollPageToTop, 0);

      return () => {
        window.cancelAnimationFrame(frame);
        window.clearTimeout(timeout);
      };
    }

    let tries = 0;
    let timer = 0;

    const attempt = () => {
      if (scrollToHash(hash) || tries >= 20) {
        if (tries >= 20 && !document.getElementById(decodeURIComponent(hash.replace(/^#/, '')))) {
          scrollPageToTop();
        }
        return;
      }

      tries += 1;
      timer = window.setTimeout(attempt, 50);
    };

    attempt();

    return () => {
      window.clearTimeout(timer);
    };
  }, [hash, key, pathname]);

  return null;
}
