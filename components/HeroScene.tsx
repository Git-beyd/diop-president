'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070707, 0.08);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.92,
      roughness: 0.28,
      emissive: 0x3a2a08,
      emissiveIntensity: 0.4,
    });
    const goldLightMat = new THREE.MeshStandardMaterial({
      color: 0xf5d05e,
      metalness: 1,
      roughness: 0.15,
      emissive: 0x7a5a18,
      emissiveIntensity: 0.8,
      flatShading: true,
    });

    const ringGroup = new THREE.Group();
    scene.add(ringGroup);

    const r1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.6, 0.07, 20, 140),
      goldMat
    );
    ringGroup.add(r1);
    const r2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.035, 16, 120),
      goldMat
    );
    r2.rotation.x = Math.PI / 2.4;
    ringGroup.add(r2);
    const r3 = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.035, 16, 120),
      goldMat
    );
    r3.rotation.x = -Math.PI / 2.4;
    ringGroup.add(r3);
    const r4 = new THREE.Mesh(
      new THREE.TorusGeometry(1.95, 0.012, 10, 140),
      goldMat
    );
    r4.rotation.y = Math.PI / 4;
    ringGroup.add(r4);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.75, 0),
      goldLightMat
    );
    ringGroup.add(core);
    const coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.95, 0),
      new THREE.MeshBasicMaterial({
        color: 0xd4af37,
        wireframe: true,
        transparent: true,
        opacity: 0.25,
      })
    );
    ringGroup.add(coreWire);

    const particleCount = 450;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const r = 3.2 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = r * Math.cos(phi);
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.042,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0x332a1a, 1));
    const p1 = new THREE.PointLight(0xd4af37, 2.5, 22);
    p1.position.set(5, 3, 4);
    scene.add(p1);
    const p2 = new THREE.PointLight(0xf5d05e, 1.8, 16);
    p2.position.set(-4, -2, 3);
    scene.add(p2);
    const p3 = new THREE.PointLight(0xa8851a, 1.2, 20);
    p3.position.set(0, 5, -3);
    scene.add(p3);

    let mx = 0, my = 0;
    const onMove = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    document.addEventListener('mousemove', onMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let t = 0;
    let raf = 0;
    const loop = () => {
      t += 0.006;
      ringGroup.rotation.y = t * 0.35;
      ringGroup.rotation.x = Math.sin(t * 0.5) * 0.15;
      r2.rotation.z = t * 0.9;
      r3.rotation.z = -t * 0.7;
      r4.rotation.x = t * 1.2;
      r4.rotation.z = t * 0.4;
      core.rotation.y = t * 0.55;
      core.rotation.x = t * 0.75;
      coreWire.rotation.y = -t * 0.4;
      coreWire.rotation.z = t * 0.3;
      particles.rotation.y = t * 0.08;
      particles.rotation.x = Math.sin(t * 0.2) * 0.1;

      camera.position.x += (mx * 0.9 - camera.position.x) * 0.04;
      camera.position.y += (my * 0.7 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('mousemove', onMove);
      renderer.dispose();
      [r1, r2, r3, r4, core, coreWire].forEach((m) => m.geometry.dispose());
      particleGeom.dispose();
      [goldMat, goldLightMat, particleMat].forEach((m) => m.dispose());
    };
  }, []);

  return <canvas className="canvas3d" ref={canvasRef} aria-hidden />;
}
