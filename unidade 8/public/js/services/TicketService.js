import { Queue } from "../collections/Queue.js";
import { InvalidFieldError } from "../domain/errors/InvalidFieldError.js";
import { requireText } from "../domain/validators/text.js";
/** Fila de chamados FIFO. Fila vazia: serveNext() retorna undefined. */
export class TicketService {
    #queue;
    constructor(queue = new Queue()) {
        this.#queue = queue;
    }
    enqueue(id, rawDescription) {
        if (!Number.isSafeInteger(id) || id <= 0) {
            throw new InvalidFieldError("identificador do chamado", "deve ser um inteiro positivo");
        }
        const ticket = { id, description: requireText(rawDescription, "descrição") };
        this.#queue.enqueue(ticket);
        return ticket;
    }
    serveNext() {
        return this.#queue.dequeue();
    }
    listPending() {
        return this.#queue.toArray();
    }
    pendingCount() {
        return this.#queue.size();
    }
}
