#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   ./scripts/generate-dev-certs.sh                 # generate localhost certs
#   ./scripts/generate-dev-certs.sh example.com     # generate certs for example.com

DOMAIN="${1:-localhost}"
CERT_DIR="certs"
KEY_FILE="$CERT_DIR/${DOMAIN}-key.pem"
CERT_FILE="$CERT_DIR/${DOMAIN}.pem"

echo "[mkcert] Checking mkcert installation..."
if ! command -v mkcert >/dev/null 2>&1; then
  echo "[mkcert] mkcert is not installed. Install via Homebrew:"
  echo "        brew install mkcert"
  echo "        (optional for Firefox) brew install nss"
  exit 1
fi

mkdir -p "$CERT_DIR"

echo "[mkcert] Installing local CA (one-time)."
mkcert -install

echo "[mkcert] Generating certificates for: $DOMAIN"
if [[ "$DOMAIN" == "localhost" ]]; then
  mkcert -key-file "$KEY_FILE" -cert-file "$CERT_FILE" localhost 127.0.0.1 ::1
else
  mkcert -key-file "$KEY_FILE" -cert-file "$CERT_FILE" "$DOMAIN"
fi

echo "[mkcert] Done. Certificates generated:"
echo "  Key : $KEY_FILE"
echo "  Cert: $CERT_FILE"
echo "You can start HTTPS server with:"
echo "  SSL_DOMAIN=$DOMAIN SSL_KEY_PATH=$KEY_FILE SSL_CERT_PATH=$CERT_FILE PORT=3001 node https-server.js"