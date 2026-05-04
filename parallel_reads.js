const http = require('http');
const fs = require('fs').promises;
const path = require('path');

const port = process.argv[2];

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/parallel') {
    const start = Date.now();
    
    try {
      const paths = ['a.txt', 'b.txt', 'c.txt'].map(file => 
        fs.readFile(path.join(process.cwd(), file), 'utf8')
      );

      const contents = await Promise.all(paths);
      const elapsedMs = Date.now() - start;

      const combined = contents.map(c => c.trim()).join('');

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        combined,
        elapsedMs
      }));
    } catch (err) {
      res.writeHead(500);
      res.end();
    }
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);