import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { Bloom, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

import { EMBLEM_PATH, EMBLEM_SIZE } from "./emblemPath";
import { createGoldMaterialBundle } from "./goldMaterials";
import { useSceneControl } from "./SceneContext";
import { sceneTargetFor } from "./sceneTargets";

const BG = "#0c0b09";
const GOLD = "#dbb965";
const GOLD_BRIGHT = "#f5df97";
const BRONZE = "#b98640";
const OBSIDIAN_SHARD = "#1d1a15";

const EMBLEM_WIDTH = 4.25;
const SCALE = EMBLEM_WIDTH / EMBLEM_SIZE.width;
const EXPLODE_DISTANCE = 1.55;
const FOLLOW = 3.1;
const POINTER_TILT = 0.42;

interface ShardData {
  geometry: THREE.ExtrudeGeometry;
  base: THREE.Vector3;
  dir: THREE.Vector3;
  spin: THREE.Vector3;
  phase: number;
  area: number;
}

interface InputState {
  pointerX: number;
  pointerY: number;
  dragRotY: number;
  dragRotX: number;
  dragging: boolean;
  lastX: number;
  lastY: number;
  reduced: boolean;
}

function seeded(i: number): number {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function buildOfficialShards(): ShardData[] {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg"><path d="${EMBLEM_PATH}"/></svg>`;
  const data = new SVGLoader().parse(svg);
  const shapes = data.paths.flatMap((p) => p.toShapes());
  const cx = EMBLEM_SIZE.width / 2;
  const cy = EMBLEM_SIZE.height / 2;

  return shapes
    .map((shape, i) => {
      const pts = shape.getPoints(10);
      const box = new THREE.Box2().setFromPoints(pts);
      const c = box.getCenter(new THREE.Vector2());
      const area = (box.max.x - box.min.x) * (box.max.y - box.min.y);
      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: 390,
        bevelEnabled: true,
        bevelThickness: 120,
        bevelSize: 58,
        bevelSegments: 5,
        curveSegments: 14,
      });
      geometry.translate(-c.x, -c.y, -195);
      geometry.scale(SCALE, SCALE, SCALE);
      geometry.computeVertexNormals();

      const base = new THREE.Vector3((c.x - cx) * SCALE, (c.y - cy) * SCALE, 0);
      const dir = new THREE.Vector3(base.x, base.y, (seeded(i) - 0.5) * 2.5);
      if (dir.lengthSq() < 0.01) dir.set(0, 0, 1);
      dir.normalize().multiplyScalar(0.72 + seeded(i + 9) * 0.55);
      const spin = new THREE.Vector3(
        (seeded(i + 3) - 0.5) * 2.1,
        (seeded(i + 5) - 0.5) * 2.1,
        (seeded(i + 7) - 0.5) * 1.4
      );
      return { geometry, base, dir, spin, phase: seeded(i + 11) * Math.PI * 2, area };
    })
    .filter((s) => s.area > 40000);
}

function AstrolabeTicks({ radius, count }: { radius: number; count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const major = i % 6 === 0;
      dummy.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
      dummy.rotation.set(0, 0, a);
      dummy.scale.set(major ? 0.16 : 0.075, major ? 0.016 : 0.009, 0.014);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count, dummy, radius]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={GOLD_BRIGHT}
        metalness={1}
        roughness={0.2}
        emissive={GOLD}
        emissiveIntensity={0.65}
      />
    </instancedMesh>
  );
}

function EmblemMonument({
  pathname,
  inputs,
  inspectMode,
  manualExplode,
  pulseRef,
  setChapterLabel,
}: {
  pathname: string;
  inputs: React.MutableRefObject<InputState>;
  inspectMode: boolean;
  manualExplode: boolean;
  pulseRef: React.MutableRefObject<number>;
  setChapterLabel: (label: string) => void;
}) {
  const shards = useMemo(buildOfficialShards, []);
  const materials = useMemo(createGoldMaterialBundle, []);
  const root = useRef<THREE.Group>(null);
  const spinner = useRef<THREE.Group>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const ringOuter = useRef<THREE.Group>(null);
  const ringInner = useRef<THREE.Mesh>(null);
  const ringArc = useRef<THREE.Mesh>(null);
  const shockRing = useRef<THREE.Mesh>(null);
  const sweepLight = useRef<THREE.PointLight>(null);
  const filamentGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const positions = new Float32Array(shards.length * 2 * 3);
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [shards.length]);
  const filamentMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: GOLD_BRIGHT,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );
  const filamentObj = useMemo(
    () => new THREE.LineSegments(filamentGeo, filamentMat),
    [filamentGeo, filamentMat]
  );

  const cur = useRef({
    explode: 1.35,
    x: 0.4,
    y: 0.1,
    z: 0,
    scale: 0.72,
    tilt: 0,
    camX: 0,
    camY: 0,
    camZ: 9.2,
    time: 0,
  });

  useEffect(
    () => () => {
      shards.forEach((s) => s.geometry.dispose());
      materials.dispose();
      filamentGeo.dispose();
      filamentMat.dispose();
    },
    [shards, materials, filamentGeo, filamentMat]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const c = cur.current;
    const inp = inputs.current;
    if (!inp.reduced) c.time += dt;
    const t = c.time;

    const { width, height } = state.size;
    const portrait = width < height * 0.95;
    const maxScroll = Math.max(
      1,
      (typeof document !== "undefined" ? document.documentElement.scrollHeight : 1) -
        (typeof window !== "undefined" ? window.innerHeight : 1)
    );
    const scrollProgress =
      typeof window === "undefined" ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));

    const { pose, chapterLabel } = sceneTargetFor(pathname, portrait, scrollProgress);
    setChapterLabel(inspectMode ? "Mode Exploration 360°" : chapterLabel);

    const targetX = inspectMode ? 0 : pose.x;
    const targetY = inspectMode ? 0.02 : pose.y;
    const targetZ = inspectMode ? 0.45 : pose.z;
    const baseScale = inspectMode ? (portrait ? 0.68 : 1.14) : pose.scale;
    const fitScale = Math.min(baseScale, (state.viewport.width * 0.84) / EMBLEM_WIDTH);
    const wantExplode = manualExplode ? Math.max(1.15, pose.explode + 0.85) : pose.explode;

    c.explode = THREE.MathUtils.damp(c.explode, wantExplode, FOLLOW, dt);
    c.x = THREE.MathUtils.damp(c.x, targetX, FOLLOW * 0.85, dt);
    c.y = THREE.MathUtils.damp(c.y, targetY, FOLLOW * 0.85, dt);
    c.z = THREE.MathUtils.damp(c.z, targetZ, FOLLOW * 0.85, dt);
    c.scale = THREE.MathUtils.damp(c.scale, fitScale, FOLLOW * 0.85, dt);
    c.tilt = THREE.MathUtils.damp(c.tilt, inspectMode ? 0 : pose.tilt, FOLLOW * 0.7, dt);

    c.camX = THREE.MathUtils.damp(c.camX, inspectMode ? 0 : pose.camX, FOLLOW * 0.65, dt);
    c.camY = THREE.MathUtils.damp(c.camY, inspectMode ? 0 : pose.camY, FOLLOW * 0.65, dt);
    c.camZ = THREE.MathUtils.damp(c.camZ, inspectMode ? 8.3 : pose.camZ, FOLLOW * 0.65, dt);
    state.camera.position.set(c.camX, c.camY, c.camZ);
    state.camera.lookAt(c.x * 0.16, c.y * 0.12, 0);

    if (root.current) {
      root.current.position.set(c.x, c.y + Math.sin(t * 0.85) * 0.065, c.z);
      root.current.scale.setScalar(c.scale);
    }

    if (spinner.current) {
      const targetRotY = inspectMode
        ? inp.dragRotY + Math.sin(t * 0.35) * 0.12
        : Math.sin(t * 0.28) * 0.38 + inp.pointerX * POINTER_TILT + c.tilt;
      const targetRotX = inspectMode
        ? inp.dragRotX + Math.sin(t * 0.3) * 0.05
        : -inp.pointerY * POINTER_TILT * 0.55 + Math.sin(t * 0.34) * 0.07;
      spinner.current.rotation.y = THREE.MathUtils.damp(spinner.current.rotation.y, targetRotY, 4.2, dt);
      spinner.current.rotation.x = THREE.MathUtils.damp(spinner.current.rotation.x, targetRotX, 4.2, dt);
    }

    const e = c.explode;
    const posAttr = filamentGeo.getAttribute("position") as THREE.BufferAttribute;
    shards.forEach((s, i) => {
      const m = meshes.current[i];
      if (!m) return;
      const bob = Math.sin(t * 1.15 + s.phase) * 0.022 * (0.4 + e);
      const px = s.base.x + s.dir.x * e * EXPLODE_DISTANCE;
      const py = s.base.y + s.dir.y * e * EXPLODE_DISTANCE + bob;
      const pz = s.base.z + s.dir.z * e * EXPLODE_DISTANCE;
      m.position.set(px, py, pz);
      m.rotation.set(
        s.spin.x * e * 0.52 + Math.sin(t * 0.7 + s.phase) * 0.035 * e,
        s.spin.y * e * 0.52,
        s.spin.z * e * 0.36
      );
      posAttr.setXYZ(i * 2, 0, 0, 0);
      posAttr.setXYZ(i * 2 + 1, px, py, pz);
    });
    posAttr.needsUpdate = true;
    filamentMat.opacity = Math.min(0.42, Math.max(0, (e - 0.12) * 0.45));

    if (ringOuter.current) {
      ringOuter.current.rotation.set(Math.PI / 2.45 + Math.sin(t * 0.24) * 0.12, t * 0.14, 0.15);
      ringOuter.current.scale.setScalar(1 + e * 0.22);
    }
    if (ringInner.current) {
      ringInner.current.rotation.set(Math.PI / 1.85, -t * 0.18, Math.PI / 5);
      ringInner.current.scale.setScalar(1.12 + e * 0.3);
    }
    if (ringArc.current) {
      ringArc.current.rotation.set(-Math.PI / 3.2, t * 0.26, Math.PI / 4);
      ringArc.current.scale.setScalar(0.95 + e * 0.2);
    }

    if (sweepLight.current) {
      sweepLight.current.position.set(
        Math.cos(t * 0.65) * 4.5,
        Math.sin(t * 0.42) * 2.4 + 0.8,
        3.4
      );
    }

    if (pulseRef.current > 0.005) {
      pulseRef.current = THREE.MathUtils.damp(pulseRef.current, 0, 2.4, dt);
    } else {
      pulseRef.current = 0;
    }
    if (shockRing.current) {
      const p = 1 - pulseRef.current;
      shockRing.current.visible = pulseRef.current > 0.02;
      shockRing.current.scale.setScalar(0.65 + p * 2.35);
      const mat = shockRing.current.material as THREE.MeshBasicMaterial;
      mat.opacity = pulseRef.current * 0.72;
    }
  });

  const matPair = useMemo(
    () => [materials.faceMaterial, materials.bevelMaterial],
    [materials.faceMaterial, materials.bevelMaterial]
  );

  return (
    <>
      <pointLight ref={sweepLight} intensity={24} distance={14} decay={2} color="#fff2c9" />
      <group ref={root}>
        <mesh position={[0, 0, -1.8]} renderOrder={-2}>
          <planeGeometry args={[11.5, 11.5]} />
          <meshBasicMaterial
            map={materials.glowTexture}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>

        <group ref={spinner}>
          {shards.map((s, i) => (
            <mesh
              key={i}
              ref={(el) => {
                meshes.current[i] = el;
              }}
              geometry={s.geometry}
              material={matPair}
            />
          ))}
          <primitive object={filamentObj} />
        </group>

        <group ref={ringOuter}>
          <mesh>
            <torusGeometry args={[2.72, 0.014, 10, 160]} />
            <meshStandardMaterial
              color={GOLD}
              metalness={1}
              roughness={0.22}
              emissive={GOLD}
              emissiveIntensity={0.45}
            />
          </mesh>
          <AstrolabeTicks radius={2.72} count={36} />
        </group>

        <mesh ref={ringInner}>
          <torusGeometry args={[3.02, 0.007, 8, 160]} />
          <meshStandardMaterial
            color={BRONZE}
            metalness={1}
            roughness={0.28}
            emissive={BRONZE}
            emissiveIntensity={0.35}
          />
        </mesh>

        <mesh ref={ringArc}>
          <torusGeometry args={[2.46, 0.009, 8, 120, Math.PI * 1.15]} />
          <meshStandardMaterial
            color={GOLD_BRIGHT}
            metalness={1}
            roughness={0.18}
            emissive={GOLD}
            emissiveIntensity={0.75}
          />
        </mesh>

        <mesh ref={shockRing} visible={false}>
          <ringGeometry args={[2.2, 2.26, 96]} />
          <meshBasicMaterial
            color={GOLD_BRIGHT}
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>

      <mesh position={[0, -3.45, -1.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 18]} />
        <meshBasicMaterial
          map={materials.floorTexture}
          transparent
          opacity={0.7}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  );
}

function ObsidianField({ inputs }: { inputs: React.MutableRefObject<InputState> }) {
  const obsidianRef = useRef<THREE.InstancedMesh>(null);
  const goldRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const time = useRef(0);

  const obsidianItems = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        r: 4.4 + seeded(i + 15) * 5.8,
        a: seeded(i + 35) * Math.PI * 2,
        y: (seeded(i + 55) - 0.5) * 7.2,
        z: -3.2 - seeded(i + 75) * 6.5,
        sx: 0.08 + seeded(i + 95) * 0.18,
        sy: 0.22 + seeded(i + 115) * 0.52,
        sp: 0.015 + seeded(i + 135) * 0.035,
      })),
    []
  );

  const goldItems = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        r: 3.4 + seeded(i + 205) * 4.8,
        a: seeded(i + 225) * Math.PI * 2,
        y: (seeded(i + 245) - 0.5) * 6.4,
        z: -1.8 - seeded(i + 265) * 4.6,
        s: 0.03 + seeded(i + 285) * 0.085,
        sp: 0.025 + seeded(i + 305) * 0.055,
      })),
    []
  );

  useFrame((_, delta) => {
    if (!inputs.current.reduced) time.current += Math.min(delta, 0.05);
    const t = time.current;
    const scroll =
      typeof window === "undefined" ? 0 : window.scrollY / Math.max(1, window.innerHeight);

    if (obsidianRef.current) {
      obsidianItems.forEach((it, i) => {
        const a = it.a + t * it.sp;
        dummy.position.set(
          Math.cos(a) * it.r,
          it.y + Math.sin(t * 0.35 + i) * 0.18 - scroll * 0.32,
          it.z
        );
        dummy.rotation.set(t * 0.12 + i, t * 0.16 + i * 0.4, i * 0.3);
        dummy.scale.set(it.sx, it.sy, it.sx);
        dummy.updateMatrix();
        obsidianRef.current!.setMatrixAt(i, dummy.matrix);
      });
      obsidianRef.current.instanceMatrix.needsUpdate = true;
    }

    if (goldRef.current) {
      goldItems.forEach((it, i) => {
        const a = it.a - t * it.sp;
        dummy.position.set(
          Math.cos(a) * it.r,
          it.y + Math.cos(t * 0.48 + i) * 0.22 - scroll * 0.48 * (it.s * 6),
          it.z
        );
        dummy.rotation.set(t * 0.35 + i, t * 0.24 + i * 0.5, 0);
        dummy.scale.setScalar(it.s);
        dummy.updateMatrix();
        goldRef.current!.setMatrixAt(i, dummy.matrix);
      });
      goldRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <instancedMesh ref={obsidianRef} args={[undefined, undefined, obsidianItems.length]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={OBSIDIAN_SHARD}
          metalness={0.78}
          roughness={0.34}
          flatShading
        />
      </instancedMesh>
      <instancedMesh ref={goldRef} args={[undefined, undefined, goldItems.length]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.96}
          roughness={0.24}
          emissive={BRONZE}
          emissiveIntensity={0.28}
          flatShading
        />
      </instancedMesh>
    </>
  );
}

function ReadySignal({ onReady }: { onReady: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 3) onReady();
  });
  return null;
}

export default function EmblemScene({ pathname }: { pathname: string }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const { inspectMode, manualExplode, pulseRef, setChapterLabel } = useSceneControl();
  const inputs = useRef<InputState>({
    pointerX: 0,
    pointerY: 0,
    dragRotY: 0,
    dragRotX: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    reduced: false,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    inputs.current.reduced = mq.matches;

    const onMove = (e: PointerEvent) => {
      inputs.current.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      inputs.current.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
      if (inputs.current.dragging) {
        const dx = e.clientX - inputs.current.lastX;
        const dy = e.clientY - inputs.current.lastY;
        inputs.current.dragRotY += dx * 0.0085;
        inputs.current.dragRotX = Math.max(
          -0.95,
          Math.min(0.95, inputs.current.dragRotX + dy * 0.0065)
        );
        inputs.current.lastX = e.clientX;
        inputs.current.lastY = e.clientY;
      }
    };
    const onUp = () => {
      inputs.current.dragging = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  useEffect(() => {
    return () => {
      pulseRef.current = 0.75;
    };
  }, [pathname, pulseRef]);

  return (
    <div
      ref={wrapper}
      className={`absolute inset-0 ${inspectMode ? "pointer-events-auto cursor-grab active:cursor-grabbing" : "pointer-events-none"}`}
      onPointerDown={(e) => {
        if (!inspectMode) return;
        inputs.current.dragging = true;
        inputs.current.lastX = e.clientX;
        inputs.current.lastY = e.clientY;
      }}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.05, 8.9], fov: 35, near: 0.1, far: 45 }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
      >
        <color attach="background" args={[BG]} />
        <fog attach="fog" args={[BG, 8.5, 22]} />
        <ambientLight intensity={0.42} color="#fff5dc" />
        <directionalLight position={[4.5, 6.5, 5.5]} intensity={2.6} color="#fff2d1" />
        <pointLight position={[-4.5, -2.5, 3.2]} intensity={26} color={BRONZE} />
        <pointLight position={[0.5, 3.5, -3.5]} intensity={24} color={GOLD} />

        <Environment resolution={256} frames={1}>
          <Lightformer intensity={2.8} position={[0, 5.5, 2]} scale={[12, 3, 1]} color="#fff5d9" />
          <Lightformer
            intensity={2.2}
            position={[0.5, 1.2, 8]}
            scale={[14, 9, 1]}
            color="#f8e19d"
          />
          <Lightformer
            intensity={1.7}
            position={[-5.5, 0.5, 1.5]}
            rotation-y={Math.PI / 2}
            scale={[14, 1.4, 1]}
            color="#e5b868"
          />
          <Lightformer
            intensity={1.5}
            position={[5.5, -1, 1.5]}
            rotation-y={-Math.PI / 2}
            scale={[14, 1.8, 1]}
            color="#ffffff"
          />
          <Lightformer
            intensity={0.9}
            position={[0, -5, 0]}
            rotation-x={-Math.PI / 2}
            scale={[12, 12, 1]}
            color="#6e5222"
          />
          <Lightformer
            intensity={1.4}
            position={[0, 1.5, -6]}
            scale={[8, 4, 1]}
            color="#f5d787"
          />
        </Environment>

        <EmblemMonument
          pathname={pathname}
          inputs={inputs}
          inspectMode={inspectMode}
          manualExplode={manualExplode}
          pulseRef={pulseRef}
          setChapterLabel={setChapterLabel}
        />
        <ObsidianField inputs={inputs} />
        <Sparkles
          count={110}
          scale={[15, 9, 7]}
          size={2.3}
          speed={0.28}
          opacity={0.72}
          color={GOLD_BRIGHT}
        />

        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur luminanceThreshold={1.08} intensity={0.44} radius={0.62} />
          <Vignette offset={0.28} darkness={0.45} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>

        <ReadySignal onReady={() => wrapper.current?.setAttribute("data-scene-ready", "true")} />
      </Canvas>
    </div>
  );
}