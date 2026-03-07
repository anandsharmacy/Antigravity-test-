import React, { useMemo, useState, useEffect } from 'react';
import { Edge, GraphType } from '@/hooks/useACO';
import { Walking3DAnt } from './Walking3DAnt';

interface NodePosition {
  id: string;
  x: number;
  y: number;
}

interface GraphVisualizationProps {
  nodes: string[];
  edges: Edge[];
  bestPath: string[];
  ants: { position: string; path: string[] }[];
  startNode: string;
  goalNode: string;
  onNodeClick?: (node: string, isGoal: boolean) => void;
  isRunning?: boolean;
  showPathAnimation?: boolean;
  graphType: GraphType;
}

// Helper function to calculate positions for regular polygons
const calculatePolygonPositions = (
  nodes: string[],
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number = -Math.PI / 2
): NodePosition[] => {
  const n = nodes.length;
  return nodes.map((id, i) => {
    const angle = startAngle + (2 * Math.PI * i) / n;
    return {
      id,
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });
};

// Layout configurations for different graph types
const getNodePositions = (graphType: GraphType, nodes: string[]): NodePosition[] => {
  const centerX = 400;
  const centerY = 250;
  const radius = 180;

  switch (graphType) {
    case 'hexagon':
      return calculatePolygonPositions(nodes, centerX, centerY, radius);
    
    case 'octagon':
      return calculatePolygonPositions(nodes, centerX, centerY, radius);
    
    case 'pentagon':
      return calculatePolygonPositions(nodes, centerX, centerY, radius);
    
    case 'triangle':
      // Triangle with center node
      const triangleNodes = nodes.filter(n => n !== 'D');
      const trianglePositions = calculatePolygonPositions(triangleNodes, centerX, centerY, radius);
      return [
        ...trianglePositions,
        { id: 'D', x: centerX, y: centerY }, // Center
      ];
    
    case 'square':
      // Square with center node
      return [
        { id: 'A', x: centerX - 150, y: centerY - 150 },
        { id: 'B', x: centerX + 150, y: centerY - 150 },
        { id: 'C', x: centerX + 150, y: centerY + 150 },
        { id: 'D', x: centerX - 150, y: centerY + 150 },
        { id: 'E', x: centerX, y: centerY }, // Center
      ];
    
    case 'diamond':
      // Diamond/rhombus layout
      return [
        { id: 'A', x: centerX, y: centerY - 180 }, // Top
        { id: 'B', x: centerX - 130, y: centerY - 60 }, // Upper left
        { id: 'C', x: centerX + 130, y: centerY - 60 }, // Upper right
        { id: 'D', x: centerX - 130, y: centerY + 60 }, // Lower left
        { id: 'E', x: centerX + 130, y: centerY + 60 }, // Lower right
        { id: 'F', x: centerX, y: centerY + 180 }, // Bottom
      ];
    
    case 'star':
      // Center node + outer ring
      const outerNodes = nodes.filter(n => n !== 'A');
      const outerPositions = calculatePolygonPositions(outerNodes, centerX, centerY, radius);
      return [
        { id: 'A', x: centerX, y: centerY }, // Center
        ...outerPositions,
      ];
    
    case 'default':
    default:
      // Original layout
      return [
        { id: 'A', x: 100, y: 250 },
        { id: 'B', x: 250, y: 250 },
        { id: 'C', x: 400, y: 150 },
        { id: 'D', x: 550, y: 100 },
        { id: 'E', x: 400, y: 350 },
        { id: 'F', x: 550, y: 400 },
        { id: 'G', x: 700, y: 250 },
      ];
  }
};

export function GraphVisualization({ nodes, edges, bestPath, ants, startNode, goalNode, onNodeClick, isRunning, showPathAnimation = false, graphType }: GraphVisualizationProps) {
  const [animationActive, setAnimationActive] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  // Memoize node positions based on graph type
  const nodePositions = useMemo(() => {
    return getNodePositions(graphType, nodes);
  }, [graphType, nodes]);

  // Trigger animation when best path is found and algorithm stops
  useEffect(() => {
    if (showPathAnimation && bestPath.length > 1 && !isRunning) {
      setAnimationKey(prev => prev + 1);
      setAnimationActive(true);
    }
  }, [showPathAnimation, bestPath, isRunning]);

  const handleAnimationComplete = () => {
    // Keep the ant visible at the goal after dancing
  };
  
  const getNodePosition = (id: string): NodePosition => {
    return nodePositions.find(n => n.id === id) || { id, x: 0, y: 0 };
  };

  const isEdgeInBestPath = (from: string, to: string): boolean => {
    for (let i = 0; i < bestPath.length - 1; i++) {
      if (bestPath[i] === from && bestPath[i + 1] === to) {
        return true;
      }
    }
    return false;
  };

  const maxPheromone = useMemo(() => {
    return Math.max(...edges.map(e => e.pheromone), 1);
  }, [edges]);

  const renderEdge = (edge: Edge) => {
    const from = getNodePosition(edge.from);
    const to = getNodePosition(edge.to);
    
    const isBestPath = isEdgeInBestPath(edge.from, edge.to);
    const pheromoneIntensity = Math.min(edge.pheromone / maxPheromone, 1);
    const strokeWidth = 2 + pheromoneIntensity * 6;
    
    // Calculate arrow position
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const length = Math.sqrt(dx * dx + dy * dy);
    const nodeRadius = 28;
    
    // Shorten line to not overlap with nodes
    const startX = from.x + (dx / length) * nodeRadius;
    const startY = from.y + (dy / length) * nodeRadius;
    const endX = to.x - (dx / length) * (nodeRadius + 10);
    const endY = to.y - (dy / length) * (nodeRadius + 10);
    
    // Arrow head
    const arrowSize = 10;
    const angle = Math.atan2(dy, dx);
    const arrowX1 = endX - arrowSize * Math.cos(angle - Math.PI / 6);
    const arrowY1 = endY - arrowSize * Math.sin(angle - Math.PI / 6);
    const arrowX2 = endX - arrowSize * Math.cos(angle + Math.PI / 6);
    const arrowY2 = endY - arrowSize * Math.sin(angle + Math.PI / 6);
    
    return (
      <g key={`${edge.from}-${edge.to}`}>
        {/* Glow effect for high pheromone */}
        {pheromoneIntensity > 0.3 && (
          <line
            x1={startX}
            y1={startY}
            x2={endX}
            y2={endY}
            stroke={isBestPath ? 'hsl(120, 50%, 40%)' : `hsla(45, 80%, 50%, ${pheromoneIntensity * 0.5})`}
            strokeWidth={strokeWidth + 8}
            strokeLinecap="round"
            style={{ filter: 'blur(6px)' }}
          />
        )}
        
        {/* Main edge line */}
        <line
          x1={startX}
          y1={startY}
          x2={endX}
          y2={endY}
          stroke={
            isBestPath 
              ? 'hsl(120, 50%, 40%)' 
              : `hsl(${35 + (1 - pheromoneIntensity) * 10}, ${50 + pheromoneIntensity * 40}%, ${30 + pheromoneIntensity * 25}%)`
          }
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className={isBestPath ? 'path-glow' : pheromoneIntensity > 0.5 ? 'pheromone-glow' : ''}
        />
        
        {/* Arrow head */}
        <polygon
          points={`${endX},${endY} ${arrowX1},${arrowY1} ${arrowX2},${arrowY2}`}
          fill={
            isBestPath 
              ? 'hsl(120, 50%, 40%)' 
              : `hsl(${35 + (1 - pheromoneIntensity) * 10}, ${50 + pheromoneIntensity * 40}%, ${30 + pheromoneIntensity * 25}%)`
          }
        />
        
        {/* Pheromone label */}
        <text
          x={(startX + endX) / 2 + (dy / length) * 15}
          y={(startY + endY) / 2 - (dx / length) * 15}
          fill="hsl(28, 35%, 35%)"
          fontSize="10"
          textAnchor="middle"
          className="font-mono"
          style={{ fontWeight: 500 }}
        >
          {edge.pheromone.toFixed(1)}
        </text>
      </g>
    );
  };

  const renderNode = (nodeId: string) => {
    const pos = getNodePosition(nodeId);
    const isStart = nodeId === startNode;
    const isGoal = nodeId === goalNode;
    const isInBestPath = bestPath.includes(nodeId);
    const hasAnt = ants.some(a => a.position === nodeId);
    const isClickable = !isRunning && onNodeClick;

    const handleClick = (e: React.MouseEvent) => {
      if (!isClickable) return;
      e.preventDefault();
      // Shift+click or right-click = goal, regular click = start
      const setAsGoal = e.shiftKey;
      onNodeClick(nodeId, setAsGoal);
    };

    const handleContextMenu = (e: React.MouseEvent) => {
      if (!isClickable) return;
      e.preventDefault();
      onNodeClick(nodeId, true); // Right-click = goal
    };
    
    return (
      <g 
        key={nodeId} 
        onClick={handleClick}
        onContextMenu={handleContextMenu}
        style={{ cursor: isClickable ? 'pointer' : 'default' }}
        className={isClickable ? 'transition-transform hover:scale-105' : ''}
      >
        {/* Outer glow for special nodes */}
        {(isStart || isGoal || isInBestPath) && (
          <circle
            cx={pos.x}
            cy={pos.y}
            r={35}
            fill={
              isStart 
                ? 'hsla(38, 92%, 50%, 0.2)' 
                : isGoal 
                  ? 'hsla(142, 70%, 50%, 0.2)' 
                  : 'hsla(187, 80%, 45%, 0.15)'
            }
            className="animate-pulse-soft"
          />
        )}
        
        {/* Main node circle */}
        <circle
          cx={pos.x}
          cy={pos.y}
          r={28}
          fill={
            isStart 
              ? 'hsl(32, 85%, 45%)' 
              : isGoal 
                ? 'hsl(120, 50%, 40%)' 
                : isInBestPath 
                  ? 'hsl(45, 70%, 55%)' 
                  : 'hsl(28, 40%, 35%)'
          }
          stroke={
            isInBestPath && !isStart && !isGoal
              ? 'hsl(120, 50%, 40%)'
              : 'hsl(28, 30%, 28%)'
          }
          strokeWidth={isInBestPath ? 3 : 2}
          className={isStart || isGoal ? 'node-glow' : ''}
        />
        
        {/* Node label */}
        <text
          x={pos.x}
          y={pos.y + 1}
          fill={isStart || isGoal ? 'hsl(25, 35%, 10%)' : 'hsl(35, 30%, 90%)'}
          fontSize="18"
          fontWeight="600"
          textAnchor="middle"
          dominantBaseline="middle"
          className="font-mono"
        >
          {nodeId}
        </text>
        
        {/* Ant indicator */}
        {hasAnt && (
          <g>
            <circle
              cx={pos.x}
              cy={pos.y - 38}
              r={8}
              fill="hsl(var(--ant))"
              className="ant-glow animate-ant-move"
            />
            <text
              x={pos.x}
              y={pos.y - 37}
              fill="hsl(var(--primary-foreground))"
              fontSize="10"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              🐜
            </text>
          </g>
        )}
        
        {/* Start/Goal labels */}
        {isStart && (
          <text
            x={pos.x}
            y={pos.y + 48}
            fill="hsl(32, 85%, 45%)"
            fontSize="12"
            fontWeight="500"
            textAnchor="middle"
            className="font-mono"
          >
            START
          </text>
        )}
        {isGoal && (
          <text
            x={pos.x}
            y={pos.y + 48}
            fill="hsl(120, 50%, 40%)"
            fontSize="12"
            fontWeight="500"
            textAnchor="middle"
            className="font-mono"
          >
            GOAL
          </text>
        )}
      </g>
    );
  };

  return (
    <div className="relative w-full" style={{ maxHeight: '500px', aspectRatio: '800/500' }}>
      <svg 
        viewBox="0 0 800 500" 
        className="w-full h-full"
      >
        {/* Parchment grid pattern */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path 
              d="M 40 0 L 0 0 0 40" 
              fill="none" 
              stroke="hsl(28, 30%, 55%)" 
              strokeWidth="0.5" 
              opacity="0.4"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Render edges first (below nodes) */}
        <g className="edges">
          {edges.map(renderEdge)}
        </g>
        
        {/* Render nodes on top */}
        <g className="nodes">
          {nodes.map(renderNode)}
        </g>
      </svg>

      {/* 3D Walking ant animation overlay */}
      {animationActive && bestPath.length > 1 && (
        <Walking3DAnt 
          key={animationKey}
          path={bestPath}
          isActive={animationActive}
          onComplete={handleAnimationComplete}
        />
      )}
    </div>
  );
}
