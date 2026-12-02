// Runs the unit tests: bundles test/*.test.ts with esbuild (the sources use
// extensionless imports) into dev/dist/tests (ignored by git), then runs node --test.
import * as esbuild from "esbuild";
import { readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";

const tests = readdirSync("test").filter((f) => f.endsWith(".test.ts")).map((f) => `test/${f}`);
const outdir = "dev/dist/tests";
await esbuild.build({ entryPoints: tests, bundle: true, platform: "node", format: "esm", outdir, outExtension: { ".js": ".mjs" }, logLevel: "warning" });
const files = tests.map((t) => `${outdir}/${t.replace(/^test\//, "").replace(/\.ts$/, ".mjs")}`);
const run = spawnSync(process.execPath, ["--test", ...files], { stdio: "inherit" });
process.exit(run.status ?? 1);
