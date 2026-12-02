import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = process.argv[2];
const PORT = Number(process.argv[3] || 4323);
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json', '.txt': 'text/plain', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.xml': 'application/xml; charset=utf-8' };

http
	.createServer(async (req, res) => {
		const path = decodeURIComponent((req.url || '/').split('?')[0]);
		const candidates = path === '/' ? ['/index.html'] : [path, `${path}.html`, join(path, 'index.html')];
		for (const c of candidates) {
			try {
				const body = await readFile(join(ROOT, c));
				res.writeHead(200, { 'content-type': TYPES[extname(c)] || 'application/octet-stream' });
				return res.end(body);
			} catch {
				/* try next */
			}
		}
		res.writeHead(404);
		res.end('not found');
	})
	.listen(PORT, () => console.log('serving', ROOT, PORT));
