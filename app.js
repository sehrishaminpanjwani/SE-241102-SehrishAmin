const http = require('http');
const PORT = process.env.PORT || 3000;
const MESSAGE = 'Hello from Sehrish Amin (SE-241102) - updated response, deployed automatically by GitHub Actions!';
const server = http.createServer((req, res) => {
res.writeHead(200, { 'Content-Type': 'text/plain' });
res.end(MESSAGE + '\n');
});
server.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});
// Test branch change by Sehrish Amin (SE-241102)