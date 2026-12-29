import type { Locale } from '@/i18n/routing';
import type { Img, L10n, PendingNote } from './types';

/** Marche che hanno una sezione nella pagina prodotti (Carlos, 18 dicembre 2026). Nomi esatti come sulle confezioni. */
export const brands = ['STMNT', 'Kérastase', "L'Oréal Professionnel"] as const;
export type Brand = (typeof brands)[number];

/**
 * Marche con cui lavora il salone, nell'ordine dettato da Paro il 29 dicembre 2026 (aggiunta Alfaparf).
 * Alfaparf per ora compare solo nelle frasi: niente logo, niente sezione prodotti finché Carlos non dice cosa mostrare.
 */
export const salonBrands = ['Kérastase', "L'Oréal Professionnel", 'STMNT', 'Alfaparf'] as const;

/** Le marche in una frase ("Kérastase, L'Oréal Professionnel, STMNT y Alfaparf"); l'inglese del sito è britannico, senza virgola prima di "and". */
export function brandList(locale: Locale, list: readonly string[] = salonBrands) {
  return new Intl.ListFormat(locale === 'en' ? 'en-GB' : locale, { type: 'conjunction' }).format(list);
}

/** Gruppi per uso, nell'ordine della pagina. Barba e rasatura insieme: da sola la barba avrebbe un prodotto. */
export const productUses = ['lavar', 'cuidar', 'barba', 'peinar'] as const;
export type ProductUse = (typeof productUses)[number];

export type Product = {
  slug: string;
  brand: Brand;
  /** In spagnolo il nome del brand book; in inglese e tedesco quello stampato sull'etichetta. */
  name: L10n;
  /** Linea o collezione: per lo styling STMNT è il barbiere che la firma. */
  line?: string;
  use: ProductUse;
  /** Formati del brand book (da confermare con Carlos), separati da barre come le durate del listino: niente punti mediani (DESIGN §5). */
  format: string;
  /** Una riga scritta da noi su a cosa serve. */
  description: L10n;
  /** Solo foto vere: ufficiali (brand book, distributore) o scattate in salone. Mai generate. */
  image?: Img;
  /** Finché c'è, il prodotto non compare (con NEXT_PUBLIC_PRODUCTS_PREVIEW=1 sì, per farlo vedere a Carlos). */
  pending?: PendingNote;
};

/** Mostra anche i prodotti ancora da confermare: solo nelle anteprime. */
export const showPendingProducts = process.env.NEXT_PUBLIC_PRODUCTS_PREVIEW === '1';

/** Foto ufficiale STMNT dal brand book (scripts/procesa-productos.mjs): quadrata, fondo hueso. */
function stmntPhoto(slug: string, name: L10n): Img {
  return {
    src: `/images/productos/stmnt-${slug}.jpg`,
    width: 800,
    height: 800,
    alt: {
      es: `${name.es} de STMNT`,
      en: `STMNT ${name.en}`,
      de: `STMNT ${name.de}`,
    },
  };
}

/** Uno stesso nome in tutte le lingue (le etichette STMNT sono in inglese). */
const same = (en: string, es: string): L10n => ({ es, en, de: en });

const STMNT_PENDING: PendingNote = '[DA_CLIENTE: Carlos conferma se lo vende e in che formato]';

type StmntRow = Omit<Product, 'brand' | 'image' | 'pending'>;

const stmntRows: StmntRow[] = [
  // Lavar
  {
    slug: 'champu',
    name: same('Shampoo', 'Champú'),
    line: 'Cuidado',
    use: 'lavar',
    format: '80\u00a0/ 300\u00a0/ 750\u00a0ml',
    description: {
      es: 'Limpia a diario y quita los restos de producto.',
      en: 'Daily cleanse that removes product build-up.',
      de: 'Tägliche Reinigung, entfernt Produktreste.',
    },
  },
  {
    slug: 'champu-hidro',
    name: same('Hydro Shampoo', 'Champú Hidro'),
    line: 'Cuidado',
    use: 'lavar',
    format: '300\u00a0/ 750\u00a0ml',
    description: {
      es: 'Más suave, para pelo seco o dañado y para la barba.',
      en: 'Gentler, for dry or damaged hair and beards.',
      de: 'Milder, für trockenes oder strapaziertes Haar und Bart.',
    },
  },
  {
    slug: 'champu-todo-en-uno',
    name: same('All-in-One Cleanser', 'Champú todo en uno'),
    line: 'Cuidado',
    use: 'lavar',
    format: '80\u00a0/ 300\u00a0/ 750\u00a0ml',
    description: {
      es: 'Un solo bote para pelo, barba, cuerpo, cara y manos.',
      en: 'One bottle for hair, beard, body, face and hands.',
      de: 'Eine Flasche für Haar, Bart, Körper, Gesicht und Hände.',
    },
  },
  {
    slug: 'champu-solido',
    name: same('Hair & Body Cleansing Bar', 'Champú sólido para cabello y cuerpo'),
    line: 'Cuidado',
    use: 'lavar',
    format: '125\u00a0g',
    description: {
      es: 'En pastilla, para el gimnasio o el viaje.',
      en: 'A bar, made for the gym or travel.',
      de: 'Als Stück, ideal für Gym und Reise.',
    },
  },
  // Cuidar
  {
    slug: 'acondicionador',
    name: same('Conditioner', 'Acondicionador'),
    line: 'Cuidado',
    use: 'cuidar',
    format: '275\u00a0/ 675\u00a0ml',
    description: {
      es: 'Suaviza, da brillo y protege del calor del secador.',
      en: 'Softens, adds shine and protects from blow-dryer heat.',
      de: 'Macht weich, gibt Glanz, schützt vor Föhnhitze.',
    },
  },
  {
    slug: 'serum',
    name: same('Serum', 'Sérum'),
    line: 'Cuidado',
    use: 'cuidar',
    format: '150\u00a0ml',
    description: {
      es: 'Sin aclarado, hidrata cuero cabelludo, pelo y barba.',
      en: 'Leave-in that hydrates scalp, hair and beard.',
      de: 'Ohne Ausspülen, spendet Kopfhaut, Haar und Bart Feuchtigkeit.',
    },
  },
  // Barba y afeitado
  {
    slug: 'aceite-barba',
    name: same('Beard Oil', 'Aceite de barba'),
    line: 'Cuidado',
    use: 'barba',
    format: '50\u00a0ml',
    description: {
      es: 'Suaviza y controla cualquier barba.',
      en: 'Softens and tames any beard.',
      de: 'Macht jeden Bart weich und bändigt ihn.',
    },
  },
  {
    slug: 'gel-afeitado',
    name: same('Shaving Gel', 'Gel de afeitado'),
    line: 'Cuidado',
    use: 'barba',
    format: '150\u00a0ml',
    description: {
      es: 'Transparente y sin espuma: ves lo que afeitas.',
      en: 'Clear and foam-free, so you see every line.',
      de: 'Transparent und ohne Schaum, für saubere Konturen.',
    },
  },
  {
    slug: 'locion-aftershave',
    name: same('Aftershave Lotion', 'Loción aftershave'),
    line: 'Cuidado',
    use: 'barba',
    format: '100\u00a0ml',
    description: {
      es: 'Calma después del afeitado; también como crema diaria.',
      en: 'Soothes after shaving; works as a daily moisturiser too.',
      de: 'Beruhigt nach der Rasur, auch als tägliche Pflege.',
    },
  },
  // Peinar: Julius Cvesar
  {
    slug: 'crema-rizos',
    name: same('Curl Cream', 'Crema de rizos'),
    line: 'Julius Cvesar',
    use: 'peinar',
    format: '150\u00a0ml',
    description: {
      es: 'Define ondas y rizos sin dejarlos duros.',
      en: 'Defines waves and curls without stiffness.',
      de: 'Definiert Wellen und Locken, ohne zu verkleben.',
    },
  },
  {
    slug: 'pasta-mate',
    name: same('Matte Paste', 'Pasta mate'),
    line: 'Julius Cvesar',
    use: 'peinar',
    format: '100\u00a0ml',
    description: {
      es: 'Fijación fuerte, acabado mate.',
      en: 'Strong hold, matte finish.',
      de: 'Starker Halt, mattes Finish.',
    },
  },
  {
    slug: 'pasta-brillo',
    name: same('Shine Paste', 'Pasta de brillo'),
    line: 'Julius Cvesar',
    use: 'peinar',
    format: '100\u00a0ml',
    description: {
      es: 'Fijación fuerte, brillo natural.',
      en: 'Strong hold, natural shine.',
      de: 'Starker Halt, natürlicher Glanz.',
    },
  },
  {
    slug: 'laca',
    name: same('Hairspray', 'Laca'),
    line: 'Julius Cvesar',
    use: 'peinar',
    format: '200\u00a0ml',
    description: {
      es: 'Fija sin endurecer y se seca rápido.',
      en: 'Workable hold that dries fast.',
      de: 'Flexibler Halt, trocknet schnell.',
    },
  },
  // Peinar: Staygold
  {
    slug: 'pomada-fibrosa',
    name: same('Fiber Pomade', 'Pomada fibrosa'),
    line: 'Staygold',
    use: 'peinar',
    format: '100\u00a0ml',
    description: {
      es: 'Textura separada, fijación fuerte, semimate.',
      en: 'Piece-y texture, strong hold, semi-matte.',
      de: 'Strukturiert, starker Halt, halbmatt.',
    },
  },
  {
    slug: 'polvo-spray',
    name: same('Spray Powder', 'Polvo en spray'),
    line: 'Staygold',
    use: 'peinar',
    format: '4\u00a0g',
    description: {
      es: 'Volumen en la raíz, acabado muy mate.',
      en: 'Root lift with an ultra-matte finish.',
      de: 'Volumen am Ansatz, sehr matt.',
    },
  },
  {
    slug: 'cera-polvo',
    name: same('Wax Powder', 'Cera en polvo'),
    line: 'Staygold',
    use: 'peinar',
    format: '15\u00a0g',
    description: {
      es: 'Polvo que se vuelve cera: volumen y fijación media.',
      en: 'Powder that turns to wax: volume, medium hold.',
      de: 'Puder, der zu Wachs wird: Volumen, mittlerer Halt.',
    },
  },
  {
    slug: 'spray-definicion',
    name: same('Definition Spray', 'Spray de definición'),
    line: 'Staygold',
    use: 'peinar',
    format: '200\u00a0ml',
    description: {
      es: 'Textura y cuerpo antes del secador.',
      en: 'Texture and body before blow-drying.',
      de: 'Textur und Fülle vor dem Föhnen.',
    },
  },
  // Peinar: Nomad Barber
  {
    slug: 'gel',
    name: same('Gel', 'Gel'),
    line: 'Nomad Barber',
    use: 'peinar',
    format: '150\u00a0ml',
    description: {
      es: 'Fijación firme y duradera, acabado satinado.',
      en: 'Firm, lasting hold with a satin finish.',
      de: 'Fester, langer Halt, seidiges Finish.',
    },
  },
  {
    slug: 'arcilla-seca',
    name: same('Dry Clay', 'Arcilla seca'),
    line: 'Nomad Barber',
    use: 'peinar',
    format: '100\u00a0ml',
    description: {
      es: 'Fijación extrafuerte, acabado muy mate.',
      en: 'Extra-strong hold, ultra-matte finish.',
      de: 'Extra starker Halt, sehr matt.',
    },
  },
  {
    slug: 'pomada-clasica',
    name: same('Classic Pomade', 'Pomada clásica'),
    line: 'Nomad Barber',
    use: 'peinar',
    format: '100\u00a0ml',
    description: {
      es: 'Fijación fuerte pero flexible, brillo natural.',
      en: 'Strong but flexible hold, natural shine.',
      de: 'Starker, flexibler Halt, natürlicher Glanz.',
    },
  },
  {
    slug: 'spray-peinado',
    name: same('Grooming Spray', 'Spray de peinado'),
    line: 'Nomad Barber',
    use: 'peinar',
    format: '200\u00a0ml',
    description: {
      es: 'Base ligera antes de secar; facilita el peinado.',
      en: 'Light pre-styler that makes hair easier to style.',
      de: 'Leichte Basis vor dem Föhnen, erleichtert das Styling.',
    },
  },
];

// [DA_CLIENTE] Kérastase e L'Oréal: nessun elenco finché Carlos non dice cosa vende (e niente linee lette solo dalle foto).
export const products: Product[] = stmntRows.map((row) => ({
  ...row,
  brand: 'STMNT',
  image: stmntPhoto(row.slug, row.name),
  pending: STMNT_PENDING,
}));

/**
 * Una gamma di una marca: nome ufficiale (uguale in tutte le lingue), una riga nostra su a cosa serve e, se c'è,
 * la foto ufficiale del suo prodotto principale. Kérastase e L'Oréal Professionnel si presentano così, per gamme.
 */
export type Range = {
  slug: string;
  brand: Brand;
  name: string;
  description: L10n;
  /**
   * Foto ufficiale di un prodotto della gamma, presa dal sito della marca su richiesta di Paro (27 dicembre 2026):
   * quadrata, fondo hueso (scripts/procesa-productos.mjs; origine in _entrada/<marca>-web/ORIGEN.md).
   * L'alt dice quale prodotto si vede. Sono foto della marca: restano nelle anteprime finché Carlos non conferma.
   */
  photo?: Img;
  pending?: PendingNote;
};

const RANGE_PENDING: PendingNote = '[DA_CLIENTE: Carlos conferma se questa gamma è in vendita nel salone]';

type RangeRow = Omit<Range, 'brand' | 'pending' | 'photo'>;

const rangePhoto = (file: string, alt: L10n): Img => ({ src: `/images/productos/${file}.jpg`, width: 800, height: 800, alt });

/** Kérastase: il prodotto che si vede nella foto di ogni gamma (nomi francesi, uguali in tutte le lingue). */
const kerastaseShown: Record<string, string> = {
  premiere: 'Bain Décalcifiant Réparateur',
  genesis: 'Bain Hydra-Fortifiant',
  nutritive: 'Bain Satin',
  'blond-absolu': 'Bain Lumière',
  'chroma-absolu': 'Bain Chroma Respect',
  'curl-manifesto': 'Crème de Jour Fondamentale',
  'gloss-absolu': 'Bain Crème Hydra-Glaze',
  'elixir-ultime': "L'Huile Originale",
  chronologiste: 'Bain Régénérant',
  specifique: 'Bain Divalent',
};

function kerastasePhoto(row: RangeRow): Img | undefined {
  const product = kerastaseShown[row.slug];
  if (!product) return undefined;
  return rangePhoto(`kerastase-${row.slug}`, {
    es: `${product} de Kérastase ${row.name}`,
    en: `Kérastase ${row.name} ${product}`,
    de: `${product} von Kérastase ${row.name}`,
  });
}

/** L'Oréal Professionnel: nella foto c'è lo shampoo della gamma; per Tecni.Art lo spray Pli Shaper. */
const lorealShown = new Set([
  'absolut-repair',
  'absolut-repair-molecular',
  'metal-detox',
  'vitamino-color',
  'curl-expression',
  'scalp-advanced',
  'pro-longer',
  'silver',
  'tecni-art',
]);

function lorealPhoto(row: RangeRow): Img | undefined {
  if (!lorealShown.has(row.slug)) return undefined;
  const alt: L10n =
    row.slug === 'tecni-art'
      ? {
          es: "Spray Pli Shaper de L'Oréal Professionnel Tecni.Art",
          en: "L'Oréal Professionnel Tecni.Art Pli Shaper spray",
          de: "Pli Shaper Spray von L'Oréal Professionnel Tecni.Art",
        }
      : {
          es: `Champú ${row.name} de L'Oréal Professionnel`,
          en: `L'Oréal Professionnel ${row.name} shampoo`,
          de: `${row.name} Shampoo von L'Oréal Professionnel`,
        };
  return rangePhoto(`loreal-${row.slug}`, alt);
}

/**
 * Kérastase: le gamme che si leggono sulle confezioni nelle foto dello scaffale (Première, Genesis, Curl Manifesto,
 * Gloss Absolu, Elixir Ultime, Chronologiste, Spécifique) più quelle che corrispondono ai cartellini dello scaffale
 * ("Cabello seco", "rubio / con mechas", "coloreado"). Nomi come sul sito ufficiale (27 dicembre 2026).
 */
const kerastaseRows: RangeRow[] = [
  {
    slug: 'premiere',
    name: 'Première',
    description: {
      es: 'Reparación para el cabello dañado.',
      en: 'Repair for damaged hair.',
      de: 'Reparatur für geschädigtes Haar.',
    },
  },
  {
    slug: 'genesis',
    name: 'Genesis',
    description: {
      es: 'Para el cabello debilitado que se cae o se rompe.',
      en: 'For weakened hair that falls out or breaks.',
      de: 'Für geschwächtes Haar, das ausfällt oder bricht.',
    },
  },
  {
    slug: 'nutritive',
    name: 'Nutritive',
    description: {
      es: 'Nutrición para el cabello seco.',
      en: 'Nourishment for dry hair.',
      de: 'Nährende Pflege für trockenes Haar.',
    },
  },
  {
    slug: 'blond-absolu',
    name: 'Blond Absolu',
    description: {
      es: 'Para el cabello rubio, decolorado o con mechas.',
      en: 'For blonde, lightened or highlighted hair.',
      de: 'Für blondes, aufgehelltes oder gesträhntes Haar.',
    },
  },
  {
    slug: 'chroma-absolu',
    name: 'Chroma Absolu',
    description: {
      es: 'Cuida el cabello teñido y protege el color.',
      en: 'Cares for coloured hair and protects the colour.',
      de: 'Pflegt coloriertes Haar und schützt die Farbe.',
    },
  },
  {
    slug: 'curl-manifesto',
    name: 'Curl Manifesto',
    description: {
      es: 'Hidratación y definición para el cabello rizado.',
      en: 'Moisture and definition for curly hair.',
      de: 'Feuchtigkeit und Definition für lockiges Haar.',
    },
  },
  {
    slug: 'gloss-absolu',
    name: 'Gloss Absolu',
    description: {
      es: 'Brillo y suavidad para el cabello que se encrespa.',
      en: 'Shine and smoothness for hair that frizzes.',
      de: 'Glanz und Geschmeidigkeit für Haar, das sich kräuselt.',
    },
  },
  {
    slug: 'elixir-ultime',
    name: 'Elixir Ultime',
    description: {
      es: 'Brillo para el cabello apagado.',
      en: 'Shine for dull hair.',
      de: 'Glanz für stumpfes Haar.',
    },
  },
  {
    slug: 'chronologiste',
    name: 'Chronologiste',
    description: {
      es: 'Revitaliza el cabello que pierde fuerza con los años.',
      en: 'Revitalises hair that loses strength with age.',
      de: 'Revitalisiert Haar, das mit den Jahren an Kraft verliert.',
    },
  },
  {
    slug: 'specifique',
    name: 'Spécifique',
    description: {
      es: 'Para el cuero cabelludo sensible, graso o con caspa.',
      en: 'For a sensitive, oily or flaky scalp.',
      de: 'Für empfindliche, fettige oder schuppige Kopfhaut.',
    },
  },
];

/**
 * L'Oréal Professionnel: nelle foto del salone non si vede nessun prodotto, quindi queste sono le gamme principali
 * del sito ufficiale spagnolo (27 dicembre 2026). Carlos dice quali ha davvero.
 */
const lorealRows: RangeRow[] = [
  {
    slug: 'absolut-repair',
    name: 'Absolut Repair',
    description: {
      es: 'Para el cabello dañado y las puntas abiertas.',
      en: 'For damaged hair and split ends.',
      de: 'Für geschädigtes Haar und Spliss.',
    },
  },
  {
    slug: 'absolut-repair-molecular',
    name: 'Absolut Repair Molecular',
    description: {
      es: 'Para el cabello muy dañado por el color, la decoloración o el calor.',
      en: 'For hair badly damaged by colour, bleach or heat.',
      de: 'Für Haar, das durch Farbe, Blondierung oder Hitze stark geschädigt ist.',
    },
  },
  {
    slug: 'metal-detox',
    name: 'Metal Detox',
    description: {
      es: 'Contra la rotura: fortalece e hidrata el cabello.',
      en: 'Against breakage: strengthens and hydrates the hair.',
      de: 'Gegen Haarbruch: stärkt das Haar und spendet Feuchtigkeit.',
    },
  },
  {
    slug: 'vitamino-color',
    name: 'Vitamino Color',
    description: {
      es: 'Protege el color del cabello teñido.',
      en: 'Protects the colour of coloured hair.',
      de: 'Schützt die Farbe von coloriertem Haar.',
    },
  },
  {
    slug: 'curl-expression',
    name: 'Curl Expression',
    description: {
      es: 'Para rizos y ondas.',
      en: 'For curls and waves.',
      de: 'Für Locken und Wellen.',
    },
  },
  {
    slug: 'scalp-advanced',
    name: 'Scalp Advanced',
    description: {
      es: 'Para el cuero cabelludo con caspa, grasa o sensibilidad.',
      en: 'For a flaky, oily or sensitive scalp.',
      de: 'Für schuppige, fettige oder empfindliche Kopfhaut.',
    },
  },
  {
    slug: 'pro-longer',
    name: 'Pro Longer',
    description: {
      es: 'Para la melena larga con las puntas finas.',
      en: 'For long hair with thin ends.',
      de: 'Für langes Haar mit dünnen Spitzen.',
    },
  },
  {
    slug: 'silver',
    name: 'Silver',
    description: {
      es: 'Para el cabello gris o blanco: neutraliza el tono amarillo.',
      en: 'For grey or white hair: neutralises yellow tones.',
      de: 'Für graues oder weißes Haar: neutralisiert den Gelbstich.',
    },
  },
  {
    slug: 'tecni-art',
    name: 'Tecni.Art',
    description: {
      es: 'Para peinar: fijación, textura y volumen.',
      en: 'For styling: hold, texture and volume.',
      de: 'Fürs Styling: Halt, Textur und Volumen.',
    },
  },
];

export const ranges: Range[] = [
  ...kerastaseRows.map((row) => ({ ...row, brand: 'Kérastase' as const, photo: kerastasePhoto(row), pending: RANGE_PENDING })),
  ...lorealRows.map((row) => ({
    ...row,
    brand: "L'Oréal Professionnel" as const,
    photo: lorealPhoto(row),
    pending: RANGE_PENDING,
  })),
];

/** La pagina Productos si linka (menu, footer, home, Quiénes somos, sitemap) solo quando c'è almeno un prodotto o una gamma da mostrare. */
export const productsLive =
  showPendingProducts || products.some((p) => !p.pending) || ranges.some((r) => !r.pending);

/** Prodotti che si vedono sul sito, per marca. */
export function visibleProducts(brand: Brand) {
  return products.filter((p) => p.brand === brand && (showPendingProducts || !p.pending));
}

/** Gamme che si vedono sul sito, per marca. */
export function visibleRanges(brand: Brand) {
  return ranges.filter((r) => r.brand === brand && (showPendingProducts || !r.pending));
}

/**
 * Logo di una marca: solo file ufficiali (brand book, sito della marca, Carlos, distributore), mai ridisegnati.
 * SVG in un colore solo in public/images/marcas/; la pagina lo usa come maschera, quindi prende il colore del testo.
 */
export type BrandLogo = { src: string; width: number; height: number };

export type BrandSectionData = {
  brand: Brand;
  anchor: 'stmnt' | 'kerastase' | 'loreal';
  /** Vuoto = niente logo: resta il nome scritto con i caratteri del sito. */
  logo?: BrandLogo;
  /** Profilo Instagram ufficiale della marca, senza @ (dal brand book o dal sito ufficiale). */
  instagram?: string;
  /** "Salón partner" (Paro, 26 dicembre 2026). Con `pending` si vede solo nelle anteprime, finché Carlos non conferma per quali marche vale. */
  partner?: { pending?: PendingNote };
  /** Foto dello scaffale (vuoto = niente foto). */
  photo?: Img;
};

/** La riga "Salón partner" si vede se è confermata, oppure nelle anteprime. */
export function showPartner(section: BrandSectionData) {
  return Boolean(section.partner && (showPendingProducts || !section.partner.pending));
}

const PARTNER_PENDING: PendingNote = '[DA_CLIENTE: Carlos conferma di quali marche il salone è salón partner]';

/** Sezioni della pagina, nell'ordine. */
export const brandSections: BrandSectionData[] = [
  {
    brand: 'STMNT',
    anchor: 'stmnt',
    // Dalla copertina del brand book (scripts/extrae-logo-stmnt.py). Instagram: ultima pagina del brand book.
    logo: { src: '/images/marcas/stmnt.svg', width: 206.4, height: 97.98 },
    instagram: 'stmntgrooming',
    partner: { pending: PARTNER_PENDING },
  },
  {
    brand: 'Kérastase',
    anchor: 'kerastase',
    // Logo e Instagram dal sito ufficiale kerastase.com (27 dicembre 2026, scripts/prepara-logos.py).
    logo: { src: '/images/marcas/kerastase.svg', width: 823.12, height: 233.15 },
    instagram: 'kerastase_official',
    partner: { pending: PARTNER_PENDING },
    photo: {
      src: '/images/productos/kerastase-estanteria-01.jpg',
      width: 1048,
      height: 590,
      alt: {
        es: 'Estantería iluminada con productos Kérastase ordenados por tipo de cabello',
        en: 'Lit shelves with Kérastase products arranged by hair type',
        de: 'Beleuchtetes Regal mit Kérastase-Produkten, nach Haartyp sortiert',
      },
    },
  },
  {
    brand: "L'Oréal Professionnel",
    anchor: 'loreal',
    // Logo e Instagram dal sito ufficiale lorealprofessionnel.es (27 dicembre 2026, scripts/prepara-logos.py).
    logo: { src: '/images/marcas/loreal-professionnel.svg', width: 682, height: 265.06 },
    instagram: 'lorealpro',
    partner: { pending: PARTNER_PENDING },
  },
];

/**
 * Marche del nastro dei loghi in home: quelle con una sezione nella pagina prodotti, più Alfaparf (Paro, 29 dicembre 2026),
 * che per ora ha solo il logo. Logo di Alfaparf Milano Professional dal sito ufficiale alfaparfmilanopro.com (scripts/prepara-logos.py).
 */
export const stripBrands: { key: string; brand: string; logo?: BrandLogo }[] = [
  ...brandSections.map((s) => ({ key: s.anchor, brand: s.brand as string, logo: s.logo })),
  { key: 'alfaparf', brand: 'Alfaparf', logo: { src: '/images/marcas/alfaparf-milano.svg', width: 226.31, height: 68.07 } },
];

/** Il nastro dei loghi in home si intitola "Partners oficiales" solo se vale per tutte le marche (confermato, o nelle anteprime). */
export const showOfficialPartners = brandSections.every(showPartner);
