"use client";

import { useEffect, useRef } from "react";
import styles from "./styles.module.css";

interface ThreeEmblemProps {
  triggerId: string;
}

export function ThreeEmblem({ triggerId }: ThreeEmblemProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let disposed = false;
    let animId = 0;
    let cleanupFns: Array<() => void> = [];

    async function init() {
      const canvas = canvasRef.current;
      if (!canvas || typeof window === "undefined" || window.innerWidth < 768) return;

      const [THREE, gsapMod, { ScrollTrigger }] = await Promise.all([
        import("three"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;

      const gsap = gsapMod.gsap;
      gsap.registerPlugin(ScrollTrigger);

      const cs = getComputedStyle(canvas);
      const primaryColor = cs.getPropertyValue("--rk-fh-violet").trim() || cs.getPropertyValue("--rk-accent").trim();
      const deepColor = cs.getPropertyValue("--rk-fh-violet-deep").trim() || primaryColor;

      const sizes = { width: window.innerWidth / 3, height: window.innerHeight / 3 };
      const camera = new THREE.PerspectiveCamera(12, sizes.width / sizes.height, 1, 100);
      camera.position.z = 20;

      const scene = new THREE.Scene();
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch {
        return;
      }
      renderer.setSize(sizes.width, sizes.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const frontMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(primaryColor || "purple") });
      const sideMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(deepColor || "indigo") });

      const group = new THREE.Group();
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.34, 0.42), [sideMat, sideMat, sideMat, sideMat, frontMat, frontMat]);
      topBar.position.set(0, 1.05, 0);
      const baseBar = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.3, 0.42), [sideMat, sideMat, sideMat, sideMat, frontMat, frontMat]);
      baseBar.position.set(0, -1.05, 0);
      const centerCol = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.85, 0.42), [sideMat, sideMat, sideMat, sideMat, frontMat, frontMat]);
      const leftStrut = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.9, 0.38), [sideMat, sideMat, sideMat, sideMat, frontMat, frontMat]);
      leftStrut.position.set(-0.56, -0.1, 0);
      leftStrut.rotation.z = -0.62;
      const rightStrut = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.9, 0.38), [sideMat, sideMat, sideMat, sideMat, frontMat, frontMat]);
      rightStrut.position.set(0.56, -0.1, 0);
      rightStrut.rotation.z = 0.62;

      group.add(topBar, baseBar, centerCol, leftStrut, rightStrut);
      scene.add(group);

      let targetX = 0;
      let targetY = 0;
      const onMouseMove = (e: MouseEvent) => {
        const hx = window.innerWidth / 2;
        const hy = window.innerHeight / 2;
        targetX = ((e.clientX - hx) / hx) * 0.45;
        targetY = -((e.clientY - hy) / hy) * 0.45;
      };
      window.addEventListener("mousemove", onMouseMove, { passive: true });

      const triggerEl = document.getElementById(triggerId);
      if (triggerEl) {
        const tween = gsap.to(group.rotation, {
          scrollTrigger: { trigger: triggerEl, start: "top center", end: "bottom center", scrub: true },
          y: -2 * Math.PI,
          ease: "none",
        });
        cleanupFns.push(() => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
      }

      const onResize = () => {
        if (window.innerWidth < 768) return;
        sizes.width = window.innerWidth / 3;
        sizes.height = window.innerHeight / 3;
        camera.aspect = sizes.width / sizes.height;
        camera.updateProjectionMatrix();
        renderer.setSize(sizes.width, sizes.height);
      };
      window.addEventListener("resize", onResize);

      cleanupFns.push(
        () => window.removeEventListener("mousemove", onMouseMove),
        () => window.removeEventListener("resize", onResize),
        () => renderer.dispose(),
      );

      const animate = () => {
        if (disposed) return;
        animId = window.requestAnimationFrame(animate);
        camera.position.x += 0.08 * (targetX / 2 - camera.position.x);
        camera.position.y += 0.08 * (targetY / 2 - camera.position.y);
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      };
      animate();
    }

    init().catch(() => {});

    return () => {
      disposed = true;
      if (animId) window.cancelAnimationFrame(animId);
      cleanupFns.forEach((fn) => fn());
      cleanupFns = [];
    };
  }, [triggerId]);

  return (
    <div className={styles.webglCell} aria-hidden="true">
      <div className={styles.webglContainer}>
        <div>
          <canvas ref={canvasRef} className={styles.canvas} />
        </div>
      </div>
    </div>
  );
}
