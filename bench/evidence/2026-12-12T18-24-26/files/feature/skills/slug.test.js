import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify } from "./slug.js";

test("lowercases and keeps letters and digits", () => {
  assert.equal(slugify("Hello World 2024"), "hello-world-2024");
});

test("collapses runs of other characters into one dash", () => {
  assert.equal(slugify("a  --__!!  b"), "a-b");
});

test("trims dashes at the start and the end", () => {
  assert.equal(slugify("  --Hello!-- "), "hello");
  assert.equal(slugify("!!!"), "");
});

test("strips accents from Latin letters", () => {
  assert.equal(slugify("Crème Brûlée"), "creme-brulee");
  assert.equal(slugify("Crème"), "creme"); // already decomposed
  assert.equal(slugify("ÀÉÎÕÜ Ñ"), "aeiou-n");
});

test("keeps letters from other scripts intact", () => {
  assert.equal(slugify("안녕 세계"), "안녕-세계");
  assert.equal(slugify("Привет мир"), "привет-мир");
});

test("empty or missing input returns an empty string", () => {
  assert.equal(slugify(""), "");
  assert.equal(slugify(), "");
  assert.equal(slugify(null), "");
});
