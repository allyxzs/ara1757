// Local HTTP server, 127.0.0.1 only, zero dependencies.
import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { analyze, demoInput } from "./core.ts";
import { paginaHTML } from "./pagina.ts";

export const PORT = 17570;
export const VERSION = "1.0.0";

function json(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

async function readBody(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    total += (chunk as Buffer).length;
    if (total > 1_000_000) throw new Error("request body too large (max 1 MB)");
    chunks.push(chunk as Buffer);
  }
  return Buffer.concat(chunks).toString("utf-8");
}

export function createAppServer(): Server {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        res.end(paginaHTML);
      } else if (req.method === "GET" && url.pathname === "/api/health") {
        json(res, 200, { ok: true, agente: "ara1757", porta: PORT });
      } else if (req.method === "GET" && url.pathname === "/api/demo") {
        json(res, 200, analyze(demoInput()));
      } else if (req.method === "POST" && url.pathname === "/api/plan") {
        let parsed: unknown;
        try { parsed = JSON.parse(await readBody(req)); }
        catch { throw new Error("request body must be valid JSON"); }
        json(res, 200, analyze(parsed as never));
      } else {
        json(res, 404, { ok: false, error: "not found" });
      }
    } catch (e) {
      json(res, 400, { ok: false, error: e instanceof Error ? e.message : String(e) });
    }
  });
}

export function serve(port = PORT): Server {
  const server = createAppServer();
  server.listen(port, "127.0.0.1", () => {
    console.log(`ARA 1757 Ski and Snowboard Planner at http://127.0.0.1:${port}/ (local only)`);
  });
  return server;
}
