import { DomainError } from "./DomainError.js";

/** Tentativa de cadastrar matrícula existente. `enrollment` é a matrícula já normalizada. */
export class DuplicateEnrollmentError extends DomainError {
  constructor(public readonly enrollment: string) {
    super(`A matrícula ${enrollment} já está cadastrada.`);
    this.name = "DuplicateEnrollmentError";
  }
}
