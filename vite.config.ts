import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

const CERT_PAIRS: Array<[string, string]> = [
  ['cert.pem', 'key.pem'],
  ['fullchain.pem', 'privkey.pem'],
  ['server.crt', 'server.key'],
];

function findCertPair(): { cert: Buffer; key: Buffer } | null {
  const dirs = [path.resolve(__dirname, 'certs'), __dirname];
  for (const dir of dirs) {
    for (const [certName, keyName] of CERT_PAIRS) {
      const certPath = path.join(dir, certName);
      const keyPath = path.join(dir, keyName);
      if (fs.existsSync(certPath) && fs.existsSync(keyPath)) {
        return {
          cert: fs.readFileSync(certPath),
          key: fs.readFileSync(keyPath),
        };
      }
    }
  }
  return null;
}

const httpsConfig = findCertPair();

export default defineConfig({
  plugins: httpsConfig
    ? [react()]
    : [react(), basicSsl()],
  base: './',
  server: {
    host: '0.0.0.0',
    port: 5555,
    strictPort: true,
    ...(httpsConfig ? { https: httpsConfig } : {}),
  },
  preview: {
    host: '0.0.0.0',
    port: 5555,
    strictPort: true,
    ...(httpsConfig ? { https: httpsConfig } : {}),
  },
});
