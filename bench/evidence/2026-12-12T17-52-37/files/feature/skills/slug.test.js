import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify } from "./slug.js";

test("lowercases and joins words with dashes", () => {
  assert.equal(slugify("Hello World"), "hello-world");
});

test("collapses runs of other characters into one dash", () => {
  assert.equal(slugify("a__b--c  !! d"), "a-b-c-d");
});

test("keeps digits", () => {
  assert.equal(slugify("Top 10 Tips 2026"), "top-10-tips-2026");
});

test("trims dashes at the start and end", () => {
  assert.equal(slugify("  --Hello, World!--  "), "hello-world");
  assert.equal(slugify("!!!"), "");
});

test("strips accents from Latin letters", () => {
  assert.equal(slugify("Crème Brûlée"), "creme-brulee");
  assert.equal(slugify("ÀÉÎÕÜ ñ"), "aeiou-n");
});

test("strips decomposed accents too", () => {
  assert.equal(slugify("Muñoz"), "munoz");
});

test("keeps non-Latin letters", () => {
  assert.equal(slugify("한글 테스트"), "한글-테스트");
});

test("drops emoji", () => {
  assert.equal(slugify("Ana 🌻 rocks"), "ana-rocks");
});

test("empty or missing input returns an empty string", () => {
  assert.equal(slugify(""), "");
  assert.equal(slugify(), "");
  assert.equal(slugify(null), "");
});
