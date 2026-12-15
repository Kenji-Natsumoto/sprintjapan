import { useEffect } from 'react';
import { SITE_DEFAULT_DESCRIPTION, SITE_DEFAULT_TITLE } from '@/data/siteMeta';

/** title / description（と必要なら noindex）を設定し、ページを離れるときにサイト既定へ戻す。 */
export const useKeieiJukuHead = (title: string, description?: string, noindex = false) => {
  useEffect(() => {
    document.title = title;
    const desc = document.querySelector('meta[name="description"]');
    if (description) desc?.setAttribute('content', description);

    let robots: HTMLMetaElement | null = null;
    if (noindex) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      robots.setAttribute('content', 'noindex');
      document.head.appendChild(robots);
    }

    return () => {
      document.title = SITE_DEFAULT_TITLE;
      if (description) desc?.setAttribute('content', SITE_DEFAULT_DESCRIPTION);
      robots?.remove();
    };
  }, [title, description, noindex]);
};
