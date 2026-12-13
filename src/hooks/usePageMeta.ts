import { useEffect } from 'react';

type MetaOptions = {
  title: string;
  description?: string;
  canonicalPath?: string;
};

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/** Updates document title, description, canonical URL and social share tags per route. */
export default function usePageMeta({ title, description, canonicalPath }: MetaOptions) {
  useEffect(() => {
    const fullTitle = `${title} | Mercy Pneumatics`;
    document.title = fullTitle;

    if (description) {
      setMeta('description', description);
      setMeta('og:description', description, 'property');
    }
    setMeta('og:title', fullTitle, 'property');
    setMeta('twitter:title', fullTitle);

    if (canonicalPath) {
      const url = new URL(canonicalPath, window.location.origin).toString();
      setMeta('og:url', url, 'property');
      let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', url);
    }
  }, [title, description, canonicalPath]);
}
