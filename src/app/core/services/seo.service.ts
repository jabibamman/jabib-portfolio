import { DOCUMENT } from '@angular/common';
import { Inject, Injectable, InjectionToken, Optional } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

export const SITE_URL = 'https://jabib.dev';

/** Set by server.ts for live renders, absent in the browser and at prerender time. */
export const SERVER_RESPONSE = new InjectionToken<{ status(code: number): unknown }>(
  'SERVER_RESPONSE'
);

export type SeoPage = 'home' | 'legal' | 'wip' | 'notFound';
type Locale = 'fr' | 'en';

interface PageText {
  title: string;
  description: string;
}

interface PageSeo extends PageText {
  locale: string;
  /** Locales in which this page really exists. */
  locales: string[];
  /** Path after the locale prefix, e.g. "/" or "/mentions-legales". */
  path: string;
  type?: 'website' | 'article';
  image?: string;
  imageHeight?: string;
}

const HOME: Record<Locale, PageText> = {
  fr: {
    title: 'James ABIB - Développeur Fullstack Java/Kotlin | Vue.js',
    description:
      'James ABIB, développeur fullstack Java/Kotlin/Vue.js. Expert migration Talend vers Spring Batch, systèmes bancaires critiques. Consultant freelance Paris.',
  },
  en: {
    title: 'James ABIB - Fullstack Developer Java/Kotlin | Vue.js',
    description:
      'James ABIB, fullstack Java/Kotlin/Vue.js developer. Expert in Talend to Spring Batch migration, critical banking systems. Freelance consultant Paris.',
  },
};

const LEGAL: Record<Locale, PageText> = {
  fr: {
    title: 'Mentions légales | James ABIB',
    description: 'Mentions légales du site jabib.dev, portfolio de James ABIB.',
  },
  en: {
    title: 'Legal notice | James ABIB',
    description: 'Legal notice for jabib.dev, the portfolio of James ABIB.',
  },
};

/** Keeps title, canonical, hreflang, robots and html lang in step with the current page. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private router: Router,
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private document: Document,
    @Optional() @Inject(SERVER_RESPONSE) private response: { status(code: number): unknown } | null
  ) {}

  /** Pages that declare `data.seo` are handled here; notes call setPage() themselves. */
  init(): void {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(event => {
        const page = this.currentPage();
        const locale: Locale = /^\/en([/?#]|$)/.test(event.urlAfterRedirects) ? 'en' : 'fr';
        if (page === 'home') {
          this.setPage({ ...HOME[locale], locale, locales: ['fr', 'en'], path: '/' });
        } else if (page === 'legal') {
          const path = '/mentions-legales';
          this.setPage({ ...LEGAL[locale], locale, locales: ['fr', 'en'], path });
        } else if (page === 'wip') {
          this.setNoIndex(locale);
        } else if (page === 'notFound') {
          this.setNotFound(locale);
        }
      });
  }

  setPage(page: PageSeo): void {
    const url = (locale: string) => `${SITE_URL}/${locale}${page.path}`;
    const image = `${SITE_URL}${page.image ?? '/james-abib-og-image.jpg'}`;

    this.document.documentElement.lang = page.locale;
    this.title.setTitle(page.title);
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ name: 'description', content: page.description });
    this.setProperty('og:type', page.type ?? 'website');
    this.setProperty('og:url', url(page.locale));
    this.setProperty('og:title', page.title);
    this.setProperty('og:description', page.description);
    this.setProperty('og:locale', page.locale === 'fr' ? 'fr_FR' : 'en');
    this.setProperty('og:locale:alternate', page.locale === 'fr' ? 'en' : 'fr_FR');
    this.setProperty('og:image', image);
    this.setProperty('og:image:width', '1200');
    this.setProperty('og:image:height', page.imageHeight ?? '630');
    this.setProperty('twitter:url', url(page.locale));
    this.setProperty('twitter:title', page.title);
    this.setProperty('twitter:description', page.description);
    this.setProperty('twitter:image', image);

    this.clearLinks();
    this.addLink('canonical', url(page.locale));
    page.locales.forEach(locale => this.addLink('alternate', url(locale), locale));
    const fallback = page.locales.includes('fr') ? 'fr' : page.locales[0];
    this.addLink('alternate', url(fallback), 'x-default');
  }

  setNotFound(locale: string): void {
    this.response?.status(404);
    this.setNoIndex(locale);
  }

  private setNoIndex(locale: string): void {
    this.document.documentElement.lang = locale;
    this.title.setTitle('James ABIB');
    this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });
    this.clearLinks();
  }

  private currentPage(): SeoPage | undefined {
    let route: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;
    return route.data['seo'];
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }

  private clearLinks(): void {
    this.document.head
      .querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]')
      .forEach(el => el.remove());
  }

  private addLink(rel: string, href: string, hreflang?: string): void {
    const link = this.document.createElement('link');
    link.setAttribute('rel', rel);
    if (hreflang) link.setAttribute('hreflang', hreflang);
    link.setAttribute('href', href);
    this.document.head.appendChild(link);
  }
}
