// Each iteration is a frozen copy of the whole prototype (src/iterations/itN), so earlier
// iterations stay viewable exactly as they were shown. The last one in the list is the current one.
import type { ComponentType } from 'react';
import type { ScreenId } from './screens';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loader = () => Promise<{ default: ComponentType<any> }>;

export interface Iteration {
  n: number;
  /** When it was frozen, as shown in the menu. */
  date: string;
  load: Record<ScreenId, Loader>;
  /** What changed since the previous iteration, grouped by screen. */
  changes?: { screen: string; items: string[] }[];
}

const it2Video: Loader = () => import('./iterations/it2/VideoPrototype/VideoPrototype.jsx');
const it3Video: Loader = () => import('./iterations/it3/VideoPrototype/VideoPrototype.jsx');

export const ITERATIONS: Iteration[] = [
  {
    n: 2,
    date: '2 décembre 2026',
    load: {
      iphone: it2Video,
      ipad: it2Video,
      desktop: it2Video,
      'article-augmente': () => import('./iterations/it2/ArticleAugmente/ArticleAugmente.jsx'),
      'place-video': () => import('./iterations/it2/PlaceVideo/PlaceVideo.jsx'),
      'desk-short': () => import('./iterations/it2/DeskShort/DeskShort.jsx'),
    },
  },
  {
    n: 3,
    date: '3 décembre 2026',
    load: {
      iphone: it3Video,
      ipad: it3Video,
      desktop: it3Video,
      'article-augmente': () => import('./iterations/it3/ArticleAugmente/ArticleAugmente.jsx'),
      'place-video': () => import('./iterations/it3/PlaceVideo/PlaceVideo.jsx'),
      'desk-short': () => import('./iterations/it3/DeskShort/DeskShort.jsx'),
    },
    changes: [
      {
        screen: 'Home (iPhone, iPad, desktop)',
        items: [
          'Nouveau bouton de démo « Lecture simultanée » : toutes les boucles vidéo visibles jouent en même temps, sans son.',
          'L’entrée « Push Android » est retirée du menu de démo de l’iPhone.',
        ],
      },
      {
        screen: 'Page Vidéo — desktop',
        items: [
          'La mosaïque est organisée en rubriques avec « Voir plus » : Les dernières vidéos, L’actualité, Lives et webinaires.',
          'Lives et webinaires : badges « En direct », « Rediffusion », « À venir » et « Replay ».',
          'Nouveau texte d’introduction : « Nos dernières vidéos, l’actualité, les lives et les webinaires. »',
        ],
      },
      {
        screen: 'Lecteur vidéo',
        items: [
          'La liste des vidéos devient un panneau latéral pleine hauteur, flouté, qui glisse depuis le bord.',
          'Chaque entrée affiche le titre de la vidéo (sur deux lignes) au lieu de l’heure.',
          'Les vidéos sans article associé n’affichent plus « Lire l’article ».',
          'Le sélecteur de format ne montre que les formats disponibles pour la vidéo.',
        ],
      },
      {
        screen: 'Article augmenté, Place de la vidéo, Miniature vidéo',
        items: ['Inchangés.'],
      },
    ],
  },
];

export const LATEST = ITERATIONS[ITERATIONS.length - 1];
export const iterationByN = (n: string | null) => ITERATIONS.find((i) => String(i.n) === n) ?? null;
