import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

export default function Car({ mouse }) {
  const carRef = useRef();
  const { scene } = useGLTF("/models/car.glb");

  useFrame(() => {
    if (!carRef.current) return;

    // smooth user-driven motion
    carRef.current.rotation.y +=
      (mouse.current.x * 0.6 - carRef.current.rotation.y) * 0.05;

    carRef.current.position.x +=
      (mouse.current.x * 2 - carRef.current.position.x) * 0.05;

    carRef.current.position.y +=
      (mouse.current.y * 0.8 - carRef.current.position.y) * 0.05;
  });

  return (
    <primitive
      ref={carRef}
      object={scene}
      scale={0.9}
      position={[0, -1.2, 0]}
      rotation={[0, Math.PI, 0]}
    />
  );
}
