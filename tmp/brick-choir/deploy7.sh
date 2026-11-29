#!/usr/bin/env bash

cd /tmp/pc-brick6
status=$?

if [ "$status" -eq 0 ]; then
  npm ci
  status=$?
fi

if [ "$status" -eq 0 ]; then
  npm run build
  status=$?
fi

if [ "$status" -eq 0 ]; then
  if [ -d .dist-build ]; then
    deploy_dir=".dist-build"
  else
    deploy_dir="dist"
  fi

  npx wrangler pages deploy "$deploy_dir" \
    --project-name pointcast \
    --branch main \
    --commit-hash "$(git rev-parse HEAD)" \
    --commit-message "main $(git rev-parse --short HEAD) (direct upload; git integration stalled)" \
    --commit-dirty=true
  status=$?
fi

echo "DEPLOY_EXIT=$status"
exit "$status"
