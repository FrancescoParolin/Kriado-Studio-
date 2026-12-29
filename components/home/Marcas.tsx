import { useLocale, useTranslations } from 'next-intl';
import { BrandLogoMark } from '@/components/BrandLogoMark';
import { brandList, productsLive, showOfficialPartners, stripBrands } from '@/content/products';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

// Due metà uguali da quattro giri di marche: quando la prima metà è uscita, il nastro riparte senza salti anche su schermi larghi.
const LAPS = 8;

/**
 * Nastro delle marche sotto la presentazione (Paro, 27 dicembre 2026): i loghi scorrono da soli, piano, su fondo hueso.
 * Le marche sono quelle di stripBrands (dal 29 dicembre 2026 anche Alfaparf). Dove manca il file ufficiale del logo si scrive il nome con i caratteri del sito. Fermo con "riduci movimento" e al passaggio del mouse.
 * Il titolo dice "Partners oficiales" solo se è confermato per tutte le marche (o nelle anteprime); altrimenti resta neutro.
 * Senza data-tone: così la banda dei servizi che segue tiene il suo spazio sopra.
 */
export function Marcas() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const title = t(showOfficialPartners ? 'home.brands.partners' : 'home.brands.title');

  return (
    <section aria-label={title} className="logo-strip bg-hueso py-10 text-negro lg:py-14">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8">
        <p className="ui">{title}</p>
        {productsLive ? (
          <Link href="/productos" className="link ui inline-flex min-h-12 items-center">
            {t('products.link')}
          </Link>
        ) : null}
      </div>
      {/* I lettori di schermo leggono le marche una volta sola, non il nastro ripetuto: solo quelle che il nastro mostra. */}
      <p className="sr-only">
        {brandList(
          locale,
          stripBrands.map((s) => s.brand),
        )}
      </p>
      <div aria-hidden="true" className="mt-6 overflow-hidden lg:mt-8">
        <div className="logo-track flex w-max items-center">
          {Array.from({ length: LAPS }, (_, lap) =>
            stripBrands.map((s) => (
              <span key={`${lap}-${s.key}`} className="flex shrink-0 items-center pr-14 lg:pr-28">
                {s.logo ? (
                  <BrandLogoMark logo={s.logo} className="h-11 bg-negro lg:h-16" />
                ) : (
                  <span className="wordmark text-[1.75rem] whitespace-nowrap lg:text-[2.5rem]">{s.brand}</span>
                )}
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
