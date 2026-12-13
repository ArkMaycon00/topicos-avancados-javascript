import { Queue } from "../collections/Queue.js";
import { InvalidFieldError } from "../domain/errors/InvalidFieldError.js";
import type { Chamado } from "../domain/models/Chamado.js";
import { requireText } from "../domain/validators/text.js";

/** Fila de chamados FIFO. Fila vazia: serveNext() retorna undefined. */
export class TicketService {
  readonly #queue: Queue<Chamado>;

  constructor(queue: Queue<Chamado> = new Queue<Chamado>()) {
    this.#queue = queue;
  }

  enqueue(id: number, rawDescription: string): Chamado {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new InvalidFieldError("identificador do chamado", "deve ser um inteiro positivo");
    }
    const ticket: Chamado = { id, description: requireText(rawDescription, "descrição") };
    this.#queue.enqueue(ticket);
    return ticket;
  }

  serveNext(): Chamado | undefined {
    return this.#queue.dequeue();
  }

  listPending(): Chamado[] {
    return this.#queue.toArray();
  }

  pendingCount(): number {
    return this.#queue.size();
  }
}
