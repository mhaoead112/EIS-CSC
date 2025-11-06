import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";

export default function HologramBrain() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <color attach="background" args={["#000"]} />
      <pointLight position={[10, 10, 10]} intensity={1.5} />

      <Sphere args={[1.2, 32, 32]}>
        <meshStandardMaterial wireframe color="#00eaff" />
      </Sphere>

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}
