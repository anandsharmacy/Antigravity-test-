import { useState, useEffect } from 'react';
import { useACO } from '@/hooks/useACO';
import { useAmbientSounds } from '@/hooks/useSoundEffects';
import { GraphVisualization } from '@/components/GraphVisualization';
import { ControlPanel } from '@/components/ControlPanel';
import { ForestBorder } from '@/components/ForestBorder';

const Index = () => {
  const { state, runAlgorithm, reset, setStartNode, setGoalNode, setGraphType, nodes } = useACO();
  const { startAmbientSounds, stopAmbientSounds } = useAmbientSounds();
  const [showPathAnimation, setShowPathAnimation] = useState(false);

  // Trigger animation when algorithm completes with a valid path
  useEffect(() => {
    if (!state.isRunning && state.bestPath.length > 1 && state.iteration > 0) {
      setShowPathAnimation(true);
    }
  }, [state.isRunning, state.bestPath.length, state.iteration]);

  // Reset animation state when algorithm starts or resets
  useEffect(() => {
    if (state.isRunning || state.iteration === 0) {
      setShowPathAnimation(false);
    }
  }, [state.isRunning, state.iteration]);

  // Ambient sounds when algorithm is running
  useEffect(() => {
    if (state.isRunning) {
      startAmbientSounds();
    } else {
      stopAmbientSounds();
    }
  }, [state.isRunning, startAmbientSounds, stopAmbientSounds]);

  const handleNodeClick = (node: string, isGoal: boolean) => {
    if (isGoal) {
      if (node !== state.startNode) {
        setGoalNode(node);
      }
    } else {
      if (node !== state.goalNode) {
        setStartNode(node);
      }
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 forest-border relative">
      {/* Decorative forest border */}
      <ForestBorder />
      {/* Header */}
      <header className="mb-6 text-center animate-fade-in relative z-10">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2 tracking-wide">
          <span className="text-gradient">Ant Colony Optimization</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Watch swarm intelligence find the shortest path from{' '}
          <span className="text-primary font-semibold">{state.startNode}</span> to{' '}
          <span className="text-path-highlight font-semibold">{state.goalNode}</span> using pheromone trails
        </p>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_320px] gap-6 relative z-10">
        {/* Graph Visualization - Parchment Style */}
        <div className="parchment-panel p-4 md:p-6 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-display font-semibold text-stone">Graph Network</h2>
            <div className="flex items-center gap-4 text-xs text-stone/70">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-primary shadow-sm" />
                <span>Start</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-path-highlight shadow-sm" />
                <span>Goal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-8 h-1 rounded bg-gradient-to-r from-stone/40 to-pheromone" />
                <span>Pheromone</span>
              </div>
            </div>
          </div>
          {!state.isRunning && (
            <p className="text-xs text-stone/60 mb-3 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
              Click a node to set <span className="text-primary font-medium">Start</span> • Right-click or Shift+click to set <span className="text-path-highlight font-medium">Goal</span>
            </p>
          )}
          <GraphVisualization 
            nodes={nodes}
            edges={state.edges}
            bestPath={state.bestPath}
            ants={state.ants}
            startNode={state.startNode}
            goalNode={state.goalNode}
            onNodeClick={handleNodeClick}
            isRunning={state.isRunning}
            showPathAnimation={showPathAnimation}
            graphType={state.graphType}
          />
        </div>

        {/* Control Panel - Stone Style */}
        <ControlPanel 
          state={state}
          nodes={nodes}
          onRun={runAlgorithm}
          onReset={reset}
          onStartNodeChange={setStartNode}
          onGoalNodeChange={setGoalNode}
          onGraphTypeChange={setGraphType}
        />
      </div>

      {/* Footer Info */}
      <footer className="mt-8 text-center text-sm text-muted-foreground animate-fade-in relative z-10">
        <p className="font-mono text-xs">
          P(i,j) ∝ (pheromone<sup>α</sup>) × (1/distance<sup>β</sup>)
        </p>
        <p className="mt-1 text-xs">
          Edge labels show current pheromone levels • Thicker/brighter edges = stronger pheromone trails
        </p>
      </footer>
    </div>
  );
};

export default Index;
