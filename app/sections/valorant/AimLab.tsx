// /valorant/aim-lab: the page around the aim lab. The lab itself (Aim.tsx and its 3D room) is a file of its own that only this page
// loads, so Discover, which shares its code with the other tools, stays light.
import { lazy, Suspense } from 'react';
import { useHydrated } from '~/shell/useHydrated';
import { Banner } from './Banner';

const Lab = lazy(() => import('./Aim'));

export const AimLab = () => (
  <>
    <Banner agent="jett" color="#25607a" title="Aim Lab">Six tasks of one minute each, at your own sensitivity. After a round you see where your shots land.</Banner>
    <div className="vb vb-aim">{useHydrated() && <Suspense fallback={null}><Lab /></Suspense>}</div>
  </>
);
