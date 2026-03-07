# Implementation Guide - Graph Types Feature

## Quick Start

To use the new graph types feature:

1. Open the application in your browser
2. Look for the **Graph Type** dropdown in the Control Panel (right side)
3. Select from 8 available options:
   - Default (7 nodes)
   - Triangle (4 nodes)
   - Square (5 nodes)
   - Pentagon (5 nodes)
   - Hexagon (6 nodes)
   - Octagon (8 nodes)
   - Diamond (6 nodes)
   - Star (7 nodes)

4. Watch the graph redraw with the new topology
5. Run the algorithm to see how ACO performs on different structures

## Architecture

### Data Flow

```
User Selection (ControlPanel)
    ↓
setGraphType() (useACO hook)
    ↓
Update ACOState with new graph type
    ↓
GRAPH_CONFIGS[graphType] provides:
    - nodes array
    - edges array
    ↓
GraphVisualization receives:
    - nodes
    - edges
    - graphType
    ↓
getNodePositions(graphType, nodes)
    ↓
Render graph with appropriate layout
```

### Component Hierarchy

```
Index.tsx (Main Page)
├── GraphVisualization.tsx
│   ├── Receives: nodes, edges, graphType
│   └── Computes: Node positions based on graph type
│
└── ControlPanel.tsx
    ├── Graph Type Selector
    ├── Start/Goal Node Selectors
    └── Control Buttons
```

## Code Structure

### 1. Graph Configuration (`useACO.ts`)

Each graph is defined with:
```typescript
{
  nodes: string[],      // Array of node IDs
  edges: Edge[]         // Array of bidirectional edges
}
```

Example:
```typescript
const HEXAGON_CONFIG: GraphConfig = {
  nodes: ['A', 'B', 'C', 'D', 'E', 'F'],
  edges: createBidirectionalEdges([
    ['A', 'B', 1],
    ['B', 'C', 1],
    // ... more edges
  ]),
};
```

### 2. Layout Calculation (`GraphVisualization.tsx`)

Node positions are calculated based on graph type:

**Regular Polygons** (Hexagon, Octagon, Pentagon):
```typescript
const angle = startAngle + (2 * Math.PI * i) / n;
x = centerX + radius * Math.cos(angle);
y = centerY + radius * Math.sin(angle);
```

**Custom Layouts** (Triangle, Square, Diamond, Star):
- Fixed positions for optimal visualization
- Center nodes placed at (400, 250)
- Spacing adjusted for each topology

### 3. Edge Creation

Helper function for bidirectional edges:
```typescript
const createBidirectionalEdges = (edgeList: Array<[string, string, number]>) => {
  const edges: Edge[] = [];
  edgeList.forEach(([from, to, distance]) => {
    edges.push({ from, to, pheromone: 1.0, distance });
    edges.push({ from: to, to: from, pheromone: 1.0, distance });
  });
  return edges;
};
```

## State Management

### ACOState Interface

```typescript
interface ACOState {
  edges: Edge[];
  iteration: number;
  bestPath: string[];
  bestLength: number;
  isRunning: boolean;
  ants: { position: string; path: string[] }[];
  currentPaths: AntPath[];
  startNode: string;
  goalNode: string;
  graphType: GraphType;  // ← New field
}
```

### Graph Type Changes

When user selects a new graph type:

1. **State Update**: `setGraphType()` called
2. **Configuration Load**: `GRAPH_CONFIGS[graphType]` retrieved
3. **Reset State**:
   - New edges loaded
   - Iteration reset to 0
   - Best path cleared
   - Start node = first node
   - Goal node = last node
4. **Re-render**: Components receive new state

## Edge Distance Strategy

Different edge types have different distances:

| Edge Type | Distance | Example |
|-----------|----------|---------|
| Standard | 1.0 | Adjacent nodes in ring |
| Diagonal | 1.4 | Cross connections |
| Center Hub | 0.7 | Connections to center |
| Long Range | 2.0 | Skip connections |

This creates realistic path optimization where:
- Direct routes are favored
- Shortcuts through center nodes are attractive
- Long detours get less pheromone

## Performance Optimizations

### 1. Memoization
```typescript
const nodePositions = useMemo(() => {
  return getNodePositions(graphType, nodes);
}, [graphType, nodes]);
```

### 2. Static Configuration
Graph configs created once at module load, not on every render.

### 3. Efficient Edge Copying
```typescript
edges: config.edges.map(e => ({ ...e }))
```
Only creates new edge objects when needed.

## Algorithm Behavior

### Parameters (Same for All Graphs)
- α (alpha) = 1: Pheromone influence
- β (beta) = 2: Distance influence  
- ρ (rho) = 0.5: Evaporation rate
- Q = 100: Pheromone deposit constant
- Ants per iteration = 5
- Max iterations = 20

### Path Selection Formula
```
P(i,j) ∝ (pheromone^α) × (1/distance^β)
```

This means:
- Higher pheromone → Higher probability
- Longer distance → Lower probability
- Balance controlled by α and β

## Debugging Tips

### Check Graph Configuration
```typescript
console.log(GRAPH_CONFIGS[graphType]);
```

### Verify Node Positions
```typescript
console.log(getNodePositions(graphType, nodes));
```

### Monitor State Changes
```typescript
useEffect(() => {
  console.log('Graph type changed:', state.graphType);
}, [state.graphType]);
```

## Common Issues

### Issue: Nodes Overlapping
**Solution**: Adjust radius in `getNodePositions()`

### Issue: Edges Not Showing
**Solution**: Check edge array in graph config, verify bidirectional creation

### Issue: Layout Not Updating
**Solution**: Ensure `graphType` is in dependency array of `useMemo`

### Issue: Algorithm Not Finding Path
**Solution**: Verify graph is fully connected (at least one path exists)

## Extending the System

### Adding a New Graph Type

1. **Define the type**:
```typescript
export type GraphType = '...' | 'mygraph';
```

2. **Create configuration**:
```typescript
const MYGRAPH_CONFIG: GraphConfig = {
  nodes: ['A', 'B', 'C'],
  edges: createBidirectionalEdges([
    ['A', 'B', 1],
    ['B', 'C', 1],
    ['C', 'A', 1],
  ]),
};
```

3. **Add to configs**:
```typescript
const GRAPH_CONFIGS: Record<GraphType, GraphConfig> = {
  // ... existing configs
  mygraph: MYGRAPH_CONFIG,
};
```

4. **Define layout**:
```typescript
case 'mygraph':
  return [
    { id: 'A', x: 300, y: 200 },
    { id: 'B', x: 500, y: 200 },
    { id: 'C', x: 400, y: 350 },
  ];
```

5. **Add label**:
```typescript
const graphTypeLabels: Record<GraphType, string> = {
  // ... existing labels
  mygraph: 'My Graph (3 nodes)',
};
```

That's it! The new graph type will automatically appear in the dropdown.

## Testing

### Manual Testing Checklist
- [ ] Switch between all 8 graph types
- [ ] Verify nodes render correctly
- [ ] Verify edges render correctly
- [ ] Run algorithm on each graph
- [ ] Check start/goal auto-assignment
- [ ] Verify graph persists through reset
- [ ] Test with different start/goal combinations
- [ ] Check responsive behavior

### Build Testing
```bash
npm run build
```
Should complete without errors.

### Type Checking
```bash
npx tsc --noEmit
```
Should have no TypeScript errors.

## Resources

- **Main Documentation**: See `GRAPH_TYPES.md`
- **Change Log**: See `CHANGES.md`
- **ACO Algorithm**: See comments in `useACO.ts`
- **Layout Examples**: See `getNodePositions()` in `GraphVisualization.tsx`

---

**Happy Coding!** 🐜
