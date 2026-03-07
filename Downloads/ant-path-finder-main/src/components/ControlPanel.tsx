import React from 'react';
import { Button } from '@/components/ui/button';
import { Play, RotateCcw, Info, Network } from 'lucide-react';
import { ACOState, GraphType } from '@/hooks/useACO';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface ControlPanelProps {
  state: ACOState;
  nodes: string[];
  onRun: () => void;
  onReset: () => void;
  onStartNodeChange: (node: string) => void;
  onGoalNodeChange: (node: string) => void;
  onGraphTypeChange: (graphType: GraphType) => void;
}

export function ControlPanel({ state, nodes, onRun, onReset, onStartNodeChange, onGoalNodeChange, onGraphTypeChange }: ControlPanelProps) {
  const { iteration, bestPath, bestLength, isRunning, currentPaths, startNode, goalNode, graphType } = state;

  const graphTypeLabels: Record<GraphType, string> = {
    default: 'Default (7 nodes)',
    hexagon: 'Hexagon (6 nodes)',
    octagon: 'Octagon (8 nodes)',
    pentagon: 'Pentagon (5 nodes)',
    square: 'Square (5 nodes)',
    star: 'Star (7 nodes)',
    triangle: 'Triangle (4 nodes)',
    diamond: 'Diamond (6 nodes)',
  };

  return (
    <div className="stone-panel p-5 space-y-5 animate-fade-in">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-lg font-display font-semibold text-foreground">Controls</h2>
        <p className="text-sm text-muted-foreground">Manage the ACO simulation</p>
      </div>

      {/* Graph Type Selection */}
      <div className="space-y-2">
        <label className="text-xs text-muted-foreground uppercase tracking-wider font-display flex items-center gap-2">
          <Network className="w-3 h-3" />
          Graph Type
        </label>
        <Select value={graphType} onValueChange={onGraphTypeChange} disabled={isRunning}>
          <SelectTrigger className="bg-secondary/80 border-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            {Object.entries(graphTypeLabels).map(([type, label]) => (
              <SelectItem key={type} value={type}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Node Selection */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <label className="text-xs text-muted-foreground uppercase tracking-wider font-display">Start Node</label>
          <Select value={startNode} onValueChange={onStartNodeChange} disabled={isRunning}>
            <SelectTrigger className="bg-secondary/80 border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {nodes.filter(n => n !== goalNode).map(node => (
                <SelectItem key={node} value={node} className="font-mono">
                  {node}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <label className="text-xs text-muted-foreground uppercase tracking-wider font-display">Goal Node</label>
          <Select value={goalNode} onValueChange={onGoalNodeChange} disabled={isRunning}>
            <SelectTrigger className="bg-secondary/80 border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {nodes.filter(n => n !== startNode).map(node => (
                <SelectItem key={node} value={node} className="font-mono">
                  {node}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex gap-3">
        <Button 
          onClick={onRun} 
          disabled={isRunning}
          className="flex-1 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-display"
          size="lg"
        >
          <Play className="w-4 h-4" />
          {isRunning ? 'Running...' : 'Run Algorithm'}
        </Button>
        <Button 
          onClick={onReset} 
          variant="secondary"
          size="lg"
          className="gap-2 bg-stone hover:bg-stone/80 text-foreground border-border font-display"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      </div>

      {/* No path warning */}
      {iteration > 0 && bestLength === Infinity && !isRunning && (
        <div className="stone-inset p-4 border-destructive/50 bg-destructive/10">
          <p className="text-sm text-destructive flex items-center gap-2">
            <span>⚠️</span>
            No valid path found from {startNode} to {goalNode}
          </p>
        </div>
      )}

      {/* Stats */}
      <div className="space-y-4">
        <h3 className="text-xs font-display font-medium text-muted-foreground uppercase tracking-wider">
          Statistics
        </h3>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="stone-inset p-3 space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Iteration</p>
            <p className="text-2xl font-mono font-bold text-primary">{iteration}</p>
          </div>
          
          <div className="stone-inset p-3 space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Best Length</p>
            <p className="text-2xl font-mono font-bold text-path-highlight">
              {bestLength === Infinity ? '—' : bestLength}
            </p>
          </div>
        </div>

        {/* Best Path */}
        <div className="stone-inset p-3 space-y-2">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Best Path Found</p>
          {bestPath.length > 0 ? (
            <div className="flex items-center gap-1 flex-wrap">
              {bestPath.map((node, idx) => (
                <React.Fragment key={idx}>
                  <span 
                    className={`
                      font-mono font-semibold px-2 py-1 rounded text-sm
                      ${node === startNode ? 'bg-primary text-primary-foreground' : 
                        node === goalNode ? 'bg-path-highlight text-primary-foreground' : 
                        'bg-secondary text-secondary-foreground'}
                    `}
                  >
                    {node}
                  </span>
                  {idx < bestPath.length - 1 && (
                    <span className="text-muted-foreground">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground italic">No path found yet</p>
          )}
        </div>

        {/* Current Iteration Paths */}
        {currentPaths.length > 0 && (
          <div className="stone-inset p-3 space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Paths This Iteration ({currentPaths.length} ants)
            </p>
            <div className="space-y-1 max-h-28 overflow-y-auto">
              {currentPaths.map((antPath, idx) => (
                <div key={idx} className="text-xs font-mono text-muted-foreground flex items-center gap-2">
                  <span>🐜</span>
                  <span>{antPath.path.join(' → ')}</span>
                  <span className={`ml-auto ${antPath.path[antPath.path.length - 1] === goalNode ? 'text-path-highlight' : 'text-destructive'}`}>
                    {antPath.path[antPath.path.length - 1] === goalNode ? `✓ L=${antPath.length}` : '✗'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Algorithm Info */}
      <div className="stone-inset p-3 space-y-2">
        <div className="flex items-center gap-2 text-sm font-display font-medium">
          <Info className="w-4 h-4 text-primary" />
          <span>ACO Parameters</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="flex justify-between">
            <span className="text-muted-foreground">α (pheromone)</span>
            <span className="text-foreground">1</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">β (distance)</span>
            <span className="text-foreground">2</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">ρ (evaporation)</span>
            <span className="text-foreground">0.5</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Q (deposit)</span>
            <span className="text-foreground">100</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Ants per iter</span>
            <span className="text-foreground">5</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Max iterations</span>
            <span className="text-foreground">20</span>
          </div>
        </div>
      </div>
    </div>
  );
}
