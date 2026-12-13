/**
 * Contrato de persistência em memória por identificador.
 * `save` é um upsert: cria ou atualiza a chave. A rejeição de duplicidade
 * NÃO é responsabilidade do repositório, e sim do serviço (`register`).
 */
export interface Repository<K, V> {
  save(id: K, entity: V): void;
  findById(id: K): V | undefined;
  findAll(): V[];
  delete(id: K): boolean;
  exists(id: K): boolean;
  count(): number;
}
