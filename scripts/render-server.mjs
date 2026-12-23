/**
 * Serves the built site to scripts/export-github-pages.mjs and tests/rendered-html.test.mjs, which fork
 * this file and are told the port.
 *
 * It must run under plain node. tsx rewrites every .js file it imports, and the built server is one file
 * of about 100 MB: rewriting it took nearly all the memory of the machine that builds the site. Plain
 * node loads the same file in under 1 GB.
 */
import { fileURLToPath } from "node:url";
import { startProdServer } from "vinext/server/prod-server";

if (!process.send) throw new Error("This file is forked by the export and the tests; it does nothing on its own");

const outDir = fileURLToPath(new URL("../dist", import.meta.url));
const { server, port } = await startProdServer({ port: 0, host: "127.0.0.1", outDir, noCompression: true, purpose: "prerender" });
// A test that reads the export for seconds can't notice the server's 5 s idle timeout closing its connection,
// and the next fetch on it then fails (ECONNRESET). Without one, only the client closes idle connections.
server.keepAliveTimeout = 0;
process.on("disconnect", () => process.exit(0));
process.send({ port });
