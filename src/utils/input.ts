import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Reads a file relative to the directory of the calling module.
 *
 * @param filename - Name or relative path of the file to read.
 * @param metaUrl - import.meta.url of the calling module.
 * @returns The file contents as a UTF-8 string.
 *
 * @example
 * const input = readFile("input.txt", import.meta.url);
 * const example = readFile("example.txt", import.meta.url);
 */
export function readFile(filename: string, metaUrl: string): string {
    return readFileSync(resolve(dirname(fileURLToPath(metaUrl)), filename), "utf8").trimEnd();
}

/**
 * Splits an input string into individual lines.
 * Removes trailing whitespace from the input before splitting.
 *
 * @param input - Raw puzzle input.
 * @returns An array of lines.
 *
 * @example
 * lines("abc\ndef\nghi");
 * // ["abc", "def", "ghi"]
 */
export function lines(input: string): string[] {
    return input.trimEnd().split(/\r?\n/);
}

/**
 * Splits an input string into sections separated by blank lines.
 * Useful for puzzles where the input consists of multiple groups
 * of data separated by empty lines.
 *
 * @param input - Raw puzzle input.
 * @returns An array of sections.
 *
 * @example
 * sections("abc\ndef\n\nghi\njkl");
 * // ["abc\ndef", "ghi\njkl"]
 */
export function sections(input: string): string[] {
    return input.trimEnd().split(/\r?\n\s*\r?\n/);
}

/**
 * Parses each line of an input string as a number.
 * Useful for puzzles involving lists of numeric values.
 *
 * @param input - Raw puzzle input containing one number per line.
 * @returns An array of parsed numbers.
 *
 * @example
 * numbers("123\n456\n789");
 * // [123, 456, 789]
 */
export function numbers(input: string): number[] {
    return lines(input).map(Number);
}

/**
 * Converts an input string into a two-dimensional character array.
 * Each line becomes a row, and each character becomes an element.
 * Particularly useful for grid-based puzzles.
 *
 * @param input - Raw puzzle input representing a character grid.
 * @returns A two-dimensional array of characters.
 *
 * @example
 * chars("ABC\nDEF\nGHI");
 * // [
 * //   ["A", "B", "C"],
 * //   ["D", "E", "F"],
 * //   ["G", "H", "I"]
 * // ]
 */
export function chars(input: string): string[][] {
    return lines(input).map(line => [...line]);
}
