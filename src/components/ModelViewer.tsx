import { useEffect, useRef, useState } from 'react';

// Renders a parts bundle packed by DeepCrop's cad/pack_viewer.py: [{ name, color, stl_base64 }].
// three.js is loaded only once the viewer scrolls near the screen, so it stays out of the main bundle.
type Part = { name: string; color: string; stl_base64: string };

// Parts left out of the portfolio view: the wall adapter and its long USB lead sit far from the unit.
const SKIP = new Set(['adapter', 'cable_usb']);

function decode(b64: string) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

export function ModelViewer({ src, label }: { src: string; label: string }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    const start = async () => {
      setState('loading');
      try {
        const [THREE, { OrbitControls }, { STLLoader }, parts] = await Promise.all([
          import('three'),
          import('three/examples/jsm/controls/OrbitControls.js'),
          import('three/examples/jsm/loaders/STLLoader.js'),
          fetch(src).then((r) => {
            if (!r.ok) throw new Error(`model ${r.status}`);
            return r.json() as Promise<Part[]>;
          })
        ]);
        if (cancelled) return;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, 1, 10, 8000);
        camera.position.set(1000, 640, 930);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.target.set(55, 330, 0);
        controls.enableDamping = true;
        controls.enablePan = false;
        // No wheel zoom: it would trap page scrolling over the canvas
        controls.enableZoom = false;
        controls.autoRotate = !reduceMotion;
        controls.autoRotateSpeed = 0.6;
        controls.minPolarAngle = Math.PI * 0.15;
        controls.maxPolarAngle = Math.PI * 0.55;
        // Stop spinning once someone grabs it
        controls.addEventListener('start', () => (controls.autoRotate = false));
        controls.update();
        // OrbitControls sets touch-action: none, which traps a phone user's scroll on the canvas.
        // pan-y hands vertical swipes back to the page; horizontal drags still rotate the model.
        renderer.domElement.style.touchAction = 'pan-y';

        scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b2a4, 1.05));
        const sun = new THREE.DirectionalLight(0xffffff, 1.1);
        sun.position.set(500, 1100, 700);
        scene.add(sun);
        const rim = new THREE.DirectionalLight(0xfff1e6, 0.45);
        rim.position.set(-700, 400, -600);
        scene.add(rim);

        // CAD is Z-up in millimetres; three.js is Y-up.
        const model = new THREE.Group();
        model.rotation.x = -Math.PI / 2;
        scene.add(model);

        const loader = new STLLoader();
        for (const p of parts) {
          if (SKIP.has(p.name)) continue;
          const translucent = p.name === 'case_lid';
          const mesh = new THREE.Mesh(
            loader.parse(decode(p.stl_base64)),
            new THREE.MeshStandardMaterial({
              color: p.color,
              roughness: 0.6,
              metalness: p.name === 'esp32_parts' ? 0.45 : 0.04,
              transparent: translucent,
              opacity: translucent ? 0.4 : 1,
              depthWrite: !translucent,
              side: THREE.DoubleSide
            })
          );
          model.add(mesh);
        }

        const resize = () => {
          const w = mount.clientWidth;
          const h = mount.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          renderer.domElement.style.width = '100%';
          renderer.domElement.style.height = '100%';
          camera.aspect = w / h;
          camera.fov = w / h < 0.9 ? 36 : 30;
          camera.updateProjectionMatrix();
        };
        const ro = new ResizeObserver(resize);
        ro.observe(mount);
        resize();

        // Render only while the viewer is on screen
        let visible = true;
        const vis = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
        vis.observe(mount);

        let raf = 0;
        const loop = () => {
          if (visible) {
            controls.update();
            renderer.render(scene, camera);
          }
          raf = requestAnimationFrame(loop);
        };
        loop();
        setState('ready');

        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          vis.disconnect();
          controls.dispose();
          scene.traverse((o) => {
            if (o instanceof THREE.Mesh) {
              o.geometry.dispose();
              (o.material as InstanceType<typeof THREE.Material>).dispose();
            }
          });
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        if (!cancelled) setState('error');
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          void start();
        }
      },
      { rootMargin: '300px' }
    );
    io.observe(mount);

    return () => {
      cancelled = true;
      io.disconnect();
      cleanup?.();
    };
  }, [src]);

  return (
    <div className="model-viewer">
      <div ref={mountRef} className="model-canvas" role="img" aria-label={label} />
      {state !== 'ready' ? (
        <p className="model-status" aria-live="polite">
          {state === 'error' ? 'The 3D model could not be loaded.' : 'Loading 3D model…'}
        </p>
      ) : null}
    </div>
  );
}
