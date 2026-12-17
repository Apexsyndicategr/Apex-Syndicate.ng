import { APEX_LOGO_URL } from './brand';

/**
 * Applies the official uploaded Apex Syndicate logo across all browser tab
 * icon link tags.
 */
export function initializeFavicon() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  try {
    const updateLink = (rel: string, type?: string) => {
      let link = document.querySelector(`link[rel*='${rel}']`) as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.rel = rel;
        document.head.appendChild(link);
      }
      if (type) link.type = type;
      link.href = APEX_LOGO_URL;
    };

    updateLink('icon', 'image/png');
    updateLink('shortcut icon', 'image/png');
    updateLink('apple-touch-icon', 'image/png');
  } catch (err) {
    console.warn('Could not initialize favicon:', err);
  }
}
