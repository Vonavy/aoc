
import { spawnSync } from "node:child_process";

const now = new Date();

const year = now.getFullYear();
const day = String(now.getDate()).padStart(2, "0");

const folder = `src/${year}/day${day}`;
const mode = process.argv[2] ?? "run";

const commands: Record<string, string[]> = {
    run: ["tsx", `${folder}/index.ts`],
    test: ["vitest", "run", `${folder}/index.test.ts`]
};

const command = commands[mode];

if (!command) {
    throw new Error("Usage: tsx scripts/today.ts [run|test]");
}

const result = spawnSync("npx", command, {
    stdio: "inherit",
    shell: process.platform === "win32"
});

process.exit(result.status ?? 1);
