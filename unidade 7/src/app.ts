import { Queue } from "./collections/Queue.js";
import { InMemoryRepository } from "./repositories/InMemoryRepository.js";
import { NumericBST } from "./trees/NumericBST.js";
import { UndirectedGraph } from "./graphs/UndirectedGraph.js";
import { AcademicResultCache } from "./cache/AcademicResultCache.js";
import type { Estudante } from "./models/Estudante.js";
import type { Chamado } from "./models/Chamado.js";
import type { ResultadoConsulta } from "./models/ResultadoConsulta.js";

const estudantes: Estudante[] = [
  { matricula: "2026003", nome: "Carla Lima", curso: "TADS" },
  { matricula: "2026001", nome: "Ana Silva", curso: "TADS" },
  { matricula: "2026005", nome: "Diego Santos", curso: "Redes" },
  { matricula: "2026002", nome: "Bruno Souza", curso: "TADS" },
  { matricula: "2026004", nome: "Elisa Rocha", curso: "Redes" },
];
const chamados: Chamado[] = [
  { id: 101, descricao: "Conta bloqueada", status: "ABERTO" },
  { id: 102, descricao: "Acesso ao laboratório", status: "EM_ATENDIMENTO" },
];

const studentRepository = new InMemoryRepository<string, Estudante>();
const ticketRepository = new InMemoryRepository<number, Chamado>();
for (const estudante of estudantes) studentRepository.save(estudante.matricula, estudante);
for (const chamado of chamados) ticketRepository.save(chamado.id, chamado);

console.log("=== REPOSITÓRIOS ===");
const estudante = studentRepository.findById("2026001");
console.log(`Estudante 2026001: ${estudante ? `${estudante.nome} (${estudante.curso})` : "não encontrado"}`);
console.log(`Estudante 9999999: ${studentRepository.findById("9999999")?.nome ?? "não encontrado"}`);
const chamado = ticketRepository.findById(101);
console.log(`Chamado 101: ${chamado ? `${chamado.descricao} [${chamado.status}]` : "não encontrado"}`);
console.log(`Chamado 999: ${ticketRepository.findById(999)?.descricao ?? "não encontrado"}`);

console.log("\n=== SETORES E SET ===");
const sectors = new Set<string>();
["PORTARIA", "PÁTIO", "DIATINF", "BIBLIOTECA", "LABORATÓRIOS", "AUDITÓRIO", "RESTAURANTE", "GINÁSIO"].forEach((sector) => sectors.add(sector));
const sizeBeforeDuplicate = sectors.size;
sectors.add("DIATINF");
console.log(`Setores únicos: ${sectors.size}`);
console.log(`Duplicar DIATINF alterou o tamanho? ${sectors.size !== sizeBeforeDuplicate}`);

console.log("\n=== ÍNDICE BST ===");
const bst = new NumericBST();
for (const student of estudantes) bst.insert(Number(student.matricula));
const duplicateAccepted = bst.insert(2026001);
console.log(`Matrículas em ordem: ${bst.inOrder().join(", ")}`);
console.log(`Altura: ${bst.height()}`);
console.log(`Contém 2026004? ${bst.contains(2026004)}`);
console.log(`Inserção duplicada aceita? ${duplicateAccepted}`);

console.log("\n=== CACHE ===");
const resultCache = new AcademicResultCache<ResultadoConsulta>();
let sourceQueries = 0;
const queryAcademicResult = (registration: string): ResultadoConsulta => {
  const cached = resultCache.get(registration);
  if (cached !== undefined) return cached;
  sourceQueries += 1;
  const result: ResultadoConsulta = { matricula: registration, media: 8.4 };
  resultCache.set(registration, result);
  return result;
};
const firstResult = queryAcademicResult("2026001");
console.log(`Primeira consulta: média ${firstResult.media.toFixed(1)}`);
const secondResult = queryAcademicResult("2026001");
console.log(`Segunda consulta: média ${secondResult.media.toFixed(1)}`);
console.log(`Consultas à fonte: ${sourceQueries}`);
console.log(`Métricas: ${JSON.stringify(resultCache.metrics())}`);
console.log(`Cache invalidado? ${resultCache.invalidate("2026001")}`);
console.log(`Cache possui 2026001? ${resultCache.has("2026001")}`);

console.log("\n=== GRAFO E BFS ===");
const campusGraph = new UndirectedGraph<string>();
for (const sector of sectors) campusGraph.addVertex(sector);
campusGraph.addEdge("PORTARIA", "PÁTIO");
campusGraph.addEdge("PÁTIO", "DIATINF");
campusGraph.addEdge("PÁTIO", "BIBLIOTECA");
campusGraph.addEdge("DIATINF", "LABORATÓRIOS");
campusGraph.addEdge("BIBLIOTECA", "AUDITÓRIO");
campusGraph.addEdge("AUDITÓRIO", "RESTAURANTE");
campusGraph.addEdge("RESTAURANTE", "PÁTIO");
const bfsOrder = campusGraph.breadthFirstTraversal("PORTARIA", new Queue<string>());
const route = campusGraph.shortestUnweightedPath("PORTARIA", "LABORATÓRIOS", new Queue<string>());
const missingRoute = campusGraph.shortestUnweightedPath("PORTARIA", "GINÁSIO", new Queue<string>());
console.log(`Ordem BFS: ${bfsOrder.join(" -> ")}`);
console.log(`Rota existente: ${route?.join(" -> ") ?? "não encontrada"}`);
console.log(`Rota inexistente: ${missingRoute?.join(" -> ") ?? "não encontrada"}`);
