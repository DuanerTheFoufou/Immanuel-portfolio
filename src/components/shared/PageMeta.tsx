import { useEffect } from 'react';

type PageMetaProps = {
  title: string;
  description?: string;
  image?: string;
};

export function PageMeta({ title, description, image }: PageMetaProps) {
  useEffect(() => {
    const fullTitle = `${title} • Immanuel`;
    document.title = fullTitle;

    const ensureMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        if (selector.startsWith('meta[name=')) {
          element.setAttribute('name', selector.slice(10, -2));
        } else if (selector.startsWith('meta[property=')) {
          element.setAttribute('property', selector.slice(15, -2));
        }
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    if (description) {
      ensureMeta('meta[name="description"]', 'content', description);
      ensureMeta('meta[property="og:description"]', 'content', description);
      ensureMeta('meta[name="twitter:description"]', 'content', description);
    }

    ensureMeta('meta[property="og:title"]', 'content', fullTitle);
    ensureMeta('meta[name="twitter:title"]', 'content', fullTitle);

    if (image) {
      ensureMeta('meta[property="og:image"]', 'content', image);
      ensureMeta('meta[name="twitter:image"]', 'content', image);
    }

    return () => {
      document.title = 'Immanuel • Cinematic Portfolio';
    };
  }, [title, description, image]);

  return null;
}
