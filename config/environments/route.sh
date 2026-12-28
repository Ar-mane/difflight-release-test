#!/bin/sh
set -e
for file in dist/*; do
  echo "Sending $file"
  cp $file backup/
done
