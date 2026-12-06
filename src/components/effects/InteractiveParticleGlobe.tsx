import { useEffect, useRef, useState } from 'react';
import { Globe2 } from 'lucide-react';
import { usePointerCapability } from '../../hooks/usePointerCapability';

export function InteractiveParticleGlobe() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [webglActive, setWebglActive] = useState(false);
  const { allowWebGL } = usePointerCapability();

  useEffect(() => {
    const el = mountRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!allowWebGL || !mountRef.current) return;

    let cancelled = false;
    let rafId = 0;
    let rendererCleanup: (() => void) | null = null;

    async function initGlobe() {
      const container = mountRef.current;
      if (!container) return;

      try {
        const THREE = await import('three');
        if (cancelled || !mountRef.current) return;

        const width = container.clientWidth || 320;
        const height = container.clientHeight || 320;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.z = 3.4;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        // Fibonacci sphere particle distribution
        const particleCount = 460;
        const positions = new Float32Array(particleCount * 3);
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < particleCount; i += 1) {
          const y = 1 - (i / (particleCount - 1)) * 2;
          const radius = Math.sqrt(1 - y * y);
          const theta = goldenAngle * i;
          positions[i * 3] = Math.cos(theta) * radius * 1.15;
          positions[i * 3 + 1] = y * 1.15;
          positions[i * 3 + 2] = Math.sin(theta) * radius * 1.15;
        }

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const mat = new THREE.PointsMaterial({
          color: 0x0759d1,
          size: 0.042,
          transparent: true,
          opacity: 0.9,
        });
        const points = new THREE.Points(geo, mat);
        group.add(points);

        // Inner wireframe sphere
        const wireGeo = new THREE.SphereGeometry(1.12, 18, 14);
        const wireMat = new THREE.MeshBasicMaterial({
          color: 0x2684ff,
          wireframe: true,
          transparent: true,
          opacity: 0.18,
        });
        const wireMesh = new THREE.Mesh(wireGeo, wireMat);
        group.add(wireMesh);

        // Outer tilted ring
        const ringGeo = new THREE.TorusGeometry(1.42, 0.012, 8, 72);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0x092b59,
          transparent: true,
          opacity: 0.22,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.6;
        ring.rotation.y = 0.35;
        group.add(ring);

        let targetX = 0;
        let targetY = 0;
        const onPointerMove = (e: PointerEvent) => {
          const rect = container.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
          targetX = ny * 0.45;
          targetY = nx * 0.65;
        };
        container.addEventListener('pointermove', onPointerMove);

        const onResize = () => {
          if (!container) return;
          const w = container.clientWidth || 320;
          const h = container.clientHeight || 320;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener('resize', onResize);

        if (!cancelled) setWebglActive(true);

        const animate = () => {
          if (cancelled) return;
          rafId = requestAnimationFrame(animate);
          group.rotation.y += 0.004 + (targetY - group.rotation.y) * 0.03;
          group.rotation.x += (targetX - group.rotation.x) * 0.04;
          renderer.render(scene, camera);
        };
        animate();

        rendererCleanup = () => {
          cancelAnimationFrame(rafId);
          container.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('resize', onResize);
          geo.dispose();
          mat.dispose();
          wireGeo.dispose();
          wireMat.dispose();
          ringGeo.dispose();
          ringMat.dispose();
          renderer.dispose();
        };
      } catch {
        setWebglActive(false);
      }
    }

    if (inView) {
      initGlobe();
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      rendererCleanup?.();
    };
  }, [allowWebGL, inView]);

  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-3xl border border-[#DCE8F7] bg-gradient-to-br from-[#F1F7FF] via-white to-[#DCE8F7]/40 sm:h-76">
      <div
        ref={mountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D global technology particle network"
      />
      {!webglActive ? (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-2 border-dashed border-[#2684FF]/50 bg-white/80 shadow-inner">
            <Globe2 className="h-16 w-16 text-[#0759D1]" />
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#092B59]">
            Connected Digital Engineering • Hyderabad &amp; Beyond
          </p>
        </div>
      ) : null}
      <span className="pointer-events-none absolute bottom-3 left-4 rounded-full border border-[#DCE8F7] bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0759D1] backdrop-blur-sm">
        Hyderabad • Global Delivery
      </span>
    </div>
  );
}
