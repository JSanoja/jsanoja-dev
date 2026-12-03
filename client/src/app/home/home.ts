import { DOCUMENT } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, tap } from 'rxjs';
import { CONTENT, Lang, SiteContent } from '../content';
import { TOPO_PATHS } from '../topo';

const SITE = 'https://jsanoja.dev';

@Component({
  selector: 'js-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  protected readonly topo = TOPO_PATHS;
  protected readonly year = new Date().getFullYear();

  private readonly lang = toSignal(
    this.route.data.pipe(
      map((d) => (d['lang'] as Lang) ?? 'en'),
      tap((lang) => this.applyHead(CONTENT[lang])),
    ),
    { initialValue: 'en' as Lang },
  );

  protected readonly c = computed(() => CONTENT[this.lang()]);

  private applyHead(c: SiteContent): void {
    const url = c.lang === 'en' ? `${SITE}/` : `${SITE}/es`;
    this.document.documentElement.lang = c.lang;
    this.title.setTitle(c.meta.title);
    this.meta.updateTag({ name: 'description', content: c.meta.description });
    this.meta.updateTag({ property: 'og:title', content: c.meta.title });
    this.meta.updateTag({ property: 'og:description', content: c.meta.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:locale', content: c.lang === 'en' ? 'en_US' : 'es_AR' });

    const head = this.document.head;
    head.querySelectorAll('link[data-seo]').forEach((el) => el.remove());
    const links: [string, string, string?][] = [
      ['canonical', url],
      ['alternate', `${SITE}/`, 'en'],
      ['alternate', `${SITE}/es`, 'es'],
      ['alternate', `${SITE}/`, 'x-default'],
    ];
    for (const [rel, href, hreflang] of links) {
      const link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      link.setAttribute('href', href);
      if (hreflang) link.setAttribute('hreflang', hreflang);
      link.setAttribute('data-seo', '');
      head.appendChild(link);
    }
  }
}
