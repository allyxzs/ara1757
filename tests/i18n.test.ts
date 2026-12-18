import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { paginaHTML } from "../src/pagina.ts";

test("trilingual UI: same keys in en/pt/es, selector and localStorage", () => {
  const start = paginaHTML.indexOf("const I18N = ") + "const I18N = ".length;
  const end = paginaHTML.indexOf(";\n", start);
  const i18n = JSON.parse(paginaHTML.slice(start, end)) as Record<string, Record<string, string>>;
  const en = Object.keys(i18n.en).sort();
  assert.ok(en.length >= 30);
  assert.deepEqual(Object.keys(i18n.pt).sort(), en);
  assert.deepEqual(Object.keys(i18n.es).sort(), en);
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "#f87171"]) {
    assert.ok(paginaHTML.includes(needle), `page missing ${needle}`);
  }
});

test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(f, "utf-8");
    assert.ok(text.includes("README.pt-BR.md") && text.includes("README.es.md"), f);
  }
});
