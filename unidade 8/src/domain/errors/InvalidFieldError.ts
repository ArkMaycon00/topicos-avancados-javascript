import { DomainError } from "./DomainError.js";

/** Campo obrigatório vazio ou malformado (nome, curso, setor, descrição, identificador). */
export class InvalidFieldError extends DomainError {
  constructor(
    public readonly field: string,
    reason = "não pode ficar vazio",
  ) {
    super(`Campo "${field}" inválido: ${reason}.`);
    this.name = "InvalidFieldError";
  }
}
