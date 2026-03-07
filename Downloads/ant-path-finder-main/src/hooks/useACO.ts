import { useState, useCallback, useRef } from 'react';

export interface Edge {
  from: string;
  to: string;
  pheromone: number;
  distance: number;
}

export interface AntPath {
  path: string[];
  length: number;
}

export interface ACOState {
  edges: Edge[];
  iteration: number;
  bestPath: string[];
  bestLength: number;
  isRunning: boolean;
  ants: { position: string; path: string[] }[];
  currentPaths: AntPath[];
  startNode: string;
  goalNode: string;
  graphType: GraphType;
}

export type GraphType = 'default' | 'hexagon' | 'octagon' | 'pentagon' | 'square' | 'star' | 'triangle' | 'diamond';

interface GraphConfig {
  nodes: string[];
  edges: Edge[];
}

// Helper function to create bidirectional edges
const createBidirectionalEdges = (edgeList: Array<[string, string, number]>): Edge[] => {
  const edges: Edge[] = [];
  edgeList.forEach(([from, to, distance]) => {
    edges.push({ from, to, pheromone: 1.0, distance });
    edges.push({ from: to, to: from, pheromone: 1.0, distance });
  });
  return edges;
};

// Default graph (original)
const DEFAULT_CONFIG: GraphConfig = {
  nodes: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
  edges: createBidirectionalEdges([
    ['A', 'B', 1],
    ['B', 'C', 1],
    ['B', 'E', 1],
    ['C', 'G', 1],
    ['C', 'D', 1],
    ['D', 'G', 1],
    ['E', 'F', 1],
    ['F', 'G', 1],
  ]),
};

// Hexagon graph (6 nodes in a hexagon shape)
const HEXAGON_CONFIG: GraphConfig = {
  nodes: ['A', 'B', 'C', 'D', 'E', 'F'],
  edges: createBidirectionalEdges([
    // Outer hexagon ring
    ['A', 'B', 1],
    ['B', 'C', 1],
    ['C', 'D', 1],
    ['D', 'E', 1],
    ['E', 'F', 1],
    ['F', 'A', 1],
    // Cross connections for alternate paths
    ['A', 'C', 1.4],
    ['B', 'D', 1.4],
    ['C', 'E', 1.4],
    ['D', 'F', 1.4],
    ['E', 'A', 1.4],
    ['F', 'B', 1.4],
  ]),
};

// Octagon graph (8 nodes in an octagon shape)
const OCTAGON_CONFIG: GraphConfig = {
  nodes: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
  edges: createBidirectionalEdges([
    // Outer octagon ring
    ['A', 'B', 1],
    ['B', 'C', 1],
    ['C', 'D', 1],
    ['D', 'E', 1],
    ['E', 'F', 1],
    ['F', 'G', 1],
    ['G', 'H', 1],
    ['H', 'A', 1],
    // Diagonal shortcuts
    ['A', 'C', 1.4],
    ['B', 'D', 1.4],
    ['C', 'E', 1.4],
    ['D', 'F', 1.4],
    ['E', 'G', 1.4],
    ['F', 'H', 1.4],
    ['G', 'A', 1.4],
    ['H', 'B', 1.4],
  ]),
};

// Pentagon graph (5 nodes in a pentagon shape)
const PENTAGON_CONFIG: GraphConfig = {
  nodes: ['A', 'B', 'C', 'D', 'E'],
  edges: createBidirectionalEdges([
    // Outer pentagon ring
    ['A', 'B', 1],
    ['B', 'C', 1],
    ['C', 'D', 1],
    ['D', 'E', 1],
    ['E', 'A', 1],
    // All cross connections (fully connected)
    ['A', 'C', 1.4],
    ['A', 'D', 1.4],
    ['B', 'D', 1.4],
    ['B', 'E', 1.4],
    ['C', 'E', 1.4],
  ]),
};

// Square graph (4 nodes in a square with center)
const SQUARE_CONFIG: GraphConfig = {
  nodes: ['A', 'B', 'C', 'D', 'E'],
  edges: createBidirectionalEdges([
    // Square perimeter
    ['A', 'B', 1],
    ['B', 'C', 1],
    ['C', 'D', 1],
    ['D', 'A', 1],
    // Center connections
    ['E', 'A', 0.7],
    ['E', 'B', 0.7],
    ['E', 'C', 0.7],
    ['E', 'D', 0.7],
    // Diagonals
    ['A', 'C', 1.4],
    ['B', 'D', 1.4],
  ]),
};

// Star graph (center with 6 outer nodes)
const STAR_CONFIG: GraphConfig = {
  nodes: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
  edges: createBidirectionalEdges([
    // Center to all outer nodes
    ['A', 'B', 1],
    ['A', 'C', 1],
    ['A', 'D', 1],
    ['A', 'E', 1],
    ['A', 'F', 1],
    ['A', 'G', 1],
    // Outer ring connections
    ['B', 'C', 1],
    ['C', 'D', 1],
    ['D', 'E', 1],
    ['E', 'F', 1],
    ['F', 'G', 1],
    ['G', 'B', 1],
  ]),
};

// Triangle graph (3 nodes + center)
const TRIANGLE_CONFIG: GraphConfig = {
  nodes: ['A', 'B', 'C', 'D'],
  edges: createBidirectionalEdges([
    // Triangle perimeter
    ['A', 'B', 1],
    ['B', 'C', 1],
    ['C', 'A', 1],
    // Center connections
    ['D', 'A', 0.7],
    ['D', 'B', 0.7],
    ['D', 'C', 0.7],
  ]),
};

// Diamond graph (6 nodes in diamond/rhombus pattern)
const DIAMOND_CONFIG: GraphConfig = {
  nodes: ['A', 'B', 'C', 'D', 'E', 'F'],
  edges: createBidirectionalEdges([
    // Diamond shape
    ['A', 'B', 1],
    ['A', 'C', 1],
    ['B', 'D', 1],
    ['C', 'D', 1],
    ['B', 'E', 1],
    ['C', 'E', 1],
    ['D', 'F', 1],
    ['E', 'F', 1],
    // Cross connections for alternate paths
    ['A', 'D', 1.4],
    ['B', 'C', 1],
    ['D', 'E', 1],
    ['A', 'F', 2],
  ]),
};

const GRAPH_CONFIGS: Record<GraphType, GraphConfig> = {
  default: DEFAULT_CONFIG,
  hexagon: HEXAGON_CONFIG,
  octagon: OCTAGON_CONFIG,
  pentagon: PENTAGON_CONFIG,
  square: SQUARE_CONFIG,
  star: STAR_CONFIG,
  triangle: TRIANGLE_CONFIG,
  diamond: DIAMOND_CONFIG,
};

// ACO Parameters
const ALPHA = 1; // Pheromone influence
const BETA = 2;  // Distance influence
const RHO = 0.5; // Evaporation rate
const Q = 100;   // Pheromone deposit constant
const NUM_ANTS = 5;
const MAX_ITERATIONS = 20;

export function useACO() {
  const [state, setState] = useState<ACOState>({
    edges: GRAPH_CONFIGS.default.edges.map(e => ({ ...e })),
    iteration: 0,
    bestPath: [],
    bestLength: Infinity,
    isRunning: false,
    ants: [],
    currentPaths: [],
    startNode: 'A',
    goalNode: GRAPH_CONFIGS.default.nodes[GRAPH_CONFIGS.default.nodes.length - 1],
    graphType: 'default',
  });

  const animationRef = useRef<number | null>(null);
  const isRunningRef = useRef(false);

  const getCurrentConfig = useCallback(() => {
    return GRAPH_CONFIGS[state.graphType];
  }, [state.graphType]);

  const getEdge = useCallback((edges: Edge[], from: string, to: string): Edge | undefined => {
    return edges.find(e => e.from === from && e.to === to);
  }, []);

  const getNeighbors = useCallback((edges: Edge[], node: string): string[] => {
    return edges.filter(e => e.from === node).map(e => e.to);
  }, []);

  const selectNextNode = useCallback((edges: Edge[], current: string, visited: Set<string>): string | null => {
    const neighbors = getNeighbors(edges, current).filter(n => !visited.has(n));
    
    if (neighbors.length === 0) return null;
    
    // Calculate probabilities
    const probabilities: { node: string; prob: number }[] = [];
    let total = 0;
    
    for (const neighbor of neighbors) {
      const edge = getEdge(edges, current, neighbor);
      if (edge) {
        const pheromoneInfluence = Math.pow(edge.pheromone, ALPHA);
        const distanceInfluence = Math.pow(1 / edge.distance, BETA);
        const prob = pheromoneInfluence * distanceInfluence;
        probabilities.push({ node: neighbor, prob });
        total += prob;
      }
    }
    
    // Normalize and select
    const random = Math.random() * total;
    let cumulative = 0;
    
    for (const { node, prob } of probabilities) {
      cumulative += prob;
      if (random <= cumulative) {
        return node;
      }
    }
    
    return probabilities[probabilities.length - 1]?.node || null;
  }, [getEdge, getNeighbors]);

  const runAnt = useCallback((edges: Edge[], startNode: string, goalNode: string): AntPath => {
    const path: string[] = [startNode];
    const visited = new Set<string>([startNode]);
    let current = startNode;
    
    while (current !== goalNode) {
      const next = selectNextNode(edges, current, visited);
      if (!next) break; // Dead end
      path.push(next);
      visited.add(next);
      current = next;
    }
    
    return {
      path,
      length: path.length - 1, // Number of edges
    };
  }, [selectNextNode]);

  const evaporatePheromones = useCallback((edges: Edge[]): Edge[] => {
    return edges.map(edge => ({
      ...edge,
      pheromone: Math.max(0.1, edge.pheromone * (1 - RHO)),
    }));
  }, []);

  const depositPheromones = useCallback((edges: Edge[], paths: AntPath[], goalNode: string): Edge[] => {
    const newEdges = edges.map(e => ({ ...e }));
    
    for (const { path, length } of paths) {
      if (path[path.length - 1] !== goalNode) continue; // Only successful paths
      
      const deposit = Q / length;
      
      for (let i = 0; i < path.length - 1; i++) {
        const edge = newEdges.find(e => e.from === path[i] && e.to === path[i + 1]);
        if (edge) {
          edge.pheromone += deposit;
        }
      }
    }
    
    return newEdges;
  }, []);

  const runIteration = useCallback(async () => {
    return new Promise<void>((resolve) => {
      setState(prev => {
        const { startNode, goalNode } = prev;
        
        // Run all ants
        const paths: AntPath[] = [];
        for (let i = 0; i < NUM_ANTS; i++) {
          paths.push(runAnt(prev.edges, startNode, goalNode));
        }
        
        // Find best path in this iteration
        let iterationBest = prev.bestPath;
        let iterationBestLength = prev.bestLength;
        
        for (const antPath of paths) {
          if (antPath.path[antPath.path.length - 1] === goalNode && antPath.length < iterationBestLength) {
            iterationBest = antPath.path;
            iterationBestLength = antPath.length;
          }
        }
        
        // Evaporate and deposit pheromones
        let newEdges = evaporatePheromones(prev.edges);
        newEdges = depositPheromones(newEdges, paths, goalNode);
        
        setTimeout(resolve, 0);
        
        return {
          ...prev,
          edges: newEdges,
          iteration: prev.iteration + 1,
          bestPath: iterationBest,
          bestLength: iterationBestLength,
          currentPaths: paths,
          ants: paths.map(p => ({ position: p.path[p.path.length - 1], path: p.path })),
        };
      });
    });
  }, [runAnt, evaporatePheromones, depositPheromones]);

  const runAlgorithm = useCallback(async () => {
    if (isRunningRef.current) return;
    
    isRunningRef.current = true;
    setState(prev => ({ ...prev, isRunning: true }));
    
    for (let i = 0; i < MAX_ITERATIONS; i++) {
      if (!isRunningRef.current) break;
      
      await runIteration();
      await new Promise(resolve => setTimeout(resolve, 300)); // Animation delay
    }
    
    isRunningRef.current = false;
    setState(prev => ({ ...prev, isRunning: false }));
  }, [runIteration]);

  const reset = useCallback(() => {
    isRunningRef.current = false;
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    setState(prev => {
      const config = GRAPH_CONFIGS[prev.graphType];
      return {
        edges: config.edges.map(e => ({ ...e })),
        iteration: 0,
        bestPath: [],
        bestLength: Infinity,
        isRunning: false,
        ants: [],
        currentPaths: [],
        startNode: prev.startNode,
        goalNode: prev.goalNode,
        graphType: prev.graphType,
      };
    });
  }, []);

  const setStartNode = useCallback((node: string) => {
    setState(prev => {
      const config = GRAPH_CONFIGS[prev.graphType];
      return {
        ...prev,
        startNode: node,
        bestPath: [],
        bestLength: Infinity,
        iteration: 0,
        edges: config.edges.map(e => ({ ...e })),
        ants: [],
        currentPaths: [],
      };
    });
  }, []);

  const setGoalNode = useCallback((node: string) => {
    setState(prev => {
      const config = GRAPH_CONFIGS[prev.graphType];
      return {
        ...prev,
        goalNode: node,
        bestPath: [],
        bestLength: Infinity,
        iteration: 0,
        edges: config.edges.map(e => ({ ...e })),
        ants: [],
        currentPaths: [],
      };
    });
  }, []);

  const setGraphType = useCallback((graphType: GraphType) => {
    setState(prev => {
      const config = GRAPH_CONFIGS[graphType];
      return {
        edges: config.edges.map(e => ({ ...e })),
        iteration: 0,
        bestPath: [],
        bestLength: Infinity,
        isRunning: false,
        ants: [],
        currentPaths: [],
        startNode: config.nodes[0],
        goalNode: config.nodes[config.nodes.length - 1],
        graphType,
      };
    });
  }, []);

  return {
    state,
    runAlgorithm,
    reset,
    setStartNode,
    setGoalNode,
    setGraphType,
    nodes: GRAPH_CONFIGS[state.graphType].nodes,
  };
}
