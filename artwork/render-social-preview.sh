#!/usr/bin/env sh
# Create only the download-journey social preview; never overwrite the original.
set -eu
cd "$(dirname "$0")/.."
mkdir -p static/social
magick static/nixos-download-journey.png \
  -resize 600x600 \
  -background '#101720' -gravity center -extent 1200x600 \
  -strip -define png:compression-level=9 \
  PNG24:static/social/nixos-download-journey-1200x600.png
