"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";
import { useReducedMotion, useIsMobile } from "@/hooks/useMediaQuery";

const CAMERA_PRESETS = {
  perspective: { x: 1.8, y: 2.6, z: 8.6, lookX: 1.0, lookY: -0.1 },
  axonometric: { x: 4.8, y: 5.2, z: 7.4, lookX: 1.2, lookY: -0.2 },
  elevation: { x: 0.4, y: 1.0, z: 9.8, lookX: 1.1, lookY: 0.1 }
};

const LIGHTING_MODES = {
  daylight: {
    sunColor: 0xfff4e2,
    sunIntensity: 1.25,
    sunPos: [7, 12, 8],
    bounceColor: 0xe09274,
    bounceIntensity: 0.45
  },
  golden: {
    sunColor: 0xffcda3,
    sunIntensity: 1.55,
    sunPos: [-5, 5.5, 9],
    bounceColor: 0xd17251,
    bounceIntensity: 0.72
  }
};

export default function HeroCanvas({
  className = "",
  cameraPreset = "perspective",
  lightingMode = "daylight"
}) {
  const mountRef = useRef(null);
  const presetRef = useRef(cameraPreset);
  const lightingRef = useRef(lightingMode);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    presetRef.current = cameraPreset;
  }, [cameraPreset]);

  useEffect(() => {
    lightingRef.current = lightingMode;
  }, [lightingMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || prefersReducedMotion) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfcfbf8);
    scene.fog = new THREE.Fog(0xfcfbf8, 10, 24);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    const initCam = CAMERA_PRESETS[presetRef.current] || CAMERA_PRESETS.perspective;
    camera.position.set(initCam.x, initCam.y, initCam.z);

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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Warm sunlit studio lighting
    const hemiLight = new THREE.HemisphereLight(0xfffdf9, 0xe7dfd1, 1.05);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff4e2, 1.25);
    sunLight.position.set(7, 12, 8);
    scene.add(sunLight);

    const terracottaBounce = new THREE.DirectionalLight(0xe09274, 0.45);
    terracottaBounce.position.set(-7, 4, -5);
    scene.add(terracottaBounce);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.55);
    rimLight.position.set(0, 5, -9);
    scene.add(rimLight);

    // Master architectural maquette group positioned on the right on desktop
    const maquetteGroup = new THREE.Group();
    maquetteGroup.position.set(isMobile ? 0.1 : 2.15, -0.45, 0);
    maquetteGroup.scale.setScalar(isMobile ? 0.72 : 1.0);
    scene.add(maquetteGroup);

    const disposableGeometries = [];
    const disposableMaterials = [];

    const trackGeo = (g) => {
      disposableGeometries.push(g);
      return g;
    };
    const trackMat = (m) => {
      disposableMaterials.push(m);
      return m;
    };

    // Architectural Materials
    const sandstoneMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf4ede2,
        roughness: 0.78,
        metalness: 0.04
      })
    );
    const warmStoneMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe9dfd0,
        roughness: 0.82,
        metalness: 0.03
      })
    );
    const terracottaMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd17251,
        roughness: 0.58,
        metalness: 0.08,
        transparent: true,
        opacity: 0.92
      })
    );
    const glassMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.14,
        metalness: 0.18,
        transparent: true,
        opacity: 0.42
      })
    );
    const waterMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd7e7e8,
        roughness: 0.12,
        metalness: 0.25,
        transparent: true,
        opacity: 0.82
      })
    );
    const edgeLineMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x9b8b75,
        transparent: true,
        opacity: 0.42
      })
    );
    const terracottaEdgeMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x9d4631,
        transparent: true,
        opacity: 0.65
      })
    );

    const createArchBlock = (w, h, d, mat, edgeMat = edgeLineMat) => {
      const geo = trackGeo(new THREE.BoxGeometry(w, h, d));
      const edgesGeo = trackGeo(new THREE.EdgesGeometry(geo));
      const mesh = new THREE.Mesh(geo, mat);
      const lines = new THREE.LineSegments(edgesGeo, edgeMat);
      const g = new THREE.Group();
      g.add(mesh);
      g.add(lines);
      return g;
    };

    // 1. Stepped Topographic Site Plinths
    const plinthBase = createArchBlock(4.6, 0.16, 3.8, warmStoneMat);
    plinthBase.position.set(0, -0.52, 0);
    maquetteGroup.add(plinthBase);

    const plinthMid = createArchBlock(3.9, 0.18, 3.1, sandstoneMat);
    plinthMid.position.set(0.15, -0.35, -0.05);
    maquetteGroup.add(plinthMid);

    // Topographic Aravalli contour rings
    const contourCount = isMobile ? 3 : 5;
    for (let i = 0; i < contourCount; i++) {
      const points = [];
      const rx = 2.9 + i * 0.58;
      const rz = 2.3 + i * 0.46;
      const segs = 64;
      for (let s = 0; s <= segs; s++) {
        const theta = (s / segs) * Math.PI * 2;
        const undulation = Math.sin(theta * 3 + i) * 0.12;
        points.push(
          new THREE.Vector3(
            Math.cos(theta) * (rx + undulation),
            -0.62 + i * 0.03,
            Math.sin(theta) * (rz + undulation * 0.8)
          )
        );
      }
      const contourGeo = trackGeo(new THREE.BufferGeometry().setFromPoints(points));
      const contourMat = trackMat(
        new THREE.LineBasicMaterial({
          color: i === 0 ? 0xd17251 : 0xc2ae8a,
          transparent: true,
          opacity: 0.45 - i * 0.06
        })
      );
      const contourLoop = new THREE.Line(contourGeo, contourMat);
      maquetteGroup.add(contourLoop);
    }

    // 2. Reflective Courtyard Water Feature
    const courtyardWater = createArchBlock(1.35, 0.05, 1.15, waterMat);
    courtyardWater.position.set(-0.25, -0.24, 0.35);
    maquetteGroup.add(courtyardWater);

    // Animated architectural layers (for scroll explosion & subtle breathing)
    const animatedTiers = [];

    // Tier 1: Ground Pavilion Wings
    const tierGround = new THREE.Group();
    const westWing = createArchBlock(1.45, 0.85, 2.3, sandstoneMat);
    westWing.position.set(-1.15, 0.16, -0.15);
    tierGround.add(westWing);

    const northWing = createArchBlock(2.2, 0.85, 1.05, warmStoneMat);
    northWing.position.set(0.45, 0.16, -0.82);
    tierGround.add(northWing);

    const glassPavilion = createArchBlock(1.65, 0.78, 1.25, glassMat);
    glassPavilion.position.set(0.7, 0.13, 0.45);
    tierGround.add(glassPavilion);

    tierGround.userData = { baseY: 0, scrollLift: 0.25, floatPhase: 0.2 };
    animatedTiers.push(tierGround);
    maquetteGroup.add(tierGround);

    // Tier 2: Cantilevered Upper Living Volume + Terracotta Brise-Soleil Louvers
    const tierUpper = new THREE.Group();
    const upperSlab = createArchBlock(3.15, 0.14, 1.85, sandstoneMat);
    upperSlab.position.set(0.2, 0.72, -0.15);
    tierUpper.add(upperSlab);

    const cantileverBlock = createArchBlock(2.35, 0.74, 1.35, warmStoneMat);
    cantileverBlock.position.set(0.55, 1.16, -0.22);
    tierUpper.add(cantileverBlock);

    const terracottaCore = createArchBlock(1.15, 0.92, 0.92, terracottaMat, terracottaEdgeMat);
    terracottaCore.position.set(-0.85, 1.08, 0.15);
    tierUpper.add(terracottaCore);

    // Rhythmic terracotta sun-shading fins
    const finCount = isMobile ? 5 : 8;
    for (let f = 0; f < finCount; f++) {
      const fin = createArchBlock(0.05, 0.68, 0.24, terracottaMat, terracottaEdgeMat);
      fin.position.set(-0.35 + f * 0.26, 1.15, 0.56);
      tierUpper.add(fin);
    }

    tierUpper.userData = { baseY: 0, scrollLift: 0.75, floatPhase: 1.4 };
    animatedTiers.push(tierUpper);
    maquetteGroup.add(tierUpper);

    // Tier 3: Floating Pergola Canopy & Rooftop Observatory Frame
    const tierRoof = new THREE.Group();
    const roofCanopy = createArchBlock(2.85, 0.08, 1.65, sandstoneMat);
    roofCanopy.position.set(0.3, 1.68, -0.12);
    tierRoof.add(roofCanopy);

    const skyFrame = createArchBlock(1.4, 0.36, 0.95, glassMat);
    skyFrame.position.set(0.85, 1.9, -0.28);
    tierRoof.add(skyFrame);

    // Slender structural pergola beams
    for (let b = 0; b < 5; b++) {
      const beam = createArchBlock(0.04, 0.06, 1.55, terracottaMat, terracottaEdgeMat);
      beam.position.set(-0.85 + b * 0.32, 1.75, 0.15);
      tierRoof.add(beam);
    }

    tierRoof.userData = { baseY: 0, scrollLift: 1.35, floatPhase: 2.6 };
    animatedTiers.push(tierRoof);
    maquetteGroup.add(tierRoof);

    // 3. Architectural Drafting Grid Floor
    const gridHelper = new THREE.GridHelper(22, isMobile ? 16 : 28, 0xd4c4a3, 0xe7e5e4);
    gridHelper.position.y = -0.64;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.5;
    scene.add(gridHelper);

    // 4. Floating Sunlit Dust / Pollen Motes
    const particleCount = isMobile ? 45 : 95;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let p = 0; p < particleCount; p++) {
      particlePositions[p * 3] = (Math.random() - 0.3) * 10;
      particlePositions[p * 3 + 1] = Math.random() * 4.5 - 0.5;
      particlePositions[p * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = trackMat(
      new THREE.PointsMaterial({
        color: 0xd17251,
        size: 0.045,
        transparent: true,
        opacity: 0.45
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interaction state
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollFactor = 0;
    let smoothScroll = 0;

    // Smooth camera interpolation state
    const currentCamPos = new THREE.Vector3(initCam.x, initCam.y, initCam.z);
    const currentLookAt = new THREE.Vector3(initCam.lookX, initCam.lookY, 0);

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
      scrollFactor = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    let animationId;
    const clock = new THREE.Clock();
    const targetSunColor = new THREE.Color(LIGHTING_MODES.daylight.sunColor);
    const targetBounceColor = new THREE.Color(LIGHTING_MODES.daylight.bounceColor);

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      const activeLight = LIGHTING_MODES[lightingRef.current] || LIGHTING_MODES.daylight;
      targetSunColor.setHex(activeLight.sunColor);
      targetBounceColor.setHex(activeLight.bounceColor);
      sunLight.color.lerp(targetSunColor, 0.05);
      sunLight.intensity += (activeLight.sunIntensity - sunLight.intensity) * 0.05;
      sunLight.position.x += (activeLight.sunPos[0] - sunLight.position.x) * 0.04;
      sunLight.position.y += (activeLight.sunPos[1] - sunLight.position.y) * 0.04;
      sunLight.position.z += (activeLight.sunPos[2] - sunLight.position.z) * 0.04;
      terracottaBounce.color.lerp(targetBounceColor, 0.05);
      terracottaBounce.intensity += (activeLight.bounceIntensity - terracottaBounce.intensity) * 0.05;

      targetX += (mouseX - targetX) * 0.045;
      targetY += (mouseY - targetY) * 0.045;
      smoothScroll += (scrollFactor - smoothScroll) * 0.06;

      const activePreset = CAMERA_PRESETS[presetRef.current] || CAMERA_PRESETS.perspective;
      const desiredCamX = activePreset.x + targetX * 0.85;
      const desiredCamY = activePreset.y + targetY * 0.45 - smoothScroll * 0.55;
      const desiredCamZ = activePreset.z + smoothScroll * 1.1;

      currentCamPos.x += (desiredCamX - currentCamPos.x) * 0.05;
      currentCamPos.y += (desiredCamY - currentCamPos.y) * 0.05;
      currentCamPos.z += (desiredCamZ - currentCamPos.z) * 0.05;

      const desiredLookX = isMobile ? 0 : activePreset.lookX;
      currentLookAt.x += (desiredLookX - currentLookAt.x) * 0.05;
      currentLookAt.y += (activePreset.lookY - currentLookAt.y) * 0.05;

      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookAt);

      // Gentle maquette rotation + scroll orbit
      maquetteGroup.rotation.y =
        -0.38 + Math.sin(elapsed * 0.22) * 0.14 + smoothScroll * 0.42 + targetX * 0.14;
      maquetteGroup.rotation.x = targetY * 0.04;

      // Exploded axonometric lift on scroll + subtle architectural breathing
      animatedTiers.forEach((tier) => {
        const { baseY, scrollLift, floatPhase } = tier.userData;
        tier.position.y =
          baseY +
          smoothScroll * scrollLift +
          Math.sin(elapsed * 0.7 + floatPhase) * 0.025;
      });

      particles.rotation.y = elapsed * 0.03;
      particles.position.y = Math.sin(elapsed * 0.4) * 0.12;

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

      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      gridHelper.geometry.dispose();
      gridHelper.material.dispose();
      renderer.dispose();
    };
  }, [prefersReducedMotion, isMobile]);

  if (prefersReducedMotion) {
    return (
      <div
        ref={mountRef}
        className={`${className} pointer-events-none bg-gradient-to-br from-sand-50 via-white to-terracotta-50/40`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-45" aria-hidden="true" />
      </div>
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
