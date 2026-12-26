import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Words } from '@/components/motion/Words';
import { BrandSection } from '@/components/productos/BrandSection';
import { mainLocation } from '@/content/locations';
import { brandSections, productsLive } from '@/content/products';
import { routing } from '@/i18n/routing';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'products' });
  const metadata = pageMetadata({
    locale,
    href: '/productos',
    title: t('metaTitle'),
    description: t('metaDescription'),
    image: mainLocation.ogImage,
  });
  // Finché nessun prodotto è confermato la pagina non è linkata da nessuna parte: fuori anche dai motori di ricerca.
  return productsLive ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

/**
 * Le marche con cui lavora il salone (Carlos, 18 dicembre 2026): una sezione per marca, bande alternate.
 * Niente dati strutturati di prodotto: senza prezzi e disponibilità veri sarebbero inventati.
 */
export default async function ProductosPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'products' });

  return (
    <>
      <section
        data-tone="dark"
        aria-labelledby="productos-h1"
        className="bg-negro pt-[calc(var(--header-h)+48px)] pb-16 text-hueso lg:pt-[calc(var(--header-h)+80px)] lg:pb-24"
      >
        <div className="wrap">
          <h1 id="productos-h1" data-reveal="words" className="display-xl text-blanco">
            <Words text={t('title')} />
          </h1>
          <p className="lead mt-6 max-w-[40ch]">{t('lede')}</p>
          <nav aria-label={t('brandsNav')} className="mt-8 lg:mt-12">
            <ul className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-8">
              {brandSections.map((s) => (
                <li key={s.anchor}>
                  <a href={`#${s.anchor}`} className="link ui inline-flex min-h-12 items-center text-blanco">
                    {s.brand}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      {brandSections.map((s, i) => (
        <BrandSection key={s.anchor} section={s} tone={i % 2 === 0 ? 'light' : 'dark'} />
      ))}
    </>
  );
}
