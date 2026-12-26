// Minimal static server for ./out, used by the tests and `npm run preview`.
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const root = join(import.meta.dirname, "..", "out");
const port = Number(process.argv[2] ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
};

createServer((request, response) => {
  const path = normalize(decodeURIComponent(new URL(request.url, "http://localhost").pathname));
  let file = join(root, path === "/" ? "index.html" : path);
  let status = 200;
  if (!statSync(file, { throwIfNoEntry: false })?.isFile()) {
    file = join(root, "404.html");
    status = 404;
  }
  const type = types[extname(file)] ?? "application/octet-stream";
  const { size } = statSync(file);

  // Browsers ask for byte ranges to seek in a video, and Safari won't play one without them.
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? "");
  if (range && status === 200 && Number(range[1]) < size) {
    const start = Number(range[1]);
    const end = Math.min(range[2] ? Number(range[2]) : size - 1, size - 1);
    response.writeHead(206, {
      "content-type": type,
      "content-length": end - start + 1,
      "content-range": `bytes ${start}-${end}/${size}`,
      "accept-ranges": "bytes",
    });
    createReadStream(file, { start, end }).pipe(response);
    return;
  }

  response.writeHead(status, { "content-type": type, "content-length": size, "accept-ranges": "bytes" });
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => console.log(`Serving ./out at http://127.0.0.1:${port}`));
