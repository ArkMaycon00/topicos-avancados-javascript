/** Estudante imutável: alterações geram um novo objeto. `course` fica normalizado (maiúsculas). */
export interface Estudante {
  readonly enrollment: string;
  readonly name: string;
  readonly course: string;
}

export interface NovoEstudante {
  readonly enrollment: string;
  readonly name: string;
  readonly course: string;
}
