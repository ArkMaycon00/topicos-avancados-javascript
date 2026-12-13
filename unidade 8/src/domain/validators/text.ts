import { InvalidFieldError } from "../errors/InvalidFieldError.js";

/** trim() e não vazio. `field` identifica o campo na mensagem de erro. */
export function requireText(raw: string, field: string): string {
  const text = typeof raw === "string" ? raw.trim() : "";
  if (text === "") throw new InvalidFieldError(field);
  return text;
}

/** Chave canônica do curso: trim().toUpperCase(). */
export function normalizeCourse(raw: string): string {
  return requireText(raw, "curso").toUpperCase();
}

/** Identificador de chamado digitado: somente dígitos, inteiro positivo seguro. */
export function parseTicketId(raw: string): number {
  const text = requireText(raw, "identificador do chamado");
  if (!/^\d+$/.test(text)) {
    throw new InvalidFieldError("identificador do chamado", "use apenas dígitos");
  }
  const id = Number(text);
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new InvalidFieldError("identificador do chamado", "deve ser um inteiro positivo");
  }
  return id;
}
