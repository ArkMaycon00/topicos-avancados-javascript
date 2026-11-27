/** Nó de uma árvore binária de busca numérica. */
export class NumericBSTNode {
  left: NumericBSTNode | null = null;
  right: NumericBSTNode | null = null;

  constructor(public readonly value: number) {}
}
