import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveShot } from "../../src/lib/shot-resolve.ts";

const img = (id: string) => ({ src: id, width: 1, height: 1, format: "png" });
const map = {
  "../assets/shots/en/recap.png": img("en-recap"),
  "../assets/shots/en/recap.dark.png": img("en-recap-dark"),
  "../assets/shots/uz/recap.png": img("uz-recap"),
  "../assets/shots/uz/tasks.png": img("uz-tasks"),
  "../assets/shots/uz/tasks.dark.png": img("uz-tasks-dark"),
  "../assets/shots/en/tasks.png": img("en-tasks"),
  "../assets/shots/en/tasks.dark.png": img("en-tasks-dark"),
  "../assets/shots/uz/only-uz.png": img("uz-only"),
};

test("locale used when present", () => {
  assert.equal(resolveShot(map, "recap", "uz")?.src, "uz-recap");
});
test("falls back to en", () => {
  assert.equal(resolveShot(map, "recap", "ar")?.src, "en-recap");
});
test("ar with neither returns undefined", () => {
  assert.equal(resolveShot(map, "room", "ar"), undefined);
});
test("ru never resolves to uz", () => {
  assert.equal(resolveShot(map, "only-uz", "ru"), undefined);
});
test("dark falls back to same-locale light, not en dark", () => {
  assert.equal(resolveShot(map, "recap", "uz", "dark")?.src, "uz-recap");
  assert.equal(resolveShot(map, "tasks", "uz", "dark")?.src, "uz-tasks-dark");
});
test("dark with no locale shot falls to en dark", () => {
  assert.equal(resolveShot(map, "recap", "ru", "dark")?.src, "en-recap-dark");
});
