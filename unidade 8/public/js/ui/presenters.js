import { DuplicateEnrollmentError } from "../domain/errors/DuplicateEnrollmentError.js";
import { SectorNotFoundError } from "../domain/errors/SectorNotFoundError.js";
import { normalizeSector } from "../domain/validators/sector.js";
/** Funções puras: transformam resultados em texto. Testáveis sem DOM. */
export function presentRegistered(student) {
    return `Estudante ${student.name} (${student.enrollment}) cadastrado no curso ${student.course}.`;
}
export function presentLookup(enrollment, student) {
    return student === undefined
        ? `Nenhum estudante encontrado para a matrícula ${enrollment.trim()}.`
        : `${student.enrollment}: ${student.name} — ${student.course}.`;
}
export function presentRenamed(student) {
    return `Nome da matrícula ${student.enrollment} agora é ${student.name}.`;
}
export function presentUndo(student) {
    return student === undefined
        ? "Não há alterações de nome para desfazer."
        : `Alteração desfeita: o nome da matrícula ${student.enrollment} voltou a ser ${student.name}.`;
}
export function presentEnqueued(ticket, pending) {
    return `Chamado ${ticket.id} adicionado à fila (${pending} aguardando).`;
}
export function presentServed(ticket) {
    return ticket === undefined
        ? "Não há chamados aguardando atendimento."
        : `Atendendo o chamado ${ticket.id}: ${ticket.description}.`;
}
export function presentCount(course, total) {
    return `Total de estudantes em ${course}: ${total}.`;
}
export function presentRoute(origin, destination, route) {
    const from = normalizeSector(origin);
    const to = normalizeSector(destination);
    if (route === null)
        return `Não há rota entre ${from} e ${to}: os setores existem, mas não estão conectados.`;
    const edges = route.length - 1;
    return `Rota mínima (${edges} ${edges === 1 ? "aresta" : "arestas"}): ${route.join(" → ")}.`;
}
/** Mensagem de erro ESPERADO (de domínio). */
export function presentDomainError(error) {
    if (error instanceof DuplicateEnrollmentError) {
        return `${error.message} O cadastro original foi mantido.`;
    }
    if (error instanceof SectorNotFoundError) {
        return `${error.message} Escolha um setor existente da lista.`;
    }
    return error.message;
}
export const UNEXPECTED_ERROR_MESSAGE = "Ocorreu uma falha inesperada. A operação não foi concluída; consulte o console do navegador.";
