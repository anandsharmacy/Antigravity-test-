import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useSoundEffects } from '@/hooks/useSoundEffects';

interface NodePosition {
  id: string;
  x: number;
  y: number;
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

interface WalkingAntProps {
  path: string[];
  onComplete?: () => void;
  isActive: boolean;
}

export function WalkingAnt({ path, onComplete, isActive }: WalkingAntProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);
  const [legPhase, setLegPhase] = useState(0);
  const [isDancing, setIsDancing] = useState(false);
  const [dancePhase, setDancePhase] = useState(0);
  const hasPlayedCelebration = useRef(false);

  const { playWalkingSound, stopWalkingSound, playCelebrationSound } = useSoundEffects();

  const getNodePosition = useCallback((id: string) => {
    return NODE_POSITIONS.find(n => n.id === id) || { id, x: 0, y: 0 };
  }, []);

  useEffect(() => {
    if (!isActive || path.length < 2) return;

    const startPos = getNodePosition(path[0]);
    setPosition({ x: startPos.x, y: startPos.y });
    setIsDancing(false);
    hasPlayedCelebration.current = false;

    // Start walking sound
    playWalkingSound();

    let currentSegment = 0;
    let progress = 0;
    const speed = 0.02;

    const animate = () => {
      if (currentSegment >= path.length - 1) {
        // Reached the goal - stop walking sound and start dancing!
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
          setPosition({ x: to.x, y: to.y });
          stopWalkingSound();
          setIsDancing(true);
          return;
        }
      }

      const x = from.x + (to.x - from.x) * progress;
      const y = from.y + (to.y - from.y) * progress;
      const angle = Math.atan2(to.y - from.y, to.x - from.x) * (180 / Math.PI);

      setPosition({ x, y });
      setRotation(angle);
      setLegPhase(prev => prev + 0.3);

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animationId);
      stopWalkingSound();
    };
  }, [isActive, path, getNodePosition, playWalkingSound, stopWalkingSound]);

  // Dancing animation with celebration sound
  useEffect(() => {
    if (!isDancing) return;

    // Play celebration sound once when dancing starts
    if (!hasPlayedCelebration.current) {
      hasPlayedCelebration.current = true;
      playCelebrationSound();
    }

    const danceInterval = setInterval(() => {
      setDancePhase(prev => prev + 0.15);
    }, 50);

    const completeTimeout = setTimeout(() => {
      onComplete?.();
    }, 3000);

    return () => {
      clearInterval(danceInterval);
      clearTimeout(completeTimeout);
    };
  }, [isDancing, onComplete, playCelebrationSound]);

  if (!isActive || path.length < 2) return null;

  const danceOffset = isDancing ? Math.sin(dancePhase) * 8 : 0;
  const danceRotation = isDancing ? Math.sin(dancePhase * 1.5) * 15 : 0;
  const legMovement = Math.sin(legPhase) * 3;

  return (
    <g 
      transform={`translate(${position.x}, ${position.y + danceOffset}) rotate(${rotation + danceRotation})`}
      className="walking-ant"
    >
      {/* Ant body */}
      <ellipse cx="0" cy="0" rx="12" ry="8" fill="hsl(var(--ant))" className="ant-glow" />
      <ellipse cx="-14" cy="0" rx="8" ry="6" fill="hsl(var(--ant))" />
      <circle cx="12" cy="0" r="6" fill="hsl(var(--ant))" />
      
      {/* Eyes */}
      <circle cx="15" cy="-3" r="2" fill="white" />
      <circle cx="15" cy="3" r="2" fill="white" />
      <circle cx="16" cy="-3" r="1" fill="black" />
      <circle cx="16" cy="3" r="1" fill="black" />
      
      {/* Antennae */}
      <line x1="16" y1="-4" x2="24" y2="-10" stroke="hsl(var(--ant))" strokeWidth="1.5" />
      <line x1="16" y1="4" x2="24" y2="10" stroke="hsl(var(--ant))" strokeWidth="1.5" />
      
      {/* Legs - Left side */}
      <line 
        x1="-8" y1="-6" 
        x2={-14 + legMovement} y2="-14" 
        stroke="hsl(var(--ant))" strokeWidth="1.5" 
      />
      <line 
        x1="0" y1="-6" 
        x2={-4 - legMovement} y2="-14" 
        stroke="hsl(var(--ant))" strokeWidth="1.5" 
      />
      <line 
        x1="6" y1="-6" 
        x2={8 + legMovement} y2="-14" 
        stroke="hsl(var(--ant))" strokeWidth="1.5" 
      />
      
      {/* Legs - Right side */}
      <line 
        x1="-8" y1="6" 
        x2={-14 - legMovement} y2="14" 
        stroke="hsl(var(--ant))" strokeWidth="1.5" 
      />
      <line 
        x1="0" y1="6" 
        x2={-4 + legMovement} y2="14" 
        stroke="hsl(var(--ant))" strokeWidth="1.5" 
      />
      <line 
        x1="6" y1="6" 
        x2={8 - legMovement} y2="14" 
        stroke="hsl(var(--ant))" strokeWidth="1.5" 
      />

      {/* Dance sparkles */}
      {isDancing && (
        <>
          <circle 
            cx={Math.cos(dancePhase * 2) * 25} 
            cy={Math.sin(dancePhase * 3) * 20} 
            r="3" 
            fill="hsl(var(--primary))" 
            opacity={0.5 + Math.sin(dancePhase) * 0.5}
          />
          <circle 
            cx={Math.cos(dancePhase * 2 + 2) * 30} 
            cy={Math.sin(dancePhase * 3 + 1) * 25} 
            r="2" 
            fill="hsl(142, 70%, 50%)" 
            opacity={0.5 + Math.cos(dancePhase) * 0.5}
          />
          <circle 
            cx={Math.cos(dancePhase * 2 + 4) * 20} 
            cy={Math.sin(dancePhase * 3 + 2) * 18} 
            r="2.5" 
            fill="hsl(var(--accent))" 
            opacity={0.5 + Math.sin(dancePhase + 1) * 0.5}
          />
        </>
      )}
    </g>
  );
}
