import { describe, expect, it } from "vitest";

import { readFile } from "../../utils/input.js";
import { part1, part2 } from "./index.js";

const example = readFile("example.txt", import.meta.url);

describe("Day 01", () => {
    it("solves part 1", () => {
        expect(part1(example)).toBe(186276);
    });

    it("solves part 2", () => {
        expect(part2(example)).toBe(193050);
    });
});