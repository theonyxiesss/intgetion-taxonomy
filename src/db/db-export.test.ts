import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";

const root = resolve(__dirname, "../..");
const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));

describe("./db package export", () => {
  it("exports the skills tables and not the local enum", async () => {
    const target = pkg.exports["./db"];
    expect(typeof target).toBe("string");
    const mod = await import(pathToFileURL(resolve(root, target)).href);
    expect(mod.skills).toBeDefined();
    expect(mod.skillsAliases).toBeDefined();
    expect(mod.skillSuggestions).toBeDefined();
    expect("moderationStatus" in mod).toBe(false);
  });
});
