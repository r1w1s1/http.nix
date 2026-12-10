#!/usr/bin/env sh
# Re-render original prototypes, leaving the imported meme untouched.
set -eu
cd "$(dirname "$0")/.."
for source in artwork/*.svg; do
  name=${source##*/}
  magick -background none "$source" -strip "PNG32:static/${name%.svg}.png"
done
