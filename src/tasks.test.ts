import { expect, test } from "vitest";
import { countOpen } from "./tasks";
import type { Task } from "./types";
import { ApiError } from "./api";
const tasks: Task[] = [
  { id: 1, title: "Buy milk", done: false, project_id: null },
  { id: 2, title: "Learn React", done: true, project_id: null },
  { id: 3, title: "Read a book", done: false, project_id: null },
];

test("counts open tasks", () => {
  expect(countOpen(tasks)).toBe(2);
});


test("ApiError keeps the HTTP status", () => {
  const error = new ApiError(401, "Unauthorized");

  expect(error.status).toBe(401);
  expect(error.message).toBe("Unauthorized");
});