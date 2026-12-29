import { createServer } from 'node:http';
const port = process.env.PORT || 3000;
createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<h1>muse-home</h1><p>Hello from Muse.</p>');
}).listen(port, () => console.log('Listening on ' + port));
