import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* Skills arranged on a sphere (Fibonacci distribution).
   The labels themselves are regular DOM buttons rendered by the Skills section;
   this scene projects each 3D point to the screen every frame and moves/fades
   the matching label, so labels stay crisp, accessible and keyboard-focusable. */

function fibonacciSphere(n, radius) {
  const pts = [];
  const offset = 2 / n;
  const inc = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = i * offset - 1 + offset / 2;
    const r = Math.sqrt(1 - y * y);
    const phi = i * inc;
    pts.push(new THREE.Vector3(Math.cos(phi) * r * radius, y * radius, Math.sin(phi) * r * radius));
  }
  return pts;
}

function Core({ light }) {
  const ref = useRef();
  useFrame((_, d) => {
    ref.current.rotation.y += d * 0.1;
    ref.current.rotation.x += d * 0.05;
  });
  const c = light ? "#1a1a24" : "#a9b8ff";
  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial color={c} wireframe transparent opacity={0.05} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.45, 1]} />
        <meshBasicMaterial color={light ? "#3b4fd1" : "#a9b8ff"} wireframe transparent opacity={0.6} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.6, i * 0.9, 0]}>
          <torusGeometry args={[1.2 + i * 0.45, 0.004, 6, 160]} />
          <meshBasicMaterial color={light ? "#1a1a24" : "#ffffff"} transparent opacity={0.12} />
        </mesh>
      ))}
    </group>
  );
}

function Universe({ skills, labels, filter, active, paused, light }) {
  const group = useRef();
  const { camera, size } = useThree();
  const points = useMemo(() => fibonacciSphere(skills.length, 2.6), [skills.length]);
  const v = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, d) => {
    // Shrink the sphere on narrow (portrait) canvases so labels stay inside
    group.current.scale.setScalar(Math.min(1, (size.width / size.height) * 0.95));
    if (!paused) group.current.rotation.y += d * 0.12;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, state.pointer.y * 0.25, 2, d);
    group.current.updateMatrixWorld();

    skills.forEach((s, i) => {
      const el = labels.current[i];
      if (!el) return;
      v.copy(points[i]).applyMatrix4(group.current.matrixWorld);
      const depth = THREE.MathUtils.clamp((v.z + 2.6) / 5.2, 0, 1); // 0 = back, 1 = front
      v.project(camera);
      const x = (v.x * 0.5 + 0.5) * size.width;
      const y = (-v.y * 0.5 + 0.5) * size.height;
      const isActive = active === s.name;
      const dimmed = filter !== "all" && s.category !== filter;
      const scale = (0.72 + depth * 0.38) * (isActive ? 1.15 : 1);
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
      el.style.opacity = isActive ? 1 : dimmed ? 0.1 : 0.25 + depth * 0.75;
      el.style.zIndex = isActive ? 100 : Math.round(depth * 50);
      el.style.filter = depth < 0.35 && !isActive ? "blur(1px)" : "none";
      el.style.pointerEvents = dimmed ? "none" : "auto";
    });
  });

  return (
    <group ref={group}>
      <Core light={light} />
    </group>
  );
}

export default function SkillsScene({ running = true, interactive = true, ...props }) {
  return (
    <Canvas
      frameloop={running ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <Universe {...props} />
      {interactive && (
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} minPolarAngle={Math.PI / 3} maxPolarAngle={(2 * Math.PI) / 3} />
      )}
    </Canvas>
  );
}
