'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createTerrain(side: -1 | 1) {
  const columns = 42;
  const rows = 54;
  const innerEdge = 3.6;
  const width = 13;
  const depth = 32;
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const low = new THREE.Color('#07152b');
  const high = new THREE.Color('#174e7f');

  const terrainHeight = (localX: number, z: number) => {
    const ridge =
      Math.sin(localX * 0.56 + z * 0.13) * 0.62 +
      Math.cos(localX * 0.24 - z * 0.31) * 0.38 +
      Math.sin(z * 0.48 + localX * 0.78) * 0.16;
    return 0.18 + localX * 0.24 + ridge * (0.5 + localX * 0.055);
  };

  for (let row = 0; row <= rows; row += 1) {
    const z = 12 - (row / rows) * depth;

    for (let column = 0; column <= columns; column += 1) {
      const localX = (column / columns) * width;
      const height = terrainHeight(localX, z);
      const elevation = THREE.MathUtils.clamp((height + 0.5) / 3.2, 0, 1);
      const color = low.clone().lerp(high, elevation);

      positions.push(side * (innerEdge + localX), height, z);
      colors.push(color.r, color.g, color.b);

      if (row < rows && column < columns) {
        const current = row * (columns + 1) + column;
        const nextRow = current + columns + 1;
        indices.push(current, current + 1, nextRow, current + 1, nextRow + 1, nextRow);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

function createTerrainContours(side: -1 | 1) {
  const group = new THREE.Group();
  const innerEdge = 3.6;
  const width = 13;
  const depth = 32;
  const material = new THREE.LineBasicMaterial({
    color: '#48a9dc',
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });

  for (let band = 0; band < 10; band += 1) {
    const points: THREE.Vector3[] = [];
    const baseX = 0.5 + band * 1.25;

    for (let step = 0; step <= 72; step += 1) {
      const z = 12 - (step / 72) * depth;
      const localX = baseX + Math.sin(z * 0.21 + band * 0.72) * 0.34;
      if (localX > width) continue;

      const ridge =
        Math.sin(localX * 0.56 + z * 0.13) * 0.62 +
        Math.cos(localX * 0.24 - z * 0.31) * 0.38 +
        Math.sin(z * 0.48 + localX * 0.78) * 0.16;
      const height = 0.18 + localX * 0.24 + ridge * (0.5 + localX * 0.055);
      points.push(new THREE.Vector3(side * (innerEdge + localX), -1.385 + height, z));
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    group.add(new THREE.Line(geometry, material));
  }

  return group;
}

function createArchitecture() {
  const group = new THREE.Group();
  const coreMaterial = new THREE.MeshStandardMaterial({
    color: '#0a3560',
    emissive: '#0870a6',
    emissiveIntensity: 0.85,
    metalness: 0.65,
    roughness: 0.24,
    transparent: true,
    opacity: 0.88,
  });
  const moduleMaterial = new THREE.MeshStandardMaterial({
    color: '#0b2445',
    emissive: '#126ac0',
    emissiveIntensity: 0.58,
    metalness: 0.75,
    roughness: 0.28,
  });
  const frameMaterial = new THREE.LineBasicMaterial({
    color: '#59d9ff',
    transparent: true,
    opacity: 0.72,
  });

  const coreGeometry = new THREE.BoxGeometry(1.6, 1.6, 1.6);
  const core = new THREE.Mesh(coreGeometry, coreMaterial);
  core.rotation.set(0.16, Math.PI / 4, 0.12);
  group.add(core);

  const outerGeometry = new THREE.BoxGeometry(2.8, 2.8, 2.8);
  const outerFrame = new THREE.LineSegments(new THREE.EdgesGeometry(outerGeometry), frameMaterial);
  outerFrame.rotation.copy(core.rotation);
  group.add(outerFrame);

  const moduleGeometry = new THREE.BoxGeometry(0.62, 0.62, 0.62);
  const modulePositions = [
    [-1.65, 1.3, 0.1],
    [1.65, 1.3, -0.1],
    [-1.65, -1.3, -0.1],
    [1.65, -1.3, 0.1],
    [0, 0, -1.9],
    [0, 0, 1.9],
  ];

  modulePositions.forEach(([x, y, z], index) => {
    const module = new THREE.Mesh(moduleGeometry, moduleMaterial);
    module.position.set(x, y, z);
    module.rotation.set(index * 0.08, index * 0.13, 0.14);
    group.add(module);

    const frame = new THREE.LineSegments(
      new THREE.EdgesGeometry(moduleGeometry),
      frameMaterial,
    );
    frame.position.copy(module.position);
    frame.rotation.copy(module.rotation);
    group.add(frame);
  });

  const orbitGeometry = new THREE.TorusGeometry(2.15, 0.012, 8, 120);
  const orbitMaterial = new THREE.MeshBasicMaterial({
    color: '#338dff',
    transparent: true,
    opacity: 0.68,
  });
  const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
  orbit.rotation.set(Math.PI * 0.5, 0.12, -0.26);
  group.add(orbit);

  return { group, orbit, core };
}

export default function BackendWorld() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#040814');
    scene.fog = new THREE.FogExp2('#040814', 0.025);

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 2.5, 12.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: false,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      host.dataset.webgl = 'unavailable';
      return () => {
        delete host.dataset.webgl;
      };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight('#a9d8ff', '#030916', 1.15));
    const keyLight = new THREE.DirectionalLight('#8fc8ff', 2.1);
    keyLight.position.set(-4, 8, 7);
    scene.add(keyLight);

    const cyanLight = new THREE.PointLight('#23c9ff', 42, 18, 2);
    cyanLight.position.set(2.2, 1.6, 1.4);
    scene.add(cyanLight);
    const blueLight = new THREE.PointLight('#286dff', 52, 24, 2);
    blueLight.position.set(-4.2, 1.5, -2.5);
    scene.add(blueLight);

    const terrains = ([-1, 1] as const).map((side) => {
      const geometry = createTerrain(side);
      const surface = new THREE.Mesh(
        geometry,
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          emissive: '#071c38',
          emissiveIntensity: 0.34,
          metalness: 0.25,
          roughness: 0.78,
          side: THREE.DoubleSide,
        }),
      );
      const wire = new THREE.Mesh(
        geometry,
        new THREE.MeshBasicMaterial({
          color: '#247fc0',
          wireframe: true,
          transparent: true,
          opacity: 0.23,
          side: THREE.DoubleSide,
        }),
      );
      const contours = createTerrainContours(side);
      surface.position.y = -1.42;
      wire.position.y = -1.415;
      scene.add(surface, wire, contours);
      return { surface, wire, contours };
    });

    const waterGeometry = new THREE.PlaneGeometry(90, 80, 1, 1);
    const waterMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
      },
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uScroll;
        varying vec3 vWorldPosition;
        void main() {
          float gridX = vWorldPosition.x * 0.36;
          float gridZ = vWorldPosition.z * 0.36;
          float dx = min(fract(gridX), 1.0 - fract(gridX));
          float dz = min(fract(gridZ), 1.0 - fract(gridZ));
          float lines = max(1.0 - smoothstep(0.0, 0.025, dx), 1.0 - smoothstep(0.0, 0.025, dz));
          float shimmer = 0.5 + 0.5 * sin(vWorldPosition.x * 0.7 + vWorldPosition.z * 0.42 + uTime * 0.8 + uScroll * 8.0);
          float distanceFade = 1.0 - smoothstep(5.0, 33.0, abs(vWorldPosition.z));
          vec3 deep = vec3(0.012, 0.025, 0.055);
          vec3 electric = vec3(0.025, 0.20, 0.36);
          vec3 color = deep + electric * lines * (0.18 + shimmer * 0.32) * distanceFade;
          color += vec3(0.015, 0.08, 0.12) * shimmer * distanceFade * 0.35;
          gl_FragColor = vec4(color, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    const water = new THREE.Mesh(waterGeometry, waterMaterial);
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, -1.58, -4);
    scene.add(water);

    const architecture = createArchitecture();
    architecture.group.position.set(window.innerWidth < 768 ? 2.8 : 4.1, 0.2, -0.3);
    architecture.group.scale.setScalar(window.innerWidth < 768 ? 0.64 : 0.86);
    scene.add(architecture.group);

    const particleCount = 520;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleBaseY = new Float32Array(particleCount);
    for (let index = 0; index < particleCount; index += 1) {
      const seed = index + 1;
      const x = (((seed * 73) % 997) / 997 - 0.5) * 36;
      const y = -1.42 + (((seed * 29) % 101) / 101) * 1.05;
      const z = (((seed * 137) % 991) / 991 - 0.5) * 34;
      particlePositions[index * 3] = x;
      particlePositions[index * 3 + 1] = y;
      particlePositions[index * 3 + 2] = z;
      particleBaseY[index] = y;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: '#6edfff',
      size: 0.045,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const scroll = { value: 0, target: 0 };
    const startTime = performance.now();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    let disposed = false;

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      architecture.group.position.x = width < 768 ? 2.8 : 4.1;
      architecture.group.scale.setScalar(width < 768 ? 0.64 : 0.86);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
      renderer.setSize(width, height);
    };

    const updatePointer = (event: PointerEvent) => {
      pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const updateScroll = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      scroll.target = available > 0 ? window.scrollY / available : 0;
    };

    const draw = (elapsed: number) => {
      pointer.x += (pointer.targetX - pointer.x) * 0.035;
      pointer.y += (pointer.targetY - pointer.y) * 0.035;
      scroll.value += (scroll.target - scroll.value) * 0.045;

      architecture.group.rotation.y = elapsed * 0.08 + pointer.x * 0.14 + scroll.value * 0.52;
      architecture.group.rotation.x = pointer.y * 0.075 + Math.sin(elapsed * 0.22) * 0.035;
      architecture.group.position.y = 0.2 + Math.sin(elapsed * 0.42) * 0.075 - scroll.value * 0.22;
      architecture.orbit.rotation.z = elapsed * 0.055 + pointer.x * 0.05;
      architecture.core.rotation.y += 0.0014;

      camera.position.x += (pointer.x * 0.34 - camera.position.x) * 0.025;
      camera.position.y += (2.5 + pointer.y * -0.18 + scroll.value * 0.46 - camera.position.y) * 0.025;
      camera.position.z += (12.5 - scroll.value * 0.8 - camera.position.z) * 0.025;
      camera.lookAt(0.5 + pointer.x * 0.12, -0.05 + scroll.value * 0.06, 0);

      waterMaterial.uniforms.uTime.value = elapsed;
      waterMaterial.uniforms.uScroll.value = scroll.value;
      cyanLight.position.x = 2.2 + pointer.x * 0.8;
      cyanLight.position.y = 1.6 + Math.sin(elapsed * 0.7) * 0.2;
      terrains.forEach(({ surface, wire, contours }, index) => {
        const drift = Math.sin(elapsed * 0.14 + index) * 0.06;
        surface.position.z = -drift;
        wire.position.z = -drift;
        contours.position.z = -drift;
      });

      const positions = particleGeometry.getAttribute('position') as THREE.BufferAttribute;
      for (let index = 0; index < particleCount; index += 1) {
        positions.array[index * 3 + 1] = particleBaseY[index] + Math.sin(elapsed * 0.45 + index * 0.37) * 0.075;
      }
      positions.needsUpdate = true;
      renderer.render(scene, camera);
    };

    const animate = () => {
      if (disposed) return;
      frameId = window.requestAnimationFrame(animate);
      draw((performance.now() - startTime) / 1000);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', updatePointer, { passive: true });
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    if (reducedMotion) {
      draw(0);
    } else {
      frameId = window.requestAnimationFrame(animate);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', updatePointer);
      window.removeEventListener('scroll', updateScroll);

      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) geometries.add(mesh.geometry);
        if (Array.isArray(mesh.material)) mesh.material.forEach((material) => materials.add(material));
        else if (mesh.material) materials.add(mesh.material);
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.renderLists.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={hostRef} className="backend-world" aria-hidden="true">
      <div className="backend-world-fallback" />
    </div>
  );
}