import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';

export type SiteLanguage = 'es' | 'en';

export const homeHeroContent = {
  es: {
    eyebrow: 'Tecnología con intención',
    title: 'Tecnología aplicada a',
    titleAccent: 'problemas reales.',
    description: 'StrellaTech desarrolla productos y soluciones digitales para convertir necesidades reales en herramientas que funcionan.',
    explore: 'Explorar soluciones',
    products: 'Ver productos',
    proof: 'Productos propios y soluciones para negocios',
    strategy: 'Estrategia',
    idea: 'Una idea, con dirección',
    execution: 'Ejecución',
    plan: 'Del plan al producto',
  },
  en: {
    eyebrow: 'Technology with purpose',
    title: 'Technology built to solve',
    titleAccent: 'real-world problems.',
    description: 'StrellaTech builds digital products and solutions that turn real needs into tools that work.',
    explore: 'Explore solutions',
    products: 'View products',
    proof: 'Our own products and solutions for businesses',
    strategy: 'Strategy',
    idea: 'An idea with direction',
    execution: 'Execution',
    plan: 'From plan to product',
  },
} satisfies Record<SiteLanguage, Record<string, string>>;

export const homeMetadata = {
  es: {
    title: 'StrellaTech | Tecnología útil, productos reales y ejecución',
    description: 'StrellaTech construye productos y soluciones digitales para resolver problemas reales. Conoce Octodesk, Nina Manager, Dish Manager y nuestras experiencias de aprendizaje.',
  },
  en: {
    title: 'StrellaTech | Useful technology, real products, and execution',
    description: 'StrellaTech builds digital products and solutions to solve real problems. Explore Octodesk, Nina Manager, Dish Manager, and our learning experiences.',
  },
} satisfies Record<SiteLanguage, { title: string; description: string }>;

export const heroProductContent = {
  es: {
    label: 'PRODUCTOS STRELLATECH',
    octodesk: 'Organización y control para equipos y negocios.',
    octodeskTags: ['Proyectos', 'Finanzas', 'Operaciones'],
    ninaBadge: 'Producto estrella',
    nina: 'La gestión de tu negocio, pensada para emprender.',
    ninaTags: ['Ventas', 'Inventario', 'Asistencia Nina'],
  },
  en: {
    label: 'STRELLATECH PRODUCTS',
    octodesk: 'Organization and control for teams and businesses.',
    octodeskTags: ['Projects', 'Finance', 'Operations'],
    ninaBadge: 'Flagship product',
    nina: 'Business management, designed for entrepreneurs.',
    ninaTags: ['Sales', 'Inventory', 'Nina AI assistant'],
  },
} satisfies Record<SiteLanguage, Record<string, string | string[]>>;

export function getSiteLanguage(pathname = window.location.pathname): SiteLanguage {
  return /^\/en(?:\/|$)/.test(pathname) ? 'en' : 'es';
}

export function localizedPath(path: string, language: SiteLanguage): string {
  const url = new URL(path, window.location.origin);
  const basePath = url.pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  const localizedBasePath = language === 'en'
    ? (basePath === '/' ? '/en' : `/en${basePath}`)
    : basePath;
  return `${localizedBasePath}${url.search}${url.hash}`;
}

function ensureMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

export function updatePageMetadata(language: SiteLanguage, title: string, description: string) {
  document.documentElement.lang = language;
  document.title = title;
  ensureMeta('meta[name="description"]', 'name', 'description', description);
  ensureMeta('meta[property="og:title"]', 'property', 'og:title', title);
  ensureMeta('meta[property="og:description"]', 'property', 'og:description', description);
  ensureMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
  const canonicalHref = `https://www.strellatech.com${window.location.pathname}`;
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalHref);
  ensureMeta('meta[property="og:url"]', 'property', 'og:url', canonicalHref);
  const basePath = window.location.pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  const englishPath = `/en${basePath === '/' ? '' : basePath}`;
  const alternateLinks = [
    { language: 'es', href: `https://www.strellatech.com${basePath}` },
    { language: 'en', href: `https://www.strellatech.com${englishPath}` },
  ];
  for (const alternate of alternateLinks) {
    let link = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${alternate.language}"]`);
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', alternate.language);
      document.head.appendChild(link);
    }
    link.setAttribute('href', alternate.href);
  }
}

export function SiteLanguageSelector() {
  const language = getSiteLanguage();
  const optionsId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="flex items-center gap-1.5 text-secondaryText transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        aria-label={language === 'es' ? 'Seleccionar idioma' : 'Select language'}
        aria-expanded={isOpen}
        aria-controls={optionsId}
      >
        <Globe className="h-4 w-4" aria-hidden="true" />
        <span className="text-xs font-bold uppercase">{language}</span>
        <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {isOpen && (
        <div id={optionsId} className="absolute right-0 z-50 mt-2 w-32 animate-fade-in-up rounded-xl border border-purple-50 bg-white py-1 shadow-lg">
          {(['es', 'en'] as const).map((option) => (
            <a
              key={option}
              href={localizedPath(`${window.location.pathname}${window.location.search}${window.location.hash}`, option)}
              onClick={() => setIsOpen(false)}
              className={`block w-full px-4 py-2 text-left text-sm transition-colors ${
                language === option
                  ? 'bg-purple-50 font-medium text-brand'
                  : 'text-secondaryText hover:bg-slate-50 hover:text-primaryText'
              }`}
              aria-current={language === option ? 'page' : undefined}
            >
              {option === 'es' ? 'Español' : 'English'}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
