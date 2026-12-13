/** Entrada da pilha de histórico: guarda o nome ANTERIOR para permitir desfazer. */
export interface NameChange {
  readonly enrollment: string;
  readonly previousName: string;
}
