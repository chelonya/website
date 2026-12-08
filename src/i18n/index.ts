import en from './en';
import es from './es';

/** Languages the site is available in. The key is the URL prefix (English has none). */
export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

const translations = { en, es };

/** URL of every page in every language. To rename a URL, change it here and rename the file in src/pages. */
export const routes = {
  home: { en: '', es: '' },
  about: { en: 'about-us', es: 'nosotros' },
  services: { en: 'services', es: 'servicios' },
  projects: { en: 'projects', es: 'proyectos' },
  expect: { en: 'what-to-expect', es: 'que-esperar' },
  faq: { en: 'faq', es: 'preguntas-frecuentes' },
  register: { en: 'register', es: 'registrarse' },
} as const;
export type PageKey = keyof typeof routes;

const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

/** Path without the site base and without leading/trailing slashes: "/es/nosotros/" -> "es/nosotros" */
function relativePath(url: URL): string {
  const path = url.pathname.startsWith(base) ? url.pathname.slice(base.length) : url.pathname;
  return path.replace(/^\/+|\/+$/g, '');
}

/** Language of the page being rendered, taken from the URL (/es/... is Spanish, everything else English). */
export function getLang(url: URL): Lang {
  return relativePath(url).split('/')[0] === 'es' ? 'es' : 'en';
}

/** All the text of the site in the given language. */
export function useTranslations(lang: Lang) {
  return translations[lang];
}

/** Link to a page in a language: pagePath('about', 'es') -> "/es/nosotros" */
export function pagePath(page: PageKey, lang: Lang = defaultLang): string {
  const prefix = lang === defaultLang ? '' : `${lang}/`;
  return `${base}${prefix}${routes[page][lang]}`;
}

/** Which page a URL belongs to, or undefined if it is not a known page (e.g. the 404). */
export function getPageKey(url: URL): PageKey | undefined {
  const lang = getLang(url);
  const segments = relativePath(url).split('/');
  if (lang !== defaultLang) segments.shift();
  const slug = segments.join('/');
  return (Object.keys(routes) as PageKey[]).find((key) => routes[key][lang] === slug);
}

/** The same page in another language (falls back to that language's home page). */
export function alternatePath(url: URL, lang: Lang): string {
  return pagePath(getPageKey(url) ?? 'home', lang);
}
