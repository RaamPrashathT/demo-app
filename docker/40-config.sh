#!/bin/sh
# Turns the APP_* environment variables into window.APP_CONFIG.
# These values reach every visitor's browser, so they are never secrets.
set -e
{
  printf 'window.APP_CONFIG = {\n'
  env | grep '^APP_' | sed -E 's/\\/\\\\/g; s/"/\\"/g; s/^([^=]*)=(.*)$/  "\1": "\2",/' || true
  printf '};\n'
} > /usr/share/nginx/html/config.js
