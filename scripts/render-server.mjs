/**
 * Serves the built site to scripts/export-github-pages.mjs, which forks this file and is told the port.
 *
 * It must run under plain node. tsx rewrites every .js file it imports, and the built server is one file
 * of about 100 MB: rewriting it took nearly all the memory of the machine that builds the site. Plain
 * node loads the same file in under 1 GB.
 */
import { fileURLToPath } from "node:url";
import { startProdServer } from "vinext/server/prod-server";

if (!process.send) throw new Error("scripts/export-github-pages.mjs runs this file; it does nothing on its own");

const outDir = fileURLToPath(new URL("../dist", import.meta.url));
const { port } = await startProdServer({ port: 0, host: "127.0.0.1", outDir, noCompression: true, purpose: "prerender" });
process.on("disconnect", () => process.exit(0));
process.send({ port });
