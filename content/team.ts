import { DATI } from './dati';
import type { Img } from './types';

/** I tre settori del salone, nell'ordine in cui "Quiénes somos" li elenca. */
export const teamSectors = ['barberia', 'peluqueria', 'estetica'] as const;
export type TeamSector = (typeof teamSectors)[number];

export type TeamMember = {
  /** Testi in messages: about.team.<key>.role, .text, .alt */
  key: 'carlos' | 'arturo' | 'mayte' | 'pau';
  name: string;
  /** Il suo settore (Paro, 29 dicembre 2026): stessi nomi dei gruppi del listino, home.services.groups.<sector>. */
  sector: TeamSector;
  image: Omit<Img, 'alt'>;
};

/** Foto grande di Carlos al lavoro per "Quiénes somos". [DA_CLIENTE] */
export const carlosPhoto: Omit<Img, 'alt'> = {
  src: '/images/equipo/carlos.jpg',
  width: 1600,
  height: 1067,
};

/** In home, "El salón de Carlos": finché manca la foto di Carlos, il lavatesta (IMG_0614, 4:5). */
export const salonPhoto: Omit<Img, 'alt'> = {
  src: '/images/equipo/salon-lavacabezas.jpg',
  width: 1080,
  height: 1350,
};

/** Pau al lavoro (sopracciglia a un cliente), foto del 10 ottobre 2026: in "Esto es Kriado". */
export const brandPhoto: Omit<Img, 'alt'> = {
  src: '/images/equipo/kriado-trabajo.jpg',
  width: 1080,
  height: 1350,
};

/** Finché manca la foto di Carlos, "Quiénes somos" apre con il salone vero invece che con un segnaposto. */
export const aboutFallbackPhoto: Omit<Img, 'alt'> = {
  src: '/images/recorrido/cala-ratjada-04-salon-h.jpg',
  width: 1600,
  height: 1067,
};

/**
 * "El equipo" in "Quiénes somos", in quest'ordine (Paro, 9 novembre 2026): Carlos, Arturo (barbero estilista),
 * Mayte (estética: i suoi servizi sono nel listino, gruppo "estetica"), Pau.
 * Ritratti sul muro bianco del salone, in bianco e nero (luce uniforme tra quattro scatti diversi), 4:5, occhi alla stessa altezza.
 */
export const team: TeamMember[] = [
  {
    key: 'carlos',
    name: DATI.titular,
    sector: 'barberia',
    image: { src: '/images/equipo/retrato-carlos.jpg', width: 1080, height: 1350 },
  },
  {
    key: 'arturo',
    name: 'Arturo González',
    sector: 'barberia',
    image: { src: '/images/equipo/retrato-arturo.jpg', width: 1032, height: 1290 },
  },
  {
    key: 'mayte',
    name: 'Mayte Almada',
    sector: 'estetica',
    image: { src: '/images/equipo/retrato-mayte.jpg', width: 784, height: 980 },
  },
  {
    key: 'pau',
    name: 'Pau',
    sector: 'peluqueria',
    image: { src: '/images/equipo/retrato-pau.jpg', width: 1080, height: 1350 },
  },
];

/** Nome di battesimo ("Arturo González" → "Arturo"): così "Quiénes somos" elenca chi lavora in ogni settore. */
export const firstName = (member: TeamMember) => member.name.split(' ')[0] ?? member.name;
