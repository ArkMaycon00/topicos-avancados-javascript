import { Queue } from "../collections/Queue.js";
import { NumericBSTNode } from "./NumericBSTNode.js";

/**
 * BST numérica NÃO balanceada: menores à esquerda, maiores à direita.
 * Inserções em ordem crescente degeneram em lista (altura n - 1, buscas O(n)).
 * Percursos são iterativos para não estourar a pilha de chamadas nesse caso.
 *
 * LIMITAÇÃO DOCUMENTADA: no Portal, o valor indexado é Number(matrícula). A string é a
 * identidade oficial; a conversão numérica é só um índice experimental e perde zeros
 * à esquerda ("0000123" vira 123). Por isso inOrder() devolve números, não matrículas.
 */
export class NumericBST {
  #root: NumericBSTNode | null = null;
  #size = 0;

  /** Retorna true se inseriu; false se o valor já existia. */
  insert(value: number): boolean {
    if (!Number.isFinite(value)) {
      throw new TypeError("A BST aceita apenas números finitos.");
    }
    if (this.#root === null) {
      this.#root = new NumericBSTNode(value);
      this.#size = 1;
      return true;
    }
    let current: NumericBSTNode = this.#root;
    for (;;) {
      if (value === current.value) return false;
      if (value < current.value) {
        if (current.left === null) {
          current.left = new NumericBSTNode(value);
          this.#size += 1;
          return true;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = new NumericBSTNode(value);
          this.#size += 1;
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

  /** Valores em ordem crescente, sem duplicatas. */
  inOrder(): number[] {
    const values: number[] = [];
    const pending: NumericBSTNode[] = [];
    let current = this.#root;
    while (current !== null || pending.length > 0) {
      while (current !== null) {
        pending.push(current);
        current = current.left;
      }
      const node = pending.pop();
      if (node === undefined) break;
      values.push(node.value);
      current = node.right;
    }
    return values;
  }

  /** Altura em arestas: árvore vazia = -1; folha = 0. */
  height(): number {
    if (this.#root === null) return -1;
    const level = new Queue<NumericBSTNode>();
    level.enqueue(this.#root);
    let height = -1;
    while (!level.isEmpty()) {
      height += 1;
      for (let remaining = level.size(); remaining > 0; remaining -= 1) {
        const node = level.dequeue();
        if (node === undefined) continue;
        if (node.left !== null) level.enqueue(node.left);
        if (node.right !== null) level.enqueue(node.right);
      }
    }
    return height;
  }

  size(): number {
    return this.#size;
  }
}
