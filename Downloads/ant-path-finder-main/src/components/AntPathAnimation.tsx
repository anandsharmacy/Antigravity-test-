import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Environment } from '@react-three/drei';
import { Ant3D } from './Ant3D';
import { useEffect, useState, useMemo } from 'react';
import { Button } from './ui/button';
import { X, RotateCcw } from 'lucide-react';

interface NodePosition {
  id: string;
  x: number;
  y: number;
  z: number;
}

// 3D positions for nodes
const NODE_POSITIONS_3D: NodePosition[] = [
  { id: 'A', x: -4, y: 0, z: 0 },
  { id: 'B', x: -2, y: 0, z: 0 },
  { id: 'C', x: 0, y: 0, z: -1.5 },
  { id: 'D', x: 2, y: 0, z: -2 },
  { id: 'E', x: 0, y: 0, z: 1.5 },
  { id: 'F', x: 2, y: 0, z: 2 },
  { id: 'G', x: 4, y: 0, z: 0 },
];

interface AntPathAnimationProps {
  path: string[];
  onClose: () => void;
  startNode: string;
  goalNode: string;
}

function GraphNode({ position, label, isStart, isGoal }: { 
  position: [number, number, number]; 
  label: string; 
  isStart: boolean; 
  isGoal: boolean;
}) {
  const color = isStart ? '#D97706' : isGoal ? '#22C55E' : '#3B82F6';
  
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>
      <Text
        position={[0, 0.6, 0]}
        fontSize={0.4}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter.woff"
      >
        {label}
      </Text>
      {isStart && (
        <Text
          position={[0, -0.6, 0]}
          fontSize={0.2}
          color="#D97706"
          anchorX="center"
          anchorY="middle"
        >
          START
        </Text>
      )}
      {isGoal && (
        <Text
          position={[0, -0.6, 0]}
          fontSize={0.2}
          color="#22C55E"
          anchorX="center"
          anchorY="middle"
        >
          GOAL
        </Text>
      )}
    </group>
  );
}

function PathEdge({ from, to, isOnPath }: { 
  from: [number, number, number]; 
  to: [number, number, number]; 
  isOnPath: boolean;
}) {
  const midPoint: [number, number, number] = [
    (from[0] + to[0]) / 2,
    (from[1] + to[1]) / 2,
    (from[2] + to[2]) / 2,
  ];
  
  const length = Math.sqrt(
    Math.pow(to[0] - from[0], 2) + 
    Math.pow(to[1] - from[1], 2) + 
    Math.pow(to[2] - from[2], 2)
  );
  
  const angle = Math.atan2(to[2] - from[2], to[0] - from[0]);
  
  return (
    <mesh position={midPoint} rotation={[0, -angle + Math.PI / 2, Math.PI / 2]}>
      <cylinderGeometry args={[isOnPath ? 0.08 : 0.03, isOnPath ? 0.08 : 0.03, length, 8]} />
      <meshStandardMaterial 
        color={isOnPath ? '#22C55E' : '#4B5563'} 
        emissive={isOnPath ? '#22C55E' : '#000'}
        emissiveIntensity={isOnPath ? 0.5 : 0}
        transparent
        opacity={isOnPath ? 1 : 0.5}
      />
    </mesh>
  );
}

function Scene({ path, startNode, goalNode }: { path: string[]; startNode: string; goalNode: string }) {
  const [antProgress, setAntProgress] = useState(0);
  const [isDancing, setIsDancing] = useState(false);
  const [currentSegment, setCurrentSegment] = useState(0);

  const getNodePosition = (id: string): [number, number, number] => {
    const node = NODE_POSITIONS_3D.find(n => n.id === id);
    return node ? [node.x, node.y, node.z] : [0, 0, 0];
  };

  // Calculate ant position along path
  const antPosition = useMemo((): [number, number, number] => {
    if (path.length < 2) return getNodePosition(path[0] || startNode);
    
    const totalSegments = path.length - 1;
    const segmentProgress = antProgress * totalSegments;
    const segment = Math.min(Math.floor(segmentProgress), totalSegments - 1);
    const t = segmentProgress - segment;
    
    const fromPos = getNodePosition(path[segment]);
    const toPos = getNodePosition(path[segment + 1] || path[segment]);
    
    return [
      fromPos[0] + (toPos[0] - fromPos[0]) * t,
      0.2,
      fromPos[2] + (toPos[2] - fromPos[2]) * t,
    ];
  }, [antProgress, path, startNode]);

  useEffect(() => {
    if (path.length < 2) return;
    
    setAntProgress(0);
    setIsDancing(false);
    setCurrentSegment(0);
    
    const duration = path.length * 1000; // 1 second per node
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      setAntProgress(progress);
      setCurrentSegment(Math.floor(progress * (path.length - 1)));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsDancing(true);
      }
    };
    
    requestAnimationFrame(animate);
  }, [path]);

  // Define edges for visualization
  const edges = [
    ['A', 'B'], ['B', 'C'], ['B', 'E'], ['C', 'G'], ['C', 'D'],
    ['D', 'G'], ['E', 'F'], ['F', 'G']
  ];

  const isEdgeOnPath = (from: string, to: string) => {
    for (let i = 0; i < path.length - 1; i++) {
      if ((path[i] === from && path[i + 1] === to) || 
          (path[i] === to && path[i + 1] === from)) {
        return true;
      }
    }
    return false;
  };

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#D97706" />
      
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.8} />
      </mesh>

      {/* Grid helper */}
      <gridHelper args={[20, 20, '#333', '#222']} position={[0, -0.49, 0]} />

      {/* Edges */}
      {edges.map(([from, to]) => (
        <PathEdge
          key={`${from}-${to}`}
          from={getNodePosition(from)}
          to={getNodePosition(to)}
          isOnPath={isEdgeOnPath(from, to)}
        />
      ))}

      {/* Nodes */}
      {NODE_POSITIONS_3D.map(node => (
        <GraphNode
          key={node.id}
          position={[node.x, 0, node.z]}
          label={node.id}
          isStart={node.id === startNode}
          isGoal={node.id === goalNode}
        />
      ))}

      {/* Animated Ant */}
      <Ant3D 
        position={antPosition} 
        isDancing={isDancing}
        walkPhase={antProgress * 10}
      />

      {/* Celebration particles when dancing */}
      {isDancing && (
        <group position={[antPosition[0], antPosition[1] + 1, antPosition[2]]}>
          {[...Array(8)].map((_, i) => (
            <mesh 
              key={i} 
              position={[
                Math.sin(i * Math.PI / 4) * 0.5,
                Math.sin(Date.now() / 200 + i) * 0.3,
                Math.cos(i * Math.PI / 4) * 0.5
              ]}
            >
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial 
                color={i % 2 === 0 ? '#D97706' : '#22C55E'} 
                emissive={i % 2 === 0 ? '#D97706' : '#22C55E'}
                emissiveIntensity={0.8}
              />
            </mesh>
          ))}
        </group>
      )}

      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={3}
        maxDistance={15}
        target={[0, 0, 0]}
      />
      <Environment preset="night" />
    </>
  );
}

export function AntPathAnimation({ path, onClose, startNode, goalNode }: AntPathAnimationProps) {
  const [key, setKey] = useState(0);

  const handleReplay = () => {
    setKey(prev => prev + 1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-gradient">🐜 Ant Journey Animation</h2>
          <p className="text-sm text-muted-foreground">
            Path: {path.join(' → ')} (Length: {path.length - 1})
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleReplay} className="gap-2">
            <RotateCcw className="w-4 h-4" />
            Replay
          </Button>
          <Button variant="outline" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="flex-1">
        <Canvas 
          key={key}
          camera={{ position: [8, 6, 8], fov: 50 }}
          shadows
        >
          <Scene path={path} startNode={startNode} goalNode={goalNode} />
        </Canvas>
      </div>

      {/* Footer instructions */}
      <div className="p-3 border-t border-border text-center text-xs text-muted-foreground">
        🖱️ Drag to rotate • Scroll to zoom • Right-click to pan
      </div>
    </div>
  );
}
