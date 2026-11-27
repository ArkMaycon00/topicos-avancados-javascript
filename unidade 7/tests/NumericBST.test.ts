import test from "node:test";
import assert from "node:assert/strict";
import { NumericBST } from "../src/trees/NumericBST.js";

test("BST orders values, calculates height and rejects duplicates", () => {
  const tree = new NumericBST();
  [2026003, 2026001, 2026005, 2026002, 2026004].forEach((value) => assert.equal(tree.insert(value), true));
  assert.deepEqual(tree.inOrder(), [2026001, 2026002, 2026003, 2026004, 2026005]);
  assert.equal(tree.height(), 2);
  assert.equal(tree.contains(2026004), true);
  assert.equal(tree.insert(2026001), false);
});
