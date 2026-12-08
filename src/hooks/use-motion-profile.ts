// @polsia:user-owned — Detects reduced-motion preference and low-end device signals.
'use client';

import * as React from 'react';

export interface MotionProfile {
  /** True only when enhanced cinematic pinning/parallax should run. */
  cinematic: boolean;
  /** True when user or device requests static flat fallback. */
  reduced: boolean;
  /** True when desktop pointer-fine device supports custom cursor & magnetic hover. */
  finePointer: boolean;
}

export function useMotionProfile(): MotionProfile {
  const [profile, setProfile] = React.useState<MotionProfile>({
    cinematic: false,
    reduced: true,
    finePointer: false,
  });

  React.useEffect(() => {
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    function evaluate() {
      const nav = window.navigator as Navigator & {
        deviceMemory?: number;
        connection?: { saveData?: boolean };
      };
      const lowCores = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2;
      const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;
      const saveData = Boolean(nav.connection?.saveData);
      const isReduced = reducedQuery.matches || lowCores || lowMem || saveData;

      setProfile({
        cinematic: !isReduced,
        reduced: isReduced,
        finePointer: pointerQuery.matches && !isReduced,
      });
    }

    evaluate();
    reducedQuery.addEventListener('change', evaluate);
    pointerQuery.addEventListener('change', evaluate);
    return () => {
      reducedQuery.removeEventListener('change', evaluate);
      pointerQuery.removeEventListener('change', evaluate);
    };
  }, []);

  return profile;
}
