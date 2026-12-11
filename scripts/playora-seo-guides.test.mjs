import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

function parseObject(file, variableName) {
  const source = readFileSync(new URL(file, import.meta.url), "utf8");
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  for (const statement of ast.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (
        ts.isIdentifier(declaration.name) &&
        declaration.name.text === variableName &&
        declaration.initializer &&
        ts.isObjectLiteralExpression(declaration.initializer)
      ) {
        return declaration.initializer;
      }
    }
  }
  throw new Error(`Could not find ${variableName} in ${file}.`);
}

function property(object, name) {
  return object.properties.find((entry) => {
    if (!ts.isPropertyAssignment(entry)) return false;
    return (
      (ts.isIdentifier(entry.name) && entry.name.text === name) ||
      (ts.isStringLiteral(entry.name) && entry.name.text === name)
    );
  })?.initializer;
}

function objectEntries(node) {
  return node && ts.isObjectLiteralExpression(node)
    ? node.properties.filter(ts.isPropertyAssignment)
    : [];
}

function arrayObjects(node) {
  return node && ts.isArrayLiteralExpression(node)
    ? node.elements.filter(ts.isObjectLiteralExpression)
    : [];
}

function textValues(node) {
  if (!node) return [];
  const values = [];
  function visit(current) {
    if (ts.isStringLiteral(current) || ts.isNoSubstitutionTemplateLiteral(current)) {
      values.push(current.text);
    } else {
      ts.forEachChild(current, visit);
    }
  }
  visit(node);
  return values;
}

function wordCount(value) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function articleWordCount(page) {
  let total = textValues(property(page, "intro")).reduce((sum, text) => sum + wordCount(text), 0);
  for (const section of arrayObjects(property(page, "sections"))) {
    total += textValues(property(section, "heading"))
      .concat(textValues(property(section, "paragraphs")))
      .reduce((sum, text) => sum + wordCount(text), 0);
  }
  for (const faq of arrayObjects(property(page, "faqs"))) {
    total += textValues(property(faq, "question"))
      .concat(textValues(property(faq, "answer")))
      .reduce((sum, text) => sum + wordCount(text), 0);
  }
  return total;
}

function entryName(entry) {
  if (ts.isIdentifier(entry.name)) return entry.name.text;
  if (ts.isStringLiteral(entry.name)) return entry.name.text;
  throw new Error("Unexpected guide key.");
}

test("all game guides render between 600 and 1,000 words", () => {
  const gamePages = parseObject("../src/playora/seo-pages.tsx", "gamePages");
  const pages = parseObject("../src/playora/seo-pages.tsx", "pages");
  const enrichment = parseObject("../src/playora/game-guide-enrichment.ts", "gameGuideEnrichment");
  const extraById = new Map(
    objectEntries(enrichment).map((entry) => [entryName(entry), entry.initializer]),
  );
  const guides = objectEntries(gamePages).map((entry) => [entryName(entry), entry.initializer]);
  for (const id of ["chess", "tic-tac-toe", "snakes-and-ladders"]) {
    const page = property(pages, id);
    assert.ok(page, `Missing legacy game guide: ${id}`);
    guides.push([id, page]);
  }

  assert.equal(guides.length, 22);
  for (const [id, page] of guides) {
    const wordCountWithEnrichment =
      articleWordCount(page) + articleWordCount(extraById.get(id));
    assert.ok(
      wordCountWithEnrichment >= 600 && wordCountWithEnrichment <= 1000,
      `${id} has ${wordCountWithEnrichment} rendered guide words`,
    );
  }
});
