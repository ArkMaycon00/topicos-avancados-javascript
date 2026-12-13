// Servidor estático mínimo (sem dependências) para abrir public/ via http://localhost.
// Módulos ES não carregam por file://, por isso a interface precisa ser servida por HTTP.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("../public", import.meta.url)));
const port = Number(process.env.PORT ?? 5173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};

createServer(async (request, response) => {
  const pathname = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
  const relative = normalize(pathname === "/" ? "/index.html" : pathname);
  const file = join(root, relative);
  if (!file.startsWith(root)) {
    response.writeHead(403).end("Acesso negado");
    return;
  }
  try {
    const body = await readFile(file);
    response.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404).end("Não encontrado");
  }
}).listen(port, () => console.log(`Portal Acadêmico em http://localhost:${port}`));
