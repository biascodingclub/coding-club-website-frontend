'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three'; // ✅ use npm import, keeps typings

const CodingClubHero: React.FC = () => {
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

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;
    cameraRef.current = camera;

    // Renderer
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

    // Glowy point lights
    const p1 = new THREE.PointLight(0x00aaff, 0.8);
    p1.position.set(-5, 3, 2);
    scene.add(p1);

    const p2 = new THREE.PointLight(0xff0080, 0.6);
    p2.position.set(5, -3, 2);
    scene.add(p2);

    // Objects
    const objects: THREE.Object3D[] = [];

    // Brackets
    const bracketGeometry = new THREE.RingGeometry(0.1, 0.3, 8);
    const bracketMaterial = new THREE.MeshStandardMaterial({
      color: 0x00ff88,
      emissive: 0x002200,
      transparent: true,
      opacity: 0.8,
    });
    for (let i = 0; i < 20; i++) {
      const mesh = new THREE.Mesh(bracketGeometry, bracketMaterial);
      mesh.position.set((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 10);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      scene.add(mesh);
      objects.push(mesh);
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
      cube.position.set((Math.random() - 0.5) * 25, (Math.random() - 0.5) * 25, (Math.random() - 0.5) * 15);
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
      sphere.position.set((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 20);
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
      torus.position.set((Math.random() - 0.5) * 35, (Math.random() - 0.5) * 35, (Math.random() - 0.5) * 25);
      scene.add(torus);
      objects.push(torus);
    }

    // Particles
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 120;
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

      if (camera) {
        camera.position.x += (mouseRef.current.x * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (-mouseRef.current.y * 0.5 - camera.position.y) * 0.05;
        camera.position.z = 5 + scrollRef.current * 0.01;
      }

      renderer.render(scene, camera);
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
      if (!camera || !renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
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
      {/* Canvas mount */}
      <div ref={mountRef} className="absolute inset-0 z-0" style={{ cursor: 'none' }} />

      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-4 text-center">
        <div>
          <h1
            className={`font-bold text-white mb-6 transition-all duration-1000 leading-tight break-words flex flex-wrap justify-center gap-2
              ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              text-[clamp(2rem,8vw,5rem)]`} // ✅ fluid sizing
          >
            <span className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              BIAS
            </span>
            <span className="text-white">.</span>
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-600 bg-clip-text text-transparent">
              CODING
            </span>
            <span className="text-white">.</span>
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-600 bg-clip-text text-transparent">
              CLUB
            </span>
          </h1>

          <p
            className={`text-gray-300 max-w-2xl mx-auto transition-all duration-1000 delay-300 
            ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
            text-[clamp(1rem,2.5vw,1.5rem)]`}
          >
            Welcome to the ultimate coding community where algorithms come to life
          </p>

          <div
            className={`mt-6 flex flex-wrap items-center justify-center gap-4 transition-all duration-1000 delay-500 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:from-green-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              Join Club
            </button>
            <button className="px-6 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-black transform hover:scale-105 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2">Scroll to explore</span>
          <div className="w-5 h-8 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-1 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodingClubHero;
