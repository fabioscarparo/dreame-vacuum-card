// Builds dist/dreame-vacuum-card.js. With --serve, also bundles the dev page and serves
// the project root on http://localhost:8124/dev/ with live rebuilds.
import * as esbuild from "esbuild";
import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url)));
const serve = process.argv.includes("--serve");

const card = {
  entryPoints: ["src/index.ts"],
  bundle: true,
  format: "esm",
  target: "es2021",
  outfile: "dist/dreame-vacuum-card.js",
  minify: !serve,
  sourcemap: serve ? "inline" : false,
  legalComments: "none",
  define: { __VERSION__: JSON.stringify(pkg.version) },
  logLevel: "info",
};

if (!serve) {
  await esbuild.build(card);
} else {
  const dev = {
    ...card,
    entryPoints: ["dev/main.ts"],
    outfile: "dev/dist/main.js",
    target: "es2022",
    minify: false,
  };
  const ctxCard = await esbuild.context(card);
  const ctxDev = await esbuild.context(dev);
  await Promise.all([ctxCard.watch(), ctxDev.watch()]);
  const { port } = await ctxDev.serve({ servedir: ".", port: 8124 });
  console.log(`Dev page: http://localhost:${port}/dev/`);
}
