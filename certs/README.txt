Place your SSL certificate and private key in this directory (or in the project root) for HTTPS on port 5555.

Supported filename pairs (checked in order):
1. cert.pem + key.pem
2. fullchain.pem + privkey.pem
3. server.crt + server.key

If no certificate pair is found, Vite will automatically fall back to @vitejs/plugin-basic-ssl (self-signed HTTPS).
