#!/bin/sh
set -eu
for file in dist/*; do
  echo "Sending $file"
  cp "$file" "backup/"
done
