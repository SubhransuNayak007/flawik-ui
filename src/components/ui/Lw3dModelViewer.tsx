// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export interface ModelViewerProps {
  className?: string;
  autoRotate?: boolean;
  wireframe?: boolean;
}

export function ThreeDModelViewer({
  className = '',
  autoRotate = true,
  wireframe = false,
}: ModelViewerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'knot' | 'torus' | 'icosa'>('knot');
  const [wire, setWire] = useState(wireframe);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const width = host.clientWidth || 320;
    const height = host.clientHeight || 280;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 4.2;

    const geo =
      mode === 'knot'
        ? new THREE.TorusKnotGeometry(0.95, 0.28, 128, 24)
        : mode === 'torus'
        ? new THREE.TorusGeometry(1.05, 0.36, 32, 80)
        : new THREE.IcosahedronGeometry(1.25, 1);

    const mat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d4,
      metalness: 0.72,
      roughness: 0.24,
      wireframe: wire,
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x4da3ff, 1.4);
    rim.position.set(-4, -2, 2);
    scene.add(rim);
    scene.add(new THREE.AmbientLight(0x404040, 1.1));

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let rotX = 0.35;
    let rotY = 0.6;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      rotY += (e.clientX - lastX) * 0.01;
      rotX += (e.clientY - lastY) * 0.01;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };
    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!dragging && autoRotate) rotY += 0.008;
      mesh.rotation.x = rotX;
      mesh.rotation.y = rotY;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [mode, wire, autoRotate]);

  return (
    <div className={`relative h-[280px] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] ${className}`}>
      <div ref={hostRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 p-1 backdrop-blur">
        {(['knot', 'torus', 'icosa'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] ${
              mode === m
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {m}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setWire((v) => !v)}
          className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] ${
            wire ? 'bg-[var(--component-accent-fill)] text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          wire
        </button>
      </div>
    </div>
  );
}

export default ThreeDModelViewer;
