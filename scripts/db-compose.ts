import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const command = process.argv[2];
const repoRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const composeFile = join(repoRoot, "docker-compose.yml");

if (command !== "up" && command !== "down") {
	console.error('Usage: bun scripts/db-compose.ts <up|down>');
	process.exit(1);
}

const args = command === "up"
	? ["compose", "-f", composeFile, "up", "-d", "postgres"]
	: ["compose", "-f", composeFile, "down"];

const result = spawnSync("docker", args, {
	stdio: "inherit",
	windowsHide: true,
});

if (result.status !== 0) {
	process.exit(result.status ?? 1);
}