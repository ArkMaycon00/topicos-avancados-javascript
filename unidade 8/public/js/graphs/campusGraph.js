import { UndirectedGraph } from "./UndirectedGraph.js";
export const CAMPUS_SECTORS = [
    "PORTARIA",
    "PÁTIO",
    "DIATINF",
    "LABORATÓRIOS",
    "BIBLIOTECA",
    "REFEITÓRIO",
    "SETOR_ISOLADO",
];
export const CAMPUS_EDGES = [
    ["PORTARIA", "PÁTIO"],
    ["PÁTIO", "DIATINF"],
    ["DIATINF", "LABORATÓRIOS"],
    ["PÁTIO", "BIBLIOTECA"],
    ["BIBLIOTECA", "REFEITÓRIO"],
    ["REFEITÓRIO", "PÁTIO"],
    ["LABORATÓRIOS", "BIBLIOTECA"],
];
/** Dados didáticos fictícios: o grafo não representa o mapa real do campus. */
export function createCampusGraph() {
    const graph = new UndirectedGraph();
    for (const sector of CAMPUS_SECTORS)
        graph.addVertex(sector);
    for (const [a, b] of CAMPUS_EDGES)
        graph.addEdge(a, b);
    return graph;
}
