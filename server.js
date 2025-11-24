const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 8000;
const ROOT = path.join(__dirname);

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon'
};

const safePath = (requestPath) => {
    const normalized = path.normalize(requestPath).replace(/^(\.\.(\/|\\|$))+/, '');
    return path.join(ROOT, normalized);
};

const server = http.createServer((req, res) => {
    let requestUrl = req.url.split('?')[0];
    if (requestUrl === '/' || requestUrl === '') {
        requestUrl = '/index.html';
    }

    const filePath = safePath(requestUrl);

    if (!filePath.startsWith(ROOT)) {
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        res.end('Bad request');
        return;
    }

    fs.stat(filePath, (err, stats) => {
        if (err || !stats.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('Not found');
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        const mimeType = MIME_TYPES[ext] || 'application/octet-stream';

        res.writeHead(200, { 'Content-Type': mimeType });
        const stream = fs.createReadStream(filePath);
        stream.pipe(res);
        stream.on('error', () => {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Internal server error');
        });
    });
});

server.listen(PORT, () => {
    console.log(`Serving Jokic on http://localhost:${PORT}`);
});
