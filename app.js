const http = require('http');
const PORT = process.env.PORT || 3000;
const MESSAGE = 'Hello! I am Sehrish Amin (SE-241102). My DevOps Assignment 01 demonstrates automatic CI/CD execution using GitHub Actions.';
const server = http.createServer((req, res) => {
res.writeHead(200, { 'Content-Type': 'text/plain' });
res.end(MESSAGE + '\n');
});
server.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});
// Updated by Sehrish Amin (SE-241102) for Task 4