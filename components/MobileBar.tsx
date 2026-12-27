import { useLocale, useTranslations } from 'next-intl';
import { directionsUrl, mainLocation } from '@/content/locations';
import type { Locale } from '@/i18n/routing';
import { bookingHref } from '@/lib/booking-href';
import { links } from '@/lib/site';

/**
 * Barra fissa su telefono e tablet: prenotare, chiamare, arrivare. Un tap, col pollice.
 * Galleggia sopra la pagina come una pillola di vetro scuro ("più liquid", Paro, 27 dicembre 2026):
 * dietro si intravede la pagina, sfocata. "Reservar" resta la pillola bianca piena, è l'azione principale.
 */
export function MobileBar() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  // Ogni voce è larga quanto la sua parola più una parte uguale dello spazio che avanza: "Cómo llegar" non va a capo a 360px.
  const cell =
    'ui flex h-[52px] min-w-0 flex-auto items-center justify-center rounded-full px-1.5 text-center min-[360px]:px-3 leading-tight decoration-1 underline-offset-4 transition-[transform,opacity] duration-200 hover:underline active:scale-[0.96] active:opacity-80 focus-visible:outline-offset-[-4px]';
  return (
    // Alta 64px (52 + 6 + 6) e staccata dal bordo: lo spazio che occupa in fondo alla pagina è --bar-h.
    <nav
      aria-label={t('bar.label')}
      data-tone="dark"
      className="liquid-bar fixed inset-x-2 bottom-[max(12px,env(safe-area-inset-bottom))] z-30 mx-auto flex max-w-[34rem] gap-1 rounded-full p-1.5 text-blanco min-[390px]:inset-x-3 lg:hidden"
    >
      <a href={bookingHref(locale)} className={`${cell} bg-blanco text-negro`}>
        {t('bar.book')}
      </a>
      <a href={links.tel} className={cell}>
        {t('bar.call')}
      </a>
      <a href={directionsUrl(mainLocation)} target="_blank" rel="noopener" className={cell}>
        {t('bar.directions')}
        <span className="sr-only"> {t('cta.newTab')}</span>
      </a>
    </nav>
  );
}
