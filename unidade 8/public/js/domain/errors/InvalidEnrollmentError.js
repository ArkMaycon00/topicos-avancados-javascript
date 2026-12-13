import { DomainError } from "./DomainError.js";
/** Matrícula fora do formato (exatamente sete dígitos após trim()). */
export class InvalidEnrollmentError extends DomainError {
    received;
    constructor(received) {
        super(`Matrícula inválida: "${received}". Informe exatamente sete dígitos.`);
        this.received = received;
        this.name = "InvalidEnrollmentError";
    }
}
