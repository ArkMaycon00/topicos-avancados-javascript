import { DomainError } from "./DomainError.js";

/** Matrícula fora do formato (exatamente sete dígitos após trim()). */
export class InvalidEnrollmentError extends DomainError {
  constructor(public readonly received: string) {
    super(`Matrícula inválida: "${received}". Informe exatamente sete dígitos.`);
    this.name = "InvalidEnrollmentError";
  }
}
