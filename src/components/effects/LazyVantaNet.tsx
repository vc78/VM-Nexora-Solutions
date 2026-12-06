import { useEffect, useRef, useState } from 'react';
import { usePointerCapability } from '../../hooks/usePointerCapability';

interface VantaInstance {
  destroy: () => void;
}

type VantaNetFactory = (opts: Record<string, unknown>) => VantaInstance;

function resolveVantaNetFactory(mod: Record<string, unknown>): VantaNetFactory | null {
  if (typeof mod.default === 'function') {
    return mod.default as VantaNetFactory;
  }
  const nested = mod.default as { default?: unknown } | undefined;
  if (nested && typeof nested.default === 'function') {
    return nested.default as VantaNetFactory;
  }
  const winVanta = (window as unknown as { VANTA?: { NET?: unknown } }).VANTA;
  if (winVanta && typeof winVanta.NET === 'function') {
    return winVanta.NET as VantaNetFactory;
  }
  return null;
}

export function LazyVantaNet() {
  const vantaMountRef = useRef<HTMLDivElement>(null);
  const [vantaReady, setVantaReady] = useState(false);
  const { allowWebGL } = usePointerCapability();

  useEffect(() => {
    if (!allowWebGL || !vantaMountRef.current) return;

    let cancelled = false;
    let effect: VantaInstance | null = null;

    async function initVanta() {
      const mountNode = vantaMountRef.current;
      if (!mountNode) return;

      try {
        // Verify WebGL context availability before loading heavy modules
        const probe = document.createElement('canvas');
        const gl =
          probe.getContext('webgl2') ||
          probe.getContext('webgl') ||
          probe.getContext('experimental-webgl');
        if (!gl) return;

        const THREE = await import('three');
        if (cancelled || !vantaMountRef.current) return;

        (window as unknown as { THREE?: typeof THREE }).THREE = THREE;
        const vantaModule = (await import('vanta/dist/vanta.net.min')) as Record<string, unknown>;
        if (cancelled || !vantaMountRef.current) return;

        const createNet = resolveVantaNetFactory(vantaModule);
        if (!createNet) return;

        effect = createNet({
          el: vantaMountRef.current,
          THREE,
          mouseControls: true,
          touchControls: false,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x2684ff,
          backgroundColor: 0xf1f7ff,
          points: 7.0,
          maxDistance: 20.0,
          spacing: 19.0,
          showDots: true,
        });
        if (!cancelled) setVantaReady(true);
      } catch {
        // Gracefully fall back to CSS gradient mesh + SVG particle network
      }
    }

    const timer = window.setTimeout(initVanta, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (effect) {
        effect.destroy();
      }
      setVantaReady(false);
    };
  }, [allowWebGL]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Dedicated WebGL Vanta Mount */}
      <div
        ref={vantaMountRef}
        className={`absolute inset-0 transition-opacity duration-500 ${
          vantaReady ? 'opacity-90' : 'opacity-0'
        }`}
      />

      {/* Lightweight CSS Gradient Mesh + Particle Fallback (always present before/without WebGL) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          vantaReady ? 'opacity-15' : 'opacity-100'
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(38,132,255,0.14),transparent_48%),radial-gradient(circle_at_82%_26%,rgba(7,89,209,0.12),transparent_45%),radial-gradient(circle_at_55%_85%,rgba(38,132,255,0.1),transparent_50%)]" />
        <svg
          className="h-full w-full opacity-35"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#2684FF" strokeOpacity="0.28" strokeWidth="1">
            <line x1="120" y1="110" x2="310" y2="190" />
            <line x1="310" y1="190" x2="540" y2="95" />
            <line x1="540" y1="95" x2="760" y2="210" />
            <line x1="760" y1="210" x2="1040" y2="120" />
            <line x1="310" y1="190" x2="430" y2="380" />
            <line x1="760" y1="210" x2="660" y2="410" />
            <line x1="430" y1="380" x2="660" y2="410" />
            <line x1="660" y1="410" x2="960" y2="390" />
            <line x1="960" y1="390" x2="1040" y2="120" />
          </g>
          <g fill="#0759D1" fillOpacity="0.45">
            <circle cx="120" cy="110" r="4" />
            <circle cx="310" cy="190" r="4.5" />
            <circle cx="540" cy="95" r="4" />
            <circle cx="760" cy="210" r="5" />
            <circle cx="1040" cy="120" r="4" />
            <circle cx="430" cy="380" r="4" />
            <circle cx="660" cy="410" r="4.5" />
            <circle cx="960" cy="390" r="4" />
          </g>
        </svg>
      </div>

      {/* Soft white bottom fade into page content */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent" />
    </div>
  );
}
