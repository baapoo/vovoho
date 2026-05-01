import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
}

const defaultMeta = {
  title: 'Evokomoribi - Professional Adult Wellness Products Manufacturer',
  description: 'Evokomoribi (Dongguan) Technology Co., Ltd. - Professional manufacturer of adult wellness and intimate products. Quality B2B solutions for global partners.',
  keywords: 'adult wellness, intimate products, B2B manufacturer, adult products, Evokomoribi, Dongguan',
  image: 'https://evokomoribi.com/og-image.jpg'
};

export function SEO({ title, description, keywords, image }: SEOProps) {
  const location = useLocation();

  useEffect(() => {
    const metaTitle = title || defaultMeta.title;
    const metaDescription = description || defaultMeta.description;
    const metaKeywords = keywords || defaultMeta.keywords;
    const metaImage = image || defaultMeta.image;
    const url = `https://evokomoribi.com${location.pathname}`;

    document.title = metaTitle;

    const updateMeta = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.content = content;
    };

    updateMeta('description', metaDescription);
    updateMeta('keywords', metaKeywords);

    updateMeta('og:title', metaTitle, true);
    updateMeta('og:description', metaDescription, true);
    updateMeta('og:image', metaImage, true);
    updateMeta('og:url', url, true);
    updateMeta('og:type', 'website', true);
    updateMeta('og:site_name', 'Evokomoribi', true);

    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', metaTitle);
    updateMeta('twitter:description', metaDescription);
    updateMeta('twitter:image', metaImage);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, keywords, image, location]);

  return null;
}
