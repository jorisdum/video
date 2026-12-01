import type { ComponentType } from 'react';

export type ScreenId = 'iphone' | 'ipad' | 'desktop' | 'article-augmente' | 'place-video' | 'desk-short';

export interface Screen {
  id: ScreenId;
  title: string;
  description: string;
  /** Design size in CSS px (the artboard frame). */
  width: number;
  height: number;
  /** The screen scales itself to the window; otherwise the app shell does it. */
  selfFit?: boolean;
  /** Artboard file name in the design canvas, used by links between screens. */
  board: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  load: () => Promise<{ default: ComponentType<any> }>;
  props?: Record<string, unknown>;
}

const videoPrototype = () => import('./screens/VideoPrototype/VideoPrototype.jsx');

export const SCREENS: Screen[] = [
  {
    id: 'iphone',
    title: 'Prototype vidéo — iPhone',
    description: 'Home et expérience vidéo : vidéo en une, lecteur vertical, fil mixte, push vidéo, formats longs.',
    width: 1180,
    height: 960,
    selfFit: true,
    board: 'Main.dc.html',
    load: videoPrototype,
    props: { device: 'phone' },
  },
  {
    id: 'ipad',
    title: 'Prototype vidéo — iPad (app)',
    description: 'Le même prototype dans l’app iPad.',
    width: 1960,
    height: 1320,
    selfFit: true,
    board: 'Tablet.dc.html',
    load: videoPrototype,
    props: { device: 'tablet' },
  },
  {
    id: 'desktop',
    title: 'Prototype vidéo — Desktop (web)',
    description: 'Le même prototype sur le site web.',
    width: 2240,
    height: 1060,
    selfFit: true,
    board: 'Desktop.dc.html',
    load: videoPrototype,
    props: { device: 'desktop' },
  },
  {
    id: 'article-augmente',
    title: 'Article augmenté — studio de publication',
    description: 'De l’article écrit aux briques proposées par l’IA, puis aux autres formats.',
    width: 1680,
    height: 960,
    board: 'ArticleAugmente.dc.html',
    load: () => import('./screens/ArticleAugmente/ArticleAugmente.jsx'),
  },
  {
    id: 'place-video',
    title: 'Place de la vidéo',
    description: 'Chacun choisit la place de la vidéo ; la une reste éditorialisée.',
    width: 1180,
    height: 960,
    board: 'PlaceVideo.dc.html',
    load: () => import('./screens/PlaceVideo/PlaceVideo.jsx'),
  },
  {
    id: 'desk-short',
    title: 'Miniature vidéo · Outil du desk',
    description: 'Choisir l’image d’appel d’un article : photo, vidéo de la banque ou vidéo générée.',
    width: 1680,
    height: 900,
    board: 'DeskShort.dc.html',
    load: () => import('./screens/DeskShort/DeskShort.jsx'),
  },
];

export const screenById = (id: string | null) => SCREENS.find((s) => s.id === id) ?? null;
export const screenByBoard = (board: string) => SCREENS.find((s) => s.board === board) ?? null;
