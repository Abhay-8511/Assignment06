// server.js
// Entry point: creates HTTP server using Node's http module

const http = require("http");
const router = require("./router");

const PORT = process.env.PORT || 3000;

// Create server and delegate requests to router
const server = http.createServer((req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  router.handle(req, res);
});

// Start listening
server.listen(PORT, () => {
  console.log(`🚀 Laundry Pro server running at http://localhost:${PORT}/home`);
});
