import { Suspense, lazy, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { SCREENS, screenByBoard } from './screens';
import type { Screen } from './screens';

declare global {
  interface Window {
    /** Set by a screen just before it follows a link to another screen: what to open there. */
    __ltGoKey?: string | null;
    /** Registered by a screen that can open a given view on arrival. */
    __ltRunGo?: (key: string) => void;
  }
}

export const screenHref = (id: string, go?: string | null) =>
  `?screen=${encodeURIComponent(id)}${go ? `&go=${encodeURIComponent(go)}` : ''}`;

/** Links between artboards (`<a href="PlaceVideo.dc.html">`) become links between screens. */
function useBoardLinks(current: Screen) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href$=".dc.html"]');
      if (!a) return;
      e.preventDefault();
      const target = screenByBoard(a.getAttribute('href')!.split('/').pop()!);
      if (!target || target.id === current.id) return;
      // Let the screen's own click handler run first: it may set the view to open there.
      setTimeout(() => {
        const go = window.__ltGoKey;
        window.__ltGoKey = null;
        window.location.assign(screenHref(target.id, go));
      }, 0);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [current]);
}

/** Shrinks a fixed-size design to fit the window, like the prototype does for itself. */
function Fit({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  const [zoom, setZoom] = useState(1);
  useLayoutEffect(() => {
    const fit = () => setZoom(Math.min(1, window.innerWidth / width, window.innerHeight / height));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [width, height]);
  return <div style={{ width, height, zoom: zoom < 0.999 ? Math.floor(zoom * 1000) / 1000 : undefined }}>{children}</div>;
}

function ScreenView({ screen, go }: { screen: Screen; go: string | null }) {
  const Component = useMemo(() => lazy(screen.load), [screen]);
  const ran = useRef(false);
  useEffect(() => {
    document.title = `Le Temps — ${screen.title}`;
    if (!go || ran.current) return;
    // Wait for the screen to mount and register its handler.
    const id = setInterval(() => {
      if (window.__ltRunGo) {
        ran.current = true;
        clearInterval(id);
        window.__ltRunGo(go);
      }
    }, 50);
    return () => clearInterval(id);
  }, [screen, go]);
  const body = <Component {...screen.props} />;
  return <Suspense fallback={null}>{screen.selfFit ? body : <Fit width={screen.width} height={screen.height}>{body}</Fit>}</Suspense>;
}

export default function App() {
  const params = new URLSearchParams(window.location.search);
  // No intro page: the iPhone prototype is the entry point.
  const screen = SCREENS.find((s) => s.id === params.get('screen')) ?? SCREENS[0];
  useBoardLinks(screen);
  return <ScreenView screen={screen} go={params.get('go')} />;
}
