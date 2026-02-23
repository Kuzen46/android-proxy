const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

// Health check
app.get('/', (req, res) => {
  res.send('Proxy server is running!');
});

// Simple HTTP proxy endpoint: /proxy?url=https://example.com
app.use('/proxy', (req, res) => {
  const targetUrl = req.query.url;

  if (!targetUrl) {
    return res.status(400).json({ error: 'Missing ?url= parameter' });
  }

  const target = new URL(targetUrl);

  const proxy = createProxyMiddleware({
    target: `${target.protocol}//${target.host}`,
    changeOrigin: true,
    pathRewrite: () => target.pathname + (target.search || ''),
    on: {
      error: (err, req, res) => {
        res.status(500).json({ error: err.message });
      },
    },
  });

  proxy(req, res, (err) => {
    if (err) res.status(500).json({ error: err.message });
  });
});

app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});
