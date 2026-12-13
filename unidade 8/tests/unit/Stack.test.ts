import assert from "node:assert/strict";
import { test } from "node:test";
import { Stack } from "../../src/collections/Stack.js";

test("pilha nova está vazia", () => {
  const stack = new Stack<number>();
  assert.equal(stack.isEmpty(), true);
  assert.equal(stack.size(), 0);
});

test("pop segue LIFO", () => {
  const stack = new Stack<string>();
  stack.push("a");
  stack.push("b");
  stack.push("c");
  assert.deepEqual([stack.pop(), stack.pop(), stack.pop()], ["c", "b", "a"]);
  assert.equal(stack.isEmpty(), true);
});

test("peek devolve o topo sem remover", () => {
  const stack = new Stack<number>();
  stack.push(1);
  stack.push(2);
  assert.equal(stack.peek(), 2);
  assert.equal(stack.peek(), 2);
  assert.equal(stack.size(), 2);
});

test("pop e peek em pilha vazia retornam undefined", () => {
  const stack = new Stack<number>();
  assert.equal(stack.pop(), undefined);
  assert.equal(stack.peek(), undefined);
  assert.equal(stack.size(), 0);
});

test("pilha reaproveitada após esvaziar", () => {
  const stack = new Stack<number>();
  stack.push(1);
  stack.pop();
  stack.push(9);
  assert.equal(stack.pop(), 9);
});
