import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify } from "./slug.js";

test("lowercases and joins words with a dash", () => {
  assert.equal(slugify("Hello World"), "hello-world");
});

test("keeps letters and digits", () => {
  assert.equal(slugify("abc123"), "abc123");
  assert.equal(slugify("Top 10 Tips"), "top-10-tips");
});

test("collapses any run of other characters into one dash", () => {
  assert.equal(slugify("a  --  b!!!c"), "a-b-c");
  assert.equal(slugify("a_b.c/d"), "a-b-c-d");
});

test("trims dashes at the start and the end", () => {
  assert.equal(slugify("  --Hello--  "), "hello");
  assert.equal(slugify("!!!"), "");
});

test("strips accents from Latin letters", () => {
  assert.equal(slugify("Crème"), "creme");
  assert.equal(slugify("Crème"), "creme");
  assert.equal(slugify("Ünïcödé Ñandú"), "unicode-nandu");
  assert.equal(slugify("İstanbul"), "istanbul");
});

test("empty or missing input returns an empty string", () => {
  assert.equal(slugify(""), "");
  assert.equal(slugify(), "");
  assert.equal(slugify(null), "");
});
