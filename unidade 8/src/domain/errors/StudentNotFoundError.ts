import { DomainError } from "./DomainError.js";

/** Operação de alteração sobre matrícula que não existe no repositório. */
export class StudentNotFoundError extends DomainError {
  constructor(public readonly enrollment: string) {
    super(`Nenhum estudante cadastrado com a matrícula ${enrollment}.`);
    this.name = "StudentNotFoundError";
  }
}
