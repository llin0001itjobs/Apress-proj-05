import http from 'node:http';
// Programmatic fallback if --env-file flag wasn't passed on CLI
if (!process.env.APP_NAME) {
    process.loadEnvFile('.env');
}
const port = Number(process.env.PORT) || 3000;
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ app: process.env.APP_NAME, status: 'healthy' }));
});
server.listen(port, () => console.log(`${process.env.APP_NAME} running on port
${port}`));
// Graceful container shutdown
process.on('SIGTERM', () => {
    server.close(() => process.exit(0));
});