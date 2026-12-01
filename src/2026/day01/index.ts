import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { numbers } from "../../utils/input.js";

const dir = dirname(fileURLToPath(import.meta.url));

const input = readFileSync(join(dir, "input.txt"), "utf8").trimEnd();

/**
 * Solves part 1 of the puzzle.
 *
 * @param input - Raw puzzle input.
 * @returns The solution to part 1.
 */
export function part1(input: string): number {
    const nums: number[] = numbers(input);

    const united: Map<number, number> = new Map();

    for (let num of nums)
        united.has(num) ? united.set(num, united.get(num)! + 1) : united.set(num, 1);

    const sorted = united.entries().toArray().toSorted((entry1, entry2) => entry2[1] - entry1[1]);

    let mostCommonMultiplied: number = 1;

    for (let item of sorted.splice(0, 3))
        mostCommonMultiplied *= item[0];

    console.log(mostCommonMultiplied);

    return mostCommonMultiplied;
}

/**
 * Solves part 2 of the puzzle.
 *
 * @param input - Raw puzzle input.
 * @returns The solution to part 2.
 */
export function part2(input: string): number {
    const nums: number[] = numbers(input);

    const united: Map<number, number> = new Map();

    for (let num of nums)
        united.has(num) ? united.set(num, united.get(num)! + 1) : united.set(num, 1);

    const sorted = united.entries().toArray().toSorted((entry1, entry2) => entry1[1] - entry2[1]);

    let leastCommonMultiplied: number = 1;

    for (let item of sorted.splice(0, 3))
        leastCommonMultiplied *= item[0];

    return leastCommonMultiplied;
}

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));