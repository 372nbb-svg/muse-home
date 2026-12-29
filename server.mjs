import { createServer } from 'node:http';
const port = process.env.PORT || 3000;
const sitePassword = process.env.SITE_PASSWORD || '';
createServer((req, res) => {
  if (sitePassword) {
    const auth = req.headers.authorization || '';
    const decoded = auth.startsWith('Basic ') ? Buffer.from(auth.slice(6), 'base64').toString() : '';
    const password = decoded.slice(decoded.indexOf(':') + 1);
    if (password !== sitePassword) {
      res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="muse-home"', 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h1>Password required</h1>');
      return;
    }
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<h1>muse-home</h1><p>Hello from Muse.</p>');
}).listen(port, () => console.log('Listening on ' + port));
