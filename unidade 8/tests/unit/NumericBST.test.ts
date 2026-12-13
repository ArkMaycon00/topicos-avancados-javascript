import assert from "node:assert/strict";
import { test } from "node:test";
import { NumericBST } from "../../src/trees/NumericBST.js";

test("árvore vazia: altura -1, inOrder vazio", () => {
  const bst = new NumericBST();
  assert.equal(bst.height(), -1);
  assert.deepEqual(bst.inOrder(), []);
  assert.equal(bst.size(), 0);
});

test("uma folha tem altura 0", () => {
  const bst = new NumericBST();
  assert.equal(bst.insert(10), true);
  assert.equal(bst.height(), 0);
});

test("inOrder devolve valores ordenados", () => {
  const bst = new NumericBST();
  [5, 2, 8, 1, 9, 3].forEach((n) => bst.insert(n));
  assert.deepEqual(bst.inOrder(), [1, 2, 3, 5, 8, 9]);
  assert.equal(bst.height(), 2);
});

test("duplicata retorna false e não altera a árvore", () => {
  const bst = new NumericBST();
  bst.insert(7);
  assert.equal(bst.insert(7), false);
  assert.deepEqual(bst.inOrder(), [7]);
  assert.equal(bst.size(), 1);
});

test("contains encontra presentes e rejeita ausentes", () => {
  const bst = new NumericBST();
  [4, 2, 6].forEach((n) => bst.insert(n));
  assert.equal(bst.contains(6), true);
  assert.equal(bst.contains(5), false);
});

test("não balanceada: inserção crescente degenera (altura n - 1) sem estourar a pilha", () => {
  const bst = new NumericBST();
  for (let i = 1; i <= 5000; i += 1) bst.insert(i);
  assert.equal(bst.height(), 4999);
  assert.equal(bst.inOrder().length, 5000);
});

test("rejeita valores não finitos", () => {
  assert.throws(() => new NumericBST().insert(Number.NaN), TypeError);
});

test("limitação documentada: a conversão numérica perde zeros à esquerda", () => {
  const bst = new NumericBST();
  bst.insert(Number("0000123"));
  assert.deepEqual(bst.inOrder(), [123]);
});
