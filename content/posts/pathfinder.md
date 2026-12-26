{
  "title": "Stations Pathfinder",
  "role": "Team project · Pathfinding algorithm",
  "description": "A Go train-routing simulation. I was responsible for the pathfinding algorithm, using BFS and Edmonds–Karp maximum flow to find routes through a capacity-constrained railway network.",
  "summary": "A Go train-routing simulation with capacity-aware pathfinding. My responsibility was the algorithm.",
  "weight": 3,
  "technologies": [
    "Go"
  ],
  "source": "https://github.com/Yeababate/pathfinder",
  "category": "03 / ALGORITHMS · TEAM PROJECT",
  "tags": [
    "Go",
    "Algorithms"
  ],
  "preview": "images/projects/pathfinder.svg",
  "preview_alt": "Flow graph diagram showing three disjoint railway routes from jungle to mountain through capacity-one intermediate stations using BFS and Edmonds-Karp maximum flow.",
  "preview_width": 1600,
  "preview_height": 1000
}

## My contribution

I designed and implemented the pathfinding algorithm. The railway network is modeled as a capacity-aware flow graph, using breadth-first search to find augmenting paths and applying the Edmonds–Karp maximum-flow algorithm to discover disjoint routes.

## The algorithmic challenge

Finding a single shortest path is not enough when multiple trains share the network. Intermediate stations have limited capacity, so routes must account for congestion and bottlenecks.

The implementation splits intermediate stations into inbound and outbound nodes connected by a capacity-one edge. A residual network supports flow updates, and the resulting flow is used to extract parallel routes for the turn-by-turn train scheduler.

## What the project does

- Parses and validates station maps and track connections.
- Finds capacity-aware routes between start and destination stations.
- Distributes trains across available routes to minimize total turns.
- Outputs movement instructions one turn at a time.
