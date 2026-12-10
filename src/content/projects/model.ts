import type { StaticImageData } from 'next/image';

export const projectCategories = {
  game: 'Videojuegos',
  web: 'Desarrollo web',
  software: 'Software y aplicaciones',
} as const;
export const projectTypes = {
  game: 'Videojuego',
  system: 'Sistema de gameplay',
  demo: 'Demostración técnica',
  prototype: 'Prototipo de videojuego',
  website: 'Sitio web',
  institutional: 'Sitio institucional',
  business: 'Sitio de servicios',
  restaurant: 'Sitio de restaurante',
  studio: 'Sitio de estudio de videojuegos',
  brand: 'Catálogo de marca',
  agency: 'Sitio de agencia',
  pwa: 'Aplicación web progresiva',
  institutionalApp: 'Aplicación institucional / PWA',
  mobileMiniGame: 'Minijuego móvil',
  adaptation: 'Adaptación de videojuego',
  webapp: 'Aplicación web',
  desktop: 'Aplicación de escritorio',
  tool: 'Herramienta de software',
} as const;
export const projectStatuses = {
  published: 'Publicado',
  internal: 'Uso institucional privado',
  completed: 'Completado',
  development: 'En desarrollo',
  prototype: 'Prototipo',
  upcoming: 'Próximamente',
  unreleased: 'Sin publicar',
  archived: 'Archivado',
  cancelled: 'Cancelado',
} as const;
export const contentStatuses = {
  verified: 'Verificado',
  draft: 'Borrador',
} as const;
export const releaseStatuses = {
  released: 'Lanzado',
  production: 'Publicado',
  maintained: 'Publicado y mantenido',
  demo: 'Demo publicada',
  unreleased: 'Sin publicar',
  unavailable: 'Demo no disponible',
} as const;
export type ReleaseStatus = keyof typeof releaseStatuses;
export const organizations = {
  personal: 'Proyecto personal',
  collaborative: 'Proyecto colaborativo',
  alphyfyGames: 'Alphyfy Games',
  alphyfyStudios: 'Alphyfy Studios',
  oneSimpleGame: '1 Simple Game',
  pinkBearGames: 'Pink Bear Games',
  bigMonsterGames: 'BigMonsterGames',
  tecsum: 'TECSUM',
} as const;

export type ProjectCategory = keyof typeof projectCategories;
export type ContentStatus = keyof typeof contentStatuses;
export type DiagramStyle =
  'movement' | 'arcade' | 'layout' | 'calendar' | 'files' | 'board' | 'flow';
export interface Diagram {
  kind: 'diagram';
  style: DiagramStyle;
  caption: string;
  labels: [string, string, string];
}
export type ProjectCover =
  | {
      kind: 'image' | 'gif';
      src: StaticImageData | string;
      alt: string;
      caption: string;
    }
  | Diagram;
export type ProjectMedia =
  | ProjectCover
  | {
      kind: 'video';
      src: string;
      caption: string;
      poster?: string;
      captions?: string;
    }
  | {
      kind: 'external-video';
      href: string;
      caption: string;
      poster?: string;
      youtubeId?: string;
    };
export interface TechnicalSection {
  title: string;
  description: string;
  implementation?: string;
  technologies?: string[];
  code?: { language: string; source: string };
  figure?: ProjectCover;
  media?: ProjectMedia[];
}
export interface ProjectChallenge {
  problem: string;
  solution: string;
}
export interface ProjectLink {
  kind: 'play' | 'website' | 'source' | 'resource';
  label: string;
  href: string;
  unavailable?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  projectType: keyof typeof projectTypes;
  status: keyof typeof projectStatuses;
  release?: ReleaseStatus;
  contentStatus: ContentStatus;
  /** Permiso para presentar la ficha, independiente del acceso a la aplicación. */
  confidential?: boolean;
  featuredOrder?: number;
  metric?: { value: number; label: string; source: string; updatedAt?: string };
  organization: keyof typeof organizations;
  role: string | null;
  genre: string | null;
  scope?: string;
  platform: string;
  framework: string;
  timeline?: string;
  technologies: [string, ...string[]];
  cover?: ProjectCover;
  headerCover?: ProjectCover;
  galleryTitle?: string;
  galleryDescription?: string;
  media?: ProjectMedia[];
  links?: ProjectLink[];
  objectives?: string[];
  contributions?: string[];
  technicalChallenge?: string;
  modules?: TechnicalSection[];
  challenges?: ProjectChallenge[];
  results?: string;
  learnings?: string[];
  limitations?: string;
  nextSteps?: string;
  editorialNote?: string;
}
