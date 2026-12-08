import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* Abstract metallic orb + wireframe shell + particle field.
   Everything reacts gently to the pointer. */

function Orb({ light }) {
  const group = useRef();
  const shell = useRef();
  const ring = useRef();
  const { viewport } = useThree();
  const wide = viewport.width > 7;

  useFrame((state, delta) => {
    const { x, y } = state.pointer;
    // ease the whole object toward the pointer
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, x * 0.6, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.4, 3, delta);
    shell.current.rotation.y += delta * 0.08;
    shell.current.rotation.z += delta * 0.04;
    ring.current.rotation.z -= delta * 0.15;
  });

  return (
    <group ref={group} position={[wide ? viewport.width * 0.2 : 0, wide ? 0 : 0.6, 0]} scale={wide ? 1 : 0.72}>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh>
          <icosahedronGeometry args={[1.35, 48]} />
          <MeshDistortMaterial
            color={light ? "#d9d9e0" : "#15151c"}
            metalness={1}
            roughness={0.18}
            distort={0.32}
            speed={1.6}
            envMapIntensity={light ? 1.1 : 1.4}
          />
        </mesh>
      </Float>

      <mesh ref={shell}>
        <icosahedronGeometry args={[2.25, 1]} />
        <meshBasicMaterial color={light ? "#1a1a24" : "#c9d2ff"} wireframe transparent opacity={light ? 0.12 : 0.1} />
      </mesh>

      <mesh ref={ring} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.85, 0.006, 8, 200]} />
        <meshBasicMaterial color={light ? "#3b4fd1" : "#a9b8ff"} transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

function Particles({ count = 1400, light }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      p[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      p[i * 3 + 2] = r * Math.cos(phi) - 4;
    }
    return p;
  }, [count]);

  useFrame((state, delta) => {
    ref.current.rotation.y += delta * 0.015;
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, state.pointer.y * 0.08, 2, delta);
    ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, state.pointer.x * 0.3, 2, delta);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        sizeAttenuation
        color={light ? "#2a2a35" : "#ffffff"}
        transparent
        opacity={light ? 0.5 : 0.7}
        depthWrite={false}
      />
    </points>
  );
}

/** A light that follows the pointer across the scene. */
function PointerLight({ light }) {
  const ref = useRef();
  const { viewport } = useThree();
  useFrame((state, delta) => {
    const tx = (state.pointer.x * viewport.width) / 2;
    const ty = (state.pointer.y * viewport.height) / 2;
    ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, tx, 4, delta);
    ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, ty, 4, delta);
  });
  return <pointLight ref={ref} position={[0, 0, 3]} intensity={light ? 18 : 30} distance={12} color={light ? "#6b7cff" : "#a9b8ff"} />;
}

export default function HeroScene({ active = true, theme = "dark" }) {
  const light = theme === "light";
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={light ? 0.6 : 0.15} />
      <directionalLight position={[3, 4, 5]} intensity={light ? 1.2 : 0.6} />
      <PointerLight light={light} />
      <Orb light={light} />
      <Particles light={light} />
      {/* Local studio environment for metallic reflections (no external HDR download) */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={light ? 2 : 3} position={[0, 5, -4]} scale={[10, 2, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2.5} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 1.5, 1]} color="#a9b8ff" />
        <Lightformer form="rect" intensity={1.8} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[6, 1, 1]} color="#e3c7a4" />
        <Lightformer form="ring" intensity={1.5} position={[0, 0, 6]} scale={3} color="#ffffff" />
      </Environment>
    </Canvas>
  );
}
