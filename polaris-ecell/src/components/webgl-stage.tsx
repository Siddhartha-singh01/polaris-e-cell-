"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const CARD_SRCS = [
  "/images/summit.jpg",
  "/images/pitch-night.jpg",
  "/images/hero-sky.jpg",
  "/images/build-week.jpg",
  "/images/founder-circle.jpg",
  "/images/ecell-logo.jpeg",
];

const GRID_VERT = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const GRID_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vWorld;
  uniform float uTime;
  void main() {
    vec2 uv = vWorld.xz * 0.22;
    vec2 cell = abs(fract(uv) - 0.5);
    float line = min(cell.x, cell.y);
    float grid = 1.0 - smoothstep(0.0, 0.018, line);
    float major = 1.0 - smoothstep(0.0, 0.012, min(
      abs(fract(uv.x * 0.25) - 0.5),
      abs(fract(uv.y * 0.25) - 0.5)
    ) * 2.0);
    float dist = length(vWorld.xz);
    float fade = 1.0 - smoothstep(6.0, 38.0, dist);
    float pulse = 0.65 + 0.35 * sin(uTime * 0.7 + dist * 0.18);
    vec3 cyan = vec3(0.36, 0.88, 1.0);
    vec3 lime = vec3(0.78, 0.96, 0.26);
    vec3 col = mix(cyan, lime, 0.28 + 0.2 * sin(uTime * 0.2));
    float a = (grid * 0.55 + major * 0.35) * fade * pulse;
    gl_FragColor = vec4(col * a, a);
  }
`;

const CARD_VERT = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uBend;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float nx = position.x / 2.15;
    pos.z += -uBend * nx * nx;
    pos.z += sin(uTime * 0.55 + position.x * 1.4 + position.y) * 0.035;
    pos.z += uMouse.x * position.x * 0.06;
    pos.y += uMouse.y * 0.08;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const CARD_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uMap;
  uniform vec2 uMouse;
  uniform float uTime;
  void main() {
    vec2 uv = vUv;
    vec2 c = uv - 0.5;
    float r2 = dot(c, c);
    uv += c * r2 * 0.12;
    vec2 chroma = uMouse * 0.012 + vec2(0.004 * sin(uTime), 0.0);
    float r = texture2D(uMap, uv + chroma).r;
    float g = texture2D(uMap, uv).g;
    float b = texture2D(uMap, uv - chroma).b;
    vec3 col = vec3(r, g, b);
    float vig = smoothstep(1.15, 0.25, r2 * 2.6);
    float edge = smoothstep(0.0, 0.04, vUv.x) * smoothstep(0.0, 0.04, vUv.y)
      * smoothstep(1.0, 0.96, vUv.x) * smoothstep(1.0, 0.96, vUv.y);
    gl_FragColor = vec4(col * vig, edge);
  }
`;

export function WebGLStage() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const mobile = window.matchMedia("(max-width: 768px)").matches;

    const renderer = new THREE.WebGLRenderer({
      antialias: !mobile,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.75));
    renderer.setClearColor(0x050507, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050507, 0.046);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
    camera.position.set(0, 2.05, 7.4);

    const clock = new THREE.Clock();
    const mouse = new THREE.Vector2();
    const mouseTarget = new THREE.Vector2();
    let scroll = 0;
    let running = true;

    const gridMat = new THREE.ShaderMaterial({
      vertexShader: GRID_VERT,
      fragmentShader: GRID_FRAG,
      uniforms: { uTime: { value: 0 } },
      transparent: true,
      depthWrite: false,
    });
    const grid = new THREE.Mesh(new THREE.PlaneGeometry(90, 90, 1, 1), gridMat);
    grid.rotation.x = -Math.PI / 2;
    scene.add(grid);

    const horizon = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 10),
      new THREE.MeshBasicMaterial({
        color: 0x5ce1ff,
        transparent: true,
        opacity: 0.045,
        depthWrite: false,
      }),
    );
    horizon.position.set(0, 1.4, -28);
    scene.add(horizon);

    const count = mobile ? 180 : 420;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pPos[i * 3] = (Math.random() - 0.5) * 28;
      pPos[i * 3 + 1] = Math.random() * 10 + 0.4;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 28 - 4;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const points = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        color: 0xc8f542,
        size: 0.035,
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
      }),
    );
    scene.add(points);

    const loader = new THREE.TextureLoader();
    const cards: THREE.Mesh[] = [];
    const dummy = new THREE.DataTexture(new Uint8Array([8, 8, 12, 255]), 1, 1);
    dummy.needsUpdate = true;
    const cardGeo = new THREE.PlaneGeometry(
      4.3,
      2.55,
      mobile ? 18 : 36,
      mobile ? 12 : 22,
    );

    CARD_SRCS.forEach((src, index) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: CARD_VERT,
        fragmentShader: CARD_FRAG,
        uniforms: {
          uMap: { value: dummy },
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2() },
          uBend: { value: 0.42 },
        },
        transparent: true,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(cardGeo, mat);
      mesh.userData.index = index;
      scene.add(mesh);
      cards.push(mesh);
      loader.load(src, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        mat.uniforms.uMap.value = tex;
      });
    });

    const placeCards = (t: number, mx: number) => {
      const n = cards.length;
      cards.forEach((mesh, i) => {
        const u = ((i / n + t) % 1 + 1) % 1;
        const x = (u - 0.5) * 14.5;
        const z = -0.2 - Math.abs(u - 0.5) * 5.2;
        const y = 1.55 + Math.sin(u * Math.PI * 2.0 + t * 6.0) * 0.06;
        mesh.position.set(x + mx * 0.35, y, z);
        mesh.rotation.y = -(u - 0.5) * 0.95;
        mesh.rotation.x = -0.04;
        const s = 1.05 - Math.abs(u - 0.5) * 0.55;
        mesh.scale.setScalar(Math.max(0.62, s));
      });
    };

    const resize = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    const onMove = (event: PointerEvent) => {
      mouseTarget.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1,
      );
    };
    const onScroll = () => {
      scroll = window.scrollY;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      if (!running) return;
      const time = clock.getElapsedTime();
      mouse.lerp(mouseTarget, 0.06);
      const t = reduced ? 0.12 : time * 0.018 + scroll * 0.00022;
      placeCards(t, mouse.x);
      gridMat.uniforms.uTime.value = time;
      cards.forEach((mesh) => {
        const mat = mesh.material as THREE.ShaderMaterial;
        mat.uniforms.uTime.value = time;
        mat.uniforms.uMouse.value.copy(mouse);
      });
      if (!reduced) {
        points.rotation.y = time * 0.012;
      }
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 1.15, 0.05);
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        2.05 + mouse.y * 0.22,
        0.05,
      );
      camera.lookAt(mouse.x * 0.4, 1.35, 0);
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    return () => {
      running = false;
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cards.forEach((mesh) => {
        const mat = mesh.material as THREE.ShaderMaterial;
        const map = mat.uniforms.uMap.value as THREE.Texture | null;
        map?.dispose();
        mat.dispose();
      });
      cardGeo.dispose();
      grid.geometry.dispose();
      gridMat.dispose();
      pGeo.dispose();
      (points.material as THREE.PointsMaterial).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
