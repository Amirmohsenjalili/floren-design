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

/** Open every in-app navigation at the top of the destination page. */
export function ScrollToTop() {
  const { key, pathname } = useLocation();

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useLayoutEffect(() => {
    scrollPageToTop();

    const frame = window.requestAnimationFrame(scrollPageToTop);
    const timeout = window.setTimeout(scrollPageToTop, 0);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [key, pathname]);

  return null;
}
