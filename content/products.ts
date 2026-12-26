import type { Locale } from '@/i18n/routing';
import type { Img, L10n, PendingNote } from './types';

/** Marche con cui lavora il salone (Carlos, 18 dicembre 2026). Nomi esatti come sulle confezioni. */
export const brands = ['STMNT', 'Kérastase', "L'Oréal Professionnel"] as const;
export type Brand = (typeof brands)[number];

/** Le marche in una frase ("STMNT, Kérastase y L'Oréal Professionnel"); l'inglese del sito è britannico, senza virgola prima di "and". */
export function brandList(locale: Locale) {
  return new Intl.ListFormat(locale === 'en' ? 'en-GB' : locale, { type: 'conjunction' }).format(brands);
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

/** La pagina Productos si linka (menu, footer, home, Quiénes somos, sitemap) solo quando c'è almeno un prodotto da mostrare. */
export const productsLive = showPendingProducts || products.some((p) => !p.pending);

/** Prodotti che si vedono sul sito, per marca. */
export function visibleProducts(brand: Brand) {
  return products.filter((p) => p.brand === brand && (showPendingProducts || !p.pending));
}

/** Sezioni della pagina, nell'ordine: àncora, foto dello scaffale (vuoto = niente foto). */
export const brandSections: Array<{ brand: Brand; anchor: 'stmnt' | 'kerastase' | 'loreal'; photo?: Img }> = [
  { brand: 'STMNT', anchor: 'stmnt' },
  {
    brand: 'Kérastase',
    anchor: 'kerastase',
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
  { brand: "L'Oréal Professionnel", anchor: 'loreal' },
];
