import { StudentNotFoundError } from "../domain/errors/StudentNotFoundError.js";
import type { Estudante } from "../domain/models/Estudante.js";
import type { NameChange } from "../domain/models/NameChange.js";
import { normalizeEnrollment } from "../domain/validators/enrollment.js";
import { requireText } from "../domain/validators/text.js";
import type { Stack } from "../collections/Stack.js";
import type { Repository } from "../repositories/Repository.js";

export interface NameHistoryDependencies {
  readonly repository: Repository<string, Estudante>;
  readonly history: Stack<NameChange>;
}

/** Alteração de nome com pilha de desfazer (LIFO). */
export class NameHistoryService {
  readonly #deps: NameHistoryDependencies;

  constructor(deps: NameHistoryDependencies) {
    this.#deps = deps;
  }

  /**
   * Altera o nome e empilha o nome anterior. Se o nome novo for igual ao atual, nada
   * muda e nada é empilhado (evita entradas de desfazer sem efeito).
   */
  rename(rawEnrollment: string, rawName: string): Estudante {
    const enrollment = normalizeEnrollment(rawEnrollment);
    const name = requireText(rawName, "nome");
    const current = this.#deps.repository.findById(enrollment);
    if (current === undefined) throw new StudentNotFoundError(enrollment);
    if (current.name === name) return current;

    const updated: Estudante = { ...current, name };
    this.#deps.history.push({ enrollment, previousName: current.name });
    this.#deps.repository.save(enrollment, updated);
    return updated;
  }

  /** Desfaz a última alteração SEM criar nova entrada. Sem histórico: undefined. */
  undoLast(): Estudante | undefined {
    const change = this.#deps.history.peek();
    if (change === undefined) return undefined;

    const current = this.#deps.repository.findById(change.enrollment);
    if (current === undefined) throw new StudentNotFoundError(change.enrollment);

    this.#deps.history.pop();
    const restored: Estudante = { ...current, name: change.previousName };
    this.#deps.repository.save(change.enrollment, restored);
    return restored;
  }

  historySize(): number {
    return this.#deps.history.size();
  }
}
