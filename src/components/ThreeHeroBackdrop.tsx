import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _dummyObj = new THREE.Object3D();

interface ParticleOrbit {
  radius: number;
  angle: number;
  speed: number;
  yOffset: number;
  tilt: number;
  scale: number;
  phase: number;
}

export const ThreeHeroBackdrop: React.FC<{
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ pointerRef }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const testCanvas = document.createElement('canvas');
        const gl =
          testCanvas.getContext('webgl2') ||
          testCanvas.getContext('webgl');
        if (!gl) return false;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        if (!ext) return false;
        const gpu = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
        return /SwiftShader|llvmpipe|softpipe/i.test(gpu);
      } catch {
        return false;
      }
    })();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.2);

    let renderer: THREE.WebGLRenderer;
    let envRT: THREE.WebGLRenderTarget | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
      );
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);
    } catch {
      return;
    }

    // Studio environment reflections (non-fatal if unsupported on a GPU/driver)
    try {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envScene = new RoomEnvironment();
      envRT = pmremGenerator.fromScene(envScene, 0.04);
      scene.environment = envRT.texture;
      envScene.dispose();
      pmremGenerator.dispose();
    } catch {
      envRT = null;
    }

    // Warm/cool studio rig + dynamic orbiting lights
    const hemiLight = new THREE.HemisphereLight(0x60a5fa, 0x3b0764, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xa5f3fc, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc084fc, 2.1);
    rimLight.position.set(-5, -2, 3);
    scene.add(rimLight);

    const cyanOrbLight = new THREE.PointLight(0x38bdf8, 6.5, 14, 1.5);
    const violetOrbLight = new THREE.PointLight(0xa855f7, 6.5, 14, 1.5);
    scene.add(cyanOrbLight, violetOrbLight);

    // Composite 3D Holographic Digital Core Group
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0.35, 0.1, -0.8);
    scene.add(coreGroup);

    // 1. Inner brushed chrome icosahedron core enhanced with custom GLSL wave pulse
    const innerGeo = new THREE.IcosahedronGeometry(1.16, 2);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1538,
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      emissive: 0x1e1b4b,
      emissiveIntensity: 0.55,
    });

    innerMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = { value: 0 };
      innerMat.userData.shader = shader;

      shader.vertexShader =
        `uniform float uTime;\nvarying vec3 vLocalPos;\n` + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        vLocalPos = position;
        float wave = sin(position.y * 5.0 + uTime * 2.4) * cos(position.x * 4.0 - uTime * 1.6);
        transformed += normal * (wave * 0.045);
        `
      );

      shader.fragmentShader =
        `uniform float uTime;\nvarying vec3 vLocalPos;\n` + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        #include <emissivemap_fragment>
        float scan = smoothstep(0.65, 1.0, sin(vLocalPos.y * 7.0 - uTime * 3.2));
        vec3 holoBand = mix(vec3(0.22, 0.74, 0.97), vec3(0.66, 0.33, 0.97), 0.5 + 0.5 * sin(uTime + vLocalPos.x * 2.5));
        totalEmissiveRadiance += holoBand * scan * 0.95;
        `
      );
    };

    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    // 2. Additive Fresnel Energy Aura Shell (ShaderMaterial)
    const auraGeo = new THREE.SphereGeometry(1.48, 40, 40);
    const auraMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color(0x38bdf8) },
        uColorB: { value: new THREE.Color(0xc084fc) },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        varying vec3 vLocal;
        void main() {
          vLocal = position;
          vNormal = normalize(normalMatrix * normal);
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPos.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        varying vec3 vLocal;
        void main() {
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(0.0, dot(viewDir, vNormal)), 2.8);
          float pulse = 0.65 + 0.35 * sin(vLocal.y * 6.0 - uTime * 3.4);
          vec3 col = mix(uColorA, uColorB, 0.5 + 0.5 * sin(vLocal.x * 2.0 + uTime));
          gl_FragColor = vec4(col * (1.25 * pulse), fresnel * 0.55);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    coreGroup.add(auraMesh);

    // 3. Outer neural geodesic wireframe cage
    const wireGeo = new THREE.IcosahedronGeometry(1.62, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireMesh);

    // 4. Three tilted glowing gyroscopic rings
    const ringGeo1 = new THREE.TorusGeometry(2.1, 0.024, 16, 100);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.5,
      metalness: 0.65,
      roughness: 0.18,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(1.18, 0.28, 0);
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.42, 0.02, 16, 100);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x9333ea,
      emissiveIntensity: 1.45,
      metalness: 0.72,
      roughness: 0.22,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-0.95, 0.55, 0.3);
    coreGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(2.74, 0.015, 16, 100);
    const ringMat3 = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x3b82f6,
      emissiveIntensity: 1.25,
      metalness: 0.8,
      roughness: 0.18,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.set(0.45, -0.82, 0.4);
    coreGroup.add(ring3);

    // 5. Spiral glowing energy ribbon (TubeGeometry along a 3D Lissajous helix)
    const ribbonPoints: THREE.Vector3[] = [];
    const ribbonSegs = 96;
    for (let i = 0; i <= ribbonSegs; i++) {
      const t = (i / ribbonSegs) * Math.PI * 2;
      const r = 2.02 + Math.sin(t * 3) * 0.26;
      ribbonPoints.push(
        new THREE.Vector3(
          Math.cos(t) * r,
          Math.sin(t * 2) * 0.68,
          Math.sin(t) * r
        )
      );
    }
    const ribbonCurve = new THREE.CatmullRomCurve3(ribbonPoints, true);
    const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 120, 0.012, 8, true);
    const ribbonMat = new THREE.MeshBasicMaterial({
      color: 0xe879f9,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    coreGroup.add(ribbonMesh);

    // 6. Orbiting crystal satellites around the core
    const satCount = 10;
    const satGeo = new THREE.OctahedronGeometry(0.11, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x7c3aed,
      emissiveIntensity: 1.35,
      metalness: 0.88,
      roughness: 0.12,
    });
    const satellites: THREE.Mesh[] = [];
    for (let i = 0; i < satCount; i++) {
      const sat = new THREE.Mesh(satGeo, satMat);
      coreGroup.add(sat);
      satellites.push(sat);
    }

    // 7. InstancedMesh glowing digital starfield / particle swarm (170 nodes)
    const particleCount = 170;
    const pGeo = new THREE.OctahedronGeometry(0.036, 0);
    const pMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const instancedParticles = new THREE.InstancedMesh(pGeo, pMat, particleCount);
    instancedParticles.frustumCulled = false;

    const orbits: ParticleOrbit[] = [];
    const cCyan = new THREE.Color(0x38bdf8);
    const cViolet = new THREE.Color(0xa855f7);
    const cBlue = new THREE.Color(0x60a5fa);
    const cFuchsia = new THREE.Color(0xe879f9);
    const palette = [cCyan, cViolet, cBlue, cFuchsia];

    for (let i = 0; i < particleCount; i++) {
      const orbit: ParticleOrbit = {
        radius: 1.85 + ((i * 37) % 100) / 34,
        angle: (i / particleCount) * Math.PI * 2,
        speed: 0.14 + ((i * 19) % 25) * 0.013,
        yOffset: (((i * 29) % 100) / 100 - 0.5) * 3.3,
        tilt: (((i * 13) % 100) / 100 - 0.5) * 0.62,
        scale: 0.6 + ((i * 23) % 100) / 110,
        phase: i * 0.45,
      };
      orbits.push(orbit);

      _dummyObj.position.set(
        Math.cos(orbit.angle) * orbit.radius,
        orbit.yOffset,
        Math.sin(orbit.angle) * orbit.radius
      );
      _dummyObj.scale.setScalar(orbit.scale);
      _dummyObj.updateMatrix();
      instancedParticles.setMatrixAt(i, _dummyObj.matrix);
      instancedParticles.setColorAt(i, palette[i % palette.length]);
    }
    instancedParticles.instanceMatrix.needsUpdate = true;
    if (instancedParticles.instanceColor) {
      instancedParticles.instanceColor.needsUpdate = true;
    }
    instancedParticles.computeBoundingSphere();
    coreGroup.add(instancedParticles);

    if (!isSoftwareGl) {
      try {
        renderer.compile(scene, camera);
      } catch {
        // Non-fatal pre-compile failure; shaders will compile on first draw
      }
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let prevPx = 0;
    let prevPy = 0;
    let kineticBoost = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Measure pointer speed to inject kinetic energy boost
      {
        const dx = pointerRef.current.x - prevPx;
        const dy = pointerRef.current.y - prevPy;
        prevPx = pointerRef.current.x;
        prevPy = pointerRef.current.y;
        const pointerSpeed = Math.min(Math.hypot(dx, dy) * 8, 2.2);
        kineticBoost = THREE.MathUtils.damp(
          kineticBoost,
          pointerSpeed,
          5,
          dt
        );

        // Update custom GLSL shaders
        if (innerMat.userData.shader) {
          innerMat.userData.shader.uniforms.uTime.value = elapsed;
        }
        auraMat.uniforms.uTime.value = elapsed;

        // Orbiting dynamic studio lights
        cyanOrbLight.position.set(
          Math.cos(elapsed * 0.9) * 4.2,
          Math.sin(elapsed * 0.7) * 2.5,
          2.6 + Math.sin(elapsed * 0.5) * 1.4
        );
        violetOrbLight.position.set(
          Math.cos(elapsed * 0.8 + Math.PI) * 4.2,
          Math.cos(elapsed * 0.6) * 2.5,
          2.2 + Math.cos(elapsed * 0.5) * 1.4
        );

        // Smooth exponential damping toward mouse/touch tilt
        const targetRotY = pointerRef.current.x * 0.5;
        const targetRotX = -pointerRef.current.y * 0.34;
        coreGroup.rotation.y = THREE.MathUtils.damp(
          coreGroup.rotation.y,
          targetRotY + elapsed * 0.1,
          4,
          dt
        );
        coreGroup.rotation.x = THREE.MathUtils.damp(
          coreGroup.rotation.x,
          targetRotX,
          4,
          dt
        );

        const spinMult = 1 + kineticBoost * 1.6;
        innerMesh.rotation.y += dt * 0.32 * spinMult;
        innerMesh.rotation.x += dt * 0.16 * spinMult;
        wireMesh.rotation.y -= dt * 0.22 * spinMult;
        wireMesh.rotation.z += dt * 0.12 * spinMult;
        ribbonMesh.rotation.y += dt * 0.36 * spinMult;
        ribbonMesh.rotation.x = Math.sin(elapsed * 0.35) * 0.24;

        ring1.rotation.z += dt * 0.45 * spinMult;
        ring2.rotation.z -= dt * 0.36 * spinMult;
        ring3.rotation.x += dt * 0.26 * spinMult;

        // Orbiting satellites
        for (let i = 0; i < satCount; i++) {
          const a =
            elapsed * (0.45 + (i % 3) * 0.16) + (i * Math.PI * 2) / satCount;
          const r = i % 2 === 0 ? 2.1 : 2.42;
          satellites[i].position.set(
            Math.cos(a) * r,
            Math.sin(a * 1.5 + i) * 0.92,
            Math.sin(a) * r
          );
          satellites[i].rotation.x += dt * 1.8;
          satellites[i].rotation.y += dt * 2.1;
        }

        // Update instanced particles
        for (let i = 0; i < particleCount; i++) {
          const o = orbits[i];
          const a = o.angle + elapsed * o.speed;
          const y = o.yOffset + Math.sin(elapsed * 0.95 + o.phase) * 0.25;
          _dummyObj.position.set(
            Math.cos(a) * o.radius,
            y + Math.sin(a) * o.tilt,
            Math.sin(a) * o.radius
          );
          const pulse =
            o.scale *
            (0.85 + 0.3 * Math.sin(elapsed * 2.4 + o.phase) + kineticBoost * 0.22);
          _dummyObj.scale.setScalar(pulse);
          _dummyObj.rotation.set(elapsed + o.phase, elapsed * 0.8, 0);
          _dummyObj.updateMatrix();
          instancedParticles.setMatrixAt(i, _dummyObj.matrix);
        }
        instancedParticles.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
      innerGeo.dispose();
      innerMat.dispose();
      auraGeo.dispose();
      auraMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      ribbonGeo.dispose();
      ribbonMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      envRT?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0 opacity-95"
    />
  );
};
