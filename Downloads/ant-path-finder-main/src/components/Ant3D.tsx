import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group, MeshStandardMaterial } from 'three';

interface Ant3DProps {
  position: [number, number, number];
  isDancing: boolean;
  walkPhase: number;
}

export function Ant3D({ position, isDancing, walkPhase }: Ant3DProps) {
  const groupRef = useRef<Group>(null);
  const legsRef = useRef<Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;

    if (isDancing) {
      // Dancing animation - bounce and rotate
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 8) * 0.5;
      groupRef.current.position.y = position[1] + Math.abs(Math.sin(state.clock.elapsedTime * 6)) * 0.3;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 4) * 0.2;
    } else {
      // Walking bobbing motion
      groupRef.current.position.y = position[1] + Math.sin(walkPhase * 10) * 0.05;
      groupRef.current.rotation.y = 0;
      groupRef.current.rotation.z = 0;
    }

    // Animate legs
    if (legsRef.current) {
      legsRef.current.children.forEach((leg, i) => {
        const offset = i * Math.PI / 3;
        if (isDancing) {
          leg.rotation.x = Math.sin(state.clock.elapsedTime * 10 + offset) * 0.8;
        } else {
          leg.rotation.x = Math.sin(walkPhase * 10 + offset) * 0.4;
        }
      });
    }
  });

  const antColor = "#D97706"; // Amber color
  const antMaterial = new MeshStandardMaterial({ 
    color: antColor, 
    roughness: 0.3, 
    metalness: 0.2 
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Head */}
      <mesh position={[0.35, 0, 0]} material={antMaterial}>
        <sphereGeometry args={[0.15, 16, 16]} />
      </mesh>
      
      {/* Antennae */}
      <mesh position={[0.45, 0.1, 0.08]} rotation={[0, 0, 0.5]}>
        <cylinderGeometry args={[0.01, 0.015, 0.2, 8]} />
        <meshStandardMaterial color="#92400E" />
      </mesh>
      <mesh position={[0.45, 0.1, -0.08]} rotation={[0, 0, 0.5]}>
        <cylinderGeometry args={[0.01, 0.015, 0.2, 8]} />
        <meshStandardMaterial color="#92400E" />
      </mesh>
      
      {/* Eyes */}
      <mesh position={[0.42, 0.05, 0.08]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0.42, 0.05, -0.08]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Thorax (middle body) */}
      <mesh position={[0.1, 0, 0]} material={antMaterial}>
        <sphereGeometry args={[0.18, 16, 16]} />
      </mesh>

      {/* Abdomen (back body) */}
      <mesh position={[-0.25, 0, 0]} material={antMaterial} scale={[1.3, 1, 1]}>
        <sphereGeometry args={[0.22, 16, 16]} />
      </mesh>

      {/* Legs */}
      <group ref={legsRef}>
        {/* Front legs */}
        <group position={[0.15, -0.1, 0.15]}>
          <mesh rotation={[0, 0, -0.5]}>
            <cylinderGeometry args={[0.02, 0.02, 0.25, 8]} />
            <meshStandardMaterial color="#92400E" />
          </mesh>
        </group>
        <group position={[0.15, -0.1, -0.15]}>
          <mesh rotation={[0, 0, -0.5]}>
            <cylinderGeometry args={[0.02, 0.02, 0.25, 8]} />
            <meshStandardMaterial color="#92400E" />
          </mesh>
        </group>
        
        {/* Middle legs */}
        <group position={[0, -0.1, 0.18]}>
          <mesh rotation={[0, 0, -0.3]}>
            <cylinderGeometry args={[0.02, 0.02, 0.28, 8]} />
            <meshStandardMaterial color="#92400E" />
          </mesh>
        </group>
        <group position={[0, -0.1, -0.18]}>
          <mesh rotation={[0, 0, -0.3]}>
            <cylinderGeometry args={[0.02, 0.02, 0.28, 8]} />
            <meshStandardMaterial color="#92400E" />
          </mesh>
        </group>
        
        {/* Back legs */}
        <group position={[-0.15, -0.1, 0.15]}>
          <mesh rotation={[0, 0, 0.3]}>
            <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
            <meshStandardMaterial color="#92400E" />
          </mesh>
        </group>
        <group position={[-0.15, -0.1, -0.15]}>
          <mesh rotation={[0, 0, 0.3]}>
            <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
            <meshStandardMaterial color="#92400E" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
