import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeHeroScene = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x06070d, 8, 22);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.35));

    const cyanLight = new THREE.PointLight(0x00e5ff, 1.2);
    cyanLight.position.set(6, 6, 6);
    scene.add(cyanLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 0.8);
    violetLight.position.set(-6, -4, 4);
    scene.add(violetLight);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.1, 1),
      new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.85,
        emissive: 0x00e5ff,
        emissiveIntensity: 0.35,
      })
    );
    scene.add(core);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.08, 16, 100),
      new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        emissive: 0x8b5cf6,
        emissiveIntensity: 0.6,
        metalness: 0.9,
        roughness: 0.15,
      })
    );
    ring1.position.set(2.4, 0.8, -1);
    ring1.scale.setScalar(0.55);
    scene.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.08, 16, 100),
      new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        emissive: 0x00e5ff,
        emissiveIntensity: 0.6,
        metalness: 0.9,
        roughness: 0.15,
      })
    );
    ring2.position.set(-2.2, -0.6, 0.5);
    ring2.scale.setScalar(0.45);
    scene.add(ring2);

    const particleCount = 600;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        size: 0.025,
        color: 0x8b5cf6,
        transparent: true,
        opacity: 0.75,
        sizeAttenuation: true,
      })
    );
    scene.add(particles);

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = Date.now() * 0.001;

      core.rotation.y = t * 0.2;
      core.rotation.z = t * 0.08;
      core.position.y = Math.sin(t * 0.8) * 0.15;

      ring1.rotation.x = t * 0.25;
      ring1.rotation.y = t * 0.35;
      ring1.position.y = 0.8 + Math.sin(t * 1.2) * 0.2;

      ring2.rotation.x = t * 0.3;
      ring2.rotation.y = t * 0.2;
      ring2.position.y = -0.6 + Math.cos(t * 1.0) * 0.18;

      particles.rotation.y = t * 0.02;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="three-scene" />;
};

export default ThreeHeroScene;
