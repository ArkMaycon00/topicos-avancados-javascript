import { DomainError } from "./DomainError.js";
/** Tentativa de cadastrar matrícula existente. `enrollment` é a matrícula já normalizada. */
export class DuplicateEnrollmentError extends DomainError {
    enrollment;
    constructor(enrollment) {
        super(`A matrícula ${enrollment} já está cadastrada.`);
        this.enrollment = enrollment;
        this.name = "DuplicateEnrollmentError";
    }
}
