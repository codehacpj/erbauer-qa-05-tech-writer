import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

test("all markdown relative links resolve", () => {
  const docsDir = path.resolve("docs");
  for (const file of fs.readdirSync(docsDir).filter((f) => f.endsWith(".md"))) {
    const content = fs.readFileSync(path.join(docsDir, file), "utf8");
    for (const m of content.matchAll(/\[[^\]]+\]\((\.\/[^)]+)\)/g)) {
      const target = path.resolve(docsDir, m[1]);
      assert.ok(fs.existsSync(target), `Broken link ${m[1]} in ${file}`);
    }
  }
});

test("Node quickstart sample executes cleanly", () => {
  const out = execFileSync("node", ["examples/quickstart.js"], { encoding: "utf8" });
  const parsed = JSON.parse(out);
  assert.equal(parsed.timeoutMs, 3000);
  assert.equal(parsed.maxRetries, 5);
});

test("Python quickstart sample executes cleanly", () => {
  const out = execFileSync("python3", ["examples/quickstart.py"], { encoding: "utf8" });
  const parsed = JSON.parse(out);
  assert.equal(parsed.timeout_ms, 3000);
  assert.equal(parsed.max_retries, 5);
});

test("API reference documents maxRetries and max_retries", () => {
  const content = fs.readFileSync(path.resolve("docs", "api-reference.md"), "utf8");
  assert.ok(content.includes("maxRetries"));
  assert.ok(content.includes("max_retries"));
});
