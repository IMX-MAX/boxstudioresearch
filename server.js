'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname);
const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

const CLEAN_ROUTES = new Map([
  ['/', 'index.html'],
  ['/index', 'index.html'],
  ['/research', 'research.html'],
  ['/framework', 'framework.html'],
  ['/people', 'people.html'],
  ['/nathan', 'nathan.html'],
]);

const ALLOWED_HTML = new Set([
  'index.html',
  'research.html',
  'framework.html',
  'people.html',
  'nathan.html',
]);

const ALLOWED_DIRS = ['styles', 'scripts', 'assets'];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const NOT_FOUND_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>404 — Page Not Found | BoxStudio Research</title>
  <link rel="icon" type="image/png" href="/assets/avatar.png">
  <link rel="stylesheet" href="/styles/main.css">
</head>
<body>
  <main class="error-page">
    <div class="container error-page__inner">
      <p class="eyebrow">BOXSTUDIO RESEARCH // ERROR 404</p>
      <h1 class="display-xl">Page not found.</h1>
      <p class="lead">The requested path does not exist in the BoxStudio Research archive.</p>
      <div class="button-row">
        <a class="btn btn--primary" href="index.html">Return to overview</a>
        <a class="btn btn--ghost" href="research.html">Browse the science</a>
      </div>
    </div>
  </main>
</body>
</html>`;

function sendResponse(res, statusCode, contentType, body, method) {
  res.writeHead(statusCode, {
    'Content-Type': contentType,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Cache-Control': statusCode === 200 && contentType.startsWith('image/')
      ? 'public, max-age=86400'
      : 'no-cache',
  });
  if (method === 'HEAD') {
    res.end();
    return;
  }
  res.end(body);
}

function resolveSafePath(rawUrl) {
  let pathname;
  try {
    const queryIdx = rawUrl.indexOf('?');
    const withoutQuery = queryIdx === -1 ? rawUrl : rawUrl.slice(0, queryIdx);
    const hashIdx = withoutQuery.indexOf('#');
    const cleanRaw = hashIdx === -1 ? withoutQuery : withoutQuery.slice(0, hashIdx);
    pathname = decodeURIComponent(cleanRaw);
  } catch {
    return { error: 400 };
  }

  if (!pathname.startsWith('/') || pathname.includes('\0') || pathname.includes('\\')) {
    return { error: 400 };
  }

  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';

  // Reject any traversal attempt before mapping
  const segments = normalized.split('/').filter(Boolean);
  if (segments.some((seg) => seg === '..' || seg === '.')) {
    return { error: 403 };
  }

  if (CLEAN_ROUTES.has(normalized)) {
    const target = path.resolve(ROOT, CLEAN_ROUTES.get(normalized));
    return { filePath: target };
  }

  const relative = normalized.slice(1);
  if (ALLOWED_HTML.has(relative)) {
    return { filePath: path.resolve(ROOT, relative) };
  }

  const topDir = segments[0];
  if (segments.length >= 2 && ALLOWED_DIRS.includes(topDir)) {
    const resolved = path.resolve(ROOT, relative);
    const allowedPrefix = path.resolve(ROOT, topDir) + path.sep;
    if (!resolved.startsWith(allowedPrefix)) {
      return { error: 403 };
    }
    return { filePath: resolved };
  }

  return { error: 404 };
}

const server = http.createServer((req, res) => {
  const method = req.method || 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    sendResponse(res, 405, 'text/plain; charset=utf-8', 'Method Not Allowed', method);
    return;
  }

  const result = resolveSafePath(req.url || '/');
  if (result.error) {
    if (result.error === 404) {
      sendResponse(res, 404, 'text/html; charset=utf-8', NOT_FOUND_HTML, method);
      return;
    }
    const message = result.error === 403 ? 'Forbidden' : 'Bad Request';
    sendResponse(res, result.error, 'text/plain; charset=utf-8', message, method);
    return;
  }

  const { filePath } = result;
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext];
  if (!contentType) {
    sendResponse(res, 404, 'text/html; charset=utf-8', NOT_FOUND_HTML, method);
    return;
  }

  fs.stat(filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      sendResponse(res, 404, 'text/html; charset=utf-8', NOT_FOUND_HTML, method);
      return;
    }

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        sendResponse(res, 500, 'text/plain; charset=utf-8', 'Internal Server Error', method);
        return;
      }
      sendResponse(res, 200, contentType, data, method);
    });
  });
});

server.listen(port, host, () => {
  console.log(`BoxStudio Research server listening on http://localhost:${port}`);
});
