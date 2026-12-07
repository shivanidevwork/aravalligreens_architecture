"use client";

import { useState, useRef, useEffect } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useMediaQuery";

const STUDIES = [
  {
    id: "massing",
    index: "01",
    title: "Bioclimatic Massing",
    subtitle: "Stepped Cantilevers & Overhangs",
    description:
      "Interlocking sandstone and concrete volumes step with the Aravalli ridge, using deep 1.8m overhangs to shield glass facades from summer solar gain.",
    specs: ["Passive Solar Shading", "Cross-Ventilation Axis", "Stepped Plinths"],
    camera: { x: 4.4, y: 2.9, z: 5.2 },
    spread: 0.15
  },
  {
    id: "courtyard",
    index: "02",
    title: "Courtyard Daylighting",
    subtitle: "Thermal Chimney & Reflective Water",
    description:
      "A central double-height water court draws cool air across shaded verandas while channeling soft north-eastern daylight deep into living spaces.",
    specs: ["Evaporative Microclimate", "Double-Height Lightwell", "Shaded Verandas"],
    camera: { x: 2.2, y: 4.6, z: 4.2 },
    spread: 0.72
  },
  {
    id: "louvers",
    index: "03",
    title: "Terracotta Louver Skin",
    subtitle: "Perforated Screens & Warm Timber",
    description:
      "Vertical terracotta fins and seasoned teak screens filter Delhi's intense afternoon glare into rhythmic, shifting patterns of light and shadow.",
    specs: ["Dholpur Sandstone", "Terracotta Brise-Soleil", "Low-E Glazing"],
    camera: { x: -3.8, y: 2.2, z: 5.5 },
    spread: 0.32
  }
];

const MATERIAL_SWATCHES = [
  { name: "Dholpur Sandstone", hex: "#E8DDD0", role: "Cladding & Plinths", colorNum: 0xe8ddd0 },
  { name: "Terracotta Fins", hex: "#D17251", role: "Solar Louvers", colorNum: 0xd17251 },
  { name: "Exposed Concrete", hex: "#D6D3D1", role: "Cantilever Slabs", colorNum: 0xd6d3d1 },
  { name: "Seasoned Teak", hex: "#C2A178", role: "Soffits & Screens", colorNum: 0xc2a178 }
];

export default function SpatialExplorer3D() {
  const [activeStudy, setActiveStudy] = useState(0);
  const [activeSwatch, setActiveSwatch] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const canvasWrapRef = useRef(null);
  const studyRef = useRef(0);
  const swatchRef = useRef(0);
  const dragState = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    rotY: -0.55,
    rotX: 0.12,
    targetRotY: -0.55,
    targetRotX: 0.12
  });

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    studyRef.current = activeStudy;
  }, [activeStudy]);

  useEffect(() => {
    swatchRef.current = activeSwatch;
  }, [activeSwatch]);

  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container || prefersReducedMotion) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 460;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfaf7f2);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    const initStudy = STUDIES[0];
    camera.position.set(initStudy.camera.x, initStudy.camera.y, initStudy.camera.z);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(pixelRatio);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xe7dfd1, 1.0);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff5e4, 1.3);
    sun.position.set(6, 10, 7);
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xe09274, 0.45);
    fill.position.set(-6, 3, -4);
    scene.add(fill);

    const disposableGeo = [];
    const disposableMat = [];
    const trackGeo = (g) => {
      disposableGeo.push(g);
      return g;
    };
    const trackMat = (m) => {
      disposableMat.push(m);
      return m;
    };

    const pivot = new THREE.Group();
    scene.add(pivot);

    // Dynamic material that responds to hovered/selected swatch
    const primaryMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe8ddd0,
        roughness: 0.72,
        metalness: 0.05
      })
    );
    const accentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd17251,
        roughness: 0.52,
        metalness: 0.08
      })
    );
    const concreteMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xdcd7cf,
        roughness: 0.85,
        metalness: 0.03
      })
    );
    const glassMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.12,
        metalness: 0.2,
        transparent: true,
        opacity: 0.45
      })
    );
    const waterMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xcbe3e6,
        roughness: 0.1,
        metalness: 0.28,
        transparent: true,
        opacity: 0.85
      })
    );
    const lineMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x8d7e6a,
        transparent: true,
        opacity: 0.42
      })
    );

    const makeBlock = (w, h, d, mat) => {
      const geo = trackGeo(new THREE.BoxGeometry(w, h, d));
      const edges = trackGeo(new THREE.EdgesGeometry(geo));
      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo, mat));
      g.add(new THREE.LineSegments(edges, lineMat));
      return g;
    };

    // Base plinth + central water court
    const basePlinth = makeBlock(3.6, 0.18, 3.2, concreteMat);
    basePlinth.position.set(0, -0.7, 0);
    pivot.add(basePlinth);

    const courtPool = makeBlock(1.4, 0.06, 1.2, waterMat);
    courtPool.position.set(0, -0.58, 0.15);
    pivot.add(courtPool);

    // Lower pavilion wings
    const lowerGroup = new THREE.Group();
    const wingLeft = makeBlock(0.95, 0.9, 2.5, primaryMat);
    wingLeft.position.set(-1.15, -0.15, 0);
    lowerGroup.add(wingLeft);

    const wingBack = makeBlock(2.4, 0.9, 0.85, primaryMat);
    wingBack.position.set(0.25, -0.15, -0.95);
    lowerGroup.add(wingBack);

    const glassLounge = makeBlock(1.25, 0.85, 1.35, glassMat);
    glassLounge.position.set(0.9, -0.17, 0.25);
    lowerGroup.add(glassLounge);
    pivot.add(lowerGroup);

    // Upper cantilevered slab + volume (animates vertically with "spread")
    const upperGroup = new THREE.Group();
    const cantileverSlab = makeBlock(3.3, 0.14, 1.9, concreteMat);
    cantileverSlab.position.set(0.15, 0.45, -0.1);
    upperGroup.add(cantileverSlab);

    const upperMass = makeBlock(2.2, 0.78, 1.35, primaryMat);
    upperMass.position.set(0.45, 0.92, -0.18);
    upperGroup.add(upperMass);

    // Terracotta Louver Facade Array
    for (let i = 0; i < 9; i++) {
      const louver = makeBlock(0.05, 0.72, 0.22, accentMat);
      louver.position.set(-0.52 + i * 0.24, 0.9, 0.56);
      upperGroup.add(louver);
    }
    pivot.add(upperGroup);

    // Roof pergola canopy (separates further when Courtyard Daylighting is active)
    const roofGroup = new THREE.Group();
    const roofPlate = makeBlock(2.9, 0.09, 1.7, concreteMat);
    roofPlate.position.set(0.2, 1.48, -0.1);
    roofGroup.add(roofPlate);

    for (let b = 0; b < 6; b++) {
      const beam = makeBlock(0.05, 0.06, 1.55, accentMat);
      beam.position.set(-0.9 + b * 0.36, 1.56, 0.12);
      roofGroup.add(beam);
    }
    pivot.add(roofGroup);

    // Blueprint ground grid
    const grid = new THREE.GridHelper(10, 20, 0xd4c4a3, 0xe7e5e4);
    grid.position.y = -0.8;
    grid.material.transparent = true;
    grid.material.opacity = 0.55;
    scene.add(grid);

    const camPos = new THREE.Vector3(initStudy.camera.x, initStudy.camera.y, initStudy.camera.z);
    let currentSpread = initStudy.spread;
    const targetColor = new THREE.Color(MATERIAL_SWATCHES[0].colorNum);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const study = STUDIES[studyRef.current] || STUDIES[0];
      const swatch = MATERIAL_SWATCHES[swatchRef.current] || MATERIAL_SWATCHES[0];

      // Smoothly interpolate camera & exploded spread
      camPos.x += (study.camera.x - camPos.x) * 0.05;
      camPos.y += (study.camera.y - camPos.y) * 0.05;
      camPos.z += (study.camera.z - camPos.z) * 0.05;
      camera.position.copy(camPos);
      camera.lookAt(0, 0.25, 0);

      currentSpread += (study.spread - currentSpread) * 0.06;
      upperGroup.position.y = currentSpread * 0.55;
      roofGroup.position.y = currentSpread * 1.15;

      // Smooth swatch tint transition
      targetColor.setHex(swatch.colorNum);
      if (swatchRef.current === 1) {
        accentMat.color.lerp(targetColor, 0.08);
      } else {
        primaryMat.color.lerp(targetColor, 0.08);
      }

      // Gentle auto rotation when not dragging
      if (!dragState.current.dragging) {
        dragState.current.targetRotY += 0.0022;
      }
      dragState.current.rotY += (dragState.current.targetRotY - dragState.current.rotY) * 0.08;
      dragState.current.rotX += (dragState.current.targetRotX - dragState.current.rotX) * 0.08;

      pivot.rotation.y = dragState.current.rotY;
      pivot.rotation.x = dragState.current.rotX;
      pivot.position.y = Math.sin(elapsed * 0.8) * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!canvasWrapRef.current) return;
      const w = canvasWrapRef.current.clientWidth;
      const h = canvasWrapRef.current.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      disposableGeo.forEach((g) => g.dispose());
      disposableMat.forEach((m) => m.dispose());
      grid.geometry.dispose();
      grid.material.dispose();
      renderer.dispose();
    };
  }, [prefersReducedMotion]);

  const handlePointerDown = (e) => {
    dragState.current.dragging = true;
    dragState.current.lastX = e.clientX;
    dragState.current.lastY = e.clientY;
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.dragging) return;
    const dx = e.clientX - dragState.current.lastX;
    const dy = e.clientY - dragState.current.lastY;
    dragState.current.lastX = e.clientX;
    dragState.current.lastY = e.clientY;
    dragState.current.targetRotY += dx * 0.008;
    dragState.current.targetRotX = Math.max(
      -0.25,
      Math.min(0.45, dragState.current.targetRotX + dy * 0.005)
    );
  };

  const handlePointerUp = (e) => {
    dragState.current.dragging = false;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const currentStudy = STUDIES[activeStudy];

  return (
    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left: Interactive 3D Viewport */}
      <div className="lg:col-span-7">
        <div className="relative rounded-2xl border border-stone-200/90 bg-sand-50 shadow-[0_24px_60px_-24px_rgba(28,25,23,0.12)] overflow-hidden">
          {/* Top Architectural HUD Bar */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-200/70 bg-white/80 backdrop-blur-sm">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-terracotta-500 animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-widest text-stone-600">
                Interactive 3D Spatial Model · Study {currentStudy.index}
              </span>
            </div>
            <span className="text-xs text-stone-500 hidden sm:inline">
              Drag to orbit · Select study
            </span>
          </div>

          {/* 3D Canvas Container */}
          {prefersReducedMotion ? (
            <div className="h-[360px] sm:h-[440px] flex flex-col items-center justify-center bg-grid-pattern p-8 text-center">
              <span className="text-xs uppercase tracking-widest text-terracotta-600 font-semibold mb-2">
                Study {currentStudy.index}
              </span>
              <h3 className="heading-3 mb-2">{currentStudy.title}</h3>
              <p className="body-base max-w-md">{currentStudy.description}</p>
            </div>
          ) : (
            <div
              ref={canvasWrapRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`h-[360px] sm:h-[440px] w-full select-none touch-pan-y ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              role="img"
              aria-label={`Interactive 3D architectural model demonstrating ${currentStudy.title}`}
            />
          )}

          {/* Bottom Material Palette Bar */}
          <div className="px-5 py-4 bg-white/90 backdrop-blur-sm border-t border-stone-200/70 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium uppercase tracking-wider text-stone-500">
              Material Finish
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {MATERIAL_SWATCHES.map((swatch, idx) => {
                const selected = activeSwatch === idx;
                return (
                  <button
                    key={swatch.name}
                    type="button"
                    onClick={() => setActiveSwatch(idx)}
                    onMouseEnter={() => setActiveSwatch(idx)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer ${
                      selected
                        ? "bg-stone-900 text-white border-stone-900 shadow-sm scale-[1.03]"
                        : "bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-400 hover:bg-white"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/15"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <span>{swatch.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Interactive Study Tabs */}
      <div className="lg:col-span-5 space-y-4">
        {STUDIES.map((study, idx) => {
          const isActive = activeStudy === idx;
          return (
            <button
              key={study.id}
              type="button"
              onClick={() => setActiveStudy(idx)}
              className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer group ${
                isActive
                  ? "bg-white border-terracotta-300 shadow-[0_16px_40px_-18px_rgba(209,114,81,0.28)] -translate-y-0.5"
                  : "bg-white/65 border-stone-200/80 hover:bg-white hover:border-stone-300 hover:shadow-sm"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span
                      className={`text-xs font-semibold tracking-widest px-2 py-0.5 rounded-full transition-colors ${
                        isActive
                          ? "bg-terracotta-100 text-terracotta-700"
                          : "bg-stone-100 text-stone-500 group-hover:text-stone-700"
                      }`}
                    >
                      {study.index}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-stone-500">
                      {study.subtitle}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-900">
                    {study.title}
                  </h3>
                </div>
                <span
                  className={`mt-1 inline-flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300 ${
                    isActive
                      ? "bg-terracotta-600 border-terracotta-600 text-white rotate-45"
                      : "border-stone-200 text-stone-400 group-hover:border-stone-400 group-hover:text-stone-700"
                  }`}
                  aria-hidden="true"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </span>
              </div>

              <p className="body-sm text-stone-600 mt-3 leading-relaxed">{study.description}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {study.specs.map((spec) => (
                  <span
                    key={spec}
                    className={`text-xs px-2.5 py-1 rounded-md border transition-colors ${
                      isActive
                        ? "bg-sand-50 border-sand-200 text-stone-700"
                        : "bg-stone-50 border-stone-200/70 text-stone-500"
                    }`}
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
