const { createServer } = require('https');
const { parse } = require('url');
const next = require('next');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env.local (fallback to .env)
try {
  const dotenv = require('dotenv');
  const localEnv = path.resolve(process.cwd(), '.env.local');
  const defaultEnv = path.resolve(process.cwd(), '.env');
  if (fs.existsSync(localEnv)) {
    dotenv.config({ path: localEnv });
    console.log('> Loaded env from .env.local');
  } else if (fs.existsSync(defaultEnv)) {
    dotenv.config({ path: defaultEnv });
    console.log('> Loaded env from .env');
  } else {
    dotenv.config();
    console.log('> Loaded env from process environment');
  }
} catch (e) {
  console.warn('> dotenv not loaded, proceeding with process env');
}

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

// 优先尝试加载本地受信证书（mkcert 生成）
function loadHttpsCredentials() {
  const certDir = path.resolve(process.cwd(), 'certs');
  const keyPath = process.env.SSL_KEY_PATH || path.join(certDir, 'localhost-key.pem');
  const certPath = process.env.SSL_CERT_PATH || path.join(certDir, 'localhost.pem');
  
  if (fs.existsSync(keyPath) && fs.existsSync(certPath)) {
    console.log('> Using mkcert certificates from:', certPath);
    return {
      key: fs.readFileSync(keyPath),
      cert: fs.readFileSync(certPath),
    };
  }

  // 回退：生成自签名证书 (仅用于开发)
  const selfSigned = require('selfsigned');
  const domain = process.env.SSL_DOMAIN || 'localhost';
  const attrs = [{ name: 'commonName', value: domain }];
  const pems = selfSigned.generate(attrs, {
    days: 365,
    keySize: 2048,
    algorithm: 'sha256',
  });
  console.warn('> mkcert certificates not found. Falling back to self-signed cert.');
  console.warn('> To use trusted HTTPS locally, generate certs for your domain (e.g., example.com).');
  return {
    key: pems.private,
    cert: pems.cert,
  };
}

app.prepare().then(() => {
  const httpsOptions = loadHttpsCredentials();
  createServer(httpsOptions, (req, res) => {
    // Set proper headers for HTTPS
    res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
    
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  }).listen(Number(process.env.PORT || 3001), (err) => {
    if (err) throw err;
    const domain = process.env.SSL_DOMAIN || 'localhost';
    const port = Number(process.env.PORT || 3001);
    console.log(`> Ready on https://${domain}:${port}`);
    if (!process.env.STRIPE_SECRET_KEY || !process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
      console.warn('> Warning: Stripe keys are missing. Check .env.local for STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY');
    }
  });
});