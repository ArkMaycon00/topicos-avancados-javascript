import test from "node:test";
import assert from "node:assert/strict";
import { Queue } from "../src/collections/Queue.js";

test("queue follows FIFO and handles empty state", () => {
  const queue = new Queue<string>();
  assert.equal(queue.dequeue(), null);
  queue.enqueue("A"); queue.enqueue("B"); queue.enqueue("C");
  assert.equal(queue.size(), 3);
  assert.equal(queue.dequeue(), "A");
  assert.equal(queue.dequeue(), "B");
  assert.equal(queue.dequeue(), "C");
  assert.equal(queue.isEmpty(), true);
});
