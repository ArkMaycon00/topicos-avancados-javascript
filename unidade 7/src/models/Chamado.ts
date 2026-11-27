export type StatusChamado = "ABERTO" | "EM_ATENDIMENTO" | "CONCLUIDO";

export interface Chamado {
  id: number;
  descricao: string;
  status: StatusChamado;
}
