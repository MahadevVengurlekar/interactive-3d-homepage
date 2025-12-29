import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { useRef } from "react";
import Car from "./Car";

export default function Scene() {
  const mouse = useRef({ x: 0, y: 0 });

  return (
    <div
      style={{ width: "100vw", height: "100vh" }}
      onMouseMove={(e) => {
        mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
      }}
      onTouchMove={(e) => {
        mouse.current.x =
          (e.touches[0].clientX / window.innerWidth) * 2 - 1;
        mouse.current.y =
          -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
      }}
    >
      <Canvas camera={{ position: [0, 2.5, 6], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <Car mouse={mouse} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
