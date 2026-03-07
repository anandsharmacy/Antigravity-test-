import React, { useEffect, useState, useCallback, useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Group, Vector3 } from 'three';
import { useSoundEffects } from '@/hooks/useSoundEffects';

interface NodePosition {
  id: string;
  x: number;
  y: number;
}

// Confetti particle component
function ConfettiParticle({ 
  initialPosition, 
  color, 
  delay 
}: { 
  initialPosition: [number, number, number]; 
  color: string; 
  delay: number;
}) {
  const meshRef = useRef<any>(null);
  const velocity = useRef(new Vector3(
    (Math.random() - 0.5) * 0.15,
    Math.random() * 0.2 + 0.1,
    (Math.random() - 0.5) * 0.15
  ));
  const rotationSpeed = useRef(new Vector3(
    Math.random() * 0.3,
    Math.random() * 0.3,
    Math.random() * 0.3
  ));
  const startTime = useRef(Date.now() + delay);
  const gravity = 0.004;

  useFrame(() => {
    if (!meshRef.current) return;
    if (Date.now() < startTime.current) {
      meshRef.current.visible = false;
      return;
    }
    meshRef.current.visible = true;

    // Apply physics
    velocity.current.y -= gravity;
    meshRef.current.position.x += velocity.current.x;
    meshRef.current.position.y += velocity.current.y;
    meshRef.current.position.z += velocity.current.z;

    // Rotate
    meshRef.current.rotation.x += rotationSpeed.current.x;
    meshRef.current.rotation.y += rotationSpeed.current.y;
    meshRef.current.rotation.z += rotationSpeed.current.z;

    // Fade out when falling
    if (meshRef.current.position.y < -2) {
      meshRef.current.visible = false;
    }
  });

  return (
    <mesh ref={meshRef} position={initialPosition}>
      <boxGeometry args={[0.08, 0.08, 0.02]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
    </mesh>
  );
}

// Celebration effects component
function CelebrationEffects({ position }: { position: [number, number, number] }) {
  const confettiColors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#A855F7', '#22C55E', '#F97316', '#EC4899', '#3B82F6'];
  
  const particles = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => ({
      id: i,
      color: confettiColors[i % confettiColors.length],
      position: [
        position[0] + (Math.random() - 0.5) * 0.5,
        position[1] + 0.5,
        position[2] + (Math.random() - 0.5) * 0.5
      ] as [number, number, number],
      delay: Math.random() * 500
    }));
  }, [position[0], position[1], position[2]]);

  return (
    <group>
      {particles.map((particle) => (
        <ConfettiParticle
          key={particle.id}
          initialPosition={particle.position}
          color={particle.color}
          delay={particle.delay}
        />
      ))}
    </group>
  );
}

// Sparkle ring effect
function SparkleRing({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 2;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.3;
    }
  });

  const sparkles = useMemo(() => 
    Array.from({ length: 12 }, (_, i) => ({
      angle: (i / 12) * Math.PI * 2,
      color: i % 2 === 0 ? '#FFD700' : '#FF6B6B'
    })), []
  );

  return (
    <group ref={groupRef} position={position}>
      {sparkles.map((sparkle, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(sparkle.angle) * 1.2,
            0.3 + Math.sin(Date.now() * 0.005 + i) * 0.2,
            Math.sin(sparkle.angle) * 1.2
          ]}
        >
          <octahedronGeometry args={[0.06]} />
          <meshStandardMaterial 
            color={sparkle.color} 
            emissive={sparkle.color} 
            emissiveIntensity={0.8} 
          />
        </mesh>
      ))}
    </group>
  );
}

const NODE_POSITIONS: NodePosition[] = [
  { id: 'A', x: 100, y: 250 },
  { id: 'B', x: 250, y: 250 },
  { id: 'C', x: 400, y: 150 },
  { id: 'D', x: 550, y: 100 },
  { id: 'E', x: 400, y: 350 },
  { id: 'F', x: 550, y: 400 },
  { id: 'G', x: 700, y: 250 },
];

// Convert SVG coordinates to 3D world coordinates
function svgTo3D(x: number, y: number): [number, number, number] {
  return [(x - 400) / 50, -(y - 250) / 50, 0];
}

interface RealisticAnt3DProps {
  position: [number, number, number];
  rotation: number;
  isDancing: boolean;
  walkPhase: number;
}

function RealisticAnt3D({ position, rotation, isDancing, walkPhase }: RealisticAnt3DProps) {
  const groupRef = useRef<Group>(null);
  const legsRef = useRef<Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;

    if (isDancing) {
      // Dancing animation - bounce and rotate
      groupRef.current.position.y = position[1] + Math.abs(Math.sin(state.clock.elapsedTime * 6)) * 0.4;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 4) * 0.3;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 3) * 0.2;
    } else {
      // Walking bobbing motion
      groupRef.current.position.y = position[1] + Math.sin(walkPhase * 10) * 0.08;
      groupRef.current.rotation.z = 0;
      groupRef.current.rotation.x = 0;
    }

    // Animate legs
    if (legsRef.current) {
      legsRef.current.children.forEach((legGroup, i) => {
        const offset = i * Math.PI / 3;
        const legMeshes = legGroup.children;
        if (isDancing) {
          legMeshes.forEach((mesh) => {
            mesh.rotation.x = Math.sin(state.clock.elapsedTime * 12 + offset) * 0.8;
          });
        } else {
          legMeshes.forEach((mesh) => {
            mesh.rotation.x = Math.sin(walkPhase * 12 + offset) * 0.5;
          });
        }
      });
    }
  });

  // Realistic reddish-brown ant colors like the reference
  const bodyColor = "#8B3A3A"; // Dark reddish brown
  const legColor = "#6B2A2A"; // Darker for legs
  const eyeColor = "#2a3a4a"; // Dark gray-blue for eyes

  return (
    <group ref={groupRef} position={position} rotation={[0, rotation, 0]} scale={[0.8, 0.8, 0.8]}>
      {/* Head - rounder, more realistic */}
      <mesh position={[0.5, 0, 0]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color={bodyColor} roughness={0.6} metalness={0.1} />
      </mesh>
      
      {/* Mandibles */}
      <mesh position={[0.68, -0.05, 0.08]} rotation={[0, 0.3, -0.4]}>
        <coneGeometry args={[0.03, 0.15, 8]} />
        <meshStandardMaterial color={legColor} roughness={0.5} />
      </mesh>
      <mesh position={[0.68, -0.05, -0.08]} rotation={[0, -0.3, -0.4]}>
        <coneGeometry args={[0.03, 0.15, 8]} />
        <meshStandardMaterial color={legColor} roughness={0.5} />
      </mesh>
      
      {/* Antennae - curved and segmented */}
      <group position={[0.6, 0.12, 0.1]}>
        <mesh rotation={[0.3, 0, 0.8]}>
          <cylinderGeometry args={[0.015, 0.012, 0.3, 8]} />
          <meshStandardMaterial color={legColor} roughness={0.5} />
        </mesh>
        <mesh position={[0.12, 0.22, 0.05]} rotation={[0.6, 0, 0.4]}>
          <cylinderGeometry args={[0.012, 0.008, 0.25, 8]} />
          <meshStandardMaterial color={legColor} roughness={0.5} />
        </mesh>
      </group>
      <group position={[0.6, 0.12, -0.1]}>
        <mesh rotation={[-0.3, 0, 0.8]}>
          <cylinderGeometry args={[0.015, 0.012, 0.3, 8]} />
          <meshStandardMaterial color={legColor} roughness={0.5} />
        </mesh>
        <mesh position={[0.12, 0.22, -0.05]} rotation={[-0.6, 0, 0.4]}>
          <cylinderGeometry args={[0.012, 0.008, 0.25, 8]} />
          <meshStandardMaterial color={legColor} roughness={0.5} />
        </mesh>
      </group>
      
      {/* Compound Eyes - large and glossy */}
      <mesh position={[0.55, 0.08, 0.14]} rotation={[0, 0.4, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color={eyeColor} roughness={0.2} metalness={0.3} />
      </mesh>
      <mesh position={[0.55, 0.08, -0.14]} rotation={[0, -0.4, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color={eyeColor} roughness={0.2} metalness={0.3} />
      </mesh>

      {/* Thorax (middle body) - elongated */}
      <mesh position={[0.15, 0.05, 0]} rotation={[0, 0, 0.1]}>
        <sphereGeometry args={[0.2, 24, 24]} />
        <meshStandardMaterial color={bodyColor} roughness={0.6} metalness={0.1} />
      </mesh>
      
      {/* Petiole (waist) - thin connection */}
      <mesh position={[-0.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.06, 0.12, 12]} />
        <meshStandardMaterial color={bodyColor} roughness={0.6} metalness={0.1} />
      </mesh>

      {/* Gaster (abdomen) - large and oval */}
      <mesh position={[-0.35, -0.02, 0]} scale={[1.4, 1, 1]}>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshStandardMaterial color={bodyColor} roughness={0.6} metalness={0.1} />
      </mesh>
      
      {/* Abdomen segments */}
      <mesh position={[-0.55, -0.05, 0]} scale={[1.2, 0.9, 0.9]}>
        <sphereGeometry args={[0.2, 24, 24]} />
        <meshStandardMaterial color={bodyColor} roughness={0.6} metalness={0.1} />
      </mesh>

      {/* Legs - 6 legs with segments */}
      <group ref={legsRef}>
        {/* Front legs */}
        <group position={[0.25, -0.1, 0.18]}>
          <mesh rotation={[0.4, 0.3, -0.6]}>
            <cylinderGeometry args={[0.025, 0.02, 0.35, 8]} />
            <meshStandardMaterial color={legColor} roughness={0.5} />
          </mesh>
          <mesh position={[0.08, -0.28, 0.12]} rotation={[0.8, 0, -0.3]}>
            <cylinderGeometry args={[0.02, 0.015, 0.4, 8]} />
            <meshStandardMaterial color={legColor} roughness={0.5} />
          </mesh>
        </group>
        <group position={[0.25, -0.1, -0.18]}>
          <mesh rotation={[-0.4, -0.3, -0.6]}>
            <cylinderGeometry args={[0.025, 0.02, 0.35, 8]} />
            <meshStandardMaterial color={legColor} roughness={0.5} />
          </mesh>
          <mesh position={[0.08, -0.28, -0.12]} rotation={[-0.8, 0, -0.3]}>
            <cylinderGeometry args={[0.02, 0.015, 0.4, 8]} />
            <meshStandardMaterial color={legColor} roughness={0.5} />
          </mesh>
        </group>
        
        {/* Middle legs */}
        <group position={[0.1, -0.08, 0.2]}>
          <mesh rotation={[0.5, 0.1, -0.4]}>
            <cylinderGeometry args={[0.025, 0.02, 0.4, 8]} />
            <meshStandardMaterial color={legColor} roughness={0.5} />
          </mesh>
          <mesh position={[0.05, -0.32, 0.15]} rotation={[0.9, 0, -0.2]}>
            <cylinderGeometry args={[0.02, 0.015, 0.45, 8]} />
            <meshStandardMaterial color={legColor} roughness={0.5} />
          </mesh>
        </group>
        <group position={[0.1, -0.08, -0.2]}>
          <mesh rotation={[-0.5, -0.1, -0.4]}>
            <cylinderGeometry args={[0.025, 0.02, 0.4, 8]} />
            <meshStandardMaterial color={legColor} roughness={0.5} />
          </mesh>
          <mesh position={[0.05, -0.32, -0.15]} rotation={[-0.9, 0, -0.2]}>
            <cylinderGeometry args={[0.02, 0.015, 0.45, 8]} />
            <meshStandardMaterial color={legColor} roughness={0.5} />
          </mesh>
        </group>
        
        {/* Back legs - longer */}
        <group position={[-0.15, -0.08, 0.18]}>
          <mesh rotation={[0.4, -0.2, 0.5]}>
            <cylinderGeometry args={[0.025, 0.02, 0.5, 8]} />
            <meshStandardMaterial color={legColor} roughness={0.5} />
          </mesh>
          <mesh position={[-0.15, -0.35, 0.18]} rotation={[0.7, 0, 0.4]}>
            <cylinderGeometry args={[0.02, 0.015, 0.55, 8]} />
            <meshStandardMaterial color={legColor} roughness={0.5} />
          </mesh>
        </group>
        <group position={[-0.15, -0.08, -0.18]}>
          <mesh rotation={[-0.4, 0.2, 0.5]}>
            <cylinderGeometry args={[0.025, 0.02, 0.5, 8]} />
            <meshStandardMaterial color={legColor} roughness={0.5} />
          </mesh>
          <mesh position={[-0.15, -0.35, -0.18]} rotation={[-0.7, 0, 0.4]}>
            <cylinderGeometry args={[0.02, 0.015, 0.55, 8]} />
            <meshStandardMaterial color={legColor} roughness={0.5} />
          </mesh>
        </group>
      </group>

      {/* Dance sparkles */}
      {isDancing && (
        <group>
          <mesh position={[Math.sin(Date.now() * 0.01) * 0.8, 0.8, Math.cos(Date.now() * 0.01) * 0.8]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[Math.cos(Date.now() * 0.012) * 0.7, 0.6, Math.sin(Date.now() * 0.012) * 0.7]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial color="#00FF88" emissive="#00FF88" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[Math.sin(Date.now() * 0.008 + 2) * 0.9, 0.9, Math.cos(Date.now() * 0.008 + 2) * 0.6]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#FF6B6B" emissive="#FF6B6B" emissiveIntensity={0.5} />
          </mesh>
        </group>
      )}
    </group>
  );
}

interface Walking3DAntProps {
  path: string[];
  onComplete?: () => void;
  isActive: boolean;
}

export function Walking3DAnt({ path, onComplete, isActive }: Walking3DAntProps) {
  const [position, setPosition] = useState<[number, number, number]>([0, 0, 0]);
  const [rotation, setRotation] = useState(0);
  const [walkPhase, setWalkPhase] = useState(0);
  const [isDancing, setIsDancing] = useState(false);
  const hasPlayedCelebration = useRef(false);

  const { playWalkingSound, stopWalkingSound, playCelebrationSound } = useSoundEffects();

  const getNodePosition = useCallback((id: string) => {
    return NODE_POSITIONS.find(n => n.id === id) || { id, x: 0, y: 0 };
  }, []);

  useEffect(() => {
    if (!isActive || path.length < 2) return;

    const startPos = getNodePosition(path[0]);
    setPosition(svgTo3D(startPos.x, startPos.y));
    setIsDancing(false);
    hasPlayedCelebration.current = false;

    playWalkingSound();

    let currentSegment = 0;
    let progress = 0;
    const speed = 0.02;
    let animationId: number;

    const animate = () => {
      if (currentSegment >= path.length - 1) {
        stopWalkingSound();
        setIsDancing(true);
        return;
      }

      const from = getNodePosition(path[currentSegment]);
      const to = getNodePosition(path[currentSegment + 1]);

      progress += speed;

      if (progress >= 1) {
        progress = 0;
        currentSegment++;
        if (currentSegment >= path.length - 1) {
          const finalPos = getNodePosition(path[path.length - 1]);
          setPosition(svgTo3D(finalPos.x, finalPos.y));
          stopWalkingSound();
          setIsDancing(true);
          return;
        }
      }

      const x = from.x + (to.x - from.x) * progress;
      const y = from.y + (to.y - from.y) * progress;
      const angle = Math.atan2(to.x - from.x, -(to.y - from.y));

      setPosition(svgTo3D(x, y));
      setRotation(angle);
      setWalkPhase(prev => prev + 0.3);

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animationId);
      stopWalkingSound();
    };
  }, [isActive, path, getNodePosition, playWalkingSound, stopWalkingSound]);

  useEffect(() => {
    if (!isDancing) return;

    if (!hasPlayedCelebration.current) {
      hasPlayedCelebration.current = true;
      playCelebrationSound();
    }

    const completeTimeout = setTimeout(() => {
      onComplete?.();
    }, 3000);

    return () => {
      clearTimeout(completeTimeout);
    };
  }, [isDancing, onComplete, playCelebrationSound]);

  if (!isActive || path.length < 2) return null;

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
      <Canvas
        camera={{ position: [0, 2, 12], fov: 50 }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <directionalLight position={[-3, 3, -3]} intensity={0.4} />
        <pointLight position={[0, 3, 0]} intensity={0.5} color="#FFD700" />
        
        <Suspense fallback={null}>
          <RealisticAnt3D
            position={position}
            rotation={rotation}
            isDancing={isDancing}
            walkPhase={walkPhase}
          />
          
          {/* Celebration effects when dancing */}
          {isDancing && (
            <>
              <CelebrationEffects position={position} />
              <SparkleRing position={position} />
            </>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
