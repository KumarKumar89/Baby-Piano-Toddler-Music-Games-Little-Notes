import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const server = createServer(async (req,res) => {
  const path = new URL(req.url || '/', 'http://localhost').pathname;
  if (path !== '/' && path !== '/index.html') { res.writeHead(404); res.end('Not found'); return; }
  try { res.writeHead(200, {'content-type':'text/html; charset=utf-8','cache-control':'no-store'}); res.end(await readFile(resolve(root,'index.html'))); }
  catch { res.writeHead(500); res.end('Could not read index.html'); }
});
const port = Number(process.env.PORT || 5173);
server.listen(port,'0.0.0.0',()=>console.log('Little Notes: http://localhost:'+port));
