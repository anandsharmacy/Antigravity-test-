# Graph Types Documentation

## Overview
The Ant Path Finder now supports **8 different graph topologies** that you can select from the control panel. Each graph type offers unique characteristics for exploring how the Ant Colony Optimization algorithm performs on different network structures.

## Available Graph Types

### 1. Default (7 nodes)
The original asymmetric graph with multiple path options.
- **Nodes**: A, B, C, D, E, F, G
- **Characteristics**: Asymmetric layout with various path lengths
- **Use case**: General purpose demonstration of ACO

### 2. Triangle (4 nodes)
An equilateral triangle with a central hub node.
- **Nodes**: A, B, C, D (center)
- **Characteristics**: Simple structure with center providing shortcuts
- **Use case**: Demonstrates hub-based routing

### 3. Square (5 nodes)
Four corner nodes forming a square with a central node.
- **Nodes**: A, B, C, D (corners), E (center)
- **Characteristics**: Includes diagonals and center connections
- **Use case**: Shows how central hubs optimize paths in grid-like networks

### 4. Pentagon (5 nodes)
Regular pentagon shape, fully connected.
- **Nodes**: A, B, C, D, E
- **Characteristics**: Maximum connectivity with cross connections
- **Use case**: Explores path finding in highly connected networks

### 5. Hexagon (6 nodes)
Six nodes arranged in a regular hexagon.
- **Nodes**: A, B, C, D, E, F
- **Characteristics**: Ring structure with diagonal shortcuts
- **Use case**: Common in network topology, demonstrates balanced connectivity

### 6. Octagon (8 nodes)
Eight nodes in a regular octagonal pattern.
- **Nodes**: A, B, C, D, E, F, G, H
- **Characteristics**: Largest polygon, extensive diagonal paths
- **Use case**: Tests ACO on larger networks with many alternative routes

### 7. Diamond (6 nodes)
Rhombus/diamond pattern with layered structure.
- **Nodes**: A (top), B & C (upper layer), D & E (lower layer), F (bottom)
- **Characteristics**: Vertical flow with parallel paths in middle layers
- **Use case**: Simulates hierarchical network structures

### 8. Star (7 nodes)
Central hub connected to 6 outer nodes in a circular ring.
- **Nodes**: A (center), B, C, D, E, F, G (ring)
- **Characteristics**: Hub-and-spoke topology
- **Use case**: Demonstrates centralized routing vs. perimeter paths

## Implementation Details

### Edge Weights
- **Standard edges**: Distance = 1.0
- **Diagonal/shortcut edges**: Distance = 1.4 (approximate diagonal)
- **Center connections**: Distance = 0.7 (shorter for hub nodes)
- **Long-range connections**: Distance = 2.0 (when applicable)

### Bidirectional Edges
All graphs use bidirectional edges, meaning ants can travel in both directions along any connection. This is implemented automatically using the `createBidirectionalEdges` helper function.

### Node Positioning
- **Polygon layouts**: Calculated using trigonometry for perfect regular polygons
- **Custom layouts**: Hand-positioned for optimal visualization (default, diamond)
- **Center nodes**: Placed at coordinates (400, 250) when applicable

## How to Use

1. **Select Graph Type**: Use the dropdown in the Control Panel under "Graph Type"
2. **Set Start & Goal**: The start and goal nodes are automatically set when changing graph types
   - Start node: First node in the list (usually 'A')
   - Goal node: Last node in the list
3. **Customize**: Click nodes to change start, Shift+click or right-click to change goal
4. **Run Algorithm**: Watch how ACO finds optimal paths in different topologies

## Algorithm Behavior by Graph Type

### Best for Learning:
- **Triangle, Square**: Simple structures, easy to understand pheromone trails
- **Default**: Good balance of complexity and clarity

### Most Interesting Paths:
- **Hexagon, Octagon**: Multiple equivalent paths, watch pheromone competition
- **Pentagon**: Fully connected, explores all possibilities

### Practical Applications:
- **Star**: Models client-server or hub-and-spoke networks
- **Diamond**: Represents hierarchical or layered architectures
- **Square/Pentagon**: Can represent city grids or network meshes

## Technical Notes

### State Management
The graph type is stored in the ACO state and persists across:
- Node changes
- Algorithm resets
- Multiple runs

### Layout Calculation
Node positions are memoized using `useMemo` to prevent unnecessary recalculations on re-renders.

### Edge Distance Calculation
Pheromone deposit is inversely proportional to path length, so:
- Shorter paths get more pheromone
- Longer diagonal edges naturally get less pheromone for same travel
- This creates realistic optimization behavior

## Future Enhancements

Possible additions:
- Custom graph builder
- Random graph generation
- Import/export graph configurations
- Weighted edges (different costs)
- One-way streets (non-bidirectional edges)
- Disconnected graphs (islands)

---

**Note**: All graphs are designed to have at least one valid path between any two nodes to ensure the algorithm can always find a solution.
