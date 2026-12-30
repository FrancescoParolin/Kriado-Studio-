import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { BrandLogoMark } from '@/components/BrandLogoMark';
import { ButtonLink, ExternalLink } from '@/components/Button';
import { InstagramGlyph } from '@/components/Glyphs';
import { Words } from '@/components/motion/Words';
import { Section } from '@/components/Section';
import {
  brandSections,
  productUses,
  showPartner,
  visibleProducts,
  visibleRanges,
  type Product,
  type Range,
} from '@/content/products';
import type { Locale } from '@/i18n/routing';
import { resolveImage } from '@/lib/images';
import { links } from '@/lib/site';

type BrandSectionData = (typeof brandSections)[number];
type Tone = 'light' | 'dark';

const GRID = 'grid grid-cols-2 gap-x-[var(--gutter)] gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-y-12';

/** Un prodotto sullo scaffale: foto quadrata su hueso (niente bordi né ombre), nome, a cosa serve, formato. */
function ProductItem({ product, locale, tone }: { product: Product; locale: Locale; tone: Tone }) {
  // Il grigio non va mai sul nero (DESIGN §1): sulle bande scure il testo secondario è hueso.
  const muted = tone === 'dark' ? 'text-hueso' : 'text-gris';
  return (
    <li data-reveal="up">
      {product.image ? (
        // alt vuoto: il nome è scritto subito sotto, il lettore di schermo non lo ripete due volte.
        <Image
          src={resolveImage(product.image.src)}
          width={product.image.width}
          height={product.image.height}
          alt=""
          sizes={PHOTO_SIZES}
          quality={70}
          className={PHOTO}
        />
      ) : null}
      <p className="mt-4 leading-snug font-semibold">{product.name[locale]}</p>
      <p className={`mt-1 ${muted}`}>{product.description[locale]}</p>
      <p className={`tabular mt-2 ${muted}`}>{product.format}</p>
    </li>
  );
}

/** Riquadro della foto di un prodotto: quadrato su hueso, uguale per i prodotti e per le gamme. */
const PHOTO = 'soft aspect-square w-full bg-hueso object-cover';
const PHOTO_SIZES = '(min-width: 1440px) 320px, (min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw';

/**
 * Le gamme di una marca. Con le foto: stessa griglia dei prodotti, la foto ufficiale del prodotto principale su hueso,
 * il nome della gamma e una riga su a cosa serve. Senza foto (anche una sola che manca): elenco di solo testo.
 */
function RangeList({ items, locale, tone }: { items: Range[]; locale: Locale; tone: Tone }) {
  const muted = tone === 'dark' ? 'text-hueso' : 'text-gris';
  if (items.every((r) => r.photo)) {
    return (
      <ul className={`${GRID} mt-6 lg:mt-8`}>
        {items.map((r) =>
          r.photo ? (
            <li key={r.slug} data-reveal="up">
              {/* L'alt dice quale prodotto si vede e che cos'è: sotto c'è scritto solo il nome (della gamma o del prodotto). */}
              <Image
                src={resolveImage(r.photo.src)}
                width={r.photo.width}
                height={r.photo.height}
                alt={r.photo.alt[locale]}
                sizes={PHOTO_SIZES}
                quality={70}
                className={PHOTO}
              />
              <p className={`mt-4 leading-snug font-semibold ${tone === 'dark' ? 'text-blanco' : ''}`}>{r.name}</p>
              <p className={`mt-1 ${muted}`}>{r.description[locale]}</p>
            </li>
          ) : null,
        )}
      </ul>
    );
  }
  return (
    <ul className="mt-6 grid grid-cols-1 gap-x-[var(--gutter)] gap-y-8 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-y-10">
      {items.map((r) => (
        <li key={r.slug} data-reveal="up">
          <p className={`leading-snug font-semibold ${tone === 'dark' ? 'text-blanco' : ''}`}>{r.name}</p>
          <p className={`mt-1 ${muted}`}>{r.description[locale]}</p>
        </li>
      ))}
    </ul>
  );
}

function ProductList({ items, locale, tone, className = '' }: { items: Product[]; locale: Locale; tone: Tone; className?: string }) {
  return (
    <ul className={`${GRID} ${className}`.trim()}>
      {items.map((p) => (
        <ProductItem key={p.slug} product={p} locale={locale} tone={tone} />
      ))}
    </ul>
  );
}

/**
 * Una marca: logo ufficiale se c'è il file, titolo, "Salón partner" dove vale, riga di fatto, foto dello scaffale
 * se c'è, poi le gamme (con la foto ufficiale del prodotto principale, o solo testo) e i prodotti confermati divisi per uso (lo styling anche per collezione,
 * come nel brand book: quattro prodotti per barbiere).
 * Senza gamme né prodotti confermati la riga di fatto finisce con "Pregúntanos por la gama disponible" e c'è il bottone.
 */
export function BrandSection({ section, tone }: { section: BrandSectionData; tone: Tone }) {
  const t = useTranslations('products');
  const tc = useTranslations('cta');
  const locale = useLocale() as Locale;
  const items = visibleProducts(section.brand);
  const ranges = visibleRanges(section.brand);
  const empty = items.length === 0 && ranges.length === 0;
  const headingId = `${section.anchor}-titulo`;
  const textKey = `text.${section.anchor}` as const;
  const lead = [t.has(textKey) ? t(textKey) : null, empty ? t('askRange') : null].filter(Boolean).join(' ');
  // Tre bottoni con lo stesso testo e messaggi diversi: la marca la sente anche chi usa un lettore di schermo.
  const ask = (
    <ButtonLink href={links.whatsapp(t('whatsapp', { brand: section.brand }))} tone={tone} newTab>
      {tc('askWhatsapp')}
      <span className="sr-only"> {t('askAbout', { brand: section.brand })}</span>
    </ButtonLink>
  );

  return (
    <Section tone={tone} id={section.anchor} labelledBy={headingId}>
      <div className="grid-12 gap-y-10 lg:items-center">
        <div className={`col-span-12 ${section.photo ? 'lg:col-span-5' : 'lg:col-span-8'}`}>
          {section.logo ? (
            // Il logo ufficiale fa da titolo (Paro, 27 dicembre 2026: "solo il logo, senza ripetere il nome sotto").
            // Nero sulle bande chiare, bianco su quelle scure. Il nome resta nel titolo per chi non vede e per Google.
            <h2 id={headingId} data-reveal="up">
              <span className="sr-only">{section.brand}</span>
              <BrandLogoMark
                logo={section.logo}
                className={`h-[4.5rem] max-w-full lg:h-24 ${tone === 'dark' ? 'bg-blanco' : 'bg-negro'}`}
              />
            </h2>
          ) : (
            <h2 id={headingId} data-reveal="words" className={`display-l ${tone === 'dark' ? 'text-blanco' : ''}`}>
              <Words text={section.brand} />
            </h2>
          )}
          {showPartner(section) ? (
            <p data-reveal="up" className={`ui ${section.logo ? 'mt-5 lg:mt-6' : 'mt-3 lg:mt-4'} ${tone === 'dark' ? 'text-oro' : ''}`}>
              {t('partner')}
            </p>
          ) : null}
          {lead ? (
            <p data-reveal="up" className="lead mt-4 max-w-[44ch] lg:mt-6">
              {lead}
            </p>
          ) : null}
          {section.instagram ? (
            // Profilo ufficiale della marca, in piccolo: glifo e nome del profilo.
            <p data-reveal="up" className="mt-4 lg:mt-6">
              <ExternalLink
                href={`https://www.instagram.com/${section.instagram}/`}
                className={`ui inline-flex min-h-12 items-center gap-2 ${tone === 'dark' ? 'text-blanco' : ''}`}
              >
                <InstagramGlyph className="size-5 shrink-0" />
                <span className="sr-only">Instagram </span>@{section.instagram}
              </ExternalLink>
            </p>
          ) : null}
          {empty ? <div className="mt-4">{ask}</div> : null}
        </div>
        {section.photo ? (
          // Su telefono la foto viene prima del testo, come nel listino; l'ordine per i lettori di schermo non cambia.
          <div data-reveal="img" className="soft col-span-12 overflow-hidden max-lg:order-first lg:col-span-7">
            <Image
              src={resolveImage(section.photo.src)}
              width={section.photo.width}
              height={section.photo.height}
              alt={section.photo.alt[locale]}
              sizes="(min-width: 1440px) 760px, (min-width: 1024px) 55vw, 100vw"
              quality={70}
              className="h-auto w-full"
            />
          </div>
        ) : null}
      </div>

      {!empty ? (
        <>
          {ranges.length > 0 ? (
            <div className="mt-14 lg:mt-20">
              {/* "Gamas", oppure l'uso ("Peinar") quando l'elenco è di prodotti singoli (L'Oréal Professionnel). */}
              <h3 className="wordmark text-[1.375rem] lg:text-[1.75rem]">
                {section.listUse ? t(`uses.${section.listUse}`) : t('ranges')}
              </h3>
              <RangeList items={ranges} locale={locale} tone={tone} />
            </div>
          ) : null}
          {productUses.map((use) => {
            const list = items.filter((p) => p.use === use);
            if (!list.length) return null;
            const collections = use === 'peinar' ? [...new Set(list.map((p) => p.line ?? ''))] : [];
            return (
              <div key={use} className="mt-14 lg:mt-20">
                <h3 className="wordmark text-[1.375rem] lg:text-[1.75rem]">{t(`uses.${use}`)}</h3>
                {collections.length > 1 ? (
                  // Prima di ogni collezione più spazio che tra due file di prodotti (su telefono una collezione occupa due file).
                  collections.map((line, i) => (
                    <div key={line} className={i === 0 ? 'mt-6 lg:mt-8' : 'mt-14 lg:mt-16'}>
                      <h4 className="ui">{line}</h4>
                      <ProductList items={list.filter((p) => (p.line ?? '') === line)} locale={locale} tone={tone} className="mt-4" />
                    </div>
                  ))
                ) : (
                  <ProductList items={list} locale={locale} tone={tone} className="mt-6 lg:mt-8" />
                )}
              </div>
            );
          })}
          <div className="mt-12 lg:mt-16">{ask}</div>
        </>
      ) : null}
    </Section>
  );
}
