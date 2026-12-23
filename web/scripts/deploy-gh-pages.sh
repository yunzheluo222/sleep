#!/usr/bin/env bash
#
# Build the static web app and publish web/dist to the gh-pages branch.
# GitHub Pages serves that branch root at https://yunzheluo222.github.io/sleep/.
#
# Usage (from web/):
#   ./scripts/deploy-gh-pages.sh
#
# Requires Node >= 22, installed dependencies (pnpm install), and git push
# access to origin. The script starts a fresh gh-pages history on every deploy
# and force-pushes it; main and web/dist are left untouched.

set -euo pipefail

web_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
repo_root="$(git -C "$web_dir" rev-parse --show-toplevel)"
remote="$(git -C "$repo_root" remote get-url origin)"

cd "$web_dir"

if [ -z "${VITE_SITE_URL:-}" ]; then
  export VITE_SITE_URL="https://yunzheluo222.github.io/sleep/"
fi

if command -v pnpm >/dev/null 2>&1; then
  pnpm build
else
  node scripts/build.mjs
fi

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

cp -R dist/. "$tmp/"
cd "$tmp"
git init -q -b gh-pages
git add -A

name="$(git -C "$repo_root" config user.name || true)"
email="$(git -C "$repo_root" config user.email || true)"
[ -n "$name" ] || name="Sleep Tracking and Healing"
[ -n "$email" ] || email="noreply@users.noreply.github.com"

git -c user.name="$name" -c user.email="$email" commit -q -m "Deploy Sleep Tracking and Healing web app"
git remote add origin "$remote"
git push --force origin gh-pages

echo "Published web/dist to gh-pages."
