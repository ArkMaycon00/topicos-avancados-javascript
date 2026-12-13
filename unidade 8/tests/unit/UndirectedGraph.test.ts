import assert from "node:assert/strict";
import { test } from "node:test";
import { createCampusGraph } from "../../src/graphs/campusGraph.js";
import { UndirectedGraph } from "../../src/graphs/UndirectedGraph.js";

test("aresta duplicada (em qualquer sentido) não duplica vizinhos", () => {
  const graph = new UndirectedGraph();
  assert.equal(graph.addEdge("A", "B"), true);
  assert.equal(graph.addEdge("A", "B"), false);
  assert.equal(graph.addEdge("B", "A"), false);
  assert.deepEqual(graph.neighbors("A"), ["B"]);
  assert.deepEqual(graph.neighbors("B"), ["A"]);
  assert.equal(graph.edgeCount(), 1);
});

test("grafo é não dirigido", () => {
  const graph = new UndirectedGraph();
  graph.addEdge("A", "B");
  assert.equal(graph.hasEdge("A", "B"), true);
  assert.equal(graph.hasEdge("B", "A"), true);
});

test("conjunto inicial: 7 vértices e 7 arestas", () => {
  const graph = createCampusGraph();
  assert.equal(graph.vertexCount(), 7);
  assert.equal(graph.edgeCount(), 7);
  assert.deepEqual(graph.neighbors("SETOR_ISOLADO"), []);
});

test("rota mínima com 3 arestas e 4 vértices (via DIATINF ou BIBLIOTECA)", () => {
  const route = createCampusGraph().shortestUnweightedPath("PORTARIA", "LABORATÓRIOS");
  assert.ok(route);
  assert.equal(route.length, 4);
  assert.equal(route[0], "PORTARIA");
  assert.equal(route[1], "PÁTIO");
  assert.ok(["DIATINF", "BIBLIOTECA"].includes(route[2] as string));
  assert.equal(route[3], "LABORATÓRIOS");
});

test("origem igual ao destino devolve [origem]", () => {
  assert.deepEqual(createCampusGraph().shortestUnweightedPath("DIATINF", "DIATINF"), ["DIATINF"]);
});

test("setor existente desconectado retorna null", () => {
  assert.equal(createCampusGraph().shortestUnweightedPath("PORTARIA", "SETOR_ISOLADO"), null);
});

test("vértice inexistente retorna null (contrato do grafo)", () => {
  const graph = createCampusGraph();
  assert.equal(graph.shortestUnweightedPath("PORTARIA", "INEXISTENTE"), null);
  assert.equal(graph.shortestUnweightedPath("INEXISTENTE", "PORTARIA"), null);
});

test("ciclo: REFEITÓRIO alcança PÁTIO em 1 aresta", () => {
  const route = createCampusGraph().shortestUnweightedPath("REFEITÓRIO", "PÁTIO");
  assert.deepEqual(route, ["REFEITÓRIO", "PÁTIO"]);
});
