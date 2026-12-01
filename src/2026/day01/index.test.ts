import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { part1, part2 } from "./index.js";

const dir = dirname(fileURLToPath(import.meta.url));

const example = readFileSync(join(dir, "example.txt"), "utf8").trimEnd();

describe("Day 01", () => {
    it("solves part 1", () => {
        expect(part1(example)).toBe(186276);
    });

    it("solves part 2", () => {
        expect(part2(example)).toBe(193050);
    });
});