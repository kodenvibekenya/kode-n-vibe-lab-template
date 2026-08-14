import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const candidateRoot = resolve(projectRoot, process.env.CANDIDATE_DIR || ".");
const read = (path) => readFileSync(join(candidateRoot, path), "utf8");

const html = read("index.html");
const css = read("styles.css");
const htmlWithoutComments = html.replace(/<!--[\s\S]*?-->/g, "");
const cssWithoutComments = css.replace(/\/\*[\s\S]*?\*\//g, "");

const openTags = (name, source = htmlWithoutComments) =>
  [...source.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map((match) => match[0]);

const blocks = (name, source = htmlWithoutComments) =>
  [...source.matchAll(new RegExp(`<${name}\\b[^>]*>([\\s\\S]*?)<\\/${name}>`, "gi"))];

const attr = (markup, name) => {
  const match = markup.match(new RegExp(
    `\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    "i",
  ));
  return match ? (match[1] ?? match[2] ?? match[3]) : null;
};

const text = (markup) => markup.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const placeholderPattern = /\b(?:todo|replace this|your name)\b/i;

test("keeps the document metadata, stylesheet, and semantic page landmarks", () => {
  assert.match(htmlWithoutComments, /^\s*<!doctype html>/i);
  assert.equal(attr(openTags("html")[0] ?? "", "lang"), "en");
  assert.ok(
    openTags("meta").some((tag) => (attr(tag, "charset") ?? "").toLowerCase() === "utf-8"),
    "keep the UTF-8 charset metadata",
  );
  assert.ok(
    openTags("meta").some((tag) => (attr(tag, "name") ?? "").toLowerCase() === "viewport"),
    "keep the mobile viewport metadata",
  );
  assert.ok(
    openTags("link").some((tag) => attr(tag, "rel") === "stylesheet" && attr(tag, "href") === "styles.css"),
    "keep styles.css linked from index.html",
  );
  assert.equal(openTags("main").length, 1, "use one main landmark");
  assert.equal(openTags("article").length, 1, "keep the learning card as one article");
});

test("replaces the page title, heading, and introduction with learner content", () => {
  const title = text(blocks("title")[0]?.[1] ?? "");
  const headings = blocks("h1");
  const introduction = blocks("p").find((block) => /\bdata-introduction\b/i.test(block[0]));
  const heading = text(headings[0]?.[1] ?? "");
  const intro = text(introduction?.[1] ?? "");

  assert.equal(headings.length, 1, "keep exactly one h1");
  assert.ok(title.length >= 12, "write a descriptive browser title of at least 12 characters");
  assert.ok(heading.length >= 12, "write a heading with your name and the lab purpose");
  assert.ok(intro.length >= 40, "write one complete introduction of at least 40 characters");
  assert.doesNotMatch([title, heading, intro].join(" "), placeholderPattern, "replace every title, heading, and introduction placeholder");
});

test("turns all three list items into meaningful learning goals", () => {
  const goalsList = blocks("ul").find((block) => /\bclass=["'][^"']*\bgoals\b/i.test(block[0]));
  assert.ok(goalsList, "keep the unordered list with class=\"goals\"");
  const goals = blocks("li", goalsList?.[1] ?? "").map((block) => text(block[1]));

  assert.equal(goals.length, 3, "write exactly three learning goals");
  for (const goal of goals) {
    assert.ok(goal.length >= 15, "each goal should explain a real action in at least 15 characters");
    assert.doesNotMatch(goal, placeholderPattern, "replace every goal placeholder");
  }
});

test("completes the reusable, readable, keyboard-visible, responsive CSS", () => {
  assert.match(
    cssWithoutComments,
    /:root\s*{[\s\S]*?--accent\s*:\s*#6d28d9\s*;/i,
    "add --accent: #6d28d9 inside :root",
  );
  assert.match(
    cssWithoutComments,
    /\.learning-card\s*{[\s\S]*?max-width\s*:\s*42rem\s*;/i,
    "add max-width: 42rem to .learning-card",
  );
  assert.match(
    cssWithoutComments,
    /a:focus-visible\s*{[\s\S]*?outline\s*:\s*3px\s+solid\s+var\(\s*--accent\s*\)\s*;[\s\S]*?outline-offset\s*:\s*4px\s*;/i,
    "add the visible keyboard focus rule from README.md",
  );
  assert.match(cssWithoutComments, /@media\s*\(\s*min-width\s*:\s*40rem\s*\)/i, "keep the 40rem responsive breakpoint");
  assert.match(
    cssWithoutComments,
    /\.goals\s*{[\s\S]*?grid-template-columns\s*:\s*repeat\(\s*3\s*,\s*1fr\s*\)\s*;/i,
    "make the goals three equal columns at the wider breakpoint",
  );
});

