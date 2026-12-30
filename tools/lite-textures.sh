#!/bin/sh
# Run after regenerating the source materials. Requires libwebp's cwebp.
set -eu
cd "$(dirname "$0")/../public/a"
mkdir -p lite
for file in [dn][0-7].webp; do
  cwebp -quiet -resize 512 512 -q 81 -m 5 "$file" -o "lite/$file"
done
