import { DomainError } from "../domain/errors/DomainError.js";
import { normalizeCourse, parseTicketId } from "../domain/validators/text.js";
import { createPortalServices } from "../services/createPortalServices.js";
import { UNEXPECTED_ERROR_MESSAGE, presentCount, presentDomainError, presentEnqueued, presentLookup, presentRegistered, presentRenamed, presentRoute, presentServed, presentUndo, } from "./presenters.js";
/**
 * POLÍTICA DE ERROS (controlador):
 *  - DomainError (esperado): exibido ao usuário como erro; NÃO é logado nem anuncia sucesso.
 *  - Qualquer outro erro (inesperado): mostra mensagem genérica de falha em #status-portal,
 *    registra com console.error e é RELANÇADO. Nunca vira resultado válido.
 */
function requireElement(id, type) {
    const element = document.getElementById(id);
    if (!(element instanceof type))
        throw new Error(`Elemento #${id} ausente ou de tipo inesperado.`);
    return element;
}
function readField(form, name) {
    const field = form.elements.namedItem(name);
    if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement)
        return field.value;
    throw new Error(`Campo "${name}" ausente no formulário #${form.id}.`);
}
function show(output, message, kind) {
    output.textContent = message;
    if (kind === "info")
        delete output.dataset["kind"];
    else
        output.dataset["kind"] = kind;
}
function cell(text) {
    const td = document.createElement("td");
    td.textContent = text;
    return td;
}
export function initPortal() {
    const services = createPortalServices();
    const status = requireElement("status-portal", HTMLParagraphElement);
    const studentRows = requireElement("lista-estudantes", HTMLTableSectionElement);
    const ticketList = requireElement("lista-chamados", HTMLUListElement);
    const registerForm = requireElement("form-cadastro", HTMLFormElement);
    const lookupForm = requireElement("form-consulta", HTMLFormElement);
    const lookupResult = requireElement("resultado-consulta", HTMLParagraphElement);
    const renameForm = requireElement("form-edicao-nome", HTMLFormElement);
    const undoButton = requireElement("botao-desfazer", HTMLButtonElement);
    const historyResult = requireElement("resultado-historico", HTMLParagraphElement);
    const ticketForm = requireElement("form-chamado", HTMLFormElement);
    const serveButton = requireElement("botao-atender", HTMLButtonElement);
    const ticketResult = requireElement("resultado-chamado", HTMLParagraphElement);
    const countForm = requireElement("form-contagem", HTMLFormElement);
    const countResult = requireElement("resultado-contagem", HTMLParagraphElement);
    const routeForm = requireElement("form-rota", HTMLFormElement);
    const routeResult = requireElement("resultado-rota", HTMLParagraphElement);
    function renderStudents() {
        studentRows.replaceChildren(...services.students.list().map((student) => {
            const row = document.createElement("tr");
            row.append(cell(student.enrollment), cell(student.name), cell(student.course));
            return row;
        }));
    }
    function renderTickets() {
        ticketList.replaceChildren(...services.tickets.listPending().map((ticket) => {
            const item = document.createElement("li");
            item.textContent = `${ticket.id} — ${ticket.description}`;
            return item;
        }));
    }
    /** Executa a ação; o texto retornado só é exibido como sucesso se nada lançou. */
    function run(output, action) {
        try {
            const { message, kind = "success" } = action();
            show(output, message, kind);
            return true;
        }
        catch (error) {
            if (error instanceof DomainError) {
                show(output, presentDomainError(error), "error");
                return false;
            }
            show(status, UNEXPECTED_ERROR_MESSAGE, "error");
            console.error("Falha inesperada no Portal Acadêmico:", error);
            throw error;
        }
    }
    registerForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const ok = run(status, () => {
            const student = services.students.register({
                enrollment: readField(registerForm, "enrollment"),
                name: readField(registerForm, "name"),
                course: readField(registerForm, "course"),
            });
            return { message: presentRegistered(student) };
        });
        if (ok) {
            registerForm.reset();
            renderStudents();
        }
        status.focus();
    });
    lookupForm.addEventListener("submit", (event) => {
        event.preventDefault();
        run(lookupResult, () => {
            const enrollment = readField(lookupForm, "enrollment");
            const student = services.students.findByEnrollment(enrollment);
            return { message: presentLookup(enrollment, student), kind: student ? "success" : "info" };
        });
    });
    renameForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const ok = run(historyResult, () => {
            const student = services.names.rename(readField(renameForm, "enrollment"), readField(renameForm, "name"));
            return { message: presentRenamed(student) };
        });
        if (ok)
            renderStudents();
    });
    undoButton.addEventListener("click", () => {
        const ok = run(historyResult, () => {
            const restored = services.names.undoLast();
            return { message: presentUndo(restored), kind: restored ? "success" : "info" };
        });
        if (ok)
            renderStudents();
    });
    ticketForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const ok = run(ticketResult, () => {
            const ticket = services.tickets.enqueue(parseTicketId(readField(ticketForm, "id")), readField(ticketForm, "description"));
            return { message: presentEnqueued(ticket, services.tickets.pendingCount()) };
        });
        if (ok) {
            ticketForm.reset();
            renderTickets();
        }
    });
    serveButton.addEventListener("click", () => {
        const ok = run(ticketResult, () => {
            const ticket = services.tickets.serveNext();
            return { message: presentServed(ticket), kind: ticket ? "success" : "info" };
        });
        if (ok)
            renderTickets();
    });
    countForm.addEventListener("submit", (event) => {
        event.preventDefault();
        run(countResult, () => {
            const course = readField(countForm, "course");
            const total = services.students.countByCourse(course);
            return { message: presentCount(normalizeCourse(course), total) };
        });
    });
    routeForm.addEventListener("submit", (event) => {
        event.preventDefault();
        run(routeResult, () => {
            const origin = readField(routeForm, "origin");
            const destination = readField(routeForm, "destination");
            const route = services.routes.findRoute(origin, destination);
            return { message: presentRoute(origin, destination, route), kind: route ? "success" : "info" };
        });
    });
    renderStudents();
    renderTickets();
}
initPortal();
