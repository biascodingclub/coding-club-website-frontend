'use client';

import React, { useEffect, useRef, useState } from 'react';

// Declare THREE as global variable for CDN usage
declare global {
  interface Window {
    THREE: any;
  }
}

const CodingClubHero = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<any>(null);
  const rendererRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);
  const objectsRef = useRef<any[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [threeLoaded, setThreeLoaded] = useState(false);

  // Load Three.js from CDN
  useEffect(() => {
    if (typeof window !== 'undefined' && window.THREE) {
      setThreeLoaded(true);
      return;
    }
    
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => {
      setThreeLoaded(true);
    };
    document.head.appendChild(script);
    
    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  useEffect(() => {
    if (!mountRef.current || !threeLoaded || !window.THREE) return;

    const THREE = window.THREE;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x00ff88, 1);
    directionalLight.position.set(5, 5, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const pointLight1 = new THREE.PointLight(0x00aaff, 0.8);
    pointLight1.position.set(-5, 3, 2);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xff0080, 0.6);
    pointLight2.position.set(5, -3, 2);
    scene.add(pointLight2);

    // Create coding-related objects
    const objects: any[] = [];

    // Floating code brackets
    const bracketGeometry = new THREE.RingGeometry(0.1, 0.3, 8);
    const bracketMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x00ff88,
      emissive: 0x002200,
      transparent: true,
      opacity: 0.8
    });

    for (let i = 0; i < 20; i++) {
      const bracket = new THREE.Mesh(bracketGeometry, bracketMaterial);
      bracket.position.set(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10
      );
      bracket.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      scene.add(bracket);
      objects.push(bracket);
    }

    // Floating cubes (representing code blocks)
    const cubeGeometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const cubeMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x0080ff,
      emissive: 0x001122,
      transparent: true,
      opacity: 0.7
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

    // Wireframe spheres (representing algorithms)
    const sphereGeometry = new THREE.SphereGeometry(0.8, 16, 16);
    const sphereMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xff0080,
      emissive: 0x220011,
      wireframe: true,
      transparent: true,
      opacity: 0.6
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

    // Torus (representing loops)
    const torusGeometry = new THREE.TorusGeometry(1, 0.3, 8, 16);
    const torusMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xffaa00,
      emissive: 0x221100,
      transparent: true,
      opacity: 0.8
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

    // Particles for extra effect
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 100;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 50;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({ 
      color: 0x00ffff,
      size: 0.1,
      transparent: true,
      opacity: 0.6
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    objectsRef.current = objects;

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      const time = Date.now() * 0.001;

      // Rotate and move objects
      objects.forEach((obj, index) => {
        obj.rotation.x += 0.01 * (index % 2 ? 1 : -1);
        obj.rotation.y += 0.015 * (index % 3 ? 1 : -1);
        obj.rotation.z += 0.005 * (index % 4 ? 1 : -1);

        // Floating animation
        obj.position.y += Math.sin(time + index) * 0.001;
        obj.position.x += Math.cos(time + index * 0.5) * 0.0005;
      });

      // Particle animation
      particles.rotation.y += 0.002;

      // Mouse interaction
      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;
      
      camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
      camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.05;
      
      // Scroll interaction
      const scrollY = scrollRef.current;
      camera.position.z = 5 + scrollY * 0.01;
      
      // Make objects react to mouse
      objects.forEach((obj, index) => {
        const distance = Math.sqrt(mouseX * mouseX + mouseY * mouseY);
        const influence = Math.max(0, 1 - distance / 2);
        
        obj.position.x += mouseX * influence * 0.1 * (index % 2 ? 1 : -1);
        obj.position.y += mouseY * influence * 0.1 * (index % 2 ? 1 : -1);
      });

      renderer.render(scene, camera);
    };

    animate();
    setIsLoaded(true);

    // Event listeners
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      objects.forEach(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      });
      
      renderer.dispose();
    };
  }, [threeLoaded]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Loading indicator */}
      {!threeLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black text-white">
          <div className="text-xl">Loading 3D experience...</div>
        </div>
      )}
      
      {/* 3D Canvas */}
      <div 
        ref={mountRef} 
        className="absolute inset-0 z-0"
        style={{ cursor: 'none' }}
      />
      
      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center">
          <h1 className={`text-6xl md:text-8xl font-bold text-white mb-8 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
                BIAS 
            </span>
            <span className="text-white mx-4">.</span>
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-600 bg-clip-text text-transparent animate-pulse">
              CODING
            </span>
            <span className="text-white mx-4"></span>
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-600 bg-clip-text text-transparent animate-pulse">
              CLUB
            </span>
          </h1>
          
          <p className={`text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto transition-all duration-1000 delay-300 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Welcome to the ultimate coding community where algorithms come to life
          </p>
          
          <div className={`mt-8 space-x-4 transition-all duration-1000 delay-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:from-green-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              Join Club
            </button>
            <button className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-black transform hover:scale-105 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodingClubHero;