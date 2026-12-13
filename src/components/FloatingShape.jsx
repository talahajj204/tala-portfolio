import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

export default function FloatingShape() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={4}
      />

      <directionalLight
        position={[-3, 2, 2]}
        intensity={2}
        color="#ffe2c9"
      />

      <Float
        speed={2}
        rotationIntensity={1.5}
        floatIntensity={1.5}
      >
        <mesh rotation={[0.4, 0.3, 0.2]}>
          <torusKnotGeometry args={[0.9, 0.28, 128, 24]} />

          <meshStandardMaterial
            color="#d98c68"
            metalness={0.25}
            roughness={0.25}
          />
        </mesh>
      </Float>
    </Canvas>
  );
}
