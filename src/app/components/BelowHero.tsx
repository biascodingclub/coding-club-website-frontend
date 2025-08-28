'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three'; // ✅ Use local three import (for typing + no CDN issues)

const Belowhero: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const objectsRef = useRef<THREE.Object3D[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lights
    scene.add(new THREE.AmbientLight(0x404040, 0.4));
    const directionalLight = new THREE.DirectionalLight(0x00ff88, 1);
    directionalLight.position.set(5, 5, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const p1 = new THREE.PointLight(0x00aaff, 0.8);
    p1.position.set(-5, 3, 2);
    scene.add(p1);

    const p2 = new THREE.PointLight(0xff0080, 0.6);
    p2.position.set(5, -3, 2);
    scene.add(p2);

    // Objects
    const objects: THREE.Object3D[] = [];

    // Floating Brackets
    const bracketGeometry = new THREE.RingGeometry(0.1, 0.3, 8);
    const bracketMaterial = new THREE.MeshStandardMaterial({
      color: 0x00ff88,
      emissive: 0x002200,
      transparent: true,
      opacity: 0.8,
    });
    for (let i = 0; i < 20; i++) {
      const bracket = new THREE.Mesh(bracketGeometry, bracketMaterial);
      bracket.position.set(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10
      );
      bracket.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      scene.add(bracket);
      objects.push(bracket);
    }

    // Cubes
    const cubeGeometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const cubeMaterial = new THREE.MeshStandardMaterial({
      color: 0x0080ff,
      emissive: 0x001122,
      transparent: true,
      opacity: 0.7,
    });
    for (let i = 0; i < 15; i++) {
      const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
      cube.position.set(
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 15
      );
      cube.castShadow = true;
      scene.add(cube);
      objects.push(cube);
    }

    // Wireframe spheres
    const sphereGeometry = new THREE.SphereGeometry(0.8, 16, 16);
    const sphereMaterial = new THREE.MeshStandardMaterial({
      color: 0xff0080,
      emissive: 0x220011,
      wireframe: true,
      transparent: true,
      opacity: 0.6,
    });
    for (let i = 0; i < 10; i++) {
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
      sphere.position.set(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20
      );
      scene.add(sphere);
      objects.push(sphere);
    }

    // Torus
    const torusGeometry = new THREE.TorusGeometry(1, 0.3, 8, 16);
    const torusMaterial = new THREE.MeshStandardMaterial({
      color: 0xffaa00,
      emissive: 0x221100,
      transparent: true,
      opacity: 0.8,
    });
    for (let i = 0; i < 8; i++) {
      const torus = new THREE.Mesh(torusGeometry, torusMaterial);
      torus.position.set(
        (Math.random() - 0.5) * 35,
        (Math.random() - 0.5) * 35,
        (Math.random() - 0.5) * 25
      );
      scene.add(torus);
      objects.push(torus);
    }

    // Particles
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 100;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < positions.length; i++) {
      positions[i] = (Math.random() - 0.5) * 50;
    }
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x00ffff,
      size: 0.1,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    objectsRef.current = objects;

    // Animate
    const animate = () => {
      requestAnimationFrame(animate);

      const time = Date.now() * 0.001;
      objects.forEach((obj, i) => {
        obj.rotation.x += 0.01 * (i % 2 ? 1 : -1);
        obj.rotation.y += 0.015 * (i % 3 ? 1 : -1);
        obj.rotation.z += 0.005 * (i % 4 ? 1 : -1);
        obj.position.y += Math.sin(time + i) * 0.001;
        obj.position.x += Math.cos(time + i * 0.5) * 0.0005;
      });

      particles.rotation.y += 0.002;

      if (cameraRef.current) {
        const camera = cameraRef.current;
        camera.position.x += (mouseRef.current.x * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (-mouseRef.current.y * 0.5 - camera.position.y) * 0.05;
        camera.position.z = 5 + scrollRef.current * 0.01;
      }

      if (cameraRef.current && rendererRef.current) {
        rendererRef.current.render(scene, cameraRef.current);
      }
    };
    animate();
    setIsLoaded(true);

    // Events
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const handleScroll = () => (scrollRef.current = window.scrollY);
    const handleResize = () => {
      if (!cameraRef.current || !rendererRef.current) return;
      cameraRef.current.aspect = window.innerWidth / window.innerHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }

      objects.forEach((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
          else mesh.material.dispose();
        }
      });

      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* 3D Canvas */}
      <div ref={mountRef} className="absolute inset-0 z-0" style={{ cursor: 'none' }} />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-4 text-center">
        <div>
          {/* Responsive Heading */}
          <h1
            className={`font-bold text-white mb-8 leading-tight flex flex-wrap justify-center gap-2 transition-all duration-1000
              ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              text-[clamp(2rem,8vw,5rem)]`}
          >
            <span className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
              CODE
            </span>
            <span className="text-white">.</span>
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-600 bg-clip-text text-transparent animate-pulse">
              BEYOND
            </span>
            <span className="text-white">.</span>
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-600 bg-clip-text text-transparent animate-pulse">
              LIMITS
            </span>
          </h1>

          {/* Paragraph */}
          <p
            className={`text-gray-300 max-w-2xl mx-auto transition-all duration-1000 delay-300 
              ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              text-[clamp(1rem,2.5vw,1.5rem)]`}
          >
            Curse of the self-taught: fear that you know only points here and there, islands of
            knowledge, and between them are chasms into which you will fall in humiliating failure,
            a fear that followed me from the first time I learned how to code.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Belowhero;
