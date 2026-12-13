import { DomainError } from "./DomainError.js";
/** Operação de alteração sobre matrícula que não existe no repositório. */
export class StudentNotFoundError extends DomainError {
    enrollment;
    constructor(enrollment) {
        super(`Nenhum estudante cadastrado com a matrícula ${enrollment}.`);
        this.enrollment = enrollment;
        this.name = "StudentNotFoundError";
    }
}
