const http = require('http');
const crypto = require('crypto');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/threadpool-limit') {
    const start = Date.now();
    let completedTasks = 0;
    const numTasks = 8;

    for (let i = 0; i < numTasks; i++) {
      crypto.pbkdf2('secret', 'salt', 100000, 64, 'sha512', () => {
        completedTasks++;
        if (completedTasks === numTasks) {
          const durationMs = Date.now() - start;
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            tasks: numTasks,
            durationMs: durationMs
          }));
        }
      });
    }
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);