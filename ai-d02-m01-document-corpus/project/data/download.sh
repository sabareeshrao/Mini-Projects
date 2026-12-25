#!/usr/bin/env bash
set -euo pipefail
mkdir -p data/pdfs
curl -fL 'https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf' -o data/pdfs/nist-800-30r1.pdf
curl -fL 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf' -o data/pdfs/nist-800-37r2.pdf
curl -fL 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf' -o data/pdfs/nist-800-39.pdf
