import { InvalidFieldError } from "../errors/InvalidFieldError.js";

/** trim().toUpperCase() SEM remover acentos ("pátio" => "PÁTIO"). Código vazio é inválido. */
export function normalizeSector(raw: string): string {
  const sector = typeof raw === "string" ? raw.trim().toUpperCase() : "";
  if (sector === "") throw new InvalidFieldError("setor");
  return sector;
}
