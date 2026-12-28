import type { Graph, NodeId } from './types';

/** Finds the cheapest way from one warehouse to another. */
export function findRoute(graph: Graph, start: NodeId, end: NodeId): NodeId[] {
  const costs = new Map<NodeId, number>([[start, 0]]);
  const previous = new Map<NodeId, NodeId>();
  const waiting = new Set<NodeId>([start]);

  while (waiting.size > 0) {
    const current = [...waiting].sort((a, b) => costs.get(a)! - costs.get(b)!)[0]!;
    waiting.delete(current);
    if (current === end) {
      break;
    }
    for (const { to, cost } of graph.get(current) ?? []) {
      const total = costs.get(current)! + cost;
      if (total < (costs.get(to) ?? Infinity)) {
        costs.set(to, total);
        previous.set(to, current);
        waiting.add(to);
      }
    }
  }
  return rebuildPath(previous, end);
}

function rebuildPath(previous: Map<NodeId, NodeId>, end: NodeId): NodeId[] {
  const path = [end];
  while (previous.has(path[0]!)) {
    path.unshift(previous.get(path[0]!)!);
  }
  return path;
}
