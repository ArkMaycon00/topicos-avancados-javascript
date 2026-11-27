import { NumericBSTNode } from "./NumericBSTNode.js";

/** BST numérica: valores menores à esquerda e maiores à direita. */
export class NumericBST {
  #root: NumericBSTNode | null = null;

  insert(value: number): boolean {
    if (!Number.isFinite(value)) throw new TypeError("A BST aceita apenas números finitos.");
    if (this.#root === null) {
      this.#root = new NumericBSTNode(value);
      return true;
    }
    let current: NumericBSTNode = this.#root;
    while (true) {
      if (value === current.value) return false;
      if (value < current.value) {
        if (current.left === null) {
          current.left = new NumericBSTNode(value);
          return true;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = new NumericBSTNode(value);
          return true;
        }
        current = current.right;
      }
    }
  }

  contains(value: number): boolean {
    let current = this.#root;
    while (current !== null) {
      if (value === current.value) return true;
      current = value < current.value ? current.left : current.right;
    }
    return false;
  }

  inOrder(): number[] {
    const values: number[] = [];
    const visit = (node: NumericBSTNode | null): void => {
      if (node === null) return;
      visit(node.left);
      values.push(node.value);
      visit(node.right);
    };
    visit(this.#root);
    return values;
  }

  /** Altura em arestas: árvore vazia = -1; folha = 0. */
  height(): number {
    const measure = (node: NumericBSTNode | null): number =>
      node === null ? -1 : 1 + Math.max(measure(node.left), measure(node.right));
    return measure(this.#root);
  }
}
