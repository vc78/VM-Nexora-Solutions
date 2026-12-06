import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export function usePointerCapability() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [isWideEnoughForWebGL, setIsWideEnoughForWebGL] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const pointerMq = window.matchMedia('(pointer: fine)');
    const widthMq = window.matchMedia('(min-width: 768px)');

    const update = () => {
      setHasFinePointer(pointerMq.matches);
      const cores = navigator.hardwareConcurrency ?? 4;
      setIsWideEnoughForWebGL(widthMq.matches && cores >= 2);
    };

    update();
    pointerMq.addEventListener('change', update);
    widthMq.addEventListener('change', update);
    return () => {
      pointerMq.removeEventListener('change', update);
      widthMq.removeEventListener('change', update);
    };
  }, []);

  return {
    prefersReducedMotion,
    hasFinePointer,
    allowCursorEffects: hasFinePointer && !prefersReducedMotion,
    allowWebGL: isWideEnoughForWebGL && !prefersReducedMotion,
  };
}
