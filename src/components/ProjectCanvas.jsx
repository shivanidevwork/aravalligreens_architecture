"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";
import { useReducedMotion, useIsMobile } from "@/hooks/useMediaQuery";

export default function ProjectCanvas({ className = "", dark = false }) {
  const mountRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    const container = mountRef.current;
    if (!container || prefersReducedMotion) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 400;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(dark ? 0x1c1917 : 0xfaf9f6);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 1.5, 6.5);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(pixelRatio);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.65);
    dirLight.position.set(3, 8, 5);
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xf0ebe3, 0.4);
    fillLight.position.set(-3, 4, -3);
    scene.add(fillLight);

    const meshes = [];
    const count = isMobile ? 5 : 8;

    for (let i = 0; i < count; i++) {
      const h = 0.6 + (i % 4) * 0.35;
      const r = 0.2 + (i % 3) * 0.08;
      const geo = new THREE.CylinderGeometry(r, r * 0.85, h, 6);
      const edgesGeo = new THREE.EdgesGeometry(geo);

      const material = new THREE.MeshStandardMaterial({
        color: dark
          ? new THREE.Color().setHSL(0.08, 0.22, 0.32 + (i % 3) * 0.08)
          : new THREE.Color().setHSL(0.08, 0.14, 0.78 + (i % 3) * 0.05),
        roughness: 0.65,
        metalness: 0.12
      });

      const edgeMaterial = new THREE.LineBasicMaterial({
        color: dark ? 0xd17251 : 0x9a8d7a,
        transparent: true,
        opacity: 0.35
      });

      const mesh = new THREE.Mesh(geo, material);
      const edges = new THREE.LineSegments(edgesGeo, edgeMaterial);

      const group = new THREE.Group();
      group.add(mesh);
      group.add(edges);

      const angle = (i / count) * Math.PI * 2;
      const radius = 1.6 + (i % 2) * 0.6;
      group.position.set(
        Math.cos(angle) * radius,
        h / 2 - 0.5,
        Math.sin(angle) * radius
      );

      group.userData = {
        initialY: group.position.y,
        speed: 0.3 + (i % 3) * 0.12,
        phase: (i / count) * Math.PI * 2
      };

      meshes.push(group);
      scene.add(group);
    }

    const lineGeo = new THREE.BufferGeometry();
    const lineCount = isMobile ? 24 : 44;
    const linePositions = new Float32Array(lineCount * 3 * 2);

    for (let i = 0; i < lineCount; i++) {
      const angle = (i / lineCount) * Math.PI * 2;
      const dist = 1.5 + (i % 4) * 0.7;
      const x1 = Math.cos(angle) * dist;
      const z1 = Math.sin(angle) * dist;
      const y1 = -0.5;
      const x2 = x1 * 1.15;
      const z2 = z1 * 1.15;
      const y2 = y1 + 0.6 + (i % 3) * 0.45;

      linePositions[i * 6] = x1;
      linePositions[i * 6 + 1] = y1;
      linePositions[i * 6 + 2] = z1;
      linePositions[i * 6 + 3] = x2;
      linePositions[i * 6 + 4] = y2;
      linePositions[i * 6 + 5] = z2;
    }

    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      color: dark ? 0xd4c4a3 : 0x8b7d6b,
      transparent: true,
      opacity: 0.22
    });

    const lines = new THREE.LineSegments(lineGeo, lineMaterial);
    scene.add(lines);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollOffset = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const handleTouchMove = (event) => {
      if (event.touches.length > 0) {
        mouseX = (event.touches[0].clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.touches[0].clientY / window.innerHeight) * 2 + 1;
      }
    };

    const handleScroll = () => {
      scrollOffset = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    let animationId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      targetX += (mouseX - targetX) * 0.03;
      targetY += (mouseY - targetY) * 0.03;

      camera.position.x = targetX * 0.9;
      camera.position.y = 1.5 + targetY * 0.4 - scrollOffset * 0.35;
      camera.lookAt(0, 0, 0);

      meshes.forEach((group) => {
        const data = group.userData;
        group.position.y = data.initialY + Math.sin(elapsed * data.speed + data.phase) * 0.08;
        group.rotation.y += 0.002 * data.speed;
      });

      lines.rotation.y = elapsed * 0.02 + scrollOffset * 0.25;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const newWidth = mountRef.current.clientWidth;
      const newHeight = mountRef.current.clientHeight;
      if (!newWidth || !newHeight) return;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }

      meshes.forEach((group) => {
        group.children.forEach((child) => {
          if (child.geometry) child.geometry.dispose();
          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach((m) => m.dispose());
            } else {
              child.material.dispose();
            }
          }
        });
      });

      lineGeo.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, [prefersReducedMotion, isMobile, dark]);

  if (prefersReducedMotion) {
    return (
      <div
        ref={mountRef}
        className={`${className} pointer-events-none ${dark ? "bg-stone-900" : "bg-stone-50"}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      className={`${className} pointer-events-none w-full h-full overflow-hidden`}
      aria-hidden="true"
    />
  );
}