import { DomainError } from "../domain/errors/DomainError.js";
import { DuplicateEnrollmentError } from "../domain/errors/DuplicateEnrollmentError.js";
import { SectorNotFoundError } from "../domain/errors/SectorNotFoundError.js";
import type { Chamado } from "../domain/models/Chamado.js";
import type { Estudante } from "../domain/models/Estudante.js";
import { normalizeSector } from "../domain/validators/sector.js";

/** Funções puras: transformam resultados em texto. Testáveis sem DOM. */

export function presentRegistered(student: Estudante): string {
  return `Estudante ${student.name} (${student.enrollment}) cadastrado no curso ${student.course}.`;
}

export function presentLookup(enrollment: string, student: Estudante | undefined): string {
  return student === undefined
    ? `Nenhum estudante encontrado para a matrícula ${enrollment.trim()}.`
    : `${student.enrollment}: ${student.name} — ${student.course}.`;
}

export function presentRenamed(student: Estudante): string {
  return `Nome da matrícula ${student.enrollment} agora é ${student.name}.`;
}

export function presentUndo(student: Estudante | undefined): string {
  return student === undefined
    ? "Não há alterações de nome para desfazer."
    : `Alteração desfeita: o nome da matrícula ${student.enrollment} voltou a ser ${student.name}.`;
}

export function presentEnqueued(ticket: Chamado, pending: number): string {
  return `Chamado ${ticket.id} adicionado à fila (${pending} aguardando).`;
}

export function presentServed(ticket: Chamado | undefined): string {
  return ticket === undefined
    ? "Não há chamados aguardando atendimento."
    : `Atendendo o chamado ${ticket.id}: ${ticket.description}.`;
}

export function presentCount(course: string, total: number): string {
  return `Total de estudantes em ${course}: ${total}.`;
}

export function presentRoute(origin: string, destination: string, route: string[] | null): string {
  const from = normalizeSector(origin);
  const to = normalizeSector(destination);
  if (route === null) return `Não há rota entre ${from} e ${to}: os setores existem, mas não estão conectados.`;
  const edges = route.length - 1;
  return `Rota mínima (${edges} ${edges === 1 ? "aresta" : "arestas"}): ${route.join(" → ")}.`;
}

/** Mensagem de erro ESPERADO (de domínio). */
export function presentDomainError(error: DomainError): string {
  if (error instanceof DuplicateEnrollmentError) {
    return `${error.message} O cadastro original foi mantido.`;
  }
  if (error instanceof SectorNotFoundError) {
    return `${error.message} Escolha um setor existente da lista.`;
  }
  return error.message;
}

export const UNEXPECTED_ERROR_MESSAGE =
  "Ocorreu uma falha inesperada. A operação não foi concluída; consulte o console do navegador.";
