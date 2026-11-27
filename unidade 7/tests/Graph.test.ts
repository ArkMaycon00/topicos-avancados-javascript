import test from "node:test";
import assert from "node:assert/strict";
import { Queue } from "../src/collections/Queue.js";
import { UndirectedGraph } from "../src/graphs/UndirectedGraph.js";

function createCampus(): UndirectedGraph<string> {
  const graph = new UndirectedGraph<string>();
  ["PORTARIA", "PÁTIO", "DIATINF", "BIBLIOTECA", "LABORATÓRIOS", "AUDITÓRIO", "RESTAURANTE", "GINÁSIO"].forEach((v) => graph.addVertex(v));
  graph.addEdge("PORTARIA", "PÁTIO");
  graph.addEdge("PÁTIO", "DIATINF");
  graph.addEdge("PÁTIO", "BIBLIOTECA");
  graph.addEdge("DIATINF", "LABORATÓRIOS");
  graph.addEdge("BIBLIOTECA", "AUDITÓRIO");
  graph.addEdge("AUDITÓRIO", "RESTAURANTE");
  graph.addEdge("RESTAURANTE", "PÁTIO");
  return graph;
}

test("graph is undirected and BFS returns the expected shortest path", () => {
  const graph = createCampus();
  assert.equal(graph.hasEdge("PÁTIO", "PORTARIA"), true);
  assert.deepEqual(graph.shortestUnweightedPath("PORTARIA", "LABORATÓRIOS", new Queue<string>()), ["PORTARIA", "PÁTIO", "DIATINF", "LABORATÓRIOS"]);
  assert.equal(graph.shortestUnweightedPath("PORTARIA", "GINÁSIO", new Queue<string>()), null);
  assert.deepEqual(graph.breadthFirstTraversal("PORTARIA", new Queue<string>()), ["PORTARIA", "PÁTIO", "DIATINF", "BIBLIOTECA", "RESTAURANTE", "LABORATÓRIOS", "AUDITÓRIO"]);
});
