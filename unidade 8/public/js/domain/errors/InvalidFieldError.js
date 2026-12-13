import { DomainError } from "./DomainError.js";
/** Campo obrigatório vazio ou malformado (nome, curso, setor, descrição, identificador). */
export class InvalidFieldError extends DomainError {
    field;
    constructor(field, reason = "não pode ficar vazio") {
        super(`Campo "${field}" inválido: ${reason}.`);
        this.field = field;
        this.name = "InvalidFieldError";
    }
}
