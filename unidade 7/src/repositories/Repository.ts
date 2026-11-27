/** Contrato genérico para persistência em memória por identificador. */
export interface Repository<K, V> {
  save(id: K, entity: V): void;
  findById(id: K): V | undefined;
  delete(id: K): boolean;
  exists(id: K): boolean;
  count(): number;
}
