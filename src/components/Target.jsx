import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Target = (props) => {
  const targetRef = useRef();

  useGSAP(() => {
    gsap.to(targetRef.current.position, {
      y: targetRef.current.position.y + 0.5,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
    });
  });

  return (
    <group {...props} ref={targetRef} rotation={[0, Math.PI / 5, 0]} scale={1.5}>
      {/* Target board backing */}
      <mesh position={[0, 1.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.15, 1.15, 0.14, 48]} />
        <meshStandardMaterial color="#e5e7eb" metalness={0.2} roughness={0.5} />
      </mesh>

      {/* Outer red ring */}
      <mesh position={[0, 1.8, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.05, 1.05, 0.04, 48]} />
        <meshStandardMaterial color="#ef4444" roughness={0.4} />
      </mesh>

      {/* Middle white ring */}
      <mesh position={[0, 1.8, 0.105]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 0.04, 48]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} />
      </mesh>

      {/* Inner red bullseye */}
      <mesh position={[0, 1.8, 0.13]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.04, 48]} />
        <meshStandardMaterial color="#dc2626" roughness={0.35} />
      </mesh>

      {/* Center pole */}
      <mesh position={[0, 0.6, -0.05]}>
        <cylinderGeometry args={[0.07, 0.07, 2.2, 16]} />
        <meshStandardMaterial color="#9ca3af" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Tripod legs */}
      <mesh position={[-0.45, -0.25, 0.25]} rotation={[0.35, 0, -0.45]}>
        <cylinderGeometry args={[0.055, 0.055, 1.2, 16]} />
        <meshStandardMaterial color="#6b7280" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.45, -0.25, 0.25]} rotation={[0.35, 0, 0.45]}>
        <cylinderGeometry args={[0.055, 0.055, 1.2, 16]} />
        <meshStandardMaterial color="#6b7280" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.25, -0.5]} rotation={[-0.45, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 1.2, 16]} />
        <meshStandardMaterial color="#6b7280" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
};

export default Target;
