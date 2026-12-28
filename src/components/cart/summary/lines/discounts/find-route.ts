import type { Graph, NodeId } from './types';

/** Finds the cheapest way from one warehouse to another. */
export function findRoute(graph: Graph, start: NodeId, end: NodeId, limit = Infinity): NodeId[] {
  const costs = new Map<NodeId, number>([[start, 0]]);
  const previous = new Map<NodeId, NodeId>();
  const waiting = new PriorityQueue<NodeId>();
  waiting.push(start, 0);

  while (waiting.size > 0) {
    const current = waiting.pop();
    if (current === end) {
      break;
    }
    for (const { to, cost } of graph.get(current) ?? []) {
      const total = costs.get(current)! + cost;
      if (total <= limit && total < (costs.get(to) ?? Infinity)) {
        costs.set(to, total);
        previous.set(to, current);
        waiting.push(to, total);
      }
    }
  }
  return costs.has(end) ? rebuildPath(previous, end) : [];
}

function rebuildPath(previous: Map<NodeId, NodeId>, end: NodeId): NodeId[] {
  const path = [end];
  while (previous.has(path[0]!)) {
    path.unshift(previous.get(path[0]!)!);
  }
  return path;
}
