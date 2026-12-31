import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { categoryData } from '../data/productData';
import { staticSEO, categorySEO, productSEO } from '../seoConfig';

const SITE_URL = 'https://bbst.global';

// Cuts text at a word boundary so search results don't end mid-word.
const shorten = (text: string, max = 160) =>
  text.length <= max ? text : `${text.slice(0, max - 1).replace(/[\s,;:.–—-]+\S*$/, '')}…`;

function getMeta(path: string): { title: string; description: string } {
  if (path === '/products') return staticSEO['/categories'];

  const [section, categorySlug, productSlug, subSlug] = path.split('/').filter(Boolean);
  if (section !== 'products') return staticSEO[path] ?? staticSEO['/'];

  // Written text wins; everything else is built from the product data.
  const written = subSlug
    ? undefined
    : productSlug
      ? productSEO[`${categorySlug}/${productSlug}`]
      : categorySEO[categorySlug];
  if (written) return written;

  const category = categoryData.find((c) => c.slug === categorySlug);
  const product = category?.products.find((p) => p.slug === productSlug);
  const sub = product?.subProducts?.find((s) => s.slug === subSlug);

  if (product && sub) {
    return {
      title: `${sub.name} | ${product.name} Supplier | BBST Oman`,
      description: shorten(sub.description),
    };
  }
  if (product && !subSlug) {
    return { title: `${product.name} Supplier | BBST Oman`, description: shorten(product.description) };
  }
  return staticSEO['/categories'];
}

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

// Gives every page its own title, description and canonical URL. Fixed tags in
// index.html would make every page look like a duplicate of the home page.
export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const { title, description } = getMeta(path);

    document.title = title;
    setTag('meta[name="description"]', () => {
      const meta = document.createElement('meta');
      meta.name = 'description';
      return meta;
    }, 'content', description);
    setTag('link[rel="canonical"]', () => {
      const link = document.createElement('link');
      link.rel = 'canonical';
      return link;
    }, 'href', SITE_URL + path);
  }, [pathname]);

  return null;
}
