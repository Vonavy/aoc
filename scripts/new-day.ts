
import { mkdirSync, writeFileSync, existsSync } from "node:fs";

const now = new Date();

const year = Number(process.argv[2] ?? now.getFullYear());
const day = Number(process.argv[3] ?? now.getDate());

if (!Number.isInteger(year) || !Number.isInteger(day) || day < 1 || day > 25)
    throw new Error("Usage: npm run new-day -- [YEAR] [DAY]");

const folder = `src/${year}/day${String(day).padStart(2, "0")}`;

mkdirSync(folder, { recursive: true });

/**
 * Creates a file in the current day's folder if it doesn't already exist.
 *
 * Existing files are preserved to prevent accidentally overwriting
 * puzzle inputs, solutions, or tests.
 *
 * @param filename - Name of the file to create.
 * @param content - Initial contents of the file.
 */
function createFile(filename: string, content: string): void {
    const path = `${folder}/${filename}`;

    if (existsSync(path)) {
        console.log(`Skipped existing ${path}`);
        return;
    }

    writeFileSync(path, content);

    console.log(`Created ${path}`);
}

// Example input
createFile("example.txt", "");

// Personal puzzle input
createFile("input.txt", "");

// Puzzle solution
createFile(
    "index.ts",
    `import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));

const input = readFileSync(join(dir, "input.txt"), "utf8").trimEnd();

/**
 * Solves part 1 of the puzzle.
 *
 * @param input - Raw puzzle input.
 * @returns The solution to part 1.
 */
export function part1(input: string): number {
    return 0;
}

/**
 * Solves part 2 of the puzzle.
 *
 * @param input - Raw puzzle input.
 * @returns The solution to part 2.
 */
export function part2(input: string): number {
    return 0;
}

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));`
);

// Vitest tests
createFile(
    "index.test.ts",
    `import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { part1, part2 } from "./index.js";

const dir = dirname(fileURLToPath(import.meta.url));

const example = readFileSync(join(dir, "example.txt"), "utf8").trimEnd();

describe("Day ${String(day).padStart(2, "0")}", () => {
    it("solves part 1", () => {
        expect(part1(example)).toBe(1);
    });

    it("solves part 2", () => {
        expect(part2(example)).toBe(1);
    });
});`
);

console.log(`\\nReady to solve ${year}, day ${day}!`);